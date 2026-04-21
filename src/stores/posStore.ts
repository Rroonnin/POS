// ============================================
// POS Store — Zustand
// ============================================

import { create } from 'zustand';

interface POSState {
  // UI State
  activeCategoryId: string | null;
  searchQuery: string;
  isCartOpen: boolean;

  // Offline State
  isOffline: boolean;
  pendingSyncCount: number;
  syncStatus: 'idle' | 'syncing' | 'error';

  // Actions
  setActiveCategory: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  toggleCart: () => void;
  setCartOpen: (open: boolean) => void;
  setOfflineStatus: (offline: boolean) => void;
  setSyncStatus: (status: 'idle' | 'syncing' | 'error') => void;
  incrementPendingSync: () => void;
  decrementPendingSync: () => void;
}

export const usePosStore = create<POSState>((set, get) => ({
  // State
  activeCategoryId: null,
  searchQuery: '',
  isCartOpen: false,
  isOffline: false,
  pendingSyncCount: 0,
  syncStatus: 'idle',

  // Actions
  setActiveCategory: (id) => set({ activeCategoryId: id }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  toggleCart: () => set({ isCartOpen: !get().isCartOpen }),
  setCartOpen: (open) => set({ isCartOpen: open }),
  setOfflineStatus: (offline) => set({ isOffline: offline }),
  setSyncStatus: (status) => set({ syncStatus: status }),
  incrementPendingSync: () => set({ pendingSyncCount: get().pendingSyncCount + 1 }),
  decrementPendingSync: () => set({ pendingSyncCount: Math.max(0, get().pendingSyncCount - 1) }),
}));
