// ============================================
// Tenant Store — Zustand
// ============================================

import { create } from 'zustand';
import type { TenantConfig, FeaturesConfig, PaymentMethodsConfig } from '@/types';
import { mockTenantApi } from '@/lib/mock/mockApi';
import { defaultTenantConfig } from '@/lib/mock/mockData';

interface TenantState {
  // State
  config: TenantConfig;
  isLoading: boolean;

  // Actions
  loadConfig: (tenantId: string) => Promise<void>;
  updateConfig: (tenantId: string, updates: Partial<TenantConfig>) => Promise<void>;
  updateTheme: (theme: Partial<TenantConfig['theme']>) => void;
  updateBusiness: (business: Partial<TenantConfig['business']>) => void;
  updatePOS: (pos: Partial<TenantConfig['pos']>) => void;
  toggleFeature: (feature: keyof FeaturesConfig) => void;
  updatePaymentMethod: (method: string, enabled: boolean) => void;
  updatePrinter: (printer: Partial<TenantConfig['printer']>) => void;

  // Helpers
  isFeatureEnabled: (feature: keyof FeaturesConfig) => boolean;
  getPaymentMethodEnabled: (method: string) => boolean;
}

export const useTenantStore = create<TenantState>((set, get) => ({
  // State
  config: defaultTenantConfig,
  isLoading: false,

  // Actions
  loadConfig: async (tenantId: string) => {
    set({ isLoading: true });
    try {
      const config = await mockTenantApi.getConfig(tenantId);
      set({ config, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  updateConfig: async (tenantId: string, updates: Partial<TenantConfig>) => {
    set({ isLoading: true });
    try {
      const newConfig = await mockTenantApi.updateConfig(tenantId, updates);
      set({ config: newConfig, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  updateTheme: (theme) => {
    set({ config: { ...get().config, theme: { ...get().config.theme, ...theme } } });
  },

  updateBusiness: (business) => {
    set({ config: { ...get().config, business: { ...get().config.business, ...business } } });
  },

  updatePOS: (pos) => {
    set({ config: { ...get().config, pos: { ...get().config.pos, ...pos } } });
  },

  toggleFeature: (feature) => {
    set({
      config: {
        ...get().config,
        features: { ...get().config.features, [feature]: !get().config.features[feature] },
      },
    });
  },

  updatePaymentMethod: (method, enabled) => {
    const current = get().config.payment_methods;
    const key = method as keyof PaymentMethodsConfig;
    set({
      config: {
        ...get().config,
        payment_methods: { ...current, [key]: enabled } as PaymentMethodsConfig,
      },
    });
  },

  updatePrinter: (printer) => {
    set({ config: { ...get().config, printer: { ...get().config.printer, ...printer } } });
  },

  // Helpers
  isFeatureEnabled: (feature) => {
    return !!get().config.features[feature];
  },

  getPaymentMethodEnabled: (method) => {
    return !!get().config.payment_methods[method as keyof PaymentMethodsConfig];
  },
}));
