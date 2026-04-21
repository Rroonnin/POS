// ============================================
// Mock API — Simulated Supabase Backend
// ============================================

import type {
  AuthSession,
  LoginCredentials,
  PinCredentials,
  Product,
  Category,
  Order,
  Customer,
  Table,
  Employee,
  Tenant,
  Subscription,
  PaginatedResponse,
  PaginationParams,
  TenantConfig,
  AppNotification,
  DailySalesReport,
  ProductReport,
  CashierReport,
  InventoryReport,
} from '@/types';
import {
  mockTenants,
  mockOutlets,
  mockUsers,
  mockCategories,
  mockProducts,
  mockOrders,
  mockCustomers,
  mockTables,
  mockEmployees,
  mockSubscriptions,
  mockNotifications,
  defaultTenantConfig,
} from './mockData';

// ─── Simulated Network Latency ───
const delay = (ms: number = 300) => new Promise((r) => setTimeout(r, ms + Math.random() * 300));

// ─── Session State ───
let currentSession: AuthSession | null = null;

// ─── Auth API ───

export const mockAuth = {
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    await delay(500);
    const user = mockUsers.find((u) => u.email === credentials.email);
    if (!user) throw new Error('Email atau password salah');

    const tenant = user.tenant_id ? mockTenants.find((t) => t.id === user.tenant_id) || mockTenants[0] : mockTenants[0];
    const outlet = user.outlet_id ? mockOutlets.find((o) => o.id === user.outlet_id) || null : null;

    currentSession = {
      user,
      tenant,
      outlet,
      access_token: `mock-token-${randomId()}`,
    };

    return currentSession;
  },

  async pinLogin(creds: PinCredentials): Promise<AuthSession> {
    await delay(400);
    const user = mockUsers.find((u) => u.tenant_id === creds.tenant_id && u.pin === creds.pin && u.role === 'cashier');
    if (!user) throw new Error('PIN tidak valid');

    const tenant = mockTenants.find((t) => t.id === user.tenant_id) || mockTenants[0];
    const outlet = user.outlet_id ? mockOutlets.find((o) => o.id === user.outlet_id) || null : null;

    currentSession = {
      user,
      tenant,
      outlet,
      access_token: `mock-token-${randomId()}`,
    };

    return currentSession;
  },

  async logout(): Promise<void> {
    await delay(200);
    currentSession = null;
  },

  async getSession(): Promise<AuthSession | null> {
    await delay(200);
    return currentSession;
  },
};

// ─── Products API ───

export const mockProductsApi = {
  async list(tenantId: string, filters?: { category_id?: string; search?: string; status?: string }): Promise<Product[]> {
    await delay(300);
    let data = mockProducts.filter((p) => p.tenant_id === tenantId);
    if (filters?.category_id) data = data.filter((p) => p.category_id === filters.category_id);
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      data = data.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.barcode.includes(q));
    }
    if (filters?.status === 'active') data = data.filter((p) => p.is_active);
    if (filters?.status === 'inactive') data = data.filter((p) => !p.is_active);
    return data;
  },

  async getById(id: string): Promise<Product | null> {
    await delay(200);
    return mockProducts.find((p) => p.id === id) || null;
  },

  async create(data: Omit<Product, 'id'>): Promise<Product> {
    await delay(400);
    const product: Product = { ...data, id: `prod-${randomId()}` };
    mockProducts.push(product);
    return product;
  },

  async update(id: string, data: Partial<Product>): Promise<Product> {
    await delay(300);
    const idx = mockProducts.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error('Produk tidak ditemukan');
    mockProducts[idx] = { ...mockProducts[idx], ...data };
    return mockProducts[idx];
  },

  async delete(id: string): Promise<void> {
    await delay(300);
    const idx = mockProducts.findIndex((p) => p.id === id);
    if (idx !== -1) mockProducts.splice(idx, 1);
  },
};

// ─── Categories API ───

export const mockCategoriesApi = {
  async list(tenantId: string): Promise<Category[]> {
    await delay(200);
    return mockCategories.filter((c) => c.tenant_id === tenantId).sort((a, b) => a.sort_order - b.sort_order);
  },

  async create(data: Omit<Category, 'id'>): Promise<Category> {
    await delay(300);
    const category: Category = { ...data, id: `cat-${randomId()}` };
    mockCategories.push(category);
    return category;
  },

  async update(id: string, data: Partial<Category>): Promise<Category> {
    await delay(300);
    const idx = mockCategories.findIndex((c) => c.id === id);
    if (idx === -1) throw new Error('Kategori tidak ditemukan');
    mockCategories[idx] = { ...mockCategories[idx], ...data };
    return mockCategories[idx];
  },

  async reorder(tenantId: string, orderedIds: string[]): Promise<void> {
    await delay(300);
    orderedIds.forEach((id, index) => {
      const cat = mockCategories.find((c) => c.id === id && c.tenant_id === tenantId);
      if (cat) cat.sort_order = index + 1;
    });
  },

  async delete(id: string): Promise<void> {
    await delay(200);
    const idx = mockCategories.findIndex((c) => c.id === id);
    if (idx !== -1) mockCategories.splice(idx, 1);
  },
};

// ─── Orders API ───

export const mockOrdersApi = {
  async list(tenantId: string, params?: PaginationParams & { status?: string; date_from?: string; date_to?: string }): Promise<PaginatedResponse<Order>> {
    await delay(300);
    let data = [...mockOrders].filter((o) => o.tenant_id === tenantId);

    if (params?.status) data = data.filter((o) => o.status === params.status);
    if (params?.date_from) data = data.filter((o) => o.created_at >= params.date_from!);
    if (params?.date_to) data = data.filter((o) => o.created_at <= params.date_to!);
    if (params?.search) {
      const q = params.search.toLowerCase();
      data = data.filter((o) => o.order_number.toLowerCase().includes(q) || (o.customer_name?.toLowerCase().includes(q)));
    }

    const total = data.length;
    const page = params?.page || 1;
    const limit = params?.limit || 20;
    const start = (page - 1) * limit;
    data = data.slice(start, start + limit);

    return { data, total, page, limit, total_pages: Math.ceil(total / limit) };
  },

  async getById(id: string): Promise<Order | null> {
    await delay(200);
    return mockOrders.find((o) => o.id === id) || null;
  },

  async create(data: Omit<Order, 'id' | 'created_at'>): Promise<Order> {
    await delay(400);
    const order: Order = {
      ...data,
      id: `order-${randomId()}`,
      created_at: new Date().toISOString(),
    };
    mockOrders.unshift(order);
    return order;
  },

  async updateStatus(id: string, status: string): Promise<Order> {
    await delay(200);
    const idx = mockOrders.findIndex((o) => o.id === id);
    if (idx === -1) throw new Error('Order tidak ditemukan');
    mockOrders[idx] = { ...mockOrders[idx], status: status as Order['status'] };
    return mockOrders[idx];
  },

  async voidOrder(id: string, reason: string): Promise<Order> {
    await delay(300);
    const idx = mockOrders.findIndex((o) => o.id === id);
    if (idx === -1) throw new Error('Order tidak ditemukan');
    mockOrders[idx] = { ...mockOrders[idx], status: 'voided', void_reason: reason };
    return mockOrders[idx];
  },
};

// ─── Customers API ───

export const mockCustomersApi = {
  async list(tenantId: string, params?: PaginationParams): Promise<PaginatedResponse<Customer>> {
    await delay(300);
    let data = [...mockCustomers].filter((c) => c.tenant_id === tenantId);

    if (params?.search) {
      const q = params.search.toLowerCase();
      data = data.filter((c) => c.name.toLowerCase().includes(q) || c.phone?.includes(q));
    }

    const total = data.length;
    const page = params?.page || 1;
    const limit = params?.limit || 20;
    const start = (page - 1) * limit;
    data = data.slice(start, start + limit);

    return { data, total, page, limit, total_pages: Math.ceil(total / limit) };
  },

  async create(data: Omit<Customer, 'id' | 'created_at'>): Promise<Customer> {
    await delay(300);
    const customer: Customer = { ...data, id: `cust-${randomId()}`, created_at: new Date().toISOString() };
    mockCustomers.push(customer);
    return customer;
  },

  async update(id: string, data: Partial<Customer>): Promise<Customer> {
    await delay(300);
    const idx = mockCustomers.findIndex((c) => c.id === id);
    if (idx === -1) throw new Error('Pelanggan tidak ditemukan');
    mockCustomers[idx] = { ...mockCustomers[idx], ...data };
    return mockCustomers[idx];
  },
};

// ─── Tables API ───

export const mockTablesApi = {
  async list(tenantId: string): Promise<Table[]> {
    await delay(200);
    return mockTables.filter((t) => t.tenant_id === tenantId);
  },

  async create(data: Omit<Table, 'id'>): Promise<Table> {
    await delay(300);
    const table: Table = { ...data, id: `table-${randomId()}` };
    mockTables.push(table);
    return table;
  },

  async update(id: string, data: Partial<Table>): Promise<Table> {
    await delay(200);
    const idx = mockTables.findIndex((t) => t.id === id);
    if (idx === -1) throw new Error('Meja tidak ditemukan');
    mockTables[idx] = { ...mockTables[idx], ...data };
    return mockTables[idx];
  },

  async delete(id: string): Promise<void> {
    await delay(200);
    const idx = mockTables.findIndex((t) => t.id === id);
    if (idx !== -1) mockTables.splice(idx, 1);
  },
};

// ─── Employees API ───

export const mockEmployeesApi = {
  async list(tenantId: string): Promise<Employee[]> {
    await delay(200);
    return mockEmployees.filter((e) => e.tenant_id === tenantId);
  },

  async create(data: Omit<Employee, 'id'>): Promise<Employee> {
    await delay(300);
    const employee: Employee = { ...data, id: `emp-${randomId()}` };
    mockEmployees.push(employee);
    return employee;
  },

  async update(id: string, data: Partial<Employee>): Promise<Employee> {
    await delay(200);
    const idx = mockEmployees.findIndex((e) => e.id === id);
    if (idx === -1) throw new Error('Karyawan tidak ditemukan');
    mockEmployees[idx] = { ...mockEmployees[idx], ...data };
    return mockEmployees[idx];
  },

  async delete(id: string): Promise<void> {
    await delay(200);
    const idx = mockEmployees.findIndex((e) => e.id === id);
    if (idx !== -1) mockEmployees.splice(idx, 1);
  },
};

// ─── Tenant / Settings API ───

export const mockTenantApi = {
  async getConfig(tenantId: string): Promise<TenantConfig> {
    await delay(200);
    const tenant = mockTenants.find((t) => t.id === tenantId);
    return tenant?.config || defaultTenantConfig;
  },

  async updateConfig(tenantId: string, config: Partial<TenantConfig>): Promise<TenantConfig> {
    await delay(300);
    const tenant = mockTenants.find((t) => t.id === tenantId);
    if (!tenant) throw new Error('Tenant tidak ditemukan');
    tenant.config = { ...tenant.config, ...config };
    return tenant.config;
  },

  async getTenant(tenantId: string): Promise<Tenant | null> {
    await delay(200);
    return mockTenants.find((t) => t.id === tenantId) || null;
  },
};

// ─── Admin API ───

export const mockAdminApi = {
  async listTenants(): Promise<Tenant[]> {
    await delay(300);
    return [...mockTenants];
  },

  async getTenantDetail(id: string): Promise<Tenant | null> {
    await delay(200);
    return mockTenants.find((t) => t.id === id) || null;
  },

  async updateTenant(id: string, data: Partial<Tenant>): Promise<Tenant> {
    await delay(300);
    const idx = mockTenants.findIndex((t) => t.id === id);
    if (idx === -1) throw new Error('Tenant tidak ditemukan');
    mockTenants[idx] = { ...mockTenants[idx], ...data };
    return mockTenants[idx];
  },

  async listSubscriptions(): Promise<Subscription[]> {
    await delay(200);
    return [...mockSubscriptions];
  },

  async getAnalytics(): Promise<{
    total_tenants: number;
    active_trials: number;
    paid_subscriptions: number;
    mrr: number;
    tenant_growth: { month: string; count: number }[];
    revenue_by_plan: { plan: string; revenue: number }[];
  }> {
    await delay(400);
    return {
      total_tenants: mockTenants.length,
      active_trials: mockTenants.filter((t) => t.subscription_status === 'trial').length,
      paid_subscriptions: mockTenants.filter((t) => t.subscription_status === 'active').length,
      mrr: mockSubscriptions.filter((s) => s.status === 'active').reduce((sum, s) => sum + s.price, 0),
      tenant_growth: [
        { month: 'Jan', count: 1 }, { month: 'Feb', count: 2 }, { month: 'Mar', count: 3 },
        { month: 'Apr', count: 4 }, { month: 'Mei', count: 5 }, { month: 'Jun', count: 6 },
      ],
      revenue_by_plan: [
        { plan: 'Basic', revenue: 99000 },
        { plan: 'Pro', revenue: 199000 },
        { plan: 'Enterprise', revenue: 0 },
      ],
    };
  },
};

// ─── Reports API ───

export const mockReportsApi = {
  async getDailySales(tenantId: string, days: number = 7): Promise<DailySalesReport[]> {
    await delay(400);
    const results: DailySalesReport[] = [];
    const orders = mockOrders.filter((o) => o.tenant_id === tenantId && o.status === 'paid');

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      const dayOrders = orders.filter((o) => o.created_at.startsWith(dateStr));
      const revenue = dayOrders.reduce((sum, o) => sum + o.total_amount, 0);

      results.push({
        date: dateStr,
        revenue,
        transaction_count: dayOrders.length,
        item_count: dayOrders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0), 0),
        tax_amount: dayOrders.reduce((sum, o) => sum + o.tax_amount, 0),
        average_order_value: dayOrders.length > 0 ? Math.round(revenue / dayOrders.length) : 0,
      });
    }

    return results;
  },

  async getProductReport(tenantId: string): Promise<ProductReport[]> {
    await delay(400);
    const productMap = new Map<string, ProductReport>();
    const orders = mockOrders.filter((o) => o.tenant_id === tenantId && o.status === 'paid');

    orders.forEach((order) => {
      order.items.forEach((item) => {
        const existing = productMap.get(item.product_id);
        const product = mockProducts.find((p) => p.id === item.product_id);
        if (existing) {
          existing.quantity_sold += item.quantity;
          existing.revenue += item.subtotal;
          existing.cost += (product?.cost_price || 0) * item.quantity;
          existing.profit = existing.revenue - existing.cost;
          existing.profit_margin = existing.revenue > 0 ? Math.round((existing.profit / existing.revenue) * 100) : 0;
        } else {
          const cost = (product?.cost_price || 0) * item.quantity;
          productMap.set(item.product_id, {
            product_id: item.product_id,
            product_name: item.product_name,
            category_name: mockCategories.find((c) => c.id === product?.category_id)?.name || '-',
            quantity_sold: item.quantity,
            revenue: item.subtotal,
            cost,
            profit: item.subtotal - cost,
            profit_margin: item.subtotal > 0 ? Math.round(((item.subtotal - cost) / item.subtotal) * 100) : 0,
          });
        }
      });
    });

    return Array.from(productMap.values()).sort((a, b) => b.revenue - a.revenue);
  },

  async getCashierReport(tenantId: string): Promise<CashierReport[]> {
    await delay(400);
    const cashierMap = new Map<string, CashierReport>();
    const orders = mockOrders.filter((o) => o.tenant_id === tenantId);

    orders.forEach((order) => {
      const existing = cashierMap.get(order.cashier_id);
      if (existing) {
        existing.transaction_count += 1;
        existing.total_sales += order.total_amount;
        if (order.status === 'voided') existing.void_count += 1;
      } else {
        cashierMap.set(order.cashier_id, {
          cashier_id: order.cashier_id,
          cashier_name: order.cashier_name,
          transaction_count: 1,
          total_sales: order.total_amount,
          average_order: order.total_amount,
          void_count: order.status === 'voided' ? 1 : 0,
        });
      }
    });

    return Array.from(cashierMap.values()).map((c) => ({
      ...c,
      average_order: Math.round(c.total_sales / c.transaction_count),
    }));
  },

  async getInventoryReport(tenantId: string): Promise<InventoryReport[]> {
    await delay(300);
    return mockProducts
      .filter((p) => p.tenant_id === tenantId && p.track_inventory)
      .map((p) => ({
        product_id: p.id,
        product_name: p.name,
        current_stock: p.stock_quantity,
        low_stock_threshold: p.low_stock_threshold,
        status: p.stock_quantity === 0 ? 'out' : p.stock_quantity <= p.low_stock_threshold ? 'low' : ('normal' as const),
        last_movement: null,
      }));
  },
};

// ─── Notifications API ───

export const mockNotificationsApi = {
  async list(): Promise<AppNotification[]> {
    await delay(200);
    return [...mockNotifications];
  },

  async markAsRead(id: string): Promise<void> {
    await delay(200);
    const notif = mockNotifications.find((n) => n.id === id);
    if (notif) notif.read = true;
  },

  async getUnreadCount(): Promise<number> {
    await delay(100);
    return mockNotifications.filter((n) => !n.read).length;
  },
};

// ─── Upload API ───

export const mockUploadApi = {
  async uploadImage(file: File): Promise<string> {
    await delay(800);
    // Return a generated object URL for the uploaded file
    return URL.createObjectURL(file);
  },
};

// ─── Print API ───

export const mockPrintApi = {
  async printReceipt(_orderId: string): Promise<{ success: boolean }> {
    await delay(500);
    return { success: true };
  },

  async printKitchenOrder(_orderId: string): Promise<{ success: boolean }> {
    await delay(500);
    return { success: true };
  },
};

// ─── Helper ───

function randomId(): string {
  return Math.random().toString(36).substring(2, 10);
}
