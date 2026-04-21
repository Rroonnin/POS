// ============================================
// Admin: Global Analytics
// ============================================

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import StatsCard from '@/components/shared/StatsCard';
import { mockAdminApi } from '@/lib/mock/mockApi';

const COLORS = ['#6366f1', '#10b981', '#f59e0b'];

export default function AdminAnalyticsPage() {
  const { data: analytics } = useQuery({
    queryKey: ['admin-analytics'],
    queryFn: () => mockAdminApi.getAnalytics(),
  });

  const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-semibold text-[#f9fafb] tracking-tight">Analytics Global</h1>
        <p className="text-sm text-[#6b7280] mt-0.5">Statistik seluruh platform</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Total Tenants" value={analytics?.total_tenants || 0} icon={Users} iconColor="#6366f1" iconBgColor="rgba(99,102,241,0.15)" delay={0} />
        <StatsCard title="MRR" value={formatIDR(analytics?.mrr || 0)} icon={DollarSign} iconColor="#10b981" iconBgColor="rgba(16,185,129,0.15)" delay={0.05} />
        <StatsCard title="Trial Aktif" value={analytics?.active_trials || 0} icon={TrendingUp} iconColor="#f59e0b" iconBgColor="rgba(245,158,11,0.15)" delay={0.1} />
        <StatsCard title="Paid Subs" value={analytics?.paid_subscriptions || 0} icon={BarChart3} iconColor="#8b5cf6" iconBgColor="rgba(139,92,246,0.15)" delay={0.15} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[#f9fafb] mb-4">Pertumbuhan Tenant</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={analytics?.tenant_growth || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="month" stroke="#6b7280" fontSize={11} />
              <YAxis stroke="#6b7280" fontSize={11} />
              <Tooltip contentStyle={{ background: '#0a0f1c', border: '1px solid #1f2937', borderRadius: '8px', color: '#f9fafb', fontSize: '12px' }} />
              <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[#f9fafb] mb-4">Revenue by Plan</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={analytics?.revenue_by_plan || []}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                dataKey="revenue"
                nameKey="plan"
                paddingAngle={4}
              >
                {(analytics?.revenue_by_plan || []).map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#0a0f1c', border: '1px solid #1f2937', borderRadius: '8px', color: '#f9fafb', fontSize: '12px' }} formatter={(v: number) => [formatIDR(v)]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {(analytics?.revenue_by_plan || []).map((item, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="text-xs text-[#9ca3af]">{item.plan}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
