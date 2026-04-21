// ============================================
// Tax Settings — Tax & Service Charge
// ============================================

import { useState } from 'react';
import { useTenantStore } from '@/stores/tenantStore';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

export default function TaxSettings() {
  const { config, updatePOS } = useTenantStore();
  const [taxEnabled, setTaxEnabled] = useState(config.pos.default_tax_percent > 0);
  const [taxPercent, setTaxPercent] = useState(config.pos.default_tax_percent);
  const [serviceEnabled, setServiceEnabled] = useState(config.pos.service_charge_percent > 0);
  const [servicePercent, setServicePercent] = useState(config.pos.service_charge_percent);
  const [taxInclusive, setTaxInclusive] = useState(false);

  const handleSave = () => {
    updatePOS({
      default_tax_percent: taxEnabled ? taxPercent : 0,
      service_charge_percent: serviceEnabled ? servicePercent : 0,
    });
    toast.success('Pengaturan pajak disimpan');
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#f9fafb]">Pajak &amp; Service Charge</h2>
        <p className="text-sm text-[#6b7280] mt-0.5">Konfigurasi pajak dan biaya layanan</p>
      </div>

      <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-6 space-y-6 max-w-lg">
        {/* Tax */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-[#f9fafb]">Pajak Pertambahan Nilai (PPN)</h3>
            <p className="text-xs text-[#6b7280] mt-0.5">Aktifkan PPN pada setiap transaksi</p>
          </div>
          <Switch checked={taxEnabled} onCheckedChange={setTaxEnabled} />
        </div>
        {taxEnabled && (
          <div className="pl-4 border-l-2 border-[#6366f1]">
            <label className="text-sm text-[#9ca3af] mb-1.5 block">Persentase PPN (%)</label>
            <input
              type="number"
              value={taxPercent}
              onChange={(e) => setTaxPercent(Number(e.target.value))}
              min={0}
              max={100}
              step={0.5}
              className="w-full h-9 px-3 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] focus:outline-none focus:border-[#6366f1]"
            />
            <div className="flex items-center gap-2 mt-3">
              <input type="radio" checked={!taxInclusive} onChange={() => setTaxInclusive(false)} className="accent-[#6366f1]" />
              <span className="text-sm text-[#9ca3af]">PPN Exclude (ditambahkan ke total)</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <input type="radio" checked={taxInclusive} onChange={() => setTaxInclusive(true)} className="accent-[#6366f1]" />
              <span className="text-sm text-[#9ca3af]">PPN Include (sudah termasuk dalam harga)</span>
            </div>
          </div>
        )}

        {/* Service Charge */}
        <div className="border-t border-[#1f2937] pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-[#f9fafb]">Service Charge</h3>
              <p className="text-xs text-[#6b7280] mt-0.5">Biaya layanan tambahan</p>
            </div>
            <Switch checked={serviceEnabled} onCheckedChange={setServiceEnabled} />
          </div>
          {serviceEnabled && (
            <div className="pl-4 border-l-2 border-[#6366f1] mt-3">
              <label className="text-sm text-[#9ca3af] mb-1.5 block">Persentase Service Charge (%)</label>
              <input
                type="number"
                value={servicePercent}
                onChange={(e) => setServicePercent(Number(e.target.value))}
                min={0}
                max={100}
                step={0.5}
                className="w-full h-9 px-3 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] focus:outline-none focus:border-[#6366f1]"
              />
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-[#1f2937]">
          <Button onClick={handleSave} className="bg-[#6366f1] hover:bg-[#818cf8] text-white">Simpan</Button>
        </div>
      </div>
    </div>
  );
}
