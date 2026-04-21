// ============================================
// Categories Page — Category Management
// ============================================

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Coffee, UtensilsCrossed, Cookie, IceCreamCone, Package, CupSoda } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import { useAuthStore } from '@/stores/authStore';
import { mockCategoriesApi, mockProductsApi } from '@/lib/mock/mockApi';
import type { Category } from '@/types';
import { toast } from 'sonner';

const iconMap: Record<string, React.ElementType> = {
  Coffee, UtensilsCrossed, Cookie, IceCreamCone, Package, CupSoda,
};

export default function CategoriesPage() {
  const { tenant } = useAuthStore();
  const tenantId = tenant?.id || 'tenant-1';
  const [deleteCategory, setDeleteCategory] = useState<Category | null>(null);

  const { data: categories = [], isLoading: _cl, refetch } = useQuery({
    queryKey: ['categories', tenantId],
    queryFn: () => mockCategoriesApi.list(tenantId),
  });

  const { data: products = [] } = useQuery({
    queryKey: ['products', tenantId],
    queryFn: () => mockProductsApi.list(tenantId),
  });

  const productCount = (catId: string) => products.filter((p) => p.category_id === catId).length;

  const handleDelete = async () => {
    if (!deleteCategory) return;
    await mockCategoriesApi.delete(deleteCategory.id);
    setDeleteCategory(null);
    refetch();
    toast.success('Kategori dihapus');
  };

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[#f9fafb] tracking-tight">Kategori</h1>
            <p className="text-sm text-[#6b7280] mt-0.5">Kelompokkan produk Anda dalam kategori</p>
          </div>
          <Button className="bg-[#6366f1] hover:bg-[#818cf8] text-white">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Kategori
          </Button>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map((category, i) => {
          const Icon = iconMap[category.icon] || Package;
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5 hover:border-[#374151] transition-colors group"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: category.color }} />
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827]">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteCategory(category)}
                    className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#ef4444] hover:bg-[rgba(239,68,68,0.1)]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <h3 className="text-base font-semibold text-[#f9fafb] mb-1">{category.name}</h3>
              <p className="text-sm text-[#6b7280]">{productCount(category.id)} produk</p>
              <div className="mt-3 w-full bg-[#111827] rounded-full h-1.5">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, (productCount(category.id) / 5) * 100)}%`,
                    backgroundColor: category.color,
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {categories.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-[#6b7280]">
          <Package className="w-12 h-12 mb-3 text-[#374151]" />
          <p className="text-sm">Belum ada kategori</p>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteCategory}
        title="Hapus Kategori"
        description={`Hapus kategori "${deleteCategory?.name}"? Produk dalam kategori ini tidak akan terhapus.`}
        confirmLabel="Hapus"
        onConfirm={handleDelete}
        onCancel={() => setDeleteCategory(null)}
        variant="danger"
      />
    </div>
  );
}
