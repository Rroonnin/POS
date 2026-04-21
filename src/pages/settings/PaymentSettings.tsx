// ============================================
// Payment Settings — Payment Methods
// ============================================

import { useState } from 'react';
import { Banknote, QrCode, CreditCard, Wallet } from 'lucide-react';
import { useTenantStore } from '@/stores/tenantStore';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

const methods = [
  { id: 'cash', label: 'Tunai', icon: Banknote, desc: 'Pembayaran tunai langsung', alwaysOn: true },
  { id: 'qris', label: 'QRIS', icon: QrCode, desc: 'Scan kode QRIS', alwaysOn: false },
  { id: 'debit_card', label: 'Kartu Debit', icon: CreditCard, desc: 'Pembayaran dengan kartu debit', alwaysOn: false },
  { id: 'credit_card', label: 'Kartu Kredit', icon: CreditCard, desc: 'Pembayaran dengan kartu kredit', alwaysOn: false },
  { id: 'ewallet', label: 'E-Wallet', icon: Wallet, desc: 'GoPay, OVO, DANA, LinkAja', alwaysOn: false },
];

export default function PaymentSettings() {
  const { config, updatePaymentMethod } = useTenantStore();
  const [paymentMethods, setPaymentMethods] = useState(config.payment_methods);

  const handleToggle = (method: string, enabled: boolean) => {
    setPaymentMethods({ ...paymentMethods, [method]: enabled });
  };

  const handleSave = () => {
    Object.entries(paymentMethods).forEach(([method, enabled]) => {
      updatePaymentMethod(method, enabled as boolean);
    });
    toast.success('Metode pembayaran diperbarui');
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#f9fafb]">Metode Pembayaran</h2>
        <p className="text-sm text-[#6b7280] mt-0.5">Aktifkan atau nonaktifkan metode pembayaran</p>
      </div>

      <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl divide-y divide-[#1f2937]">
        {methods.map((method) => {
          const enabled = paymentMethods[method.id as keyof typeof paymentMethods] as boolean;
          return (
            <div key={method.id} className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${enabled ? 'bg-[rgba(99,102,241,0.15)]' : 'bg-[#111827]'}`}>
                  <method.icon className={`w-5 h-5 ${enabled ? 'text-[#818cf8]' : 'text-[#374151]'}`} />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-[#f9fafb]">{method.label}</h3>
                  <p className="text-xs text-[#6b7280]">{method.desc}</p>
                </div>
              </div>
              <Switch
                checked={enabled}
                onCheckedChange={(v) => handleToggle(method.id, v)}
                disabled={method.alwaysOn}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-6">
        <Button onClick={handleSave} className="bg-[#6366f1] hover:bg-[#818cf8] text-white">Simpan</Button>
      </div>
    </div>
  );
}
