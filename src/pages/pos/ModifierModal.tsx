// ============================================
// ModifierModal — Product Modifier Selection
// ============================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import type { Product, SelectedModifier, SelectedOption, ProductModifier } from '@/types';

interface ModifierModalProps {
  product: Product | null;
  onClose: () => void;
  onConfirm: (product: Product, modifiers: SelectedModifier[]) => void;
}

export default function ModifierModal({ product, onClose, onConfirm }: ModifierModalProps) {
  const [selectedModifiers, setSelectedModifiers] = useState<SelectedModifier[]>([]);

  if (!product) return null;

  const formatIDR = (n: number) => `Rp ${n.toLocaleString('id-ID')}`;

  const handleOptionToggle = (modifier: ProductModifier, option: SelectedOption) => {
    setSelectedModifiers((prev) => {
      const existing = prev.find((m) => m.modifier_id === modifier.id);

      if (existing) {
        const optionExists = existing.options.find((o) => o.option_id === option.option_id);

        if (modifier.multi_select) {
          if (optionExists) {
            return prev.map((m) =>
              m.modifier_id === modifier.id
                ? { ...m, options: m.options.filter((o) => o.option_id !== option.option_id) }
                : m
            ).filter((m) => m.options.length > 0);
          } else {
            return prev.map((m) =>
              m.modifier_id === modifier.id
                ? { ...m, options: [...m.options, option] }
                : m
            );
          }
        } else {
          if (optionExists) {
            return prev.filter((m) => m.modifier_id !== modifier.id);
          } else {
            return prev.map((m) =>
              m.modifier_id === modifier.id
                ? { ...m, options: [option] }
                : m
            );
          }
        }
      } else {
        return [...prev, {
          modifier_id: modifier.id,
          modifier_name: modifier.name,
          options: [option],
        }];
      }
    });
  };

  const isOptionSelected = (modifierId: string, optionId: string) => {
    return selectedModifiers.some(
      (m) => m.modifier_id === modifierId && m.options.some((o) => o.option_id === optionId)
    );
  };

  const modifierPrice = selectedModifiers.reduce(
    (sum, m) => sum + m.options.reduce((s, o) => s + o.price_adjustment, 0),
    0
  );
  const totalPrice = product.price + modifierPrice;

  const handleConfirm = () => {
    onConfirm(product, selectedModifiers);
    setSelectedModifiers([]);
  };

  const allRequiredSelected = product.modifiers
    .filter((m) => m.required)
    .every((m) => selectedModifiers.some((sm) => sm.modifier_id === m.id));

  return (
    <AnimatePresence>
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
          className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 max-h-[80vh] flex flex-col"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between shrink-0">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">{product.name}</h2>
              <p className="text-sm text-indigo-600 font-medium">{formatIDR(totalPrice)}</p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modifiers */}
          <div className="flex-1 overflow-y-auto p-6">
            {product.modifiers.map((modifier) => (
              <div key={modifier.id} className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-sm font-semibold text-slate-900">{modifier.name}</h3>
                  {modifier.required && (
                    <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full font-medium">
                      Wajib
                    </span>
                  )}
                  {modifier.multi_select && (
                    <span className="text-[10px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full font-medium">
                      Pilih beberapa
                    </span>
                  )}
                </div>
                <div className="space-y-1.5">
                  {modifier.options.map((option) => {
                    const selected = isOptionSelected(modifier.id, option.id);
                    return (
                      <button
                        key={option.id}
                        onClick={() =>
                          handleOptionToggle(modifier, {
                            option_id: option.id,
                            option_name: option.name,
                            price_adjustment: option.price_adjustment,
                          })
                        }
                        className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border-2 transition-all text-left ${
                          selected
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                              selected ? 'border-indigo-500 bg-indigo-500' : 'border-slate-300'
                            }`}
                          >
                            {selected && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <span className="text-sm text-slate-700">{option.name}</span>
                        </div>
                        {option.price_adjustment > 0 && (
                          <span className="text-sm text-slate-500">+{formatIDR(option.price_adjustment)}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-slate-200 shrink-0">
            <button
              onClick={handleConfirm}
              disabled={!allRequiredSelected}
              className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white rounded-xl font-semibold text-sm transition-colors"
            >
              Tambah — {formatIDR(totalPrice)}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
