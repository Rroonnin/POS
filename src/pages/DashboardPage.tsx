// ============================================
// Dashboard Page — Analytics Overview
// ============================================

import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  ArrowRight,
  TrendingUp,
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
import StatsCard from '@/components/shared/StatsCard';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import { useAuthStore } from '@/stores/authStore';
import { mockOrders, mockProducts } from '@/lib/mock/mockData';
import { mockReportsApi } from '@/lib/mock/mockApi';
import { useQuery } from '@tanstack/react-query';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { tenant } = useAuthStore();
  const tenantId = tenant?.id || 'tenant-1';

  const { data: salesData, isLoading: salesLoading } = useQuery({
    queryKey: ['daily-sales', tenantId],
    queryFn: () => mockReportsApi.getDailySales(tenantId, 7),
  });

  const { data: productReport, isLoading: productsLoading } = useQuery({
    queryKey: ['product-report', tenantId],
    queryFn: () => mockReportsApi.getProductReport(tenantId),
  });

  // Compute stats from mock orders
  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayOrders = mockOrders.filter(
      (o) => o.tenant_id === tenantId && o.created_at.startsWith(today) && o.status === 'paid'
    );
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const yesterdayOrders = mockOrders.filter(
      (o) => o.tenant_id === tenantId && o.created_at.startsWith(yesterday) && o.status === 'paid'
    );

    const todayRevenue = todayOrders.reduce((s, o) => s + o.total_amount, 0);
    const yesterdayRevenue = yesterdayOrders.reduce((s, o) => s + o.total_amount, 0);
    const revenueChange = yesterdayRevenue > 0
      ? Math.round(((todayRevenue - yesterdayRevenue) / yesterdayRevenue) * 100)
      : 0;

    const todayTransactions = todayOrders.length;
    const yesterdayTransactions = yesterdayOrders.length;
    const transactionChange = yesterdayTransactions > 0
      ? Math.round(((todayTransactions - yesterdayTransactions) / yesterdayTransactions) * 100)
      : 0;

    const productsSold = todayOrders.reduce((s, o) => s + o.items.reduce((si, i) => si + i.quantity, 0), 0);

    return {
      todayRevenue,
      revenueChange,
      todayTransactions,
      transactionChange,
      productsSold,
      activeProducts: mockProducts.filter((p) => p.tenant_id === tenantId && p.is_active).length,
    };
  }, [tenantId]);

  const recentOrders = useMemo(() => {
    return mockOrders
      .filter((o) => o.tenant_id === tenantId)
      .slice(0, 8);
  }, [tenantId]);

  const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-[#f9fafb] tracking-tight">Dashboard</h1>
        <p className="text-sm text-[#6b7280] mt-0.5">
          Ringkasan bisnis hari ini, {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard
          title="Penjualan Hari Ini"
          value={formatIDR(stats.todayRevenue)}
          change={stats.revenueChange}
          icon={DollarSign}
          iconColor="#6366f1"
          iconBgColor="rgba(99,102,241,0.15)"
          onClick={() => navigate('/reports')}
          delay={0}
        />
        <StatsCard
          title="Transaksi"
          value={stats.todayTransactions}
          change={stats.transactionChange}
          icon={ShoppingCart}
          iconColor="#10b981"
          iconBgColor="rgba(16,185,129,0.15)"
          onClick={() => navigate('/orders')}
          delay={0.05}
        />
        <StatsCard
          title="Produk Terjual"
          value={stats.productsSold}
          icon={Package}
          iconColor="#f59e0b"
          iconBgColor="rgba(245,158,11,0.15)"
          delay={0.1}
        />
        <StatsCard
          title="Produk Aktif"
          value={stats.activeProducts}
          icon={Users}
          iconColor="#8b5cf6"
          iconBgColor="rgba(139,92,246,0.15)"
          onClick={() => navigate('/products')}
          delay={0.15}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* Sales Chart */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#f9fafb]">Penjualan Mingguan</h2>
            <button onClick={() => navigate('/reports')} className="text-xs text-[#6366f1] hover:text-[#818cf8] flex items-center gap-1">
              Lihat detail <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          {salesLoading ? (
            <LoadingSkeleton variant="chart" />
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={salesData || []}>
                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(v) => new Date(v).toLocaleDateString('id-ID', { weekday: 'short' })}
                  stroke="#6b7280"
                  fontSize={11}
                />
                <YAxis
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`}
                  stroke="#6b7280"
                  fontSize={11}
                />
                <Tooltip
                  contentStyle={{
                    background: '#0a0f1c',
                    border: '1px solid #1f2937',
                    borderRadius: '8px',
                    color: '#f9fafb',
                    fontSize: '12px',
                  }}
                  formatter={(value: number) => [formatIDR(value), 'Penjualan']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fill="url(#salesGradient)"
                  animationDuration={800}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        {/* Best Seller Chart */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#f9fafb]">Produk Terlaris</h2>
            <button onClick={() => navigate('/reports')} className="text-xs text-[#6366f1] hover:text-[#818cf8] flex items-center gap-1">
              Lihat detail <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          {productsLoading ? (
            <LoadingSkeleton variant="chart" />
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart
                data={(productReport || []).slice(0, 5)}
                layout="vertical"
                margin={{ left: 20 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  dataKey="product_name"
                  type="category"
                  width={100}
                  tick={{ fill: '#9ca3af', fontSize: 11 }}
                  tickFormatter={(v: string) => v.length > 12 ? v.slice(0, 12) + '...' : v}
                />
                <Tooltip
                  contentStyle={{
                    background: '#0a0f1c',
                    border: '1px solid #1f2937',
                    borderRadius: '8px',
                    color: '#f9fafb',
                    fontSize: '12px',
                  }}
                  formatter={(value: number) => [formatIDR(value), 'Revenue']}
                />
                <Bar
                  dataKey="revenue"
                  fill="#6366f1"
                  radius={[0, 6, 6, 0]}
                  barSize={20}
                >
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#f9fafb]">Transaksi Terbaru</h2>
            <button onClick={() => navigate('/orders')} className="text-xs text-[#6366f1] hover:text-[#818cf8] flex items-center gap-1">
              Lihat semua <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-1">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                onClick={() => navigate('/orders')}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-[#111827] cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[rgba(99,102,241,0.1)] flex items-center justify-center">
                    <span className="text-[10px] font-mono font-semibold text-[#818cf8]">
                      #{order.order_number.split('-')[1]}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-[#f9fafb] font-medium">{order.customer_name || 'Pelanggan Umum'}</p>
                    <p className="text-[11px] text-[#6b7280]">{order.items.length} item</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-[#f9fafb]">{formatIDR(order.total_amount)}</p>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                      order.status === 'paid'
                        ? 'bg-[rgba(16,185,129,0.15)] text-[#10b981]'
                        : order.status === 'voided'
                        ? 'bg-[rgba(239,68,68,0.15)] text-[#ef4444]'
                        : 'bg-[rgba(245,158,11,0.15)] text-[#f59e0b]'
                    }`}
                  >
                    {order.status === 'paid' ? 'Lunas' : order.status === 'voided' ? 'Void' : 'Pending'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.25 }}
          className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5"
        >
          <h2 className="text-sm font-semibold text-[#f9fafb] mb-4">Aksi Cepat</h2>
          <div className="grid grid-cols-1 gap-2">
            {[
              { label: 'Buka POS', desc: 'Mulai transaksi baru', icon: ShoppingCart, path: '/pos', color: '#6366f1' },
              { label: 'Tambah Produk', desc: 'Tambah produk baru', icon: Package, path: '/products', color: '#10b981' },
              { label: 'Lihat Laporan', desc: 'Analisis penjualan', icon: TrendingUp, path: '/reports', color: '#f59e0b' },
              { label: 'Pengaturan', desc: 'Konfigurasi toko', icon: Users, path: '/settings/store', color: '#8b5cf6' },
            ].map((action) => (
              <button
                key={action.path}
                onClick={() => navigate(action.path)}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#111827] transition-colors text-left group"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${action.color}20` }}
                >
                  <action.icon className="w-4 h-4" style={{ color: action.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#f9fafb] group-hover:text-[#818cf8] transition-colors">
                    {action.label}
                  </p>
                  <p className="text-[11px] text-[#6b7280]">{action.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#374151] group-hover:text-[#6366f1] transition-colors" />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
