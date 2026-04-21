// ============================================
// Admin: Tenants Management
// ============================================

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Shield, Search, Eye, Pencil, CheckCircle } from 'lucide-react';
import DataTable from '@/components/shared/DataTable';
import StatsCard from '@/components/shared/StatsCard';
import { mockAdminApi } from '@/lib/mock/mockApi';
import type { Tenant } from '@/types';

export default function TenantsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { data: tenants = [], isLoading } = useQuery({
    queryKey: ['admin-tenants'],
    queryFn: () => mockAdminApi.listTenants(),
  });

  const { data: analytics } = useQuery({
    queryKey: ['admin-analytics'],
    queryFn: () => mockAdminApi.getAnalytics(),
  });

  const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

  const filteredTenants = tenants.filter((t) =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.subdomain.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const statusBadge = (status: string) => {
    switch (status) {
      case 'active': return { label: 'Aktif', class: 'bg-[rgba(16,185,129,0.15)] text-[#10b981]' };
      case 'trial': return { label: 'Trial', class: 'bg-[rgba(245,158,11,0.15)] text-[#f59e0b]' };
      case 'suspended': return { label: 'Suspended', class: 'bg-[rgba(239,68,68,0.15)] text-[#ef4444]' };
      case 'expired': return { label: 'Expired', class: 'bg-[rgba(107,114,128,0.15)] text-[#6b7280]' };
      default: return { label: status, class: 'bg-[rgba(107,114,128,0.15)] text-[#6b7280]' };
    }
  };

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[#f9fafb] tracking-tight">Manajemen Tenant</h1>
            <p className="text-sm text-[#6b7280] mt-0.5">Kelola semua tenant dalam platform</p>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Total Tenants" value={analytics?.total_tenants || 0} icon={Shield} iconColor="#6366f1" iconBgColor="rgba(99,102,241,0.15)" />
        <StatsCard title="Active Trials" value={analytics?.active_trials || 0} icon={CheckCircle} iconColor="#f59e0b" iconBgColor="rgba(245,158,11,0.15)" />
        <StatsCard title="Paid Subscriptions" value={analytics?.paid_subscriptions || 0} icon={CheckCircle} iconColor="#10b981" iconBgColor="rgba(16,185,129,0.15)" />
        <StatsCard title="MRR" value={formatIDR(analytics?.mrr || 0)} icon={Shield} iconColor="#8b5cf6" iconBgColor="rgba(139,92,246,0.15)" />
      </div>

      {/* Search */}
      <div className="mb-4 relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
        <input
          type="text"
          placeholder="Cari tenant..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full h-9 pl-9 pr-4 bg-[#0a0f1c] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1]"
        />
      </div>

      {/* Table */}
      <DataTable
        columns={[
          { key: 'name', header: 'Tenant', render: (row: Tenant) => (
            <div>
              <p className="text-sm font-medium text-[#f9fafb]">{row.name}</p>
              <p className="text-[11px] text-[#6b7280]">{row.subdomain}.kassapos.id</p>
            </div>
          )},
          { key: 'plan', header: 'Paket', render: (row: Tenant) => (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#111827] text-[#9ca3af] font-semibold uppercase">{row.subscription_plan}</span>
          )},
          { key: 'status', header: 'Status', render: (row: Tenant) => {
            const s = statusBadge(row.subscription_status);
            return <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${s.class}`}>{s.label}</span>;
          }},
          { key: 'expires', header: 'Berakhir', render: (row: Tenant) => (
            <span className="text-sm text-[#9ca3af]">{new Date(row.subscription_expires_at).toLocaleDateString('id-ID')}</span>
          )},
          { key: 'actions', header: '', render: (_row: Tenant) => (
            <div className="flex items-center gap-1">
              <button className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827]"><Eye className="w-3.5 h-3.5" /></button>
              <button className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827]"><Pencil className="w-3.5 h-3.5" /></button>
            </div>
          )},
        ]}
        data={filteredTenants}
        isLoading={isLoading}
        emptyMessage="Tidak ada tenant"
      />
    </div>
  );
}
