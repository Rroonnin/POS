// ============================================
// Settings Layout — Shared Settings Wrapper
// ============================================

import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Store,
  Palette,
  Percent,
  CreditCard,
  Printer,
  Receipt,
  UserCog,
  Table,
  Gift,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface SettingsNavItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

const settingsNav: SettingsNavItem[] = [
  { label: 'Toko', path: '/settings/store', icon: Store },
  { label: 'Tema', path: '/settings/theme', icon: Palette },
  { label: 'Pajak', path: '/settings/tax', icon: Percent },
  { label: 'Pembayaran', path: '/settings/payment', icon: CreditCard },
  { label: 'Printer', path: '/settings/printer', icon: Printer },
  { label: 'Struk', path: '/settings/receipt', icon: Receipt },
  { label: 'Karyawan', path: '/settings/employees', icon: UserCog },
  { label: 'Meja', path: '/settings/tables', icon: Table },
  { label: 'Loyalty', path: '/settings/loyalty', icon: Gift },
  { label: 'Langganan', path: '/settings/subscription', icon: Sparkles },
];

export default function SettingsLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="flex gap-6">
      {/* Settings Sidebar */}
      <div className="w-56 shrink-0">
        <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-2 sticky top-20">
          {settingsNav.map((item) => {
            const active = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                  active
                    ? 'bg-[rgba(99,102,241,0.15)] text-[#818cf8] font-medium'
                    : 'text-[#9ca3af] hover:text-[#f9fafb] hover:bg-[#111827]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Settings Content */}
      <div className="flex-1 min-w-0">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
}
