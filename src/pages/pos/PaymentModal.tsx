// ============================================
// PaymentModal — Payment Processing
// ============================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Banknote, QrCode, CreditCard, Wallet, Check } from 'lucide-react';

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  onPay: (data: { method: string; amountReceived: number }) => void;
  total: number;
}

const paymentMethods = [
  { id: 'cash', label: 'Tunai', icon: Banknote, color: '#10b981' },
  { id: 'qris', label: 'QRIS', icon: QrCode, color: '#6366f1' },
  { id: 'debit_card', label: 'Kartu Debit', icon: CreditCard, color: '#3b82f6' },
  { id: 'credit_card', label: 'Kartu Kredit', icon: CreditCard, color: '#8b5cf6' },
  { id: 'ewallet', label: 'E-Wallet', icon: Wallet, color: '#f59e0b' },
];

export default function PaymentModal({ open, onClose, onPay, total }: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<string>('cash');
  const [amountReceived, setAmountReceived] = useState<string>(String(total));
  const [paid, setPaid] = useState(false);

  const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;
  const changeDue = Number(amountReceived || 0) - total;

  const handlePay = () => {
    onPay({ method: selectedMethod, amountReceived: Number(amountReceived) });
    setPaid(true);
    setTimeout(() => {
      setPaid(false);
      onClose();
    }, 2000);
  };

  const quickAmounts = [total, total + 5000, total + 10000, total + 20000, total + 50000].filter((v, i, a) => a.indexOf(v) === i);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden"
          >
            {paid ? (
              <div className="p-8 flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4"
                >
                  <Check className="w-10 h-10 text-green-600" />
                </motion.div>
                <h3 className="text-xl font-semibold text-slate-900 mb-1">Pembayaran Berhasil!</h3>
                <p className="text-slate-500">{formatIDR(total)}</p>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-slate-900">Pembayaran</h2>
                  <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6">
                  {/* Total Display */}
                  <div className="text-center mb-6">
                    <p className="text-sm text-slate-500 mb-1">Total Pembayaran</p>
                    <p className="text-3xl font-bold text-slate-900">{formatIDR(total)}</p>
                  </div>

                  {/* Payment Method */}
                  <div className="mb-4">
                    <label className="text-sm font-medium text-slate-700 mb-2 block">Metode Pembayaran</label>
                    <div className="grid grid-cols-3 gap-2">
                      {paymentMethods.map((method) => (
                        <button
                          key={method.id}
                          onClick={() => setSelectedMethod(method.id)}
                          className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all ${
                            selectedMethod === method.id
                              ? 'border-indigo-500 bg-indigo-50'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <method.icon className="w-5 h-5" style={{ color: method.color }} />
                          <span className="text-xs font-medium text-slate-700">{method.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cash Amount Input */}
                  {selectedMethod === 'cash' && (
                    <div className="mb-4">
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Jumlah Diterima</label>
                      <input
                        type="number"
                        value={amountReceived}
                        onChange={(e) => setAmountReceived(e.target.value)}
                        className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-lg font-semibold text-slate-900 text-center focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      <div className="flex gap-2 mt-2 flex-wrap">
                        {quickAmounts.map((amount) => (
                          <button
                            key={amount}
                            onClick={() => setAmountReceived(String(amount))}
                            className="px-3 py-1.5 bg-slate-100 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-200"
                          >
                            {formatIDR(amount)}
                          </button>
                        ))}
                      </div>
                      {changeDue >= 0 && (
                        <div className="mt-3 p-3 bg-green-50 rounded-lg text-center">
                          <p className="text-sm text-green-700">Kembalian</p>
                          <p className="text-xl font-bold text-green-700">{formatIDR(changeDue)}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* QRIS Display */}
                  {selectedMethod === 'qris' && (
                    <div className="mb-4 flex flex-col items-center">
                      <div className="w-48 h-48 bg-slate-100 rounded-xl flex items-center justify-center mb-3">
                        <QrCode className="w-32 h-32 text-slate-700" />
                      </div>
                      <p className="text-sm text-slate-500">Scan kode QR dengan aplikasi e-wallet</p>
                    </div>
                  )}
                </div>

                {/* Pay Button */}
                <div className="px-6 py-4 border-t border-slate-200">
                  <button
                    onClick={handlePay}
                    disabled={selectedMethod === 'cash' && Number(amountReceived) < total}
                    className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white rounded-xl font-semibold text-sm transition-colors"
                  >
                    Bayar {formatIDR(total)}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
