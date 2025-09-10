
// This file contains the initial data that will be seeded into the Firestore database.
// It's a copy of the original `data.ts` file.

export const chartData = [
  { month: "Jan", sales: 186000, order: 1 },
  { month: "Feb", sales: 305000, order: 2 },
  { month: "Mar", sales: 237000, order: 3 },
  { month: "Apr", sales: 73000, order: 4 },
  { month: "May", sales: 209000, order: 5 },
  { month: "Jun", sales: 214000, order: 6 },
];

export const recentSales = [
  {
    id: 'sale-1',
    name: "Olivia Martin",
    email: "olivia.martin@email.com",
    amount: 19990,
  },
  {
    id: 'sale-2',
    name: "Jackson Lee",
    email: "jackson.lee@email.com",
    amount: 3900,
  },
  {
    id: 'sale-3',
    name: "Isabella Nguyen",
    email: "isabella.nguyen@email.com",
    amount: 29900,
  },
  {
    id: 'sale-4',
    name: "William Kim",
    email: "will@email.com",
    amount: 9900,
  },
  {
    id: 'sale-5',
    name: "Sofia Davis",
    email: "sofia.davis@email.com",
    amount: 39000,
  },
];

export const criticalStock = [
  {
    id: 'stock-1',
    name: "Paracetamol 500mg",
    status: "Low Stock",
    stock: 8,
    expiryDate: "2025-12-31",
  },
  {
    id: 'stock-2',
    name: "Amoxicillin 250mg",
    status: "Expiring Soon",
    stock: 35,
    expiryDate: "2024-08-30",
  },
  {
    id: 'stock-3',
    name: "Vitamin C 1000mg",
    status: "Low Stock",
    stock: 12,
    expiryDate: "2026-01-15",
  },
   {
    id: 'stock-4',
    name: "Betadine Solution",
    status: "Out of Stock",
    stock: 0,
    expiryDate: "2025-10-20",
  },
];

export const products = [
  {
    id: "prod-01",
    name: "Paracetamol 500mg",
    price: 15000,
    category: "Pain Relief",
    image: "https://picsum.photos/seed/med1/400/400",
    hint: "pills medicine",
    stock: 8,
  },
  {
    id: "prod-02",
    name: "Amoxicillin 250mg",
    price: 35000,
    category: "Antibiotics",
    image: "https://picsum.photos/seed/med2/400/400",
    hint: "capsules medicine",
    stock: 35,
  },
  {
    id: "prod-03",
    name: "Vitamin C 1000mg",
    price: 85000,
    category: "Vitamins",
    image: null,
    hint: "vitamins supplement",
    stock: 12,
  },
  {
    id: "prod-04",
    name: "Cough Syrup",
    price: 25000,
    category: "Cold & Flu",
    image: "https://picsum.photos/seed/med4/400/400",
    hint: "syrup medicine",
    stock: 50,
  },
  {
    id: "prod-05",
    name: "Band-Aid Pack",
    price: 12000,
    category: "First Aid",
    image: "https://picsum.photos/seed/med5/400/400",
    hint: "first aid",
    stock: 150,
  },
  {
    id: "prod-06",
    name: "Ibuprofen 200mg",
    price: 18000,
    category: "Pain Relief",
    image: "https://picsum.photos/seed/med6/400/400",
    hint: "pills medicine",
    stock: 80,
  },
  {
    id: "prod-07",
    name: "Antacid Tablets",
    price: 22000,
    category: "Digestion",
    image: null,
    hint: "tablets medicine",
    stock: 45,
  },
  {
    id: "prod-08",
    name: "Sunscreen SPF 50",
    price: 120000,
    category: "Skincare",
    image: "https://picsum.photos/seed/med8/400/400",
    hint: "skincare product",
    stock: 25,
  },
  {
    id: "prod-09",
    name: "Multivitamin Kids",
    price: 65000,
    category: "Vitamins",
    image: "https://picsum.photos/seed/med9/400/400",
    hint: "kids vitamins",
    stock: 40,
  },
  {
    id: "prod-10",
    name: "Cetirizine 10mg",
    price: 28000,
    category: "Antibiotics",
    image: null,
    hint: "allergy pills",
    stock: 60,
  },
  {
    id: "prod-11",
    name: "Loratadine 10mg",
    price: 32000,
    category: "Antibiotics",
    image: "https://picsum.photos/seed/med11/400/400",
    hint: "allergy medicine",
    stock: 30,
  },
  {
    id: "prod-12",
    name: "Betadine Solution",
    price: 19000,
    category: "First Aid",
    image: null,
    hint: "antiseptic solution",
    stock: 0,
  },
];

export const inventoryData = [
    { id: 'INV-001', name: 'Paracetamol 500mg', sku: 'PC500', category: 'Pain Relief', stock: 8, price: 15000, status: 'Low Stock', expiry: '2025-12-31' },
    { id: 'INV-002', name: 'Amoxicillin 250mg', sku: 'AMX250', category: 'Antibiotics', stock: 35, price: 35000, status: 'Expiring Soon', expiry: '2024-08-30' },
    { id: 'INV-003', name: 'Vitamin C 1000mg', sku: 'VTC1000', category: 'Vitamins', stock: 12, price: 85000, status: 'Low Stock', expiry: '2026-01-15' },
    { id: 'INV-004', name: 'Cough Syrup', sku: 'CS100ML', category: 'Cold & Flu', stock: 50, price: 25000, status: 'In Stock', expiry: '2025-06-01' },
    { id: 'INV-005', name: 'Band-Aid Pack', sku: 'BAP20', category: 'First Aid', stock: 150, price: 12000, status: 'In Stock', expiry: '2027-01-01' },
    { id: 'INV-006', name: 'Ibuprofen 200mg', sku: 'IBU200', category: 'Pain Relief', stock: 80, price: 18000, status: 'In Stock', expiry: '2026-05-20' },
    { id: 'INV-007', name: 'Antacid Tablets', sku: 'ANTT30', category: 'Digestion', stock: 45, price: 22000, status: 'In Stock', expiry: '2025-11-10' },
    { id: 'INV-008', name: 'Sunscreen SPF 50', sku: 'SSPF50', category: 'Skincare', stock: 25, price: 120000, status: 'In Stock', expiry: '2025-07-22' },
    { id: 'INV-009', name: 'Multivitamin Kids', sku: 'MVK60', category: 'Vitamins', stock: 40, price: 65000, status: 'In Stock', expiry: '2026-03-12' },
    { id: 'INV-010', name: 'Cetirizine 10mg', sku: 'CTZ10', category: 'Antibiotics', stock: 60, price: 28000, status: 'In Stock', expiry: '2025-09-18' },
    { id: 'INV-011', name: 'Loratadine 10mg', sku: 'LOR10', category: 'Antibiotics', stock: 30, price: 32000, status: 'In Stock', expiry: '2026-08-25' },
    { id: 'INV-012', name: 'Betadine Solution', sku: 'BET30', category: 'First Aid', stock: 0, price: 19000, status: 'Out of Stock', expiry: '2025-10-20' },
];

export const receivablesData = [
    { id: 'AR-001', customer: 'Budi Santoso', issueDate: '2024-05-01', dueDate: '2024-05-31', amount: 1500000, status: 'Pending' },
    { id: 'AR-002', customer: 'Citra Lestari', issueDate: '2024-05-10', dueDate: '2024-06-10', amount: 750000, status: 'Pending' },
    { id: 'AR-003', customer: 'Andi Wijaya', issueDate: '2024-04-15', dueDate: '2024-05-15', amount: 2200000, status: 'Paid' },
    { id: 'AR-004', customer: 'Dewi Anggraini', issueDate: '2024-03-20', dueDate: '2024-04-20', amount: 500000, status: 'Overdue' },
];

export const payablesData = [
    { id: 'AP-001', supplier: 'PT. Sehat Farma', issueDate: '2024-05-05', dueDate: '2024-06-05', amount: 12500000, status: 'Pending' },
    { id: 'AP-002', supplier: 'CV. Medika Jaya', issueDate: '2024-05-12', dueDate: '2024-06-12', amount: 8200000, status: 'Pending' },
    { id: 'AP-003', supplier: 'PT. Bio Sejahtera', issueDate: '2024-04-20', dueDate: '2024-05-20', amount: 25000000, status: 'Paid' },
    { id: 'AP-004', supplier: 'Distributor Bersama', issueDate: '2024-04-01', dueDate: '2024-05-01', amount: 5500000, status: 'Overdue' },
];

export const taxKeluaranData = [
  { id: 'TK-001', date: '2024-05-01', transaction: 'INV/2024/05/001', customer: 'Budi Santoso', dpp: 1363636, ppn: 136364, total: 1500000 },
  { id: 'TK-002', date: '2024-05-02', transaction: 'POS/2024/05/001', customer: 'Retail', dpp: 454545, ppn: 45455, total: 500000 },
  { id: 'TK-003', date: '2024-05-03', transaction: 'POS/2024/05/002', customer: 'Retail', dpp: 909091, ppn: 90909, total: 1000000 },
];

export const taxMasukanData = [
  { id: 'TM-001', date: '2024-05-05', transaction: 'PO/2024/05/001', supplier: 'PT. Sehat Farma', dpp: 11363636, ppn: 1136364, total: 12500000 },
  { id: 'TM-002', date: '2024-05-12', transaction: 'PO/2024/05/002', supplier: 'CV. Medika Jaya', dpp: 7454545, ppn: 745455, total: 8200000 },
];
