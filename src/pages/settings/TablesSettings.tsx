// ============================================
// Tables Settings — Table Management
// ============================================

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import { useAuthStore } from '@/stores/authStore';
import { mockTablesApi } from '@/lib/mock/mockApi';
import type { Table } from '@/types';
import { toast } from 'sonner';

export default function TablesSettings() {
  const { tenant } = useAuthStore();
  const tenantId = tenant?.id || 'tenant-1';
  const [deleteTable, setDeleteTable] = useState<Table | null>(null);

  const { data: tables = [], isLoading: _tl, refetch } = useQuery({
    queryKey: ['tables', tenantId],
    queryFn: () => mockTablesApi.list(tenantId),
  });

  const handleDelete = async () => {
    if (!deleteTable) return;
    await mockTablesApi.delete(deleteTable.id);
    setDeleteTable(null);
    refetch();
    toast.success('Meja dihapus');
  };

  const statusStyle = (status: string) => {
    switch (status) {
      case 'available': return 'bg-[rgba(16,185,129,0.15)] text-[#10b981] border-green-800/30';
      case 'occupied': return 'bg-[rgba(245,158,11,0.15)] text-[#f59e0b] border-amber-800/30';
      case 'reserved': return 'bg-[rgba(59,130,246,0.15)] text-[#3b82f6] border-blue-800/30';
      default: return 'bg-[rgba(107,114,128,0.15)] text-[#6b7280]';
    }
  };

  const statusLabel = (status: string) => {
    const map: Record<string, string> = { available: 'Tersedia', occupied: 'Terisi', reserved: 'Dipesan' };
    return map[status] || status;
  };

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-[#f9fafb]">Manajemen Meja</h2>
            <p className="text-sm text-[#6b7280] mt-0.5">Atur nomor meja dan kapasitas</p>
          </div>
          <Button className="bg-[#6366f1] hover:bg-[#818cf8] text-white">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Meja
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {tables.map((table, i) => (
          <motion.div
            key={table.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`bg-[#0a0f1c] border rounded-xl p-4 ${statusStyle(table.status)}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-lg font-bold">Meja {table.number}</h3>
                <p className="text-xs opacity-70">Kapasitas: {table.capacity} orang</p>
              </div>
              <div className="flex gap-1">
                <button className="w-6 h-6 rounded flex items-center justify-center opacity-60 hover:opacity-100 hover:bg-white/10">
                  <Pencil className="w-3 h-3" />
                </button>
                <button
                  onClick={() => setDeleteTable(table)}
                  className="w-6 h-6 rounded flex items-center justify-center opacity-60 hover:opacity-100 hover:bg-white/10"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
            <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium bg-white/10`}>
              {statusLabel(table.status)}
            </span>
            {table.section && <p className="text-[10px] opacity-50 mt-1">{table.section}</p>}
          </motion.div>
        ))}
      </div>

      <ConfirmDialog
        open={!!deleteTable}
        title="Hapus Meja"
        description={`Hapus meja nomor ${deleteTable?.number}?`}
        confirmLabel="Hapus"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTable(null)}
        variant="danger"
      />
    </div>
  );
}
