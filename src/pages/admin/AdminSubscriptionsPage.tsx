// ============================================
// Admin: Subscriptions Management
// ============================================

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import DataTable from '@/components/shared/DataTable';
import { mockAdminApi } from '@/lib/mock/mockApi';
import type { Subscription } from '@/types';

export default function AdminSubscriptionsPage() {
  const { data: subscriptions = [], isLoading } = useQuery({
    queryKey: ['admin-subscriptions'],
    queryFn: () => mockAdminApi.listSubscriptions(),
  });

  const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

  const statusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4 text-[#10b981]" />;
      case 'trial': return <Clock className="w-4 h-4 text-[#f59e0b]" />;
      default: return <XCircle className="w-4 h-4 text-[#ef4444]" />;
    }
  };

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-semibold text-[#f9fafb] tracking-tight">Subscriptions</h1>
        <p className="text-sm text-[#6b7280] mt-0.5">Kelola semua langganan tenant</p>
      </motion.div>

      <DataTable
        columns={[
          { key: 'id', header: 'ID', render: (row: Subscription) => <span className="text-sm font-mono text-[#818cf8]">{row.id}</span> },
          { key: 'tenant', header: 'Tenant', render: (row: Subscription) => <span className="text-sm text-[#f9fafb]">{row.tenant_id}</span> },
          { key: 'plan', header: 'Paket', render: (row: Subscription) => (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#111827] text-[#9ca3af] font-semibold uppercase">{row.plan}</span>
          )},
          { key: 'status', header: 'Status', render: (row: Subscription) => (
            <div className="flex items-center gap-1.5">
              {statusIcon(row.status)}
              <span className="text-sm text-[#9ca3af] capitalize">{row.status}</span>
            </div>
          )},
          { key: 'price', header: 'Harga', render: (row: Subscription) => <span className="text-sm text-[#f9fafb]">{formatIDR(row.price)}</span> },
          { key: 'expires', header: 'Berakhir', render: (row: Subscription) => (
            <span className="text-sm text-[#9ca3af]">{new Date(row.expires_at).toLocaleDateString('id-ID')}</span>
          )},
        ]}
        data={subscriptions}
        isLoading={isLoading}
        emptyMessage="Tidak ada subscription"
      />
    </div>
  );
}
