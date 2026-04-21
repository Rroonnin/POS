// ============================================
// Mock Data — Simulated Supabase Database
// ============================================

import type {
  Tenant,
  Outlet,
  UserProfile,
  Category,
  Product,
  Order,
  Customer,
  Table,
  Employee,
  Subscription,
  TenantConfig,
  AppNotification,
} from '@/types';

// ─── Helpers ───

const daysAgo = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
};

// ─── Default Config ───

export const defaultTenantConfig: TenantConfig = {
  theme: {
    primary_color: '#6366f1',
    secondary_color: '#8b5cf6',
    logo_url: '',
    font: 'Inter',
  },
  business: {
    name: 'Warung Sejahtera',
    address: 'Jl. Merdeka No. 123, Jakarta',
    phone: '0812-3456-7890',
    email: 'hello@warungsejahtera.id',
    npwp: '09.876.543.2-123.000',
    timezone: 'Asia/Jakarta',
    currency: 'IDR',
    operating_hours: {
      monday: { open: '08:00', close: '22:00', closed: false },
      tuesday: { open: '08:00', close: '22:00', closed: false },
      wednesday: { open: '08:00', close: '22:00', closed: false },
      thursday: { open: '08:00', close: '22:00', closed: false },
      friday: { open: '08:00', close: '22:00', closed: false },
      saturday: { open: '08:00', close: '22:00', closed: false },
      sunday: { open: '09:00', close: '21:00', closed: false },
    },
  },
  pos: {
    default_tax_percent: 11,
    service_charge_percent: 0,
    receipt_header: '** WARUNG SEJAHTERA **',
    receipt_footer: 'Terima kasih telah berbelanja!\nInstagram: @warungsejahtera',
    enable_table_management: true,
    enable_kitchen_display: false,
    enable_customer_display: false,
    quick_items: [],
  },
  features: {
    inventory: true,
    loyalty_points: true,
    multi_outlet: true,
    online_ordering: false,
    reservations: false,
    kds: false,
  },
  payment_methods: {
    cash: true,
    qris: true,
    debit_card: true,
    credit_card: false,
    ewallet: true,
    midtrans_enabled: false,
    xendit_enabled: false,
  },
  printer: {
    default_printer_id: 'printer-001',
    paper_size: '80mm',
    auto_print_receipt: true,
    auto_print_kitchen: false,
    copies: 1,
  },
  loyalty: {
    points_per_rupiah: 1,
    rupiah_per_point: 100,
    minimum_redeem: 1000,
  },
};

// ─── Tenants ───

export const mockTenants: Tenant[] = [
  {
    id: 'tenant-1',
    name: 'Warung Sejahtera',
    subdomain: 'warungsejahtera',
    owner_id: 'user-2',
    config: defaultTenantConfig,
    subscription_plan: 'pro',
    subscription_status: 'active',
    subscription_expires_at: daysAgo(-30),
    is_active: true,
    created_at: daysAgo(90),
  },
  {
    id: 'tenant-2',
    name: 'Kedai Kopi Nusantara',
    subdomain: 'kedinu',
    owner_id: 'user-5',
    config: { ...defaultTenantConfig, business: { ...defaultTenantConfig.business, name: 'Kedai Kopi Nusantara' } },
    subscription_plan: 'basic',
    subscription_status: 'active',
    subscription_expires_at: daysAgo(-15),
    is_active: true,
    created_at: daysAgo(45),
  },
  {
    id: 'tenant-3',
    name: 'Bakso Pak Kumis',
    subdomain: 'baksopakkumis',
    owner_id: 'user-6',
    config: { ...defaultTenantConfig, business: { ...defaultTenantConfig.business, name: 'Bakso Pak Kumis' } },
    subscription_plan: 'trial',
    subscription_status: 'trial',
    subscription_expires_at: daysAgo(-10),
    is_active: true,
    created_at: daysAgo(5),
  },
];

// ─── Outlets ───

export const mockOutlets: Outlet[] = [
  {
    id: 'outlet-1',
    tenant_id: 'tenant-1',
    name: 'Cabang Utama',
    address: 'Jl. Merdeka No. 123, Jakarta Pusat',
    phone: '021-1234567',
    is_active: true,
    config: {},
  },
  {
    id: 'outlet-2',
    tenant_id: 'tenant-1',
    name: 'Cabang Kelapa Gading',
    address: 'Jl. Boulevard Raya No. 45, Jakarta Utara',
    phone: '021-7654321',
    is_active: true,
    config: {},
  },
  {
    id: 'outlet-3',
    tenant_id: 'tenant-2',
    name: 'Outlet Pusat',
    address: 'Jl. Sudirman No. 88, Jakarta Selatan',
    phone: '021-9876543',
    is_active: true,
    config: {},
  },
];

// ─── Users ───

export const mockUsers: UserProfile[] = [
  {
    id: 'user-1',
    tenant_id: '',
    outlet_id: null,
    name: 'Super Admin',
    email: 'superadmin@kassapos.id',
    role: 'super_admin',
    pin: null,
    avatar_url: null,
    is_active: true,
    created_at: daysAgo(100),
  },
  {
    id: 'user-2',
    tenant_id: 'tenant-1',
    outlet_id: 'outlet-1',
    name: 'Budi Santoso',
    email: 'budi@warungsejahtera.id',
    role: 'tenant_admin',
    pin: null,
    avatar_url: null,
    is_active: true,
    created_at: daysAgo(90),
  },
  {
    id: 'user-3',
    tenant_id: 'tenant-1',
    outlet_id: 'outlet-1',
    name: 'Siti Aminah',
    email: 'siti@warungsejahtera.id',
    role: 'manager',
    pin: null,
    avatar_url: null,
    is_active: true,
    created_at: daysAgo(80),
  },
  {
    id: 'user-4',
    tenant_id: 'tenant-1',
    outlet_id: 'outlet-1',
    name: 'Agus Wijaya',
    email: 'agus@warungsejahtera.id',
    role: 'cashier',
    pin: '123456',
    avatar_url: null,
    is_active: true,
    created_at: daysAgo(60),
  },
  {
    id: 'user-5',
    tenant_id: 'tenant-2',
    outlet_id: 'outlet-3',
    name: 'Dewi Lestari',
    email: 'dewi@kedinu.id',
    role: 'tenant_admin',
    pin: null,
    avatar_url: null,
    is_active: true,
    created_at: daysAgo(45),
  },
  {
    id: 'user-6',
    tenant_id: 'tenant-3',
    outlet_id: null,
    name: 'Pak Kumis',
    email: 'owner@baksopakkumis.id',
    role: 'tenant_admin',
    pin: null,
    avatar_url: null,
    is_active: true,
    created_at: daysAgo(5),
  },
];

// ─── Categories ───

export const mockCategories: Category[] = [
  { id: 'cat-1', tenant_id: 'tenant-1', name: 'Makanan Utama', icon: 'UtensilsCrossed', color: '#ef4444', sort_order: 1, is_active: true },
  { id: 'cat-2', tenant_id: 'tenant-1', name: 'Minuman', icon: 'Coffee', color: '#3b82f6', sort_order: 2, is_active: true },
  { id: 'cat-3', tenant_id: 'tenant-1', name: 'Snack', icon: 'Cookie', color: '#f59e0b', sort_order: 3, is_active: true },
  { id: 'cat-4', tenant_id: 'tenant-1', name: 'Dessert', icon: 'IceCreamCone', color: '#ec4899', sort_order: 4, is_active: true },
  { id: 'cat-5', tenant_id: 'tenant-1', name: 'Paket Hemat', icon: 'Package', color: '#10b981', sort_order: 5, is_active: true },
  { id: 'cat-6', tenant_id: 'tenant-2', name: 'Kopi', icon: 'Coffee', color: '#8b5cf6', sort_order: 1, is_active: true },
  { id: 'cat-7', tenant_id: 'tenant-2', name: 'Teh', icon: 'CupSoda', color: '#10b981', sort_order: 2, is_active: true },
  { id: 'cat-8', tenant_id: 'tenant-2', name: 'Makanan Ringan', icon: 'Cookie', color: '#f97316', sort_order: 3, is_active: true },
];

// ─── Products ───

export const mockProducts: Product[] = [
  {
    id: 'prod-1', tenant_id: 'tenant-1', category_id: 'cat-1', name: 'Nasi Goreng Spesial', description: 'Nasi goreng dengan ayam, telur, dan sayuran',
    sku: 'NGS-001', barcode: '899001', price: 35000, cost_price: 15000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 50, low_stock_threshold: 10,
    modifiers: [
      { id: 'mod-1', name: 'Level Pedas', required: true, multi_select: false, options: [
        { id: 'opt-1', name: 'Tidak Pedas', price_adjustment: 0 },
        { id: 'opt-2', name: 'Sedang', price_adjustment: 0 },
        { id: 'opt-3', name: 'Pedas', price_adjustment: 2000 },
        { id: 'opt-4', name: 'Extra Pedas', price_adjustment: 3000 },
      ]},
      { id: 'mod-2', name: 'Topping', required: false, multi_select: true, options: [
        { id: 'opt-5', name: 'Telur Mata Sapi', price_adjustment: 5000 },
        { id: 'opt-6', name: 'Kerupuk', price_adjustment: 3000 },
        { id: 'opt-7', name: 'Sosis', price_adjustment: 7000 },
      ]},
    ],
    custom_fields: {},
  },
  {
    id: 'prod-2', tenant_id: 'tenant-1', category_id: 'cat-1', name: 'Mie Goreng Seafood', description: 'Mie goreng dengan udang, cumi, dan sayuran',
    sku: 'MGS-001', barcode: '899002', price: 42000, cost_price: 18000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 35, low_stock_threshold: 8,
    modifiers: [], custom_fields: {},
  },
  {
    id: 'prod-3', tenant_id: 'tenant-1', category_id: 'cat-1', name: 'Ayam Penyet', description: 'Ayam goreng dengan sambal penyet dan lalapan',
    sku: 'AP-001', barcode: '899003', price: 38000, cost_price: 16000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 25, low_stock_threshold: 5,
    modifiers: [
      { id: 'mod-3', name: 'Sambal', required: true, multi_select: false, options: [
        { id: 'opt-8', name: 'Sambal Terasi', price_adjustment: 0 },
        { id: 'opt-9', name: 'Sambal Ijo', price_adjustment: 0 },
        { id: 'opt-10', name: 'Sambal Matah', price_adjustment: 2000 },
      ]},
    ],
    custom_fields: {},
  },
  {
    id: 'prod-4', tenant_id: 'tenant-1', category_id: 'cat-1', name: 'Sate Ayam (10 tusuk)', description: 'Sate ayam dengan bumbu kacang',
    sku: 'SA-001', barcode: '899004', price: 30000, cost_price: 12000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 40, low_stock_threshold: 10,
    modifiers: [], custom_fields: {},
  },
  {
    id: 'prod-5', tenant_id: 'tenant-1', category_id: 'cat-1', name: 'Soto Ayam', description: 'Soto ayam dengan nasi, telur, dan kerupuk',
    sku: 'SOA-001', barcode: '899005', price: 28000, cost_price: 11000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 30, low_stock_threshold: 8,
    modifiers: [], custom_fields: {},
  },
  {
    id: 'prod-6', tenant_id: 'tenant-1', category_id: 'cat-2', name: 'Es Teh Manis', description: 'Teh manis dingin',
    sku: 'ETM-001', barcode: '899006', price: 8000, cost_price: 2000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 100, low_stock_threshold: 20,
    modifiers: [], custom_fields: {},
  },
  {
    id: 'prod-7', tenant_id: 'tenant-1', category_id: 'cat-2', name: 'Es Jeruk', description: 'Jeruk peras dingin',
    sku: 'EJ-001', barcode: '899007', price: 12000, cost_price: 4000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 80, low_stock_threshold: 15,
    modifiers: [], custom_fields: {},
  },
  {
    id: 'prod-8', tenant_id: 'tenant-1', category_id: 'cat-2', name: 'Kopi Tubruk', description: 'Kopi tubruk tradisional',
    sku: 'KT-001', barcode: '899008', price: 15000, cost_price: 5000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 60, low_stock_threshold: 12,
    modifiers: [
      { id: 'mod-4', name: 'Suhu', required: true, multi_select: false, options: [
        { id: 'opt-11', name: 'Panas', price_adjustment: 0 },
        { id: 'opt-12', name: 'Dingin', price_adjustment: 2000 },
      ]},
    ],
    custom_fields: {},
  },
  {
    id: 'prod-9', tenant_id: 'tenant-1', category_id: 'cat-2', name: 'Jus Alpukat', description: 'Jus alpukat dengan susu dan coklat',
    sku: 'JA-001', barcode: '899009', price: 22000, cost_price: 10000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 20, low_stock_threshold: 5,
    modifiers: [], custom_fields: {},
  },
  {
    id: 'prod-10', tenant_id: 'tenant-1', category_id: 'cat-2', name: 'Lemon Tea', description: 'Teh lemon segar',
    sku: 'LT-001', barcode: '899010', price: 14000, cost_price: 4500, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 45, low_stock_threshold: 10,
    modifiers: [], custom_fields: {},
  },
  {
    id: 'prod-11', tenant_id: 'tenant-1', category_id: 'cat-3', name: 'Kentang Goreng', description: 'Kentang goreng crispy',
    sku: 'KG-001', barcode: '899011', price: 18000, cost_price: 7000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 40, low_stock_threshold: 10,
    modifiers: [], custom_fields: {},
  },
  {
    id: 'prod-12', tenant_id: 'tenant-1', category_id: 'cat-3', name: 'Pisang Goreng', description: 'Pisang goreng crispy (3 pcs)',
    sku: 'PG-001', barcode: '899012', price: 15000, cost_price: 5000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 35, low_stock_threshold: 8,
    modifiers: [], custom_fields: {},
  },
  {
    id: 'prod-13', tenant_id: 'tenant-1', category_id: 'cat-4', name: 'Es Krim Coklat', description: 'Es krim coklat (2 scoop)',
    sku: 'EKC-001', barcode: '899013', price: 20000, cost_price: 8000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 25, low_stock_threshold: 5,
    modifiers: [], custom_fields: {},
  },
  {
    id: 'prod-14', tenant_id: 'tenant-1', category_id: 'cat-4', name: 'Puding Caramel', description: 'Puding susu dengan saus caramel',
    sku: 'PC-001', barcode: '899014', price: 18000, cost_price: 6000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 18, low_stock_threshold: 5,
    modifiers: [], custom_fields: {},
  },
  {
    id: 'prod-15', tenant_id: 'tenant-1', category_id: 'cat-5', name: 'Paket Nasi Goreng + Es Teh', description: 'Nasi goreng spesial + es teh manis',
    sku: 'PKG-001', barcode: '899015', price: 40000, cost_price: 17000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 30, low_stock_threshold: 8,
    modifiers: [], custom_fields: {},
  },
  {
    id: 'prod-16', tenant_id: 'tenant-1', category_id: 'cat-5', name: 'Paket Ayam Penyet + Jeruk', description: 'Ayam penyet + es jeruk',
    sku: 'PKG-002', barcode: '899016', price: 47000, cost_price: 20000, image_url: null,
    is_active: true, track_inventory: true, stock_quantity: 22, low_stock_threshold: 5,
    modifiers: [], custom_fields: {},
  },
];

// ─── Orders (generate 50 realistic orders) ───

const generateOrders = (): Order[] => {
  const orders: Order[] = [];
  const customers = ['Andi', 'Budi', 'Citra', 'Dewi', 'Eko', 'Fani', 'Gilang', 'Hani', 'Irfan', 'Joko'];
  const paymentMethods: Array<'cash' | 'qris' | 'debit_card' | 'ewallet'> = ['cash', 'qris', 'debit_card', 'ewallet'];

  for (let i = 0; i < 50; i++) {
    const daysBack = Math.floor(Math.random() * 14);
    const hoursBack = Math.floor(Math.random() * 24);
    const date = new Date();
    date.setDate(date.getDate() - daysBack);
    date.setHours(date.getHours() - hoursBack);

    const itemCount = Math.floor(Math.random() * 4) + 1;
    const items = [];
    let subtotal = 0;

    for (let j = 0; j < itemCount; j++) {
      const product = mockProducts[Math.floor(Math.random() * mockProducts.length)];
      const qty = Math.floor(Math.random() * 2) + 1;
      const itemSubtotal = product.price * qty;
      subtotal += itemSubtotal;
      items.push({
        id: `oi-${i}-${j}`,
        product_id: product.id,
        product_name: product.name,
        quantity: qty,
        unit_price: product.price,
        modifiers: [],
        notes: null,
        subtotal: itemSubtotal,
      });
    }

    const taxRate = 0.11;
    const taxAmount = Math.round(subtotal * taxRate);
    const total = subtotal + taxAmount;

    orders.push({
      id: `order-${i + 1}`,
      tenant_id: 'tenant-1',
      outlet_id: 'outlet-1',
      order_number: `INV-${String(1000 + i).padStart(4, '0')}`,
      status: Math.random() > 0.05 ? 'paid' : 'voided',
      type: ['dine_in', 'take_away', 'delivery'][Math.floor(Math.random() * 3)] as Order['type'],
      table_number: Math.random() > 0.5 ? String(Math.floor(Math.random() * 20) + 1) : null,
      customer_name: Math.random() > 0.3 ? customers[Math.floor(Math.random() * customers.length)] : null,
      customer_id: null,
      items,
      subtotal,
      tax_amount: taxAmount,
      service_charge: 0,
      discount_amount: 0,
      total_amount: total,
      payment_method: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      payment_status: 'paid',
      amount_received: total,
      change_due: 0,
      cashier_id: 'user-4',
      cashier_name: 'Agus Wijaya',
      notes: null,
      void_reason: null,
      created_at: date.toISOString(),
      paid_at: date.toISOString(),
    });
  }

  return orders.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
};

export const mockOrders: Order[] = generateOrders();

// ─── Customers ───

export const mockCustomers: Customer[] = [
  { id: 'cust-1', tenant_id: 'tenant-1', name: 'Andi Wijaya', phone: '0812-1111-2222', email: 'andi@email.com', loyalty_points: 1250, total_spent: 1250000, visit_count: 15, last_visit: daysAgo(2), created_at: daysAgo(60) },
  { id: 'cust-2', tenant_id: 'tenant-1', name: 'Budi Santoso', phone: '0813-2222-3333', email: 'budi@email.com', loyalty_points: 890, total_spent: 890000, visit_count: 12, last_visit: daysAgo(5), created_at: daysAgo(55) },
  { id: 'cust-3', tenant_id: 'tenant-1', name: 'Citra Lestari', phone: '0814-3333-4444', email: 'citra@email.com', loyalty_points: 2100, total_spent: 2100000, visit_count: 25, last_visit: daysAgo(1), created_at: daysAgo(70) },
  { id: 'cust-4', tenant_id: 'tenant-1', name: 'Dewi Kusuma', phone: '0815-4444-5555', email: null, loyalty_points: 450, total_spent: 450000, visit_count: 8, last_visit: daysAgo(7), created_at: daysAgo(40) },
  { id: 'cust-5', tenant_id: 'tenant-1', name: 'Eko Prasetyo', phone: '0816-5555-6666', email: 'eko@email.com', loyalty_points: 670, total_spent: 670000, visit_count: 10, last_visit: daysAgo(3), created_at: daysAgo(50) },
  { id: 'cust-6', tenant_id: 'tenant-1', name: 'Fani Rahmawati', phone: '0817-6666-7777', email: null, loyalty_points: 320, total_spent: 320000, visit_count: 6, last_visit: daysAgo(10), created_at: daysAgo(35) },
  { id: 'cust-7', tenant_id: 'tenant-1', name: 'Gilang Ramadhan', phone: '0818-7777-8888', email: 'gilang@email.com', loyalty_points: 1500, total_spent: 1500000, visit_count: 18, last_visit: daysAgo(1), created_at: daysAgo(65) },
  { id: 'cust-8', tenant_id: 'tenant-1', name: 'Hani Susanti', phone: '0819-8888-9999', email: null, loyalty_points: 780, total_spent: 780000, visit_count: 11, last_visit: daysAgo(4), created_at: daysAgo(48) },
  { id: 'cust-9', tenant_id: 'tenant-1', name: 'Irfan Maulana', phone: '0821-9999-0000', email: 'irfan@email.com', loyalty_points: 2340, total_spent: 2340000, visit_count: 30, last_visit: daysAgo(0), created_at: daysAgo(80) },
  { id: 'cust-10', tenant_id: 'tenant-1', name: 'Joko Widodo', phone: '0822-0000-1111', email: null, loyalty_points: 180, total_spent: 180000, visit_count: 4, last_visit: daysAgo(12), created_at: daysAgo(25) },
];

// ─── Tables ───

export const mockTables: Table[] = [
  { id: 'table-1', tenant_id: 'tenant-1', number: '01', capacity: 2, section: 'Indoor', status: 'available', current_order_id: null, is_active: true },
  { id: 'table-2', tenant_id: 'tenant-1', number: '02', capacity: 2, section: 'Indoor', status: 'occupied', current_order_id: 'order-1', is_active: true },
  { id: 'table-3', tenant_id: 'tenant-1', number: '03', capacity: 4, section: 'Indoor', status: 'available', current_order_id: null, is_active: true },
  { id: 'table-4', tenant_id: 'tenant-1', number: '04', capacity: 4, section: 'Indoor', status: 'occupied', current_order_id: 'order-2', is_active: true },
  { id: 'table-5', tenant_id: 'tenant-1', number: '05', capacity: 6, section: 'Indoor', status: 'available', current_order_id: null, is_active: true },
  { id: 'table-6', tenant_id: 'tenant-1', number: '06', capacity: 2, section: 'Outdoor', status: 'reserved', current_order_id: null, is_active: true },
  { id: 'table-7', tenant_id: 'tenant-1', number: '07', capacity: 4, section: 'Outdoor', status: 'available', current_order_id: null, is_active: true },
  { id: 'table-8', tenant_id: 'tenant-1', number: '08', capacity: 8, section: 'VIP', status: 'occupied', current_order_id: 'order-3', is_active: true },
];

// ─── Employees ───

export const mockEmployees: Employee[] = [
  { id: 'emp-1', tenant_id: 'tenant-1', outlet_id: 'outlet-1', name: 'Budi Santoso', role: 'tenant_admin', pin: null, avatar_url: null, is_active: true },
  { id: 'emp-2', tenant_id: 'tenant-1', outlet_id: 'outlet-1', name: 'Siti Aminah', role: 'manager', pin: null, avatar_url: null, is_active: true },
  { id: 'emp-3', tenant_id: 'tenant-1', outlet_id: 'outlet-1', name: 'Agus Wijaya', role: 'cashier', pin: '123456', avatar_url: null, is_active: true },
  { id: 'emp-4', tenant_id: 'tenant-1', outlet_id: 'outlet-1', name: 'Rina Susanti', role: 'cashier', pin: '654321', avatar_url: null, is_active: true },
  { id: 'emp-5', tenant_id: 'tenant-1', outlet_id: 'outlet-2', name: 'Dedi Kurniawan', role: 'manager', pin: null, avatar_url: null, is_active: true },
  { id: 'emp-6', tenant_id: 'tenant-1', outlet_id: 'outlet-2', name: 'Maya Anggraini', role: 'cashier', pin: '111111', avatar_url: null, is_active: true },
];

// ─── Subscriptions ───

export const mockSubscriptions: Subscription[] = [
  { id: 'sub-1', tenant_id: 'tenant-1', plan: 'pro', status: 'active', price: 199000, started_at: daysAgo(30), expires_at: daysAgo(-30), payment_reference: 'PAY-001' },
  { id: 'sub-2', tenant_id: 'tenant-2', plan: 'basic', status: 'active', price: 99000, started_at: daysAgo(15), expires_at: daysAgo(-15), payment_reference: 'PAY-002' },
  { id: 'sub-3', tenant_id: 'tenant-3', plan: 'trial', status: 'trial', price: 0, started_at: daysAgo(5), expires_at: daysAgo(9), payment_reference: null },
];

// ─── Notifications ───

export const mockNotifications: AppNotification[] = [
  { id: 'notif-1', title: 'Stok Rendah', message: 'Nasi Goreng Spesial tersisa 5 unit', type: 'warning', read: false, created_at: daysAgo(0) },
  { id: 'notif-2', title: 'Transaksi Baru', message: 'Order #INV-1045 sebesar Rp 87.000', type: 'info', read: false, created_at: daysAgo(0) },
  { id: 'notif-3', title: 'Sinkronisasi Selesai', message: '12 transaksi berhasil di-sync', type: 'success', read: true, created_at: daysAgo(1) },
  { id: 'notif-4', title: 'Pembayaran Berhasil', message: 'Pembayaran langganan Pro berhasil', type: 'success', read: true, created_at: daysAgo(2) },
  { id: 'notif-5', title: 'Karyawan Baru', message: 'Maya Anggraini telah ditambahkan', type: 'info', read: true, created_at: daysAgo(3) },
];
