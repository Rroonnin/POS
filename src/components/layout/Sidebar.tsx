// ============================================
// Sidebar — Collapsible Navigation
// ============================================

import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Tag,
  ClipboardList,
  Users,
  BarChart3,
  Shield,
  ChevronLeft,
  ChevronRight,
  Store,
  CreditCard,
  Printer,
  Receipt,
  UserCog,
  Table,
  Gift,
  Palette,
  Percent,
  Sparkles,
  Bell,
  type LucideIcon,
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import type { UserRole } from '@/types';

interface NavItem {
  label: string;
  icon: LucideIcon;
  path: string;
  roles: UserRole[];
  badge?: string;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    label: 'UTAMA',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: ['tenant_admin', 'manager'] },
      { label: 'POS Terminal', icon: ShoppingCart, path: '/pos', roles: ['tenant_admin', 'manager', 'cashier'] },
    ],
  },
  {
    label: 'MANAJEMEN',
    items: [
      { label: 'Produk', icon: Package, path: '/products', roles: ['tenant_admin', 'manager'] },
      { label: 'Kategori', icon: Tag, path: '/categories', roles: ['tenant_admin', 'manager'] },
      { label: 'Transaksi', icon: ClipboardList, path: '/orders', roles: ['tenant_admin', 'manager'] },
      { label: 'Pelanggan', icon: Users, path: '/customers', roles: ['tenant_admin', 'manager'] },
    ],
  },
  {
    label: 'ANALITIK',
    items: [
      { label: 'Laporan', icon: BarChart3, path: '/reports', roles: ['tenant_admin', 'manager'] },
    ],
  },
  {
    label: 'PENGATURAN',
    items: [
      { label: 'Toko', icon: Store, path: '/settings/store', roles: ['tenant_admin'] },
      { label: 'Tema', icon: Palette, path: '/settings/theme', roles: ['tenant_admin'] },
      { label: 'Pajak', icon: Percent, path: '/settings/tax', roles: ['tenant_admin'] },
      { label: 'Pembayaran', icon: CreditCard, path: '/settings/payment', roles: ['tenant_admin'] },
      { label: 'Printer', icon: Printer, path: '/settings/printer', roles: ['tenant_admin'] },
      { label: 'Struk', icon: Receipt, path: '/settings/receipt', roles: ['tenant_admin'] },
      { label: 'Karyawan', icon: UserCog, path: '/settings/employees', roles: ['tenant_admin'] },
      { label: 'Meja', icon: Table, path: '/settings/tables', roles: ['tenant_admin'] },
      { label: 'Loyalty', icon: Gift, path: '/settings/loyalty', roles: ['tenant_admin'] },
      { label: 'Langganan', icon: Sparkles, path: '/settings/subscription', roles: ['tenant_admin'] },
    ],
  },
  {
    label: 'ADMIN',
    items: [
      { label: 'Tenants', icon: Shield, path: '/admin/tenants', roles: ['super_admin'] },
      { label: 'Subscriptions', icon: CreditCard, path: '/admin/subscriptions', roles: ['super_admin'] },
      { label: 'Analytics', icon: BarChart3, path: '/admin/analytics', roles: ['super_admin'] },
      { label: 'Feature Flags', icon: Bell, path: '/admin/feature-flags', roles: ['super_admin'] },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { userRole, tenant } = useAuthStore();

  const filteredGroups = navGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => userRole && item.roles.includes(userRole)),
    }))
    .filter((group) => group.items.length > 0);

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 64 : 240 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
      className="fixed left-0 top-0 h-screen bg-[#0a0f1c] border-r border-[#1f2937] flex flex-col z-50"
    >
      {/* Logo */}
      <div className="h-14 flex items-center px-4 border-b border-[#1f2937] shrink-0">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center shrink-0">
            <ShoppingCart className="w-4 h-4 text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-semibold text-[#f9fafb] text-sm whitespace-nowrap tracking-tight"
              >
                KassaPOS
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 scrollbar-thin">
        {filteredGroups.map((group) => (
          <div key={group.label} className="mb-4">
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-4 mb-1.5"
                >
                  <span className="text-[10px] font-semibold text-[#6b7280] tracking-[0.06em] uppercase">
                    {group.label}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
            {group.items.map((item) => {
              const active = isActive(item.path);
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2 mx-1.5 rounded-md text-sm transition-all duration-150 relative group ${
                    active
                      ? 'bg-[rgba(99,102,241,0.15)] text-[#818cf8]'
                      : 'text-[#9ca3af] hover:bg-[#111827] hover:text-[#f9fafb]'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="whitespace-nowrap text-[13px]"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {item.badge && !collapsed && (
                    <span className="ml-auto bg-[#6366f1] text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                  {active && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#6366f1] rounded-r-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Subscription Card */}
      <AnimatePresence>
        {!collapsed && tenant && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mx-3 mb-3 p-3 rounded-lg bg-gradient-to-br from-[rgba(99,102,241,0.1)] to-[rgba(139,92,246,0.1)] border border-[rgba(99,102,241,0.2)]"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-[#818cf8] uppercase tracking-wider">
                {tenant.subscription_plan}
              </span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                  tenant.subscription_status === 'active'
                    ? 'bg-[rgba(16,185,129,0.15)] text-[#10b981]'
                    : tenant.subscription_status === 'trial'
                    ? 'bg-[rgba(245,158,11,0.15)] text-[#f59e0b]'
                    : 'bg-[rgba(239,68,68,0.15)] text-[#ef4444]'
                }`}
              >
                {tenant.subscription_status}
              </span>
            </div>
            <p className="text-[11px] text-[#6b7280]">
              {tenant.name}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collapse Toggle */}
      <div className="h-10 border-t border-[#1f2937] flex items-center justify-center shrink-0">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827] transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </motion.aside>
  );
}
