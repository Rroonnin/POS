// ============================================
// Reports Page — Analytics & Reports
// ============================================

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Package,
  Users,
  Warehouse,
  DollarSign,
  Download,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { Button } from '@/components/ui/button';
import DataTable from '@/components/shared/DataTable';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import { useAuthStore } from '@/stores/authStore';
import { mockReportsApi } from '@/lib/mock/mockApi';
import type { ProductReport, CashierReport, InventoryReport } from '@/types';

type ReportTab = 'sales' | 'products' | 'cashiers' | 'inventory';

export default function ReportsPage() {
  const { tenant } = useAuthStore();
  const tenantId = tenant?.id || 'tenant-1';
  const [activeTab, setActiveTab] = useState<ReportTab>('sales');

  const { data: salesData, isLoading: salesLoading } = useQuery({
    queryKey: ['daily-sales-report', tenantId],
    queryFn: () => mockReportsApi.getDailySales(tenantId, 7),
  });

  const { data: productReport } = useQuery({
    queryKey: ['product-report-data', tenantId],
    queryFn: () => mockReportsApi.getProductReport(tenantId),
  });

  const { data: cashierReport } = useQuery({
    queryKey: ['cashier-report', tenantId],
    queryFn: () => mockReportsApi.getCashierReport(tenantId),
  });

  const { data: inventoryReport } = useQuery({
    queryKey: ['inventory-report', tenantId],
    queryFn: () => mockReportsApi.getInventoryReport(tenantId),
  });

  const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

  const totalRevenue = salesData?.reduce((s, d) => s + d.revenue, 0) || 0;
  const totalTransactions = salesData?.reduce((s, d) => s + d.transaction_count, 0) || 0;
  const avgOrderValue = totalTransactions > 0 ? Math.round(totalRevenue / totalTransactions) : 0;

  const tabs = [
    { id: 'sales' as ReportTab, label: 'Penjualan', icon: TrendingUp },
    { id: 'products' as ReportTab, label: 'Produk', icon: Package },
    { id: 'cashiers' as ReportTab, label: 'Kasir', icon: Users },
    { id: 'inventory' as ReportTab, label: 'Inventori', icon: Warehouse },
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[#f9fafb] tracking-tight">Laporan</h1>
            <p className="text-sm text-[#6b7280] mt-0.5">Analisis dan laporan bisnis Anda</p>
          </div>
          <Button variant="outline" className="bg-transparent border-[#1f2937] text-[#9ca3af] hover:bg-[#111827] hover:text-[#f9fafb]">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Pendapatan', value: formatIDR(totalRevenue), icon: DollarSign, color: '#6366f1' },
          { label: 'Total Transaksi', value: totalTransactions.toLocaleString('id-ID'), icon: TrendingUp, color: '#10b981' },
          { label: 'Rata-rata Order', value: formatIDR(avgOrderValue), icon: Package, color: '#f59e0b' },
          { label: 'Total Pajak', value: formatIDR(salesData?.reduce((s, d) => s + d.tax_amount, 0) || 0), icon: DollarSign, color: '#8b5cf6' },
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <card.icon className="w-4 h-4" style={{ color: card.color }} />
              <span className="text-xs text-[#6b7280]">{card.label}</span>
            </div>
            <p className="text-lg font-semibold text-[#f9fafb] font-mono">{card.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-1 mb-6 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id ? 'bg-[#6366f1] text-white' : 'text-[#9ca3af] hover:text-[#f9fafb]'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'sales' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5 mb-6">
            <h2 className="text-sm font-semibold text-[#f9fafb] mb-4">Tren Penjualan Harian</h2>
            {salesLoading ? (
              <LoadingSkeleton variant="chart" />
            ) : (
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={salesData || []}>
                  <defs>
                    <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="date" tickFormatter={(v) => new Date(v).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} stroke="#6b7280" fontSize={11} />
                  <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} stroke="#6b7280" fontSize={11} />
                  <Tooltip contentStyle={{ background: '#0a0f1c', border: '1px solid #1f2937', borderRadius: '8px', color: '#f9fafb', fontSize: '12px' }} formatter={(v: number) => [formatIDR(v)]} />
                  <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#salesGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </motion.div>
      )}

      {activeTab === 'products' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5">
            <h2 className="text-sm font-semibold text-[#f9fafb] mb-4">Produk Terlaris</h2>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={(productReport || []).slice(0, 8)} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="product_name" type="category" width={100} tick={{ fill: '#9ca3af', fontSize: 10 }} tickFormatter={(v: string) => v.length > 12 ? v.slice(0, 12) + '...' : v} />
                <Tooltip contentStyle={{ background: '#0a0f1c', border: '1px solid #1f2937', borderRadius: '8px', color: '#f9fafb', fontSize: '12px' }} formatter={(v: number) => [formatIDR(v)]} />
                <Bar dataKey="revenue" fill="#6366f1" radius={[0, 6, 6, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5">
            <h2 className="text-sm font-semibold text-[#f9fafb] mb-4">Detail Produk</h2>
            <DataTable
              columns={[
                { key: 'product_name', header: 'Produk', render: (row: ProductReport) => <span className="text-sm text-[#f9fafb]">{row.product_name}</span> },
                { key: 'qty', header: 'Terjual', render: (row: ProductReport) => <span className="text-sm text-[#9ca3af]">{row.quantity_sold}</span> },
                { key: 'revenue', header: 'Pendapatan', render: (row: ProductReport) => <span className="text-sm text-[#f9fafb]">{formatIDR(row.revenue)}</span> },
                { key: 'profit', header: 'Profit', render: (row: ProductReport) => <span className="text-sm text-[#10b981]">{formatIDR(row.profit)}</span> },
              ]}
              data={(productReport || []).slice(0, 10)}
              emptyMessage="Tidak ada data produk"
            />
          </div>
        </motion.div>
      )}

      {activeTab === 'cashiers' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5">
            <DataTable
              columns={[
                { key: 'name', header: 'Kasir', render: (row: CashierReport) => <span className="text-sm font-medium text-[#f9fafb]">{row.cashier_name}</span> },
                { key: 'transactions', header: 'Transaksi', render: (row: CashierReport) => <span className="text-sm text-[#9ca3af]">{row.transaction_count}</span> },
                { key: 'sales', header: 'Total Penjualan', render: (row: CashierReport) => <span className="text-sm font-medium text-[#f9fafb]">{formatIDR(row.total_sales)}</span> },
                { key: 'avg', header: 'Rata-rata', render: (row: CashierReport) => <span className="text-sm text-[#9ca3af]">{formatIDR(row.average_order)}</span> },
                { key: 'voids', header: 'Void', render: (row: CashierReport) => <span className="text-sm text-[#ef4444]">{row.void_count}</span> },
              ]}
              data={cashierReport || []}
              emptyMessage="Tidak ada data kasir"
            />
          </div>
        </motion.div>
      )}

      {activeTab === 'inventory' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5">
            <DataTable
              columns={[
                { key: 'product', header: 'Produk', render: (row: InventoryReport) => <span className="text-sm text-[#f9fafb]">{row.product_name}</span> },
                { key: 'stock', header: 'Stok', render: (row: InventoryReport) => <span className="text-sm text-[#f9fafb]">{row.current_stock}</span> },
                { key: 'threshold', header: 'Batas Minimum', render: (row: InventoryReport) => <span className="text-sm text-[#6b7280]">{row.low_stock_threshold}</span> },
                { key: 'status', header: 'Status', render: (row: InventoryReport) => (
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                    row.status === 'normal' ? 'bg-[rgba(16,185,129,0.15)] text-[#10b981]' :
                    row.status === 'low' ? 'bg-[rgba(245,158,11,0.15)] text-[#f59e0b]' :
                    'bg-[rgba(239,68,68,0.15)] text-[#ef4444]'
                  }`}>
                    {row.status === 'normal' ? 'Normal' : row.status === 'low' ? 'Rendah' : 'Habis'}
                  </span>
                )},
              ]}
              data={inventoryReport || []}
              emptyMessage="Tidak ada data inventori"
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}
