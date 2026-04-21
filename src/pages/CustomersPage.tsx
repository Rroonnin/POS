// ============================================
// Customers Page — Customer Management
// ============================================

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Plus, Search, Pencil, Eye, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DataTable from '@/components/shared/DataTable';
import { useAuthStore } from '@/stores/authStore';
import { mockCustomersApi } from '@/lib/mock/mockApi';
import type { Customer } from '@/types';

export default function CustomersPage() {
  const { tenant } = useAuthStore();
  const tenantId = tenant?.id || 'tenant-1';
  const [searchQuery, setSearchQuery] = useState('');

  const { data: customersData, isLoading } = useQuery({
    queryKey: ['customers', tenantId, searchQuery],
    queryFn: () => mockCustomersApi.list(tenantId, { search: searchQuery || undefined, limit: 20 }),
  });

  const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[#f9fafb] tracking-tight">Pelanggan</h1>
            <p className="text-sm text-[#6b7280] mt-0.5">Kelola pelanggan dan program loyalty</p>
          </div>
          <Button className="bg-[#6366f1] hover:bg-[#818cf8] text-white">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Pelanggan
          </Button>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="mb-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
          <input
            type="text"
            placeholder="Cari nama atau telepon..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-9 pr-4 bg-[#0a0f1c] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1] focus:ring-1 focus:ring-[#6366f1]"
          />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        <DataTable
          columns={[
            { key: 'name', header: 'Nama', render: (row: Customer) => (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center">
                  <span className="text-xs font-semibold text-white">{row.name.charAt(0).toUpperCase()}</span>
                </div>
                <span className="text-sm font-medium text-[#f9fafb]">{row.name}</span>
              </div>
            )},
            { key: 'phone', header: 'Telepon', render: (row: Customer) => (
              <span className="text-sm text-[#9ca3af]">{row.phone || '-'}</span>
            )},
            { key: 'email', header: 'Email', render: (row: Customer) => (
              <span className="text-sm text-[#9ca3af]">{row.email || '-'}</span>
            )},
            { key: 'points', header: 'Poin Loyalty', render: (row: Customer) => (
              <div className="flex items-center gap-1.5">
                <Gift className="w-3.5 h-3.5 text-[#f59e0b]" />
                <span className="text-sm font-medium text-[#f59e0b]">{row.loyalty_points.toLocaleString('id-ID')}</span>
              </div>
            )},
            { key: 'spent', header: 'Total Belanja', render: (row: Customer) => (
              <span className="text-sm font-medium text-[#f9fafb]">{formatIDR(row.total_spent)}</span>
            )},
            { key: 'visits', header: 'Kunjungan', render: (row: Customer) => (
              <span className="text-sm text-[#9ca3af]">{row.visit_count}x</span>
            )},
            { key: 'actions', header: '', render: (_row: Customer) => (
              <div className="flex items-center gap-1">
                <button className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827] transition-colors">
                  <Eye className="w-3.5 h-3.5" />
                </button>
                <button className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827] transition-colors">
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              </div>
            )},
          ]}
          data={customersData?.data || []}
          total={customersData?.total || 0}
          isLoading={isLoading}
          emptyMessage="Belum ada pelanggan terdaftar"
        />
      </motion.div>
    </div>
  );
}
