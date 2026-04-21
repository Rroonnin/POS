// ============================================
// Admin: Feature Flags
// ============================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package as Inventory, Gift, Store, Globe, Calendar, ChefHat } from 'lucide-react';
import { useTenantStore } from '@/stores/tenantStore';
import { toast } from 'sonner';
import type { FeaturesConfig } from '@/types';
import type { LucideIcon } from 'lucide-react';

interface FeatureFlag {
  key: keyof FeaturesConfig;
  label: string;
  description: string;
  icon: LucideIcon;
}

const features: FeatureFlag[] = [
  { key: 'inventory', label: 'Inventory', description: 'Pelacakan stok produk', icon: Inventory },
  { key: 'loyalty_points', label: 'Loyalty Points', description: 'Program poin pelanggan', icon: Gift },
  { key: 'multi_outlet', label: 'Multi Outlet', description: 'Kelola beberapa cabang', icon: Store },
  { key: 'online_ordering', label: 'Online Ordering', description: 'Pesanan online', icon: Globe },
  { key: 'reservations', label: 'Reservations', description: 'Sistem reservasi meja', icon: Calendar },
  { key: 'kds', label: 'KDS', description: 'Kitchen Display System', icon: ChefHat },
];

export default function FeatureFlagsPage() {
  const { config, toggleFeature } = useTenantStore();
  const [localFeatures, setLocalFeatures] = useState(config.features);

  const handleToggle = (key: keyof FeaturesConfig) => {
    setLocalFeatures((prev) => ({ ...prev, [key]: !prev[key] }));
    toggleFeature(key);
    toast.success(`Fitur ${key} ${!localFeatures[key] ? 'diaktifkan' : 'dinonaktifkan'}`);
  };

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-semibold text-[#f9fafb] tracking-tight">Feature Flags</h1>
        <p className="text-sm text-[#6b7280] mt-0.5">Aktifkan atau nonaktifkan fitur per tenant</p>
      </motion.div>

      <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl divide-y divide-[#1f2937]">
        {features.map((feature) => {
          const enabled = localFeatures[feature.key];
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.key}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-5 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${enabled ? 'bg-[rgba(99,102,241,0.15)]' : 'bg-[#111827]'}`}>
                  <Icon className={`w-5 h-5 ${enabled ? 'text-[#818cf8]' : 'text-[#374151]'}`} />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[#f9fafb]">{feature.label}</h3>
                  <p className="text-xs text-[#6b7280]">{feature.description}</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle(feature.key)}
                className="relative w-11 h-6 rounded-full transition-colors duration-200"
                style={{ backgroundColor: enabled ? '#6366f1' : '#374151' }}
              >
                <div
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200"
                  style={{ transform: enabled ? 'translateX(22px)' : 'translateX(2px)' }}
                />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
