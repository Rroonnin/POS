// ============================================
// Loyalty Settings — Points Program
// ============================================

import { useState } from 'react';
import { Gift, Coins, ArrowRight } from 'lucide-react';
import { useTenantStore } from '@/stores/tenantStore';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

export default function LoyaltySettings() {
  const { config, updateConfig } = useTenantStore();
  const [enabled, setEnabled] = useState(config.features.loyalty_points);
  const [pointsPerRupiah, setPointsPerRupiah] = useState(config.loyalty.points_per_rupiah);
  const [rupiahPerPoint, setRupiahPerPoint] = useState(config.loyalty.rupiah_per_point);
  const [minRedeem, setMinRedeem] = useState(config.loyalty.minimum_redeem);

  const handleSave = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    updateConfig('tenant-1' as any, {
      features: { ...config.features, loyalty_points: enabled },
      loyalty: {
        points_per_rupiah: pointsPerRupiah,
        rupiah_per_point: rupiahPerPoint,
        minimum_redeem: minRedeem,
      },
    });
    toast.success('Pengaturan loyalty disimpan');
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#f9fafb]">Program Loyalty</h2>
        <p className="text-sm text-[#6b7280] mt-0.5">Atur sistem poin loyalty pelanggan</p>
      </div>

      <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-6 space-y-5 max-w-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[rgba(245,158,11,0.15)] flex items-center justify-center">
              <Gift className="w-5 h-5 text-[#f59e0b]" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-[#f9fafb]">Aktifkan Loyalty</h3>
              <p className="text-xs text-[#6b7280]">Pelanggan mendapat poin setiap bertransaksi</p>
            </div>
          </div>
          <Switch checked={enabled} onCheckedChange={setEnabled} />
        </div>

        {enabled && (
          <>
            <div className="border-t border-[#1f2937] pt-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-[#9ca3af] mb-1.5 block">Poin per Rupiah</label>
                  <div className="relative">
                    <Coins className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
                    <input
                      type="number"
                      value={pointsPerRupiah}
                      onChange={(e) => setPointsPerRupiah(Number(e.target.value))}
                      min={0.1}
                      step={0.1}
                      className="w-full h-9 pl-9 pr-3 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] focus:outline-none focus:border-[#6366f1]"
                    />
                  </div>
                  <p className="text-[11px] text-[#6b7280] mt-1">1 poin untuk setiap Rp 1</p>
                </div>
                <div>
                  <label className="text-sm text-[#9ca3af] mb-1.5 block">Rupiah per Poin</label>
                  <input
                    type="number"
                    value={rupiahPerPoint}
                    onChange={(e) => setRupiahPerPoint(Number(e.target.value))}
                    min={1}
                    className="w-full h-9 px-3 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] focus:outline-none focus:border-[#6366f1]"
                  />
                  <p className="text-[11px] text-[#6b7280] mt-1">1 poin = Rp {rupiahPerPoint}</p>
                </div>
              </div>

              <div>
                <label className="text-sm text-[#9ca3af] mb-1.5 block">Minimum Redeem</label>
                <input
                  type="number"
                  value={minRedeem}
                  onChange={(e) => setMinRedeem(Number(e.target.value))}
                  min={0}
                  className="w-full h-9 px-3 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] focus:outline-none focus:border-[#6366f1]"
                />
                <p className="text-[11px] text-[#6b7280] mt-1">Minimum poin untuk penukaran</p>
              </div>

              {/* Info Card */}
              <div className="bg-[#111827] border border-[#1f2937] rounded-lg p-4">
                <h4 className="text-sm font-medium text-[#f9fafb] mb-2">Ilustrasi Program</h4>
                <div className="space-y-2 text-xs text-[#9ca3af]">
                  <div className="flex items-center gap-2">
                    <span className="w-20">Belanja</span>
                    <ArrowRight className="w-3 h-3" />
                    <span className="text-[#f59e0b]">Rp 100.000 = {Math.floor(100000 * pointsPerRupiah)} poin</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-20">Redeem</span>
                    <ArrowRight className="w-3 h-3" />
                    <span className="text-[#10b981]">100 poin = Rp {(100 * rupiahPerPoint).toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        <div className="pt-4 border-t border-[#1f2937]">
          <Button onClick={handleSave} className="bg-[#6366f1] hover:bg-[#818cf8] text-white">Simpan</Button>
        </div>
      </div>
    </div>
  );
}
