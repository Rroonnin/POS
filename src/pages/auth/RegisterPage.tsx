// ============================================
// Register Page — New Tenant Registration
// ============================================

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ShoppingCart, Store, User, Mail, Lock, Globe } from 'lucide-react';
import { toast } from 'sonner';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    storeName: '',
    subdomain: '',
    ownerName: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    toast.success('Registrasi berhasil! Silakan login.');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/5 via-transparent to-[#8b5cf6]/5" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="relative w-full max-w-md mx-4">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#6366f1]/20">
            <ShoppingCart className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[#f9fafb] tracking-tight">Daftar KassaPOS</h1>
          <p className="text-sm text-[#6b7280] mt-1">Mulai kelola bisnis Anda</p>
        </div>

        <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-2xl p-6 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Nama Toko</label>
              <div className="relative">
                <Store className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
                <input type="text" value={form.storeName} onChange={(e) => setForm({ ...form, storeName: e.target.value })} placeholder="Warung Sejahtera" className="w-full h-10 pl-10 pr-4 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1]" required />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Subdomain</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
                <input type="text" value={form.subdomain} onChange={(e) => setForm({ ...form, subdomain: e.target.value })} placeholder="warungsejahtera" className="w-full h-10 pl-10 pr-24 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1]" required />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#6b7280]">.kassapos.id</span>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Nama Pemilik</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
                <input type="text" value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} placeholder="Budi Santoso" className="w-full h-10 pl-10 pr-4 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1]" required />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="nama@email.com" className="w-full h-10 pl-10 pr-4 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1]" required />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
                <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Minimal 8 karakter" className="w-full h-10 pl-10 pr-10 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1]" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7280] hover:text-[#f9fafb]">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full h-11 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#818cf8] hover:to-[#a78bfa] text-white rounded-lg font-semibold text-sm transition-all disabled:opacity-50">
              {loading ? 'Mendaftar...' : 'Daftar'}
            </button>
          </form>
        </div>
        <p className="text-center text-sm text-[#6b7280] mt-6">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-[#6366f1] hover:text-[#818cf8] font-medium">Masuk</Link>
        </p>
      </motion.div>
    </div>
  );
}
