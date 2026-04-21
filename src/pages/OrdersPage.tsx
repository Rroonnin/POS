// ============================================
// Orders Page — Transaction Management
// ============================================

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Eye, Printer, Ban, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DataTable from '@/components/shared/DataTable';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import { useAuthStore } from '@/stores/authStore';
import { mockOrdersApi } from '@/lib/mock/mockApi';
import type { Order } from '@/types';
import { toast } from 'sonner';

export default function OrdersPage() {
  const { tenant } = useAuthStore();
  const tenantId = tenant?.id || 'tenant-1';
  const [statusFilter, setStatusFilter] = useState('');
  const [voidOrder, setVoidOrder] = useState<Order | null>(null);
  const [voidReason, setVoidReason] = useState('');

  const { data: ordersData, isLoading, refetch } = useQuery({
    queryKey: ['orders', tenantId, statusFilter],
    queryFn: () => mockOrdersApi.list(tenantId, {
      status: statusFilter || undefined,
      limit: 20,
    }),
  });

  const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

  const handleVoid = async () => {
    if (!voidOrder || !voidReason) return;
    await mockOrdersApi.voidOrder(voidOrder.id, voidReason);
    setVoidOrder(null);
    setVoidReason('');
    refetch();
    toast.success('Transaksi di-void');
  };

  const statusBadge = (status: string) => {
    switch (status) {
      case 'paid': return { label: 'Lunas', class: 'bg-[rgba(16,185,129,0.15)] text-[#10b981]' };
      case 'pending': return { label: 'Pending', class: 'bg-[rgba(245,158,11,0.15)] text-[#f59e0b]' };
      case 'voided': return { label: 'Void', class: 'bg-[rgba(239,68,68,0.15)] text-[#ef4444]' };
      case 'refunded': return { label: 'Refund', class: 'bg-[rgba(107,114,128,0.15)] text-[#6b7280]' };
      default: return { label: status, class: 'bg-[rgba(107,114,128,0.15)] text-[#6b7280]' };
    }
  };

  const paymentLabel = (method: string) => {
    const map: Record<string, string> = {
      cash: 'Tunai',
      qris: 'QRIS',
      debit_card: 'Debit',
      credit_card: 'Kredit',
      ewallet: 'E-Wallet',
    };
    return map[method] || method;
  };

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[#f9fafb] tracking-tight">Transaksi</h1>
            <p className="text-sm text-[#6b7280] mt-0.5">Kelola dan pantau semua transaksi</p>
          </div>
          <Button variant="outline" className="bg-transparent border-[#1f2937] text-[#9ca3af] hover:bg-[#111827] hover:text-[#f9fafb]">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="mb-4 flex flex-wrap gap-3">
        <div className="flex gap-1 bg-[#0a0f1c] border border-[#1f2937] rounded-lg p-0.5">
          {[
            { value: '', label: 'Semua' },
            { value: 'paid', label: 'Lunas' },
            { value: 'pending', label: 'Pending' },
            { value: 'voided', label: 'Void' },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                statusFilter === f.value ? 'bg-[#6366f1] text-white' : 'text-[#9ca3af] hover:text-[#f9fafb]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        <DataTable
          columns={[
            { key: 'order_number', header: 'No. Order', render: (row: Order) => (
              <span className="font-mono text-[#818cf8] text-sm">{row.order_number}</span>
            )},
            { key: 'created_at', header: 'Waktu', render: (row: Order) => (
              <span className="text-sm text-[#9ca3af]">
                {new Date(row.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
              </span>
            )},
            { key: 'customer', header: 'Pelanggan', render: (row: Order) => (
              <span className="text-sm text-[#f9fafb]">{row.customer_name || 'Umum'}</span>
            )},
            { key: 'items', header: 'Item', render: (row: Order) => (
              <span className="text-sm text-[#9ca3af]">{row.items.length} item</span>
            )},
            { key: 'total', header: 'Total', render: (row: Order) => (
              <span className="text-sm font-medium text-[#f9fafb]">{formatIDR(row.total_amount)}</span>
            )},
            { key: 'payment', header: 'Pembayaran', render: (row: Order) => (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#111827] text-[#9ca3af] font-medium">
                {paymentLabel(row.payment_method)}
              </span>
            )},
            { key: 'status', header: 'Status', render: (row: Order) => {
              const s = statusBadge(row.status);
              return <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${s.class}`}>{s.label}</span>;
            }},
            { key: 'actions', header: '', render: (row: Order) => (
              <div className="flex items-center gap-1">
                <button className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827] transition-colors">
                  <Eye className="w-3.5 h-3.5" />
                </button>
                <button className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827] transition-colors">
                  <Printer className="w-3.5 h-3.5" />
                </button>
                {row.status === 'paid' && (
                  <button
                    onClick={() => setVoidOrder(row)}
                    className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#ef4444] hover:bg-[rgba(239,68,68,0.1)] transition-colors"
                  >
                    <Ban className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )},
          ]}
          data={ordersData?.data || []}
          total={ordersData?.total || 0}
          isLoading={isLoading}
          emptyMessage="Tidak ada transaksi"
        />
      </motion.div>

      {/* Void Dialog */}
      <ConfirmDialog
        open={!!voidOrder}
        title="Void Transaksi"
        description={`Void transaksi ${voidOrder?.order_number}? Masukkan alasan void:`}
        confirmLabel="Void"
        onConfirm={handleVoid}
        onCancel={() => { setVoidOrder(null); setVoidReason(''); }}
        variant="danger"
      />
      {!!voidOrder && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center pointer-events-none">
          <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-lg p-4 mt-32 pointer-events-auto">
            <textarea
              value={voidReason}
              onChange={(e) => setVoidReason(e.target.value)}
              placeholder="Alasan void..."
              className="w-64 h-20 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] p-2 focus:outline-none focus:border-[#6366f1]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
