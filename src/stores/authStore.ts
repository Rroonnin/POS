// ============================================
// Auth Store — Zustand
// ============================================

import { create } from 'zustand';
import type { AuthSession, UserRole, Tenant } from '@/types';
import { mockAuth } from '@/lib/mock/mockApi';

interface AuthState {
  // State
  user: AuthSession['user'] | null;
  tenant: Tenant | null;
  outlet: AuthSession['outlet'] | null;
  accessToken: string | null;
  isLoading: boolean;
  isInitialized: boolean;
  isAuthenticated: boolean;
  userRole: UserRole | null;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  pinLogin: (tenantId: string, pin: string) => Promise<void>;
  logout: () => Promise<void>;
  initSession: () => Promise<void>;
  switchOutlet: (outletId: string) => void;

  // Permissions
  canAccess: (route: string) => boolean;
}

const CASHIER_ROUTES = ['/pos', '/pin-login'];
const MANAGER_ROUTES = ['/dashboard', '/pos', '/products', '/categories', '/orders', '/customers', '/reports'];
const TENANT_ADMIN_ROUTES = [...MANAGER_ROUTES, '/settings'];
const SUPER_ADMIN_ROUTES = ['/admin'];

export const useAuthStore = create<AuthState>((set, get) => ({
  // State
  user: null,
  tenant: null,
  outlet: null,
  accessToken: null,
  isLoading: false,
  isInitialized: false,
  isAuthenticated: false,
  userRole: null,

  // Actions
  login: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      const session = await mockAuth.login({ email, password });
      set({
        user: session.user,
        tenant: session.tenant,
        outlet: session.outlet,
        accessToken: session.access_token,
        isAuthenticated: true,
        userRole: session.user.role,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  pinLogin: async (tenantId: string, pin: string) => {
    set({ isLoading: true });
    try {
      const session = await mockAuth.pinLogin({ tenant_id: tenantId, pin });
      set({
        user: session.user,
        tenant: session.tenant,
        outlet: session.outlet,
        accessToken: session.access_token,
        isAuthenticated: true,
        userRole: session.user.role,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: async () => {
    await mockAuth.logout();
    set({
      user: null,
      tenant: null,
      outlet: null,
      accessToken: null,
      isAuthenticated: false,
      userRole: null,
      isLoading: false,
    });
  },

  initSession: async () => {
    try {
      const session = await mockAuth.getSession();
      if (session) {
        set({
          user: session.user,
          tenant: session.tenant,
          outlet: session.outlet,
          accessToken: session.access_token,
          isAuthenticated: true,
          userRole: session.user.role,
          isInitialized: true,
        });
      } else {
        set({ isInitialized: true });
      }
    } catch {
      set({ isInitialized: true });
    }
  },

  switchOutlet: (outletId: string) => {
    set({ outlet: { id: outletId, name: 'Selected Outlet' } as AuthState['outlet'] });
  },

  canAccess: (route: string) => {
    const { user } = get();
    const userRole = user?.role;
    if (!userRole) return false;

    if (userRole === 'super_admin') return true;
    if (SUPER_ADMIN_ROUTES.some((r) => route.startsWith(r))) return false;

    if (userRole === 'tenant_admin') return true;
    if (TENANT_ADMIN_ROUTES.some((r) => route.startsWith(r))) return true;

    if (userRole === 'manager') {
      return MANAGER_ROUTES.some((r) => route.startsWith(r));
    }

    if (userRole === 'cashier') {
      return CASHIER_ROUTES.some((r) => route.startsWith(r));
    }

    return false;
  },
}));
