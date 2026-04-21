// ============================================
// TopBar — Header with search, notifications, user
// ============================================

import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  ChevronDown,
  LogOut,
  User,
  Settings,
  HelpCircle,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { usePosStore } from '@/stores/posStore';
import { mockNotifications } from '@/lib/mock/mockData';

export default function TopBar() {
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user: authUser, tenant, logout } = useAuthStore();
  const { isOffline } = usePosStore();

  const unreadCount = mockNotifications.filter((n) => !(n as {read: boolean}).read).length;

  const breadcrumb = location.pathname
    .split('/')
    .filter(Boolean)
    .map((segment) => {
      const map: Record<string, string> = {
        dashboard: 'Dashboard',
        pos: 'POS Terminal',
        products: 'Produk',
        categories: 'Kategori',
        orders: 'Transaksi',
        customers: 'Pelanggan',
        reports: 'Laporan',
        settings: 'Pengaturan',
        store: 'Toko',
        theme: 'Tema',
        tax: 'Pajak',
        payment: 'Pembayaran',
        printer: 'Printer',
        receipt: 'Struk',
        employees: 'Karyawan',
        tables: 'Meja',
        loyalty: 'Loyalty',
        subscription: 'Langganan',
        admin: 'Admin',
        tenants: 'Tenants',
        subscriptions: 'Subscriptions',
        analytics: 'Analytics',
        'feature-flags': 'Feature Flags',
      };
      return map[segment] || segment;
    });

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="h-14 bg-[#030712] border-b border-[#1f2937] flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm">
        {breadcrumb.map((crumb, i) => (
          <span key={i} className="flex items-center gap-2">
            {i > 0 && <span className="text-[#374151]">/</span>}
            <span className={i === breadcrumb.length - 1 ? 'text-[#f9fafb] font-medium' : 'text-[#6b7280]'}>
              {crumb}
            </span>
          </span>
        ))}
      </nav>

      {/* Right Actions */}
      <div className="flex items-center gap-2">
        {/* Online/Offline Indicator */}
        {isOffline && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.2)]">
            <WifiOff className="w-3.5 h-3.5 text-[#f59e0b]" />
            <span className="text-[11px] font-medium text-[#f59e0b]">Offline</span>
          </div>
        )}
        {!isOffline && (
          <div className="flex items-center gap-1.5 px-2 py-1">
            <Wifi className="w-3.5 h-3.5 text-[#10b981]" />
          </div>
        )}

        {/* Search */}
        <button
          onClick={() => {}}
          className="h-8 px-2.5 rounded-md flex items-center gap-2 text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827] transition-colors"
        >
          <Search className="w-4 h-4" />
          <span className="text-xs hidden lg:block">Command K</span>
        </button>

        {/* AppNotifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative h-8 w-8 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827] transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#ef4444] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -5, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -5, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-10 w-80 bg-[#0a0f1c] border border-[#1f2937] rounded-xl shadow-lg z-50 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-[#1f2937] flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#f9fafb]">Notifikasi</span>
                    <button
                      onClick={() => mockNotifications.forEach((n: unknown) => { (n as {read: boolean}).read = true; })}
                      className="text-xs text-[#6366f1] hover:text-[#818cf8]"
                    >
                      Tandai semua dibaca
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {mockNotifications.length === 0 ? (
                      <div className="px-4 py-6 text-center text-[#6b7280] text-sm">
                        Tidak ada notifikasi
                      </div>
                    ) : (
                      mockNotifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`px-4 py-3 border-b border-[#1f2937] hover:bg-[#111827] cursor-pointer transition-colors ${
                            !notif.read ? 'bg-[rgba(99,102,241,0.03)]' : ''
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                                notif.type === 'warning'
                                  ? 'bg-[#f59e0b]'
                                  : notif.type === 'success'
                                  ? 'bg-[#10b981]'
                                  : 'bg-[#3b82f6]'
                              }`}
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-[#f9fafb] font-medium truncate">{notif.title}</p>
                              <p className="text-xs text-[#6b7280] mt-0.5 line-clamp-2">{notif.message}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* User Dropdown */}
        <div className="relative">
          <button
            onClick={() => setUserOpen(!userOpen)}
            className="flex items-center gap-2 h-8 pl-2 pr-1.5 rounded-md hover:bg-[#111827] transition-colors"
          >
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center">
              <span className="text-[10px] font-semibold text-white">
                {authUser?.name?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            <div className="hidden md:block text-left">
              <p className="text-xs font-medium text-[#f9fafb] leading-tight">{authUser?.name}</p>
              <p className="text-[10px] text-[#6b7280] leading-tight">{tenant?.name}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#6b7280]" />
          </button>

          <AnimatePresence>
            {userOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setUserOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -5, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -5, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-10 w-52 bg-[#0a0f1c] border border-[#1f2937] rounded-xl shadow-lg z-50 py-1"
                >
                  <div className="px-3 py-2 border-b border-[#1f2937]">
                    <p className="text-sm font-medium text-[#f9fafb]">{authUser?.name}</p>
                    <p className="text-xs text-[#6b7280]">{authUser?.email}</p>
                  </div>
                  <button
                    onClick={() => { navigate('/settings/store'); setUserOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-[#9ca3af] hover:text-[#f9fafb] hover:bg-[#111827] transition-colors"
                  >
                    <User className="w-4 h-4" />
                    Profil
                  </button>
                  <button
                    onClick={() => { navigate('/settings/store'); setUserOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-[#9ca3af] hover:text-[#f9fafb] hover:bg-[#111827] transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    Pengaturan
                  </button>
                  <button
                    onClick={() => setUserOpen(false)}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-[#9ca3af] hover:text-[#f9fafb] hover:bg-[#111827] transition-colors"
                  >
                    <HelpCircle className="w-4 h-4" />
                    Bantuan
                  </button>
                  <div className="border-t border-[#1f2937] mt-1 pt-1">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-[#ef4444] hover:bg-[rgba(239,68,68,0.1)] transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Keluar
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
