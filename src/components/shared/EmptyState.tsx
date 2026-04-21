// ============================================
// EmptyState — Empty State with Illustration
// ============================================

import { Inbox, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  icon?: LucideIcon;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export default function EmptyState({
  icon: Icon = Inbox,
  title = 'Tidak ada data',
  description = 'Belum ada data yang tersedia.',
  actionLabel,
  onAction,
  className = '',
}: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center py-12 text-center ${className}`}>
      <div className="w-16 h-16 rounded-2xl bg-[#111827] border border-[#1f2937] flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-[#374151]" />
      </div>
      <h3 className="text-base font-semibold text-[#f9fafb] mb-1">{title}</h3>
      <p className="text-sm text-[#6b7280] max-w-sm mb-4">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} className="bg-[#6366f1] hover:bg-[#818cf8] text-white">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
