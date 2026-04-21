// ============================================
// Cart Store — Zustand
// ============================================

import { create } from 'zustand';
import type { CartItem, CartDiscount, OrderType, SelectedModifier } from '@/types';

interface CartState {
  // Items
  items: CartItem[];
  orderType: OrderType;
  tableNumber: string | null;
  customerName: string | null;
  customerId: string | null;
  discount: CartDiscount | null;
  notes: string | null;

  // Computed (use getters)
  itemCount: number;
  subtotal: number;
  taxAmount: number;
  serviceCharge: number;
  discountAmount: number;
  grandTotal: number;

  // Actions
  addItem: (product: {
    id: string;
    name: string;
    image_url: string | null;
    price: number;
    modifiers: SelectedModifier[];
    notes?: string | null;
  }) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  updateItemModifiers: (itemId: string, modifiers: SelectedModifier[]) => void;
  setOrderType: (type: OrderType) => void;
  setTableNumber: (num: string | null) => void;
  setCustomer: (name: string | null, id?: string | null) => void;
  setDiscount: (discount: CartDiscount | null) => void;
  setNotes: (notes: string | null) => void;
  clearCart: () => void;
  getTaxRate: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  // State
  items: [],
  orderType: 'dine_in',
  tableNumber: null,
  customerName: null,
  customerId: null,
  discount: null,
  notes: null,

  // Computed
  get itemCount() {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },
  get subtotal() {
    return get().items.reduce((sum, item) => sum + item.subtotal, 0);
  },
  get taxAmount() {
    const subtotal = get().subtotal;
    const taxRate = get().getTaxRate();
    return Math.round(subtotal * taxRate);
  },
  get serviceCharge() {
    return 0; // Configurable
  },
  get discountAmount() {
    const { discount, subtotal } = get();
    if (!discount) return 0;
    if (discount.type === 'percentage') {
      return Math.round(subtotal * (discount.value / 100));
    }
    return discount.value;
  },
  get grandTotal() {
    const { subtotal, taxAmount, serviceCharge, discountAmount } = get();
    return subtotal + taxAmount + serviceCharge - discountAmount;
  },

  // Actions
  addItem: (product) => {
    const state = get();
    const existingItem = state.items.find(
      (item) =>
        item.product_id === product.id &&
        JSON.stringify(item.modifiers) === JSON.stringify(product.modifiers)
    );

    if (existingItem) {
      set({
        items: state.items.map((item) =>
          item.id === existingItem.id
            ? {
                ...item,
                quantity: item.quantity + 1,
                subtotal: (item.quantity + 1) * item.unit_price,
              }
            : item
        ),
      });
    } else {
      const modifierPrice = product.modifiers.reduce(
        (sum, mod) => sum + mod.options.reduce((s, opt) => s + opt.price_adjustment, 0),
        0
      );
      const unitPrice = product.price + modifierPrice;
      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        product_id: product.id,
        product_name: product.name,
        product_image: product.image_url,
        unit_price: unitPrice,
        quantity: 1,
        modifiers: product.modifiers,
        notes: product.notes || null,
        subtotal: unitPrice,
      };
      set({ items: [...state.items, newItem] });
    }
  },

  removeItem: (itemId: string) => {
    set({ items: get().items.filter((item) => item.id !== itemId) });
  },

  updateQuantity: (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      set({ items: get().items.filter((item) => item.id !== itemId) });
      return;
    }
    set({
      items: get().items.map((item) =>
        item.id === itemId
          ? { ...item, quantity, subtotal: item.unit_price * quantity }
          : item
      ),
    });
  },

  updateItemModifiers: (itemId: string, modifiers: SelectedModifier[]) => {
    set({
      items: get().items.map((item) => {
        if (item.id !== itemId) return item;
        const modifierPrice = modifiers.reduce(
          (sum, mod) => sum + mod.options.reduce((s, opt) => s + opt.price_adjustment, 0),
          0
        );
        const basePrice = item.unit_price - item.modifiers.reduce(
          (sum, mod) => sum + mod.options.reduce((s, opt) => s + opt.price_adjustment, 0),
          0
        );
        const newUnitPrice = basePrice + modifierPrice;
        return {
          ...item,
          modifiers,
          unit_price: newUnitPrice,
          subtotal: newUnitPrice * item.quantity,
        };
      }),
    });
  },

  setOrderType: (type) => set({ orderType: type }),
  setTableNumber: (num) => set({ tableNumber: num }),
  setCustomer: (name, id) => set({ customerName: name, customerId: id || null }),
  setDiscount: (discount) => set({ discount }),
  setNotes: (notes) => set({ notes }),
  clearCart: () => set({ items: [], customerName: null, customerId: null, discount: null, notes: null }),
  getTaxRate: () => 0.11, // 11% default
}));
