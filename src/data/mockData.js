// Mock data for development
export const warehouses = [
    {
        id: 'wh1',
        name: 'Central Warehouse',
        address: 'Panjim, Goa',
        distance: '2.1 km',
        deliveryTime: '2-4 hours'
    },
    {
        id: 'wh2',
        name: 'North Goa Hub',
        address: 'Mapusa, Goa',
        distance: '5.3 km',
        deliveryTime: '3-5 hours'
    },
    {
        id: 'wh3',
        name: 'South Goa Depot',
        address: 'Margao, Goa',
        distance: '8.7 km',
        deliveryTime: '4-6 hours'
    }
];

export const categories = [
    { id: 'cat1', name: 'Tablets', icon: '💊' },
    { id: 'cat2', name: 'Syrups', icon: '🧪' },
    { id: 'cat3', name: 'Injections', icon: '💉' },
    { id: 'cat4', name: 'OTC', icon: '🏥' },
    { id: 'cat5', name: 'Surgical', icon: '🔬' },
    { id: 'cat6', name: 'Ayurvedic', icon: '🌿' },
    { id: 'cat7', name: 'Diabetes', icon: '🩺' },
    { id: 'cat8', name: 'Antibiotics', icon: '💊' }
];

export const products = [
    {
        id: 'prod1',
        brandName: 'Dolo 650',
        genericName: 'Paracetamol',
        strength: '650mg',
        form: 'Tablet',
        packSize: 'Strip of 15',
        company: 'Micro Labs',
        category: 'cat1',
        mrp: 30.50,
        distributorPrice: 24.40,
        gst: 12,
        minOrderQty: 10,
        batches: [
            { batchNo: 'DL2401', expiry: '2026-02-12', quantity: 500 },
            { batchNo: 'DL2402', expiry: '2026-05-20', quantity: 800 },
            { batchNo: 'DL2403', expiry: '2026-08-15', quantity: 1200 }
        ],
        image: '💊'
    },
    {
        id: 'prod2',
        brandName: 'Azithral 500',
        genericName: 'Azithromycin',
        strength: '500mg',
        form: 'Tablet',
        packSize: 'Strip of 5',
        company: 'Alembic Pharma',
        category: 'cat8',
        mrp: 95.00,
        distributorPrice: 76.00,
        gst: 12,
        minOrderQty: 5,
        batches: [
            { batchNo: 'AZ2401', expiry: '2025-12-30', quantity: 200 },
            { batchNo: 'AZ2402', expiry: '2026-03-15', quantity: 450 }
        ],
        image: '💊'
    },
    {
        id: 'prod3',
        brandName: 'Crocin Syrup',
        genericName: 'Paracetamol',
        strength: '120mg/5ml',
        form: 'Syrup',
        packSize: '60ml Bottle',
        company: 'GSK',
        category: 'cat2',
        mrp: 48.00,
        distributorPrice: 38.40,
        gst: 12,
        minOrderQty: 12,
        batches: [
            { batchNo: 'CR2401', expiry: '2026-01-20', quantity: 300 },
            { batchNo: 'CR2402', expiry: '2026-06-10', quantity: 600 }
        ],
        image: '🧪'
    },
    {
        id: 'prod4',
        brandName: 'Insulin Glargine',
        genericName: 'Insulin Glargine',
        strength: '100IU/ml',
        form: 'Injection',
        packSize: '3ml Cartridge',
        company: 'Sanofi',
        category: 'cat7',
        mrp: 850.00,
        distributorPrice: 680.00,
        gst: 5,
        minOrderQty: 2,
        batches: [
            { batchNo: 'IG2401', expiry: '2025-11-30', quantity: 50 },
            { batchNo: 'IG2402', expiry: '2026-02-28', quantity: 80 }
        ],
        image: '💉'
    },
    {
        id: 'prod5',
        brandName: 'Vicks VapoRub',
        genericName: 'Camphor + Menthol',
        strength: '50ml',
        form: 'Ointment',
        packSize: 'Jar',
        company: 'P&G',
        category: 'cat4',
        mrp: 125.00,
        distributorPrice: 100.00,
        gst: 18,
        minOrderQty: 6,
        batches: [
            { batchNo: 'VV2401', expiry: '2027-01-15', quantity: 400 }
        ],
        image: '🏥'
    },
    {
        id: 'prod6',
        brandName: 'Metformin 500',
        genericName: 'Metformin HCl',
        strength: '500mg',
        form: 'Tablet',
        packSize: 'Strip of 10',
        company: 'Sun Pharma',
        category: 'cat7',
        mrp: 18.50,
        distributorPrice: 14.80,
        gst: 12,
        minOrderQty: 20,
        batches: [
            { batchNo: 'MF2401', expiry: '2026-04-10', quantity: 1000 },
            { batchNo: 'MF2402', expiry: '2026-07-22', quantity: 1500 }
        ],
        image: '🩺'
    },
    {
        id: 'prod7',
        brandName: 'Chyawanprash',
        genericName: 'Ayurvedic Supplement',
        strength: '500g',
        form: 'Paste',
        packSize: 'Jar',
        company: 'Dabur',
        category: 'cat6',
        mrp: 285.00,
        distributorPrice: 228.00,
        gst: 12,
        minOrderQty: 4,
        batches: [
            { batchNo: 'CW2401', expiry: '2026-09-30', quantity: 200 }
        ],
        image: '🌿'
    },
    {
        id: 'prod8',
        brandName: 'Surgical Gloves',
        genericName: 'Latex Gloves',
        strength: 'Medium',
        form: 'Gloves',
        packSize: 'Box of 100',
        company: 'Ansell',
        category: 'cat5',
        mrp: 450.00,
        distributorPrice: 360.00,
        gst: 12,
        minOrderQty: 2,
        batches: [
            { batchNo: 'SG2401', expiry: '2027-12-31', quantity: 150 }
        ],
        image: '🔬'
    }
];

export const mockMerchant = {
    id: 'merch1',
    phoneNumber: '+919876543210',
    businessName: 'City Medical Store',
    ownerName: 'Rajesh Kumar',
    gstin: '30ABCDE1234F1Z5',
    drugLicense: 'DL-GOA-2024-12345',
    email: 'rajesh@citymedical.com',
    address: '123, MG Road, Panjim, Goa - 403001',
    pincode: '403001',
    zone: 'Central',
    warehouseId: 'wh1',
    kycStatus: 'approved', // approved, pending, rejected
    creditLimit: 500000,
    creditUsed: 125000,
    outstandingAmount: 75000,
    nextDueDate: '2025-12-20',
    registeredDate: '2024-01-15'
};

export const mockOrders = [
    {
        id: 'ORD001',
        merchantId: 'merch1',
        warehouseId: 'wh1',
        warehouseName: 'Central Warehouse',
        orderDate: '2025-12-09T10:30:00',
        status: 'delivered', // placed, approved, packed, out_for_delivery, delivered, cancelled
        items: [
            { productId: 'prod1', quantity: 50, price: 24.40, batchNo: 'DL2401' },
            { productId: 'prod2', quantity: 20, price: 76.00, batchNo: 'AZ2401' }
        ],
        subtotal: 2740.00,
        gst: 328.80,
        total: 3068.80,
        paymentMode: 'credit',
        deliveryAgent: 'Amit Sharma',
        deliveryAgentPhone: '+919988776655',
        timeline: [
            { status: 'placed', timestamp: '2025-12-09T10:30:00', note: 'Order placed successfully' },
            { status: 'approved', timestamp: '2025-12-09T10:45:00', note: 'Order approved by warehouse' },
            { status: 'packed', timestamp: '2025-12-09T11:30:00', note: 'Order packed and ready' },
            { status: 'out_for_delivery', timestamp: '2025-12-09T12:00:00', note: 'Out for delivery with Amit' },
            { status: 'delivered', timestamp: '2025-12-09T14:15:00', note: 'Delivered successfully' }
        ]
    },
    {
        id: 'ORD002',
        merchantId: 'merch1',
        warehouseId: 'wh1',
        warehouseName: 'Central Warehouse',
        orderDate: '2025-12-10T09:15:00',
        status: 'packed',
        items: [
            { productId: 'prod3', quantity: 24, price: 38.40, batchNo: 'CR2401' },
            { productId: 'prod5', quantity: 12, price: 100.00, batchNo: 'VV2401' }
        ],
        subtotal: 2121.60,
        gst: 381.89,
        total: 2503.49,
        paymentMode: 'credit',
        deliveryAgent: null,
        deliveryAgentPhone: null,
        timeline: [
            { status: 'placed', timestamp: '2025-12-10T09:15:00', note: 'Order placed successfully' },
            { status: 'approved', timestamp: '2025-12-10T09:30:00', note: 'Order approved by warehouse' },
            { status: 'packed', timestamp: '2025-12-10T10:45:00', note: 'Order packed and ready for dispatch' }
        ]
    }
];
