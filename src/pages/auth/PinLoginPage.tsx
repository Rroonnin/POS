// ============================================
// PIN Login Page — Cashier Login
// ============================================

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Delete, ArrowLeft } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { toast } from 'sonner';

export default function PinLoginPage() {
  const navigate = useNavigate();
  const { pinLogin } = useAuthStore();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleDigit = (digit: string) => {
    if (pin.length >= 6) return;
    const newPin = pin + digit;
    setPin(newPin);
    setError(false);

    if (newPin.length === 6) {
      handleSubmit(newPin);
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
    setError(false);
  };

  const handleClear = () => {
    setPin('');
    setError(false);
  };

  const handleSubmit = async (pinValue: string) => {
    try {
      await pinLogin('tenant-1', pinValue);
      toast.success('Login berhasil!');
      navigate('/pos');
    } catch (err: any) {
      setError(true);
      setPin('');
      toast.error('PIN tidak valid');
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/5 via-transparent to-[#8b5cf6]/5" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-sm mx-4"
      >
        {/* Back */}
        <Link to="/login" className="flex items-center gap-1 text-sm text-[#6b7280] hover:text-[#f9fafb] mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Login
        </Link>

        {/* Logo */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#6366f1]/20">
            <ShoppingCart className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-xl font-bold text-[#f9fafb]">PIN Login</h1>
          <p className="text-sm text-[#6b7280] mt-1">Masukkan PIN 6 digit Anda</p>
        </div>

        {/* PIN Display */}
        <motion.div
          animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="flex justify-center gap-3 mb-8"
        >
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full transition-all duration-200 ${
                i < pin.length
                  ? error
                    ? 'bg-[#ef4444]'
                    : 'bg-[#6366f1]'
                  : 'bg-[#1f2937] border border-[#374151]'
              }`}
            />
          ))}
        </motion.div>

        {/* Numpad */}
        <div className="bg-[#0a0f1c] border border-[#1f2937] rounded-2xl p-4">
          <div className="grid grid-cols-3 gap-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button
                key={digit}
                onClick={() => handleDigit(digit)}
                className="h-14 rounded-xl bg-[#111827] text-[#f9fafb] text-xl font-semibold hover:bg-[#1f2937] active:bg-[#374151] active:scale-95 transition-all"
              >
                {digit}
              </button>
            ))}
            <button
              onClick={handleClear}
              className="h-14 rounded-xl bg-[#111827] text-[#9ca3af] text-sm font-medium hover:bg-[#1f2937] active:scale-95 transition-all flex items-center justify-center"
            >
              CLEAR
            </button>
            <button
              onClick={() => handleDigit('0')}
              className="h-14 rounded-xl bg-[#111827] text-[#f9fafb] text-xl font-semibold hover:bg-[#1f2937] active:bg-[#374151] active:scale-95 transition-all"
            >
              0
            </button>
            <button
              onClick={handleDelete}
              className="h-14 rounded-xl bg-[#111827] text-[#9ca3af] hover:bg-[#1f2937] active:scale-95 transition-all flex items-center justify-center"
            >
              <Delete className="w-5 h-5" />
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-[#374151] mt-4">
          PIN Demo: <span className="text-[#6b7280]">123456</span>
        </p>
      </motion.div>
    </div>
  );
}
