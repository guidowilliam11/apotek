
'use server';
import { db } from './client';
import { collection, getDocs, writeBatch, doc, addDoc } from 'firebase/firestore';
import { products, inventoryData, receivablesData, payablesData, taxKeluaranData, taxMasukanData, recentSales, criticalStock, chartData } from './seed-data';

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
    const inventoryDocRef = await addDoc(inventoryRef, {
        ...productData,
        id: '', // Will be replaced by doc id, but need a placeholder
    });
    const inventoryId = inventoryDocRef.id;

    // Add to products collection for POS
    const productForPos = {
        name: productData.name,
        price: productData.price,
        category: productData.category,
        image: null, 
        hint: productData.category.toLowerCase(),
        stock: productData.stock,
    };
    const productDocRef = await addDoc(productRef, productForPos);
    
    // We can use the same ID for both for consistency if needed, but separate is fine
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


export async function seedDatabase() {
  try {
    const batch = writeBatch(db);

    // Seed products
    products.forEach(product => {
      const docRef = doc(db, 'products', product.id);
      batch.set(docRef, product);
    });

    // Seed inventory
    inventoryData.forEach(item => {
      const docRef = doc(db, 'inventory', item.id);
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
    chartData.forEach((item, index) => {
        const docRef = doc(db, 'chartData', `month-${index + 1}`);
        batch.set(docRef, { ...item, order: index });
    });


    await batch.commit();
    return { success: true, message: 'Database seeded successfully!' };
  } catch (error) {
    console.error("Error seeding database: ", error);
    return { success: false, message: `Error seeding database: ${error}` };
  }
}
