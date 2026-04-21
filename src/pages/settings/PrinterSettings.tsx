// ============================================
// Printer Settings — Thermal Printer Config
// ============================================

import { useState } from 'react';
import { Printer } from 'lucide-react';
import { useTenantStore } from '@/stores/tenantStore';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

export default function PrinterSettings() {
  const { config, updatePrinter } = useTenantStore();
  const [printer, setPrinter] = useState(config.printer);

  const handleSave = () => {
    updatePrinter(printer);
    toast.success('Pengaturan printer disimpan');
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#f9fafb]">Printer Thermal</h2>
        <p className="text-sm text-[#6b7280] mt-0.5">Konfigurasi printer struk dan dapur</p>
      </div>

      <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-6 space-y-5 max-w-lg">
        <div>
          <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Default Printer</label>
          <select
            value={printer.default_printer_id}
            onChange={(e) => setPrinter({ ...printer, default_printer_id: e.target.value })}
            className="w-full h-9 px-3 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] focus:outline-none focus:border-[#6366f1]"
          >
            <option value="printer-001">Printer Utama (USB)</option>
            <option value="printer-002">Printer Dapur (Bluetooth)</option>
            <option value="printer-003">Printer Kasir (WiFi)</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Ukuran Kertas</label>
          <div className="flex gap-2">
            {(['58mm', '80mm'] as const).map((size) => (
              <button
                key={size}
                onClick={() => setPrinter({ ...printer, paper_size: size })}
                className={`px-4 py-2 rounded-lg text-sm border transition-all ${
                  printer.paper_size === size ? 'border-[#6366f1] bg-[rgba(99,102,241,0.15)] text-[#818cf8]' : 'border-[#1f2937] text-[#9ca3af] hover:border-[#374151]'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-[#f9fafb]">Auto-print Struk</h3>
            <p className="text-xs text-[#6b7280]">Cetak struk otomatis setelah pembayaran</p>
          </div>
          <Switch checked={printer.auto_print_receipt} onCheckedChange={(v) => setPrinter({ ...printer, auto_print_receipt: v })} />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-[#f9fafb]">Auto-print Dapur</h3>
            <p className="text-xs text-[#6b7280]">Cetak order ke dapur otomatis</p>
          </div>
          <Switch checked={printer.auto_print_kitchen} onCheckedChange={(v) => setPrinter({ ...printer, auto_print_kitchen: v })} />
        </div>

        <div>
          <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Jumlah Copy</label>
          <input
            type="number"
            value={printer.copies}
            onChange={(e) => setPrinter({ ...printer, copies: Number(e.target.value) })}
            min={1}
            max={5}
            className="w-20 h-9 px-3 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] focus:outline-none focus:border-[#6366f1]"
          />
        </div>

        <div className="pt-4 border-t border-[#1f2937] flex gap-2">
          <Button onClick={handleSave} className="bg-[#6366f1] hover:bg-[#818cf8] text-white">Simpan</Button>
          <Button variant="outline" className="bg-transparent border-[#1f2937] text-[#9ca3af] hover:bg-[#111827] hover:text-[#f9fafb]">
            <Printer className="w-4 h-4 mr-2" />
            Test Print
          </Button>
        </div>
      </div>
    </div>
  );
}
