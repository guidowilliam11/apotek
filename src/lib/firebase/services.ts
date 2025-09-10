

'use server';
import { db } from './client';
import { collection, getDocs, writeBatch, doc, addDoc, query, where, getDoc, runTransaction, DocumentData } from 'firebase/firestore';
import { products, inventoryData, receivablesData, payablesData, taxKeluaranData, taxMasukanData, recentSales, criticalStock, chartData } from './seed-data';
import type { PaymentMethod } from '@/app/pos/page';

export async function getProducts() {
    const productsCol = collection(db, 'products');
    const productSnapshot = await getDocs(productsCol);
    const productList = productSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return productList;
}

export async function getInventory() {
    const inventoryCol = collection(db, 'inventory');
    const inventorySnapshot = await getDocs(inventoryCol);
    const inventoryList = inventorySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return inventoryList;
}

export async function addProduct(productData: Omit<any, 'id'>) {
  try {
    const inventoryRef = collection(db, 'inventory');
    const productRef = collection(db, 'products');

    // Add to inventory collection
    await addDoc(inventoryRef, {
        ...productData,
    });
    
    // Add to products collection for POS
    const productForPos = {
        name: productData.name,
        price: productData.price,
        category: productData.category,
        image: null, 
        hint: productData.category.toLowerCase(),
        stock: productData.stock,
        sku: productData.sku,
    };
    await addDoc(productRef, productForPos);
    
    return { success: true, message: 'Product added successfully' };
  } catch (error) {
    console.error("Error adding product: ", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { success: false, message: `Error adding product: ${errorMessage}` };
  }
}

export async function getReceivables() {
    const receivablesCol = collection(db, 'receivables');
    const receivableSnapshot = await getDocs(receivablesCol);
    const receivableList = receivableSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return receivableList;
}

export async function getPayables() {
    const payablesCol = collection(db, 'payables');
    const payableSnapshot = await getDocs(payablesCol);
    const payableList = payableSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return payableList;
}

export async function getTaxKeluaran() {
    const taxKeluaranCol = collection(db, 'taxKeluaran');
    const taxKeluaranSnapshot = await getDocs(taxKeluaranCol);
    const taxKeluaranList = taxKeluaranSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return taxKeluaranList;
}

export async function getTaxMasukan() {
    const taxMasukanCol = collection(db, 'taxMasukan');
    const taxMasukanSnapshot = await getDocs(taxMasukanCol);
    const taxMasukanList = taxMasukanSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return taxMasukanList;
}

export async function getRecentSales() {
    const recentSalesCol = collection(db, 'recentSales');
    const recentSalesSnapshot = await getDocs(recentSalesCol);
    const recentSalesList = recentSalesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return recentSalesList;
}

export async function getCriticalStock() {
    const criticalStockCol = collection(db, 'criticalStock');
    const criticalStockSnapshot = await getDocs(criticalStockCol);
    const criticalStockList = criticalStockSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return criticalStockList;
}

export async function getChartData() {
    const chartDataCol = collection(db, 'chartData');
    const chartDataSnapshot = await getDocs(chartDataCol);
    const chartDataList = chartDataSnapshot.docs.map(doc => doc.data());
    // Sort by a defined order if necessary, assuming there's an 'order' field.
    return chartDataList.sort((a, b) => a.order - b.order);
}

export async function getTransactions() {
    const transactionsCol = collection(db, 'transactions');
    const transactionSnapshot = await getDocs(transactionsCol);
    const transactionList = transactionSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data(), date: doc.data().date.toDate() }));
    // Sort by date, newest first
    return transactionList.sort((a, b) => b.date.getTime() - a.date.getTime());
}

export async function processSale(saleData: { cart: any[], total: number, amountPaid: number, change: number, paymentMethod: PaymentMethod }) {
    try {
        await runTransaction(db, async (transaction) => {
            const productReads: Promise<DocumentData>[] = [];
            const productRefs: { ref: DocumentData; newStock: number, sku?: string }[] = [];

            // 1. Queue up all product reads
            for (const item of saleData.cart) {
                const productRef = doc(db, 'products', item.id);
                productReads.push(transaction.get(productRef));
            }
            
            const productDocs = await Promise.all(productReads);

            // 2. Process reads and prepare writes
            for (let i = 0; i < productDocs.length; i++) {
                const productDoc = productDocs[i];
                const item = saleData.cart[i];

                if (!productDoc.exists()) {
                    throw new Error(`Product with ID ${item.id} not found.`);
                }
                const productData = productDoc.data();
                const newStock = productData.stock - item.quantity;
                if (newStock < 0) {
                    throw new Error(`Not enough stock for ${productData.name}.`);
                }
                productRefs.push({ ref: productDoc.ref, newStock, sku: productData.sku });
            }

            // 3. Now that all reads are done, perform writes
            // Create a new transaction document
            const transactionRef = doc(collection(db, "transactions"));
            transaction.set(transactionRef, {
                ...saleData,
                date: new Date(),
            });

            // Update all product stocks
            for (const { ref, newStock } of productRefs) {
                transaction.update(ref, { stock: newStock });
            }
            
            // Queue up inventory reads
            const inventoryLookups = new Map<string, { newStock: number }>();
            for (const { sku, newStock } of productRefs) {
                if (sku) {
                    inventoryLookups.set(sku, { newStock });
                }
            }

            const inventoryQueryPromises = Array.from(inventoryLookups.keys()).map(sku => 
                getDocs(query(collection(db, 'inventory'), where('sku', '==', sku)))
            );
            
            // Note: getDocs is not a transaction operation, this happens outside the atomic transaction guarantees.
            // For a fully atomic update, inventory lookup would need to be structured differently,
            // possibly by using inventory document IDs directly if they were known.
            // This implementation is a simplification for the prototype.
            const inventorySnapshots = await Promise.all(inventoryQueryPromises);

            const inventoryRefs: { ref: DocumentData; newStock: number }[] = [];
            inventorySnapshots.forEach(inventorySnapshot => {
                 if (!inventorySnapshot.empty) {
                    const inventoryDoc = inventorySnapshot.docs[0];
                    const sku = inventoryDoc.data().sku;
                    const { newStock } = inventoryLookups.get(sku)!;
                    inventoryRefs.push({ ref: inventoryDoc.ref, newStock });
                }
            });

            // Update all inventory stocks
            for (const { ref, newStock } of inventoryRefs) {
                 transaction.update(ref, { stock: newStock });
            }
        });
        return { success: true, message: "Sale processed successfully!" };
    } catch (e) {
        console.error("Transaction failed: ", e);
        const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
        return { success: false, message: `Transaction failed: ${errorMessage}` };
    }
}


export async function seedDatabase() {
  try {
    const batch = writeBatch(db);

    // Seed products
    products.forEach(product => {
      // Use the explicit ID if it exists, otherwise let Firestore generate one.
      const docRef = product.id ? doc(db, 'products', product.id) : doc(collection(db, 'products'));
      const { id, ...productData } = product;
      batch.set(docRef, productData);
    });

    // Seed inventory
    inventoryData.forEach(item => {
      const docRef = doc(collection(db, 'inventory'));
      batch.set(docRef, item);
    });

    // Seed receivables
    receivablesData.forEach(item => {
        const docRef = doc(collection(db, 'receivables'));
        batch.set(docRef, item);
    });

    // Seed payables
    payablesData.forEach(item => {
        const docRef = doc(collection(db, 'payables'));
        batch.set(docRef, item);
    });
    
    // Seed tax keluaran
    taxKeluaranData.forEach(item => {
        const docRef = doc(collection(db, 'taxKeluaran'));
        batch.set(docRef, item);
    });

    // Seed tax masukan
    taxMasukanData.forEach(item => {
        const docRef = doc(collection(db, 'taxMasukan'));
        batch.set(docRef, item);
    });
    
    // Seed recent sales
    recentSales.forEach(item => {
        const docRef = doc(collection(db, 'recentSales'));
        batch.set(docRef, item);
    });

    // Seed critical stock
    criticalStock.forEach(item => {
        const docRef = doc(collection(db, 'criticalStock'));
        batch.set(docRef, item);
    });
    
    // Seed chart data
    chartData.forEach((item) => {
        const docRef = doc(collection(db, 'chartData'));
        batch.set(docRef, item);
    });


    await batch.commit();
    return { success: true, message: 'Database seeded successfully!' };
  } catch (error) {
    console.error("Error seeding database: ", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { success: false, message: `Error seeding database: ${errorMessage}` };
  }
}

    