// ============================================
// Subscription Settings — Plan & Billing
// ============================================

import { Sparkles, Check, Zap, Crown, Building2 } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 99000,
    period: '/bulan',
    icon: Zap,
    color: '#3b82f6',
    features: ['1 Outlet', 'Unlimited Produk', 'Fitur Dasar POS', 'Laporan Dasar', '1 Kasir', 'Email Support'],
    notIncluded: ['Multi Outlet', 'Laporan Lanjutan', 'Priority Support', 'KDS', 'Online Ordering'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 199000,
    period: '/bulan',
    icon: Crown,
    color: '#f59e0b',
    features: ['3 Outlet', 'Unlimited Produk', 'Semua Fitur POS', 'Laporan Lanjutan', '5 Kasir', 'Priority Support', 'Loyalty Program', 'KDS'],
    notIncluded: ['Unlimited Outlet', 'Online Ordering'],
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 499000,
    period: '/bulan',
    icon: Building2,
    color: '#6366f1',
    features: ['Unlimited Outlet', 'Unlimited Produk', 'Semua Fitur', 'Laporan Custom', 'Unlimited Kasir', 'Dedicated Support', 'Loyalty Program', 'KDS', 'Online Ordering', 'API Access'],
    notIncluded: [],
  },
];

export default function SubscriptionSettings() {
  const { tenant } = useAuthStore();
  const currentPlan = tenant?.subscription_plan || 'pro';
  const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

  const handleUpgrade = (planId: string) => {
    toast.success(`Berhasil beralih ke paket ${planId}`);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#f9fafb]">Langganan</h2>
        <p className="text-sm text-[#6b7280] mt-0.5">Kelola paket langganan Anda</p>
      </div>

      {/* Current Plan */}
      <div className="bg-gradient-to-br from-[rgba(99,102,241,0.1)] to-[rgba(139,92,246,0.1)] border border-[rgba(99,102,241,0.2)] rounded-xl p-5 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[rgba(99,102,241,0.2)] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#818cf8]" />
            </div>
            <div>
              <p className="text-sm text-[#9ca3af]">Paket Aktif</p>
              <p className="text-lg font-semibold text-[#f9fafb] capitalize">{currentPlan}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-[#9ca3af]">Berakhir pada</p>
            <p className="text-sm font-medium text-[#f9fafb]">{tenant?.subscription_expires_at ? new Date(tenant.subscription_expires_at).toLocaleDateString('id-ID') : '-'}</p>
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {plans.map((plan) => {
          const isCurrent = currentPlan === plan.id;
          const Icon = plan.icon;
          return (
            <div
              key={plan.id}
              className={`bg-[#0a0f1c] border rounded-xl p-5 relative ${
                isCurrent ? 'border-[#6366f1]' : plan.popular ? 'border-[#f59e0b]/50' : 'border-[#1f2937]'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#f59e0b] text-[#0a0f1c] text-[10px] font-bold rounded-full uppercase">
                  Paling Populer
                </div>
              )}
              {isCurrent && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#6366f1] text-white text-[10px] font-bold rounded-full uppercase">
                  Aktif
                </div>
              )}

              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${plan.color}20` }}>
                  <Icon className="w-4 h-4" style={{ color: plan.color }} />
                </div>
                <h3 className="text-base font-semibold text-[#f9fafb]">{plan.name}</h3>
              </div>

              <div className="mb-4">
                <span className="text-2xl font-bold text-[#f9fafb]">{formatIDR(plan.price)}</span>
                <span className="text-sm text-[#6b7280]">{plan.period}</span>
              </div>

              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[#9ca3af]">
                    <Check className="w-3.5 h-3.5 text-[#10b981] shrink-0" />
                    {feature}
                  </li>
                ))}
                {plan.notIncluded.map((feature, i) => (
                  <li key={`no-${i}`} className="flex items-center gap-2 text-sm text-[#374151] line-through">
                    <span className="w-3.5 h-3.5 rounded-full border border-[#374151] shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => handleUpgrade(plan.id)}
                disabled={isCurrent}
                className={`w-full ${
                  isCurrent
                    ? 'bg-[#111827] text-[#6b7280] cursor-default'
                    : plan.popular
                    ? 'bg-[#f59e0b] hover:bg-[#fbbf24] text-[#0a0f1c] font-semibold'
                    : 'bg-[#6366f1] hover:bg-[#818cf8] text-white'
                }`}
              >
                {isCurrent ? 'Paket Aktif' : 'Pilih Paket'}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
