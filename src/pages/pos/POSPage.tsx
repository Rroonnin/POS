// ============================================
// POS Page — Full Screen Touch-Optimized Terminal
// ============================================

import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  X,
  CreditCard,
  ArrowLeft,
  User,
  Table,
} from 'lucide-react';
import { POSShell } from '@/components/layout/AppShell';
import { useCartStore } from '@/stores/cartStore';
import { usePosStore } from '@/stores/posStore';
import { useAuthStore } from '@/stores/authStore';
import { mockProductsApi, mockCategoriesApi, mockOrdersApi, mockPrintApi } from '@/lib/mock/mockApi';
import type { Product, OrderType, SelectedModifier } from '@/types';
import PaymentModal from './PaymentModal';
import ModifierModal from './ModifierModal';
import { toast } from 'sonner';

export default function POSPage() {
  const { tenant } = useAuthStore();
  const { activeCategoryId, searchQuery, setActiveCategory, setSearchQuery } = usePosStore();
  const cart = useCartStore();
  const tenantId = tenant?.id || 'tenant-1';

  const [showPayment, setShowPayment] = useState(false);
  const [modifierProduct, setModifierProduct] = useState<Product | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [tableNum, setTableNum] = useState('');

  const { data: products = [] } = useQuery({
    queryKey: ['products', tenantId],
    queryFn: () => mockProductsApi.list(tenantId),
  });

  const { data: categories = [] } = useQuery({
    queryKey: ['categories', tenantId],
    queryFn: () => mockCategoriesApi.list(tenantId),
  });

  const filteredProducts = useMemo(() => {
    let data = [...products];
    if (activeCategoryId) {
      data = data.filter((p: Product) => p.category_id === activeCategoryId);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      data = data.filter((p: Product) => p.name.toLowerCase().includes(q) || p.barcode.includes(q));
    }
    return data.filter((p: Product) => p.is_active);
  }, [products, activeCategoryId, searchQuery]);

  const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

  const handleProductClick = (product: Product) => {
    if (product.modifiers && product.modifiers.length > 0) {
      setModifierProduct(product);
    } else {
      cart.addItem({
        id: product.id,
        name: product.name,
        image_url: product.image_url,
        price: product.price,
        modifiers: [],
      });
      toast.success(`${product.name} ditambahkan`);
    }
  };

  const handleModifierConfirm = (product: Product, modifiers: SelectedModifier[]) => {
    cart.addItem({
      id: product.id,
      name: product.name,
      image_url: product.image_url,
      price: product.price,
      modifiers,
    });
    setModifierProduct(null);
    toast.success(`${product.name} ditambahkan`);
  };

  const handlePay = async (paymentData: { method: string; amountReceived: number }) => {
    try {
      const orderData = {
        tenant_id: tenantId,
        outlet_id: 'outlet-1',
        order_number: `INV-${String(Math.floor(Math.random() * 9000) + 1000).padStart(4, '0')}`,
        status: 'paid' as const,
        type: cart.orderType,
        table_number: tableNum || null,
        customer_name: customerName || null,
        customer_id: null,
        items: cart.items.map((item) => ({
          id: item.id,
          product_id: item.product_id,
          product_name: item.product_name,
          quantity: item.quantity,
          unit_price: item.unit_price,
          modifiers: item.modifiers,
          notes: item.notes,
          subtotal: item.subtotal,
        })),
        subtotal: cart.subtotal,
        tax_amount: cart.taxAmount,
        service_charge: cart.serviceCharge,
        discount_amount: cart.discountAmount,
        total_amount: cart.grandTotal,
        payment_method: paymentData.method as 'cash' | 'qris' | 'debit_card' | 'credit_card' | 'ewallet',
        payment_status: 'paid' as const,
        amount_received: paymentData.amountReceived,
        change_due: paymentData.amountReceived - cart.grandTotal,
        cashier_id: 'user-4',
        cashier_name: 'Agus Wijaya',
        notes: cart.notes,
        void_reason: null,
        paid_at: new Date().toISOString(),
      };

      await mockOrdersApi.create(orderData);
      await mockPrintApi.printReceipt('latest');

      toast.success('Transaksi berhasil!');
      cart.clearCart();
      setShowPayment(false);
      setCustomerName('');
      setTableNum('');
    } catch {
      toast.error('Gagal memproses transaksi');
    }
  };

  return (
    <POSShell>
      <div className="h-screen flex">
        {/* Left Panel — Product Browser */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Bar */}
          <div className="h-14 bg-white border-b border-slate-200 flex items-center gap-3 px-4 shrink-0">
            <button
              onClick={() => window.location.href = '/#/dashboard'}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            {/* Order Type Tabs */}
            <div className="flex bg-slate-100 rounded-lg p-0.5">
              {(['dine_in', 'take_away', 'delivery'] as OrderType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => cart.setOrderType(type)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                    cart.orderType === type
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {type === 'dine_in' ? 'Dine In' : type === 'take_away' ? 'Take Away' : 'Delivery'}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="flex-1 relative max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Cari produk..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 pl-9 pr-4 bg-slate-100 border-0 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Cart Summary */}
            <button
              onClick={() => setShowPayment(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm font-medium">{cart.itemCount}</span>
            </button>
          </div>

          {/* Category Pills */}
          <div className="h-12 bg-white border-b border-slate-200 flex items-center gap-2 px-4 overflow-x-auto scrollbar-none shrink-0">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                !activeCategoryId
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Semua
            </button>
            {categories.map((cat: { id: string; name: string; color: string }) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  activeCategoryId === cat.id
                    ? 'text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
                style={activeCategoryId === cat.id ? { backgroundColor: cat.color } : {}}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="flex-1 overflow-y-auto p-4 bg-[#f8fafc]">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <Search className="w-12 h-12 mb-3" />
                <p className="text-sm">Produk tidak ditemukan</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {filteredProducts.map((product: Product) => (
                  <motion.button
                    key={product.id}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleProductClick(product)}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden text-left hover:shadow-md transition-shadow active:scale-[0.98]"
                  >
                    <div className="aspect-[4/3] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                      {product.image_url ? (
                        <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="text-slate-300">
                          <ShoppingCart className="w-8 h-8" />
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-medium text-slate-900 line-clamp-2 leading-tight">{product.name}</p>
                      <p className="text-sm font-semibold text-indigo-600 mt-1">{formatIDR(product.price)}</p>
                      {product.track_inventory && product.stock_quantity <= product.low_stock_threshold && (
                        <p className="text-[10px] text-amber-600 mt-0.5">Stok: {product.stock_quantity}</p>
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel — Cart */}
        <div className="w-[400px] bg-white border-l border-slate-200 flex-col hidden lg:flex">
          {/* Cart Header */}
          <div className="h-14 border-b border-slate-200 flex items-center justify-between px-4 shrink-0">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-indigo-600" />
              <h2 className="font-semibold text-slate-900">Keranjang</h2>
              {cart.itemCount > 0 && (
                <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                  {cart.itemCount}
                </span>
              )}
            </div>
            <span className="text-xs text-slate-500 capitalize">{cart.orderType.replace('_', ' ')}</span>
          </div>

          {/* Customer & Table Inputs */}
          <div className="px-4 py-3 border-b border-slate-200 space-y-2 shrink-0">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <User className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Nama pelanggan"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full h-8 pl-8 pr-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              {cart.orderType === 'dine_in' && (
                <div className="w-20 relative">
                  <Table className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Meja"
                    value={tableNum}
                    onChange={(e) => setTableNum(e.target.value)}
                    className="w-full h-8 pl-8 pr-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-4 py-2">
            {cart.items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-400">
                <ShoppingCart className="w-12 h-12 mb-2" />
                <p className="text-sm">Keranjang kosong</p>
                <p className="text-xs">Pilih produk untuk memulai</p>
              </div>
            ) : (
              <AnimatePresence>
                {cart.items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="py-2.5 border-b border-slate-100 last:border-0"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">{item.product_name}</p>
                        {item.modifiers.length > 0 && (
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            {item.modifiers.map((m) => m.options.map((o) => o.option_name).join(', ')).join('; ')}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => cart.removeItem(item.id)}
                        className="w-6 h-6 rounded flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-1.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => cart.updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-medium text-slate-900 w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => cart.updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 hover:bg-indigo-200"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-slate-900">{formatIDR(item.subtotal)}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          {/* Cart Summary */}
          <div className="border-t border-slate-200 px-4 py-3 space-y-1.5 shrink-0 bg-slate-50">
            <div className="flex justify-between text-xs text-slate-600">
              <span>Subtotal</span>
              <span>{formatIDR(cart.subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-600">
              <span>PPN (11%)</span>
              <span>{formatIDR(cart.taxAmount)}</span>
            </div>
            {cart.discountAmount > 0 && (
              <div className="flex justify-between text-xs text-green-600">
                <span>Diskon</span>
                <span>-{formatIDR(cart.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-semibold text-slate-900 pt-2 border-t border-slate-200">
              <span>Total</span>
              <span>{formatIDR(cart.grandTotal)}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="px-4 py-3 border-t border-slate-200 flex gap-2 shrink-0 bg-white">
            <button
              onClick={() => cart.clearCart()}
              className="h-11 px-4 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Batal
            </button>
            <button
              onClick={() => setShowPayment(true)}
              disabled={cart.items.length === 0}
              className="flex-1 h-11 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <CreditCard className="w-4 h-4" />
              Bayar {formatIDR(cart.grandTotal)}
            </button>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        open={showPayment}
        onClose={() => setShowPayment(false)}
        onPay={handlePay}
        total={cart.grandTotal}
      />

      {/* Modifier Modal */}
      <ModifierModal
        product={modifierProduct}
        onClose={() => setModifierProduct(null)}
        onConfirm={handleModifierConfirm}
      />
    </POSShell>
  );
}
