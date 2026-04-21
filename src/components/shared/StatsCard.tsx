// ============================================
// StatsCard — Dashboard Metric Card
// ============================================

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, type LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  iconColor?: string;
  iconBgColor?: string;
  onClick?: () => void;
  delay?: number;
}

export default function StatsCard({
  title,
  value,
  change,
  icon: Icon,
  iconColor = '#6366f1',
  iconBgColor = 'rgba(99,102,241,0.15)',
  onClick,
  delay = 0,
}: StatsCardProps) {
  const isPositive = change !== undefined && change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      onClick={onClick}
      className={`bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.03)] hover:shadow-md transition-shadow ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: iconBgColor }}
        >
          <Icon className="w-5 h-5" style={{ color: iconColor }} />
        </div>
        {change !== undefined && (
          <div
            className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
              isPositive
                ? 'bg-[rgba(16,185,129,0.1)] text-[#10b981]'
                : 'bg-[rgba(239,68,68,0.1)] text-[#ef4444]'
            }`}
          >
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {Math.abs(change)}%
          </div>
        )}
      </div>
      <div className="font-mono text-2xl font-semibold text-[#f9fafb] tracking-tight">
        {typeof value === 'number' ? value.toLocaleString('id-ID') : value}
      </div>
      <p className="text-xs text-[#6b7280] mt-1">{title}</p>
    </motion.div>
  );
}
