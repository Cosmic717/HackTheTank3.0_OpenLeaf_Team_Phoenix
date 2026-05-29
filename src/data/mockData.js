// ==========================================
// OpenLeaf — Mock Data
// ==========================================

export const PRODUCT_CATEGORIES = {
    CLOTHING: 'clothing',
    ELECTRONICS: 'electronics',
    FOOTWEAR: 'footwear',
    ACCESSORIES: 'accessories',
    FURNITURE: 'furniture',
};

export const PHOTO_REQUIREMENTS = {
    [PRODUCT_CATEGORIES.CLOTHING]: {
        count: 3,
        angles: [
            { id: 'front', label: 'Front View', description: 'Capture the full front of the garment laid flat', icon: '👕' },
            { id: 'back', label: 'Back View', description: 'Capture the full back of the garment', icon: '🔄' },
            { id: 'defect', label: 'Defect Close-up', description: 'Zoom in on the damaged or defective area', icon: '🔍' },
        ],
    },
    [PRODUCT_CATEGORIES.ELECTRONICS]: {
        count: 4,
        angles: [
            { id: 'screen', label: 'Screen / Front', description: 'Capture the screen or front face clearly', icon: '📱' },
            { id: 'back', label: 'Back Panel', description: 'Capture the back side and any labels', icon: '🔄' },
            { id: 'ports', label: 'Ports & Buttons', description: 'Show all ports, buttons, and connectors', icon: '🔌' },
            { id: 'damage', label: 'Damage Area', description: 'Close-up of the specific damage or defect', icon: '🔍' },
        ],
    },
    [PRODUCT_CATEGORIES.FOOTWEAR]: {
        count: 3,
        angles: [
            { id: 'top', label: 'Top View', description: 'Capture the shoe from above showing the full top', icon: '👟' },
            { id: 'sole', label: 'Sole View', description: 'Show the bottom sole clearly', icon: '🦶' },
            { id: 'side', label: 'Side Profile', description: 'Side view showing the full shoe profile', icon: '📐' },
        ],
    },
    [PRODUCT_CATEGORIES.ACCESSORIES]: {
        count: 2,
        angles: [
            { id: 'front', label: 'Front Detail', description: 'Capture the main face of the accessory', icon: '⌚' },
            { id: 'scale', label: 'Scale Reference', description: 'Place next to a coin or ruler for scale', icon: '📏' },
        ],
    },
    [PRODUCT_CATEGORIES.FURNITURE]: {
        count: 4,
        angles: [
            { id: 'front', label: 'Front View', description: 'Full front view of the furniture piece', icon: '🪑' },
            { id: 'side', label: 'Side View', description: 'Capture from the side showing depth', icon: '📐' },
            { id: 'top', label: 'Top-Down View', description: 'Looking down at the top surface', icon: '⬇️' },
            { id: 'damage', label: 'Damage Close-up', description: 'Zoom into the damaged area', icon: '🔍' },
        ],
    },
};

export const RETURN_REASONS = [
    { id: 'defective', label: 'Product is Defective', icon: '🔧', description: 'Manufacturing defect or quality issue' },
    { id: 'wrong_item', label: 'Wrong Item Received', icon: '📦', description: 'Received a different product than ordered' },
    { id: 'not_as_described', label: 'Not as Described', icon: '📝', description: 'Product differs from listing description' },
    { id: 'size_fit', label: 'Size / Fit Issue', icon: '📏', description: 'Too large, too small, or wrong fit' },
    { id: 'changed_mind', label: 'Changed My Mind', icon: '💭', description: 'No longer want this product' },
    { id: 'damaged_shipping', label: 'Damaged in Shipping', icon: '🚚', description: 'Product arrived damaged from transit' },
    { id: 'missing_parts', label: 'Missing Parts', icon: '🧩', description: 'Accessories or parts are missing' },
];

export const MOCK_PRODUCTS = [
    {
        id: 'prod_001',
        name: 'Premium Cotton Crew Neck T-Shirt',
        category: PRODUCT_CATEGORIES.CLOTHING,
        price: 1299,
        image: '👕',
        color: 'Forest Green',
        size: 'L',
        sku: 'TSH-GRN-L-001',
        batchId: 'BATCH-2024-Q1-045',
    },
    {
        id: 'prod_002',
        name: 'Wireless Noise Cancelling Earbuds',
        category: PRODUCT_CATEGORIES.ELECTRONICS,
        price: 4999,
        image: '🎧',
        color: 'Midnight Black',
        size: null,
        sku: 'EAR-BLK-001',
        batchId: 'BATCH-2024-Q1-112',
    },
    {
        id: 'prod_003',
        name: 'Classic Leather Sneakers',
        category: PRODUCT_CATEGORIES.FOOTWEAR,
        price: 3499,
        image: '👟',
        color: 'White',
        size: 'UK 9',
        sku: 'SNK-WHT-9-003',
        batchId: 'BATCH-2024-Q1-079',
    },
    {
        id: 'prod_004',
        name: 'Minimalist Watch — Sapphire Edition',
        category: PRODUCT_CATEGORIES.ACCESSORIES,
        price: 7999,
        image: '⌚',
        color: 'Silver',
        size: null,
        sku: 'WCH-SLV-001',
        batchId: 'BATCH-2024-Q1-023',
    },
];

export const MOCK_ORDERS = [
    {
        id: 'ORD-2024-78432',
        email: 'rahul.sharma@email.com',
        customerName: 'Rahul Sharma',
        date: '2024-02-08',
        deliveryDate: '2024-02-11',
        status: 'delivered',
        items: [
            { ...MOCK_PRODUCTS[0], quantity: 2 },
            { ...MOCK_PRODUCTS[2], quantity: 1 },
        ],
        total: 6097,
        accountAge: 14, // months
        previousReturns: 0,
    },
    {
        id: 'ORD-2024-78501',
        email: 'priya.patel@email.com',
        customerName: 'Priya Patel',
        date: '2024-02-05',
        deliveryDate: '2024-02-08',
        status: 'delivered',
        items: [
            { ...MOCK_PRODUCTS[1], quantity: 1 },
            { ...MOCK_PRODUCTS[3], quantity: 1 },
        ],
        total: 12998,
        accountAge: 3,
        previousReturns: 4,
    },
];

export const EXCHANGE_SUGGESTIONS = {
    prod_001: [
        { id: 'exch_001', name: 'Premium Cotton Crew Neck T-Shirt', color: 'Navy Blue', size: 'L', price: 1299, image: '👕', match: 98 },
        { id: 'exch_002', name: 'Premium Cotton V-Neck T-Shirt', color: 'Forest Green', size: 'L', price: 1399, image: '👕', match: 92 },
        { id: 'exch_003', name: 'Premium Linen Blend T-Shirt', color: 'Sage', size: 'L', price: 1599, image: '👕', match: 85 },
    ],
    prod_002: [
        { id: 'exch_004', name: 'Wireless Noise Cancelling Earbuds', color: 'Arctic White', size: null, price: 4999, image: '🎧', match: 99 },
        { id: 'exch_005', name: 'Over-Ear Studio Headphones', color: 'Midnight Black', size: null, price: 6499, image: '🎧', match: 88 },
    ],
    prod_003: [
        { id: 'exch_006', name: 'Classic Leather Sneakers', color: 'White', size: 'UK 10', price: 3499, image: '👟', match: 99 },
        { id: 'exch_007', name: 'Classic Leather Sneakers', color: 'Off-White', size: 'UK 9', price: 3499, image: '👟', match: 95 },
        { id: 'exch_008', name: 'Sport Runner Mesh', color: 'White', size: 'UK 9', price: 2999, image: '👟', match: 78 },
    ],
    prod_004: [
        { id: 'exch_009', name: 'Minimalist Watch — Sapphire Edition', color: 'Rose Gold', size: null, price: 7999, image: '⌚', match: 98 },
        { id: 'exch_010', name: 'Chronograph Watch — Sport Edition', color: 'Silver', size: null, price: 8999, image: '⌚', match: 82 },
    ],
};

export const DAMAGE_ORIGIN_SIGNALS = {
    temporal: { label: 'Temporal Analysis', icon: '⏱️' },
    pattern: { label: 'Damage Pattern', icon: '🔍' },
    wear: { label: 'Wear Analysis', icon: '📸' },
    batch: { label: 'Batch Cross-Ref', icon: '🧾' },
    behavioral: { label: 'Behavioral Score', icon: '👤' },
    consistency: { label: 'Reason Consistency', icon: '📋' },
};

export const MOCK_DASHBOARD_RETURNS = [
    {
        id: 'RET-001',
        orderId: 'ORD-2024-78432',
        customer: 'Rahul Sharma',
        product: 'Premium Cotton Crew Neck T-Shirt',
        reason: 'Product is Defective',
        date: '2024-02-12',
        status: 'auto_approved',
        resolution: 'exchange',
        aiRiskScore: 12,
        damageOrigin: {
            verdict: 'manufacturing_defect',
            confidence: 87,
            signals: {
                temporal: { score: 92, status: 'pass', detail: 'Reported 1 day after delivery' },
                pattern: { score: 88, status: 'pass', detail: 'Stitching irregularity (systematic)' },
                wear: { score: 95, status: 'pass', detail: 'No signs of use detected' },
                batch: { score: 65, status: 'warn', detail: '2 other returns from same batch' },
                behavioral: { score: 98, status: 'pass', detail: 'First-time returner, 14mo account' },
                consistency: { score: 90, status: 'pass', detail: 'Reason matches photo evidence' },
            },
        },
        amount: 1299,
    },
    {
        id: 'RET-002',
        orderId: 'ORD-2024-78501',
        customer: 'Priya Patel',
        product: 'Wireless Noise Cancelling Earbuds',
        reason: 'Not as Described',
        date: '2024-02-13',
        status: 'flagged',
        resolution: 'pending',
        aiRiskScore: 68,
        damageOrigin: {
            verdict: 'uncertain',
            confidence: 52,
            signals: {
                temporal: { score: 45, status: 'warn', detail: 'Reported 5 days after delivery' },
                pattern: { score: 40, status: 'warn', detail: 'Scratch pattern inconsistent with defect' },
                wear: { score: 35, status: 'fail', detail: 'Fingerprints and usage marks detected' },
                batch: { score: 90, status: 'pass', detail: 'No other returns from this batch' },
                behavioral: { score: 25, status: 'fail', detail: '4 returns in 3 months (high freq)' },
                consistency: { score: 50, status: 'warn', detail: 'Reason partially matches evidence' },
            },
        },
        amount: 4999,
    },
    {
        id: 'RET-003',
        orderId: 'ORD-2024-78390',
        customer: 'Amit Kumar',
        product: 'Classic Leather Sneakers',
        reason: 'Size / Fit Issue',
        date: '2024-02-11',
        status: 'auto_approved',
        resolution: 'exchange',
        aiRiskScore: 5,
        damageOrigin: {
            verdict: 'not_applicable',
            confidence: 95,
            signals: {
                temporal: { score: 95, status: 'pass', detail: 'Reported same day as delivery' },
                pattern: { score: 0, status: 'pass', detail: 'N/A — Size issue, no damage' },
                wear: { score: 98, status: 'pass', detail: 'Unworn, tags attached' },
                batch: { score: 0, status: 'pass', detail: 'N/A' },
                behavioral: { score: 90, status: 'pass', detail: '1 return in 8 months' },
                consistency: { score: 95, status: 'pass', detail: 'Size reason, no damage photo needed' },
            },
        },
        amount: 3499,
    },
    {
        id: 'RET-004',
        orderId: 'ORD-2024-78455',
        customer: 'Sneha Reddy',
        product: 'Minimalist Watch — Sapphire Edition',
        reason: 'Damaged in Shipping',
        date: '2024-02-10',
        status: 'auto_approved',
        resolution: 'refund',
        aiRiskScore: 8,
        damageOrigin: {
            verdict: 'shipping_damage',
            confidence: 91,
            signals: {
                temporal: { score: 98, status: 'pass', detail: 'Reported on delivery day' },
                pattern: { score: 85, status: 'pass', detail: 'Impact damage consistent with transit' },
                wear: { score: 97, status: 'pass', detail: 'No usage indicators' },
                batch: { score: 80, status: 'pass', detail: 'Packaging complaint for this courier route' },
                behavioral: { score: 95, status: 'pass', detail: '0 returns in 20 months' },
                consistency: { score: 92, status: 'pass', detail: 'Shipping damage claim matches photos' },
            },
        },
        amount: 7999,
    },
    {
        id: 'RET-005',
        orderId: 'ORD-2024-78510',
        customer: 'Vikram Singh',
        product: 'Premium Cotton Crew Neck T-Shirt',
        reason: 'Changed My Mind',
        date: '2024-02-14',
        status: 'processing',
        resolution: 'store_credit',
        aiRiskScore: 22,
        damageOrigin: {
            verdict: 'not_applicable',
            confidence: 88,
            signals: {
                temporal: { score: 80, status: 'pass', detail: 'Reported 3 days after delivery' },
                pattern: { score: 0, status: 'pass', detail: 'N/A — No damage reported' },
                wear: { score: 70, status: 'pass', detail: 'Minimal handling marks only' },
                batch: { score: 0, status: 'pass', detail: 'N/A' },
                behavioral: { score: 75, status: 'pass', detail: '2 returns in 10 months' },
                consistency: { score: 85, status: 'pass', detail: 'Reason consistent with return type' },
            },
        },
        amount: 1299,
    },
];

export const DASHBOARD_ANALYTICS = {
    revenueSaved: 245000,
    revenueSavedTrend: 18.5,
    totalReturns: 142,
    returnRate: 4.2,
    returnRateTrend: -12,
    fraudBlocked: 23,
    fraudBlockedAmount: 89000,
    avgResolutionTime: '2.4 hrs',
    avgResolutionTimePrev: '48 hrs',
    csat: 4.7,
    csatTrend: 8,
    autoApprovalRate: 82,
    exchangeRate: 61,
    storeCreditRate: 24,
    refundRate: 15,
    resolutionBreakdown: [
        { label: 'Exchange', value: 61, color: 'var(--color-accent)' },
        { label: 'Store Credit', value: 24, color: 'var(--color-gold-400)' },
        { label: 'Refund', value: 15, color: 'var(--color-danger)' },
    ],
    monthlyTrend: [
        { month: 'Sep', returns: 180, saved: 180000 },
        { month: 'Oct', returns: 165, saved: 195000 },
        { month: 'Nov', returns: 155, saved: 210000 },
        { month: 'Dec', returns: 200, saved: 230000 },
        { month: 'Jan', returns: 150, saved: 240000 },
        { month: 'Feb', returns: 142, saved: 245000 },
    ],
};

export const POLICY_DEFAULTS = {
    autoApproveThreshold: 70,
    exchangeIncentivePercent: 10,
    fraudRiskSensitivity: 60,
    returnWindowDays: 15,
    maxReturnsPerMonth: 3,
    requirePhotos: true,
    categories: {
        clothing: { returnWindow: 15, exchangeIncentive: 10, requirePhotos: true },
        electronics: { returnWindow: 10, exchangeIncentive: 15, requirePhotos: true },
        footwear: { returnWindow: 15, exchangeIncentive: 10, requirePhotos: true },
        accessories: { returnWindow: 7, exchangeIncentive: 12, requirePhotos: true },
        furniture: { returnWindow: 7, exchangeIncentive: 20, requirePhotos: true },
    },
};
