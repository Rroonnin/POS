// ============================================
// KassaPOS — Type Definitions
// ============================================

// ─── Core Entity Types ───

export interface Tenant {
  id: string;
  name: string;
  subdomain: string;
  owner_id: string;
  config: TenantConfig;
  subscription_plan: SubscriptionPlan;
  subscription_status: SubscriptionStatus;
  subscription_expires_at: string;
  is_active: boolean;
  created_at: string;
}

export interface Outlet {
  id: string;
  tenant_id: string;
  name: string;
  address: string;
  phone: string;
  is_active: boolean;
  config: Record<string, unknown>;
}

export interface UserProfile {
  id: string;
  tenant_id: string;
  outlet_id: string | null;
  name: string;
  email?: string;
  role: UserRole;
  pin: string | null;
  avatar_url: string | null;
  is_active: boolean;
  created_at?: string;
}

export type UserRole = 'super_admin' | 'tenant_admin' | 'manager' | 'cashier';

export interface Category {
  id: string;
  tenant_id: string;
  name: string;
  icon: string;
  color: string;
  sort_order: number;
  is_active: boolean;
}

export interface Product {
  id: string;
  tenant_id: string;
  category_id: string;
  name: string;
  description: string;
  sku: string;
  barcode: string;
  price: number;
  cost_price: number;
  image_url: string | null;
  is_active: boolean;
  track_inventory: boolean;
  stock_quantity: number;
  low_stock_threshold: number;
  modifiers: ProductModifier[];
  custom_fields: Record<string, unknown>;
}

export interface ProductModifier {
  id: string;
  name: string;
  required: boolean;
  multi_select: boolean;
  options: ModifierOption[];
}

export interface ModifierOption {
  id: string;
  name: string;
  price_adjustment: number;
}

export interface Order {
  id: string;
  tenant_id: string;
  outlet_id: string;
  order_number: string;
  status: OrderStatus;
  type: OrderType;
  table_number: string | null;
  customer_name: string | null;
  customer_id: string | null;
  items: OrderItem[];
  subtotal: number;
  tax_amount: number;
  service_charge: number;
  discount_amount: number;
  total_amount: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  amount_received: number;
  change_due: number;
  cashier_id: string;
  cashier_name: string;
  notes: string | null;
  void_reason: string | null;
  created_at: string;
  paid_at: string | null;
}

export type OrderStatus = 'pending' | 'paid' | 'voided' | 'refunded';
export type OrderType = 'dine_in' | 'take_away' | 'delivery';
export type PaymentMethod = 'cash' | 'qris' | 'debit_card' | 'credit_card' | 'ewallet';
export type PaymentStatus = 'pending' | 'paid' | 'failed';

export interface OrderItem {
  id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  modifiers: SelectedModifier[];
  notes: string | null;
  subtotal: number;
}

export interface SelectedModifier {
  modifier_id: string;
  modifier_name: string;
  options: SelectedOption[];
}

export interface SelectedOption {
  option_id: string;
  option_name: string;
  price_adjustment: number;
}

export interface Customer {
  id: string;
  tenant_id: string;
  name: string;
  phone: string | null;
  email: string | null;
  loyalty_points: number;
  total_spent: number;
  visit_count: number;
  last_visit: string | null;
  created_at: string;
}

export interface Table {
  id: string;
  tenant_id: string;
  number: string;
  capacity: number;
  section: string | null;
  status: TableStatus;
  current_order_id: string | null;
  is_active: boolean;
}

export type TableStatus = 'available' | 'occupied' | 'reserved';

export interface Employee {
  id: string;
  tenant_id: string;
  outlet_id: string | null;
  name: string;
  role: UserRole;
  pin: string | null;
  avatar_url: string | null;
  is_active: boolean;
}

// ─── Tenant Config Types ───

export interface TenantConfig {
  theme: ThemeConfig;
  business: BusinessConfig;
  pos: POSConfig;
  features: FeaturesConfig;
  payment_methods: PaymentMethodsConfig;
  printer: PrinterConfig;
  loyalty: LoyaltyConfig;
}

export interface ThemeConfig {
  primary_color: string;
  secondary_color: string;
  logo_url: string;
  font: string;
}

export interface BusinessConfig {
  name: string;
  address: string;
  phone: string;
  email: string;
  npwp: string;
  timezone: string;
  currency: string;
  operating_hours: Record<string, OperatingHours>;
}

export interface OperatingHours {
  open: string;
  close: string;
  closed: boolean;
}

export interface POSConfig {
  default_tax_percent: number;
  service_charge_percent: number;
  receipt_header: string;
  receipt_footer: string;
  enable_table_management: boolean;
  enable_kitchen_display: boolean;
  enable_customer_display: boolean;
  quick_items: string[];
}

export interface FeaturesConfig {
  inventory: boolean;
  loyalty_points: boolean;
  multi_outlet: boolean;
  online_ordering: false;
  reservations: false;
  kds: false;
}

export interface PaymentMethodsConfig {
  cash: boolean;
  qris: boolean;
  debit_card: boolean;
  credit_card: boolean;
  ewallet: boolean;
  midtrans_enabled: boolean;
  xendit_enabled: boolean;
}

export interface PrinterConfig {
  default_printer_id: string;
  paper_size: '58mm' | '80mm';
  auto_print_receipt: boolean;
  auto_print_kitchen: boolean;
  copies: number;
}

export interface LoyaltyConfig {
  points_per_rupiah: number;
  rupiah_per_point: number;
  minimum_redeem: number;
}

// ─── Subscription Types ───

export type SubscriptionPlan = 'trial' | 'basic' | 'pro' | 'enterprise';
export type SubscriptionStatus = 'trial' | 'active' | 'suspended' | 'expired';

export interface Subscription {
  id: string;
  tenant_id: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  price: number;
  started_at: string;
  expires_at: string;
  payment_reference: string | null;
}

// ─── Cart Types ───

export interface CartItem {
  id: string;
  product_id: string;
  product_name: string;
  product_image: string | null;
  unit_price: number;
  quantity: number;
  modifiers: SelectedModifier[];
  notes: string | null;
  subtotal: number;
}

export interface CartDiscount {
  type: 'percentage' | 'fixed';
  value: number;
}

export interface CartState {
  items: CartItem[];
  order_type: OrderType;
  table_number: string | null;
  customer_name: string | null;
  customer_id: string | null;
  discount: CartDiscount | null;
  notes: string | null;
}

// ─── Report Types ───

export interface DailySalesReport {
  date: string;
  revenue: number;
  transaction_count: number;
  item_count: number;
  tax_amount: number;
  average_order_value: number;
}

export interface ProductReport {
  product_id: string;
  product_name: string;
  category_name: string;
  quantity_sold: number;
  revenue: number;
  cost: number;
  profit: number;
  profit_margin: number;
}

export interface CashierReport {
  cashier_id: string;
  cashier_name: string;
  transaction_count: number;
  total_sales: number;
  average_order: number;
  void_count: number;
}

export interface InventoryReport {
  product_id: string;
  product_name: string;
  current_stock: number;
  low_stock_threshold: number;
  status: 'normal' | 'low' | 'out';
  last_movement: string | null;
}

// ─── Auth Types ───

export interface AuthSession {
  user: UserProfile;
  tenant: Tenant;
  outlet: Outlet | null;
  access_token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface PinCredentials {
  tenant_id: string;
  pin: string;
}

// ─── UI Types ───

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export interface NavItem {
  label: string;
  icon: string;
  path: string;
  roles: UserRole[];
  badge?: string;
}

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: ToastType;
  read: boolean;
  created_at: string;
}

export interface DateRange {
  from: Date | null;
  to: Date | null;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export type ViewMode = 'grid' | 'table';
