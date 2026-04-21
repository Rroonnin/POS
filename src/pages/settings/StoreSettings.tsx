// ============================================
// Store Settings — Store Information
// ============================================

import { useState } from 'react';
import { Store, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTenantStore } from '@/stores/tenantStore';
import { toast } from 'sonner';

export default function StoreSettings() {
  const { config, updateBusiness } = useTenantStore();
  const [form, setForm] = useState({
    name: config.business.name,
    address: config.business.address,
    phone: config.business.phone,
    email: config.business.email,
    npwp: config.business.npwp,
    timezone: config.business.timezone,
  });

  const handleSave = () => {
    updateBusiness(form);
    toast.success('Pengaturan toko disimpan');
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#f9fafb]">Informasi Toko</h2>
        <p className="text-sm text-[#6b7280] mt-0.5">Kelola informasi dasar toko Anda</p>
      </div>

      <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-6 space-y-5">
        {/* Logo Upload */}
        <div>
          <label className="text-sm font-medium text-[#f9fafb] mb-2 block">Logo Toko</label>
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#111827] to-[#1f2937] border border-[#1f2937] flex items-center justify-center">
              <Store className="w-8 h-8 text-[#374151]" />
            </div>
            <Button variant="outline" className="bg-transparent border-[#1f2937] text-[#9ca3af] hover:bg-[#111827] hover:text-[#f9fafb]">
              <Upload className="w-4 h-4 mr-2" />
              Upload Logo
            </Button>
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { key: 'name', label: 'Nama Toko', type: 'text' },
            { key: 'address', label: 'Alamat', type: 'textarea' },
            { key: 'phone', label: 'Telepon', type: 'text' },
            { key: 'email', label: 'Email', type: 'email' },
            { key: 'npwp', label: 'NPWP', type: 'text' },
            { key: 'timezone', label: 'Zona Waktu', type: 'select' },
          ].map((field) => (
            <div key={field.key} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
              <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea
                  value={form[field.key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1] focus:ring-1 focus:ring-[#6366f1] resize-none"
                />
              ) : field.type === 'select' ? (
                <select
                  value={form[field.key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  className="w-full h-9 px-3 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] focus:outline-none focus:border-[#6366f1]"
                >
                  <option value="Asia/Jakarta">Asia/Jakarta (WIB)</option>
                  <option value="Asia/Makassar">Asia/Makassar (WITA)</option>
                  <option value="Asia/Jayapura">Asia/Jayapura (WIT)</option>
                </select>
              ) : (
                <input
                  type={field.type}
                  value={form[field.key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  className="w-full h-9 px-3 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1] focus:ring-1 focus:ring-[#6366f1]"
                />
              )}
            </div>
          ))}
        </div>

        {/* Save Button */}
        <div className="pt-4 border-t border-[#1f2937]">
          <Button onClick={handleSave} className="bg-[#6366f1] hover:bg-[#818cf8] text-white">
            Simpan Perubahan
          </Button>
        </div>
      </div>
    </div>
  );
}
