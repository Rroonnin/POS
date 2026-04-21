// ============================================
// Products Page — Product Management
// ============================================

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import {
  Plus,
  Search,
  Pencil,
  Eye,
  EyeOff,
  Trash2,
  Grid3X3,
  List,
  Upload,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import DataTable from '@/components/shared/DataTable';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import { useAuthStore } from '@/stores/authStore';
import { mockProductsApi, mockCategoriesApi } from '@/lib/mock/mockApi';
import type { Product } from '@/types';
import { toast } from 'sonner';

export default function ProductsPage() {
  const { tenant } = useAuthStore();
  const tenantId = tenant?.id || 'tenant-1';
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);

  const { data: products = [], isLoading, refetch } = useQuery({
    queryKey: ['products', tenantId, selectedCategory, searchQuery],
    queryFn: () => mockProductsApi.list(tenantId, {
      category_id: selectedCategory || undefined,
      search: searchQuery || undefined,
    }),
  });

  const { data: categories = [] } = useQuery({
    queryKey: ['categories', tenantId],
    queryFn: () => mockCategoriesApi.list(tenantId),
  });

  const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

  const handleToggleActive = async (product: Product) => {
    await mockProductsApi.update(product.id, { is_active: !product.is_active });
    refetch();
    toast.success(`Produk ${product.is_active ? 'dinonaktifkan' : 'diaktifkan'}`);
  };

  const handleDelete = async () => {
    if (!deleteProduct) return;
    await mockProductsApi.delete(deleteProduct.id);
    setDeleteProduct(null);
    refetch();
    toast.success('Produk dihapus');
  };

  const stockStatus = (product: Product) => {
    if (!product.track_inventory) return null;
    if (product.stock_quantity === 0) return { label: 'Habis', color: 'text-red-500 bg-red-50' };
    if (product.stock_quantity <= product.low_stock_threshold) return { label: 'Rendah', color: 'text-amber-600 bg-amber-50' };
    return { label: 'Tersedia', color: 'text-green-600 bg-green-50' };
  };

  return (
    <div>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-[#f9fafb] tracking-tight">Produk</h1>
            <p className="text-sm text-[#6b7280] mt-0.5">Kelola produk dan inventori toko Anda</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="bg-transparent border-[#1f2937] text-[#9ca3af] hover:bg-[#111827] hover:text-[#f9fafb]">
              <Upload className="w-4 h-4 mr-2" />
              Import CSV
            </Button>
            <Button className="bg-[#6366f1] hover:bg-[#818cf8] text-white">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Produk
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="mb-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[240px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
          <input
            type="text"
            placeholder="Cari produk, SKU, atau barcode..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-9 pr-4 bg-[#0a0f1c] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1] focus:ring-1 focus:ring-[#6366f1]"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="h-9 px-3 bg-[#0a0f1c] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] focus:outline-none focus:border-[#6366f1]"
        >
          <option value="">Semua Kategori</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <div className="flex bg-[#0a0f1c] border border-[#1f2937] rounded-lg overflow-hidden">
          <button
            onClick={() => setViewMode('grid')}
            className={`h-9 px-3 flex items-center ${viewMode === 'grid' ? 'bg-[#6366f1] text-white' : 'text-[#6b7280] hover:text-[#f9fafb]'}`}
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`h-9 px-3 flex items-center ${viewMode === 'table' ? 'bg-[#6366f1] text-white' : 'text-[#6b7280] hover:text-[#f9fafb]'}`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* Content */}
      {viewMode === 'table' ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          <DataTable
            columns={[
              {
                key: 'name',
                header: 'Produk',
                render: (row: Product) => (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center shrink-0">
                      <span className="text-xs font-semibold text-slate-400">
                        {row.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#f9fafb]">{row.name}</p>
                      <p className="text-[11px] text-[#6b7280]">{row.sku}</p>
                    </div>
                  </div>
                ),
              },
              { key: 'category', header: 'Kategori', render: (row: Product) => categories.find((c) => c.id === row.category_id)?.name || '-' },
              { key: 'price', header: 'Harga', render: (row: Product) => formatIDR(row.price) },
              { key: 'stock', header: 'Stok', render: (row: Product) => (
                <div className="flex items-center gap-2">
                  <span className="text-sm">{row.track_inventory ? row.stock_quantity : '-'}</span>
                  {stockStatus(row) && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${stockStatus(row)?.color}`}>
                      {stockStatus(row)?.label}
                    </span>
                  )}
                </div>
              )},
              { key: 'status', header: 'Status', render: (row: Product) => (
                <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                  row.is_active ? 'bg-[rgba(16,185,129,0.15)] text-[#10b981]' : 'bg-[rgba(107,114,128,0.15)] text-[#6b7280]'
                }`}>
                  {row.is_active ? 'Aktif' : 'Nonaktif'}
                </span>
              )},
              {
                key: 'actions',
                header: '',
                render: (row: Product) => (
                  <div className="flex items-center gap-1">
                    <button className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827] transition-colors">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleToggleActive(row)}
                      className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#f9fafb] hover:bg-[#111827] transition-colors"
                    >
                      {row.is_active ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => setDeleteProduct(row)}
                      className="w-7 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#ef4444] hover:bg-[rgba(239,68,68,0.1)] transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ),
              },
            ]}
            data={products}
            isLoading={isLoading}
            emptyMessage="Belum ada produk. Tambah produk pertama Anda."
          />
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => {
            const stock = stockStatus(product);
            return (
              <div key={product.id} className="bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-4 hover:border-[#374151] transition-colors">
                <div className="aspect-[4/3] bg-gradient-to-br from-[#111827] to-[#1f2937] rounded-lg flex items-center justify-center mb-3">
                  <span className="text-2xl font-bold text-[#374151]">{product.name.charAt(0)}</span>
                </div>
                <h3 className="text-sm font-medium text-[#f9fafb] truncate">{product.name}</h3>
                <p className="text-xs text-[#6b7280] mt-0.5">{categories.find((c) => c.id === product.category_id)?.name}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm font-semibold text-[#818cf8]">{formatIDR(product.price)}</span>
                  {stock && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${stock.color}`}>{stock.label}</span>
                  )}
                </div>
                <div className="flex items-center gap-1 mt-3 pt-3 border-t border-[#1f2937]">
                  <button className="flex-1 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:bg-[#111827] hover:text-[#f9fafb] text-xs transition-colors">
                    <Pencil className="w-3 h-3 mr-1" /> Edit
                  </button>
                  <button
                    onClick={() => handleToggleActive(product)}
                    className="flex-1 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:bg-[#111827] hover:text-[#f9fafb] text-xs transition-colors"
                  >
                    {product.is_active ? <EyeOff className="w-3 h-3 mr-1" /> : <Eye className="w-3 h-3 mr-1" />}
                    {product.is_active ? 'Nonaktif' : 'Aktif'}
                  </button>
                  <button
                    onClick={() => setDeleteProduct(product)}
                    className="flex-1 h-7 rounded-md flex items-center justify-center text-[#6b7280] hover:text-[#ef4444] hover:bg-[rgba(239,68,68,0.1)] text-xs transition-colors"
                  >
                    <Trash2 className="w-3 h-3 mr-1" /> Hapus
                  </button>
                </div>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* Delete Dialog */}
      <ConfirmDialog
        open={!!deleteProduct}
        title="Hapus Produk"
        description={`Apakah Anda yakin ingin menghapus produk "${deleteProduct?.name}"? Tindakan ini tidak dapat dibatalkan.`}
        confirmLabel="Hapus"
        onConfirm={handleDelete}
        onCancel={() => setDeleteProduct(null)}
        variant="danger"
      />
    </div>
  );
}
