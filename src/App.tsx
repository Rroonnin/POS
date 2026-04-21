// ============================================
// KassaPOS — Main App Router
// ============================================

import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from '@/stores/authStore';
import AppShell from '@/components/layout/AppShell';
import SettingsLayout from '@/pages/settings/SettingsLayout';

// Auth Pages
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage';
import PinLoginPage from '@/pages/auth/PinLoginPage';

// Dashboard & Management
import DashboardPage from '@/pages/DashboardPage';
import POSPage from '@/pages/pos/POSPage';
import ProductsPage from '@/pages/ProductsPage';
import CategoriesPage from '@/pages/CategoriesPage';
import OrdersPage from '@/pages/OrdersPage';
import CustomersPage from '@/pages/CustomersPage';
import ReportsPage from '@/pages/ReportsPage';

// Settings Pages
import StoreSettings from '@/pages/settings/StoreSettings';
import ThemeSettings from '@/pages/settings/ThemeSettings';
import TaxSettings from '@/pages/settings/TaxSettings';
import PaymentSettings from '@/pages/settings/PaymentSettings';
import PrinterSettings from '@/pages/settings/PrinterSettings';
import ReceiptSettings from '@/pages/settings/ReceiptSettings';
import EmployeesSettings from '@/pages/settings/EmployeesSettings';
import TablesSettings from '@/pages/settings/TablesSettings';
import LoyaltySettings from '@/pages/settings/LoyaltySettings';
import SubscriptionSettings from '@/pages/settings/SubscriptionSettings';

// Admin Pages
import TenantsPage from '@/pages/admin/TenantsPage';
import AdminSubscriptionsPage from '@/pages/admin/AdminSubscriptionsPage';
import AdminAnalyticsPage from '@/pages/admin/AdminAnalyticsPage';
import FeatureFlagsPage from '@/pages/admin/FeatureFlagsPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// ─── Route Guard ───
function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles?: string[] }) {
  const { isAuthenticated, userRole, isInitialized } = useAuthStore();
  const location = useLocation();

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#6366f1] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && userRole && !allowedRoles.includes(userRole)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isInitialized, userRole } = useAuthStore();

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#6366f1] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (isAuthenticated) {
    if (userRole === 'cashier') {
      return <Navigate to="/pos" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

// ─── App ───
function AppRoutes() {
  const { initSession } = useAuthStore();

  useEffect(() => {
    initSession();
  }, []);

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
      <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />
      <Route path="/pin-login" element={<PinLoginPage />} />

      {/* POS — Fullscreen, protected */}
      <Route
        path="/pos"
        element={
          <ProtectedRoute allowedRoles={['tenant_admin', 'manager', 'cashier']}>
            <POSPage />
          </ProtectedRoute>
        }
      />

      {/* Dashboard & Management — Protected */}
      <Route element={<ProtectedRoute allowedRoles={['tenant_admin', 'manager', 'super_admin']}><AppShell /></ProtectedRoute>}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/reports" element={<ReportsPage />} />

        {/* Settings */}
        <Route element={<ProtectedRoute allowedRoles={['tenant_admin']}><SettingsLayout /></ProtectedRoute>}>
          <Route path="/settings/store" element={<StoreSettings />} />
          <Route path="/settings/theme" element={<ThemeSettings />} />
          <Route path="/settings/tax" element={<TaxSettings />} />
          <Route path="/settings/payment" element={<PaymentSettings />} />
          <Route path="/settings/printer" element={<PrinterSettings />} />
          <Route path="/settings/receipt" element={<ReceiptSettings />} />
          <Route path="/settings/employees" element={<EmployeesSettings />} />
          <Route path="/settings/tables" element={<TablesSettings />} />
          <Route path="/settings/loyalty" element={<LoyaltySettings />} />
          <Route path="/settings/subscription" element={<SubscriptionSettings />} />
        </Route>

        {/* Admin Panel */}
        <Route path="/admin/tenants" element={<TenantsPage />} />
        <Route path="/admin/subscriptions" element={<AdminSubscriptionsPage />} />
        <Route path="/admin/analytics" element={<AdminAnalyticsPage />} />
        <Route path="/admin/feature-flags" element={<FeatureFlagsPage />} />
      </Route>

      {/* Redirects */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRoutes />
    </QueryClientProvider>
  );
}
