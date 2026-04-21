// ============================================
// Receipt Settings — Receipt Template
// ============================================

import { useState } from 'react';
import { useTenantStore } from '@/stores/tenantStore';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

export default function ReceiptSettings() {
  const { config, updatePOS } = useTenantStore();
  const [header, setHeader] = useState(config.pos.receipt_header);
  const [footer, setFooter] = useState(config.pos.receipt_footer);
  const [showLogo, setShowLogo] = useState(true);
  const [showTax, setShowTax] = useState(true);

  const handleSave = () => {
    updatePOS({ receipt_header: header, receipt_footer: footer });
    toast.success('Template struk disimpan');
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#f9fafb]">Template Struk</h2>
        <p className="text-sm text-[#6b7280] mt-0.5">Kustomisasi tampilan struk pembayaran</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-6 space-y-5">
          <div>
            <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Header Struk</label>
            <textarea
              value={header}
              onChange={(e) => setHeader(e.target.value)}
              rows={3}
              placeholder="Teks yang muncul di atas struk"
              className="w-full px-3 py-2 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1] resize-none"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Footer Struk</label>
            <textarea
              value={footer}
              onChange={(e) => setFooter(e.target.value)}
              rows={3}
              placeholder="Teks yang muncul di bawah struk"
              className="w-full px-3 py-2 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1] resize-none"
            />
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#f9fafb]">Tampilkan Logo Toko</span>
              <Switch checked={showLogo} onCheckedChange={setShowLogo} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#f9fafb]">Tampilkan Rincian Pajak</span>
              <Switch checked={showTax} onCheckedChange={setShowTax} />
            </div>
          </div>

          <div className="pt-4 border-t border-[#1f2937]">
            <Button onClick={handleSave} className="bg-[#6366f1] hover:bg-[#818cf8] text-white">Simpan</Button>
          </div>
        </div>

        {/* Preview */}
        <div>
          <label className="text-sm font-medium text-[#9ca3af] mb-2 block">Preview Struk</label>
          <div className="bg-white rounded-xl p-6 max-w-[280px] mx-auto shadow-lg">
            <div className="text-center border-b-2 border-dashed border-slate-300 pb-3 mb-3">
              {showLogo && <div className="w-12 h-12 bg-slate-200 rounded-lg mx-auto mb-2" />}
              <p className="text-xs font-bold text-slate-900 whitespace-pre-line">{header || 'NAMA TOKO'}</p>
            </div>
            <div className="space-y-1 text-xs text-slate-700 mb-3">
              <div className="flex justify-between"><span>Nasi Goreng Spesial x1</span><span>Rp 35.000</span></div>
              <div className="flex justify-between"><span>Es Teh Manis x2</span><span>Rp 16.000</span></div>
            </div>
            <div className="border-t border-dashed border-slate-300 pt-2 space-y-1 text-xs">
              <div className="flex justify-between"><span>Subtotal</span><span>Rp 51.000</span></div>
              {showTax && <div className="flex justify-between"><span>PPN (11%)</span><span>Rp 5.610</span></div>}
              <div className="flex justify-between font-bold text-sm border-t border-slate-300 pt-1 mt-1">
                <span>TOTAL</span><span>Rp 56.610</span>
              </div>
            </div>
            <div className="text-center border-t-2 border-dashed border-slate-300 pt-3 mt-3">
              <p className="text-[10px] text-slate-500 whitespace-pre-line">{footer || 'Terima kasih!'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
