// ============================================
// Login Page — Email + Password
// ============================================

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ShoppingCart, Lock, Mail } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { toast } from 'sonner';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success('Login berhasil!');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.message || 'Login gagal');
    }
  };

  const fillDemo = (type: 'admin' | 'cashier') => {
    if (type === 'admin') {
      setEmail('budi@warungsejahtera.id');
      setPassword('password');
    } else {
      setEmail('agus@warungsejahtera.id');
      setPassword('password');
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/5 via-transparent to-[#8b5cf6]/5" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6366f1]/3 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8b5cf6]/3 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-md mx-4"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#6366f1]/20">
            <ShoppingCart className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[#f9fafb] tracking-tight">KassaPOS</h1>
          <p className="text-sm text-[#6b7280] mt-1">Masuk ke akun Anda</p>
        </div>

        {/* Login Card */}
        <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-2xl p-6 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full h-10 pl-10 pr-4 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1] focus:ring-1 focus:ring-[#6366f1] transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-10 pl-10 pr-10 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1] focus:ring-1 focus:ring-[#6366f1] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7280] hover:text-[#f9fafb]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                <input type="checkbox" className="rounded border-[#1f2937] bg-[#030712] accent-[#6366f1]" />
                Ingat saya
              </label>
              <Link to="/forgot-password" className="text-sm text-[#6366f1] hover:text-[#818cf8]">
                Lupa password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#818cf8] hover:to-[#a78bfa] text-white rounded-lg font-semibold text-sm transition-all disabled:opacity-50"
            >
              {isLoading ? 'Memuat...' : 'Masuk'}
            </button>
          </form>

          {/* Demo Accounts */}
          <div className="mt-5 pt-5 border-t border-[#1f2937]">
            <p className="text-xs text-[#6b7280] mb-3 text-center">Demo Accounts</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => fillDemo('admin')}
                className="px-3 py-2 bg-[#111827] border border-[#1f2937] rounded-lg text-xs text-[#9ca3af] hover:text-[#f9fafb] hover:border-[#374151] transition-colors text-left"
              >
                <span className="font-medium">Admin</span>
                <span className="block text-[10px] text-[#6b7280]">budi@warungsejahtera.id</span>
              </button>
              <button
                type="button"
                onClick={() => fillDemo('cashier')}
                className="px-3 py-2 bg-[#111827] border border-[#1f2937] rounded-lg text-xs text-[#9ca3af] hover:text-[#f9fafb] hover:border-[#374151] transition-colors text-left"
              >
                <span className="font-medium">Kasir</span>
                <span className="block text-[10px] text-[#6b7280]">agus@warungsejahtera.id</span>
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-[#6b7280] mt-6">
          Belum punya akun?{' '}
          <Link to="/register" className="text-[#6366f1] hover:text-[#818cf8] font-medium">
            Daftar sekarang
          </Link>
        </p>

        <p className="text-center text-xs text-[#374151] mt-3">
          <Link to="/pin-login" className="hover:text-[#6b7280]">Login dengan PIN Kasir</Link>
        </p>
      </motion.div>
    </div>
  );
}
