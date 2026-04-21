// ============================================
// Theme Settings — Color, Font, Logo
// ============================================

import { useState } from 'react';
import { useTenantStore } from '@/stores/tenantStore';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const presets = [
  { name: 'Indigo', primary: '#6366f1', secondary: '#8b5cf6' },
  { name: 'Emerald', primary: '#10b981', secondary: '#34d399' },
  { name: 'Rose', primary: '#f43f5e', secondary: '#fb7185' },
  { name: 'Amber', primary: '#f59e0b', secondary: '#fbbf24' },
  { name: 'Cyan', primary: '#06b6d4', secondary: '#22d3ee' },
  { name: 'Violet', primary: '#8b5cf6', secondary: '#a78bfa' },
];

const fonts = ['Inter', 'Geist', 'Poppins', 'Playfair'];

export default function ThemeSettings() {
  const { config, updateTheme } = useTenantStore();
  const [primary, setPrimary] = useState(config.theme.primary_color);
  const [secondary, setSecondary] = useState(config.theme.secondary_color);
  const [font, setFont] = useState(config.theme.font);

  const handleSave = () => {
    updateTheme({ primary_color: primary, secondary_color: secondary, font });
    toast.success('Tema diperbarui');
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#f9fafb]">Tema &amp; Warna</h2>
        <p className="text-sm text-[#6b7280] mt-0.5">Sesuaikan tampilan aplikasi Anda</p>
      </div>

      <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-6 space-y-6">
        {/* Color Presets */}
        <div>
          <label className="text-sm font-medium text-[#9ca3af] mb-3 block">Preset Warna</label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {presets.map((p) => (
              <button
                key={p.name}
                onClick={() => { setPrimary(p.primary); setSecondary(p.secondary); }}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all ${
                  primary === p.primary ? 'border-[#6366f1]' : 'border-[#1f2937] hover:border-[#374151]'
                }`}
              >
                <div className="w-8 h-8 rounded-full" style={{ background: `linear-gradient(135deg, ${p.primary}, ${p.secondary})` }} />
                <span className="text-[11px] text-[#9ca3af]">{p.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Colors */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Warna Primary</label>
            <div className="flex items-center gap-2">
              <input type="color" value={primary} onChange={(e) => setPrimary(e.target.value)} className="w-9 h-9 rounded-lg border border-[#1f2937] bg-transparent cursor-pointer" />
              <input type="text" value={primary} onChange={(e) => setPrimary(e.target.value)} className="flex-1 h-9 px-3 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] focus:outline-none focus:border-[#6366f1]" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Warna Secondary</label>
            <div className="flex items-center gap-2">
              <input type="color" value={secondary} onChange={(e) => setSecondary(e.target.value)} className="w-9 h-9 rounded-lg border border-[#1f2937] bg-transparent cursor-pointer" />
              <input type="text" value={secondary} onChange={(e) => setSecondary(e.target.value)} className="flex-1 h-9 px-3 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] focus:outline-none focus:border-[#6366f1]" />
            </div>
          </div>
        </div>

        {/* Font */}
        <div>
          <label className="text-sm font-medium text-[#9ca3af] mb-2 block">Font</label>
          <div className="flex gap-2 flex-wrap">
            {fonts.map((f) => (
              <button
                key={f}
                onClick={() => setFont(f)}
                className={`px-4 py-2 rounded-lg text-sm border transition-all ${
                  font === f ? 'border-[#6366f1] bg-[rgba(99,102,241,0.15)] text-[#818cf8]' : 'border-[#1f2937] text-[#9ca3af] hover:border-[#374151]'
                }`}
                style={{ fontFamily: f }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div>
          <label className="text-sm font-medium text-[#9ca3af] mb-2 block">Preview</label>
          <div className="p-4 rounded-xl border border-[#1f2937] bg-[#030712]" style={{ fontFamily: font }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg" style={{ background: primary }} />
              <div className="w-6 h-6 rounded-full" style={{ background: secondary }} />
              <div>
                <p className="text-sm font-semibold text-[#f9fafb]">Heading Text</p>
                <p className="text-xs text-[#6b7280]">Body text sample</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#1f2937]">
          <Button onClick={handleSave} className="bg-[#6366f1] hover:bg-[#818cf8] text-white">Simpan Tema</Button>
        </div>
      </div>
    </div>
  );
}
