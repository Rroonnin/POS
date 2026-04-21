// ============================================
// Forgot Password Page
// ============================================

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
    toast.success('Link reset password telah dikirim!');
  };

  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/5 via-transparent to-[#8b5cf6]/5" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="relative w-full max-w-sm mx-4">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#6366f1]/20">
            <ShoppingCart className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[#f9fafb] tracking-tight">Reset Password</h1>
          <p className="text-sm text-[#6b7280] mt-1">Masukkan email Anda untuk reset password</p>
        </div>

        <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-2xl p-6 shadow-xl">
          {sent ? (
            <div className="text-center py-4">
              <CheckCircle className="w-12 h-12 text-[#10b981] mx-auto mb-3" />
              <p className="text-sm text-[#f9fafb] mb-1">Email terkirim!</p>
              <p className="text-xs text-[#6b7280]">Periksa inbox Anda untuk link reset password.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-[#9ca3af] mb-1.5 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" className="w-full h-10 pl-10 pr-4 bg-[#030712] border border-[#1f2937] rounded-lg text-sm text-[#f9fafb] placeholder-[#6b7280] focus:outline-none focus:border-[#6366f1]" required />
                </div>
              </div>
              <button type="submit" className="w-full h-11 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#818cf8] hover:to-[#a78bfa] text-white rounded-lg font-semibold text-sm transition-all">
                Kirim Link Reset
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-sm text-[#6b7280] mt-6">
          <Link to="/login" className="text-[#6366f1] hover:text-[#818cf8] font-medium inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            Kembali ke Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
