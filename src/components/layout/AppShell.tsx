// ============================================
// AppShell — Main Application Layout
// ============================================

import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { Toaster } from '@/components/ui/sonner';

const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.2 },
};

export default function AppShell() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#030712]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="ml-[240px] min-h-screen flex flex-col">
        {/* Top Bar */}
        <TopBar />

        {/* Page Content */}
        <main className="flex-1 p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={pageTransition.initial}
              animate={pageTransition.animate}
              exit={pageTransition.exit}
              transition={pageTransition.transition}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Toast Notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#0a0f1c',
            border: '1px solid #1f2937',
            color: '#f9fafb',
          },
        }}
      />
    </div>
  );
}

// Fullscreen layout for POS
export function POSShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen w-screen bg-[#f8fafc] overflow-hidden">
      {children}
      <Toaster position="top-center" />
    </div>
  );
}

// Auth layout for login/register
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/5 via-transparent to-[#8b5cf6]/5 pointer-events-none" />
      {children}
      <Toaster position="top-center" />
    </div>
  );
}
