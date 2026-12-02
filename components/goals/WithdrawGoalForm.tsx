'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils/format';
import { X, ArrowDownLeft } from 'lucide-react';
import clsx from 'clsx';

interface WithdrawGoalFormProps {
  maxAmount: number;
  goalTitle: string;
  onSubmit: (amount: number, note?: string) => void;
  onCancel: () => void;
}

export default function WithdrawGoalForm({
  maxAmount,
  goalTitle,
  onSubmit,
  onCancel,
}: WithdrawGoalFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [amountDisplay, setAmountDisplay] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const numericAmount = Number(amountDisplay.replace(/\./g, '').replace(/,/g, '')) || 0;

  const handleAmountInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '');
    if (!digits) {
      setAmountDisplay('');
      setError('');
      return;
    }
    setAmountDisplay(Number(digits).toLocaleString('id-ID'));
    setError('');
  };

  const handleWithdrawAll = () => {
    setAmountDisplay(maxAmount.toLocaleString('id-ID'));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!numericAmount || numericAmount <= 0) {
      setError('Nominal penarikan wajib diisi dan lebih dari 0');
      return;
    }
    if (numericAmount > maxAmount) {
      setError(`Nominal melebihi dana terkumpul (${formatCurrency(maxAmount)})`);
      return;
    }

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    onSubmit(numericAmount, note.trim() || undefined);
    setIsLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#FDE68A] shadow-[0_8px_28px_rgba(245,197,24,0.14)] animate-slide-up">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center shrink-0">
            <ArrowDownLeft className="w-5 h-5 text-[#854D0E]" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#111827]">Tarik ke Saldo</h3>
            <p className="text-xs text-[#6B7280]">
              Tarik dana dari <span className="font-semibold text-[#111827]">{goalTitle}</span> ke Saldo Anda
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-[#FAFAFA] border border-transparent hover:border-[#EAEAEA] text-[#6B7280] transition-colors cursor-pointer"
          aria-label="Tutup form"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="mb-4 px-4 py-3 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold text-[#92400E]">Dana tersedia di target</p>
          <p className="text-base font-extrabold text-[#111827] tabular-nums">{formatCurrency(maxAmount)}</p>
        </div>
        <button
          type="button"
          onClick={handleWithdrawAll}
          disabled={isLoading || maxAmount <= 0}
          className="text-xs font-bold text-[#854D0E] bg-white border border-[#FDE68A] px-3 py-1.5 rounded-xl hover:bg-[#FEF9C3] transition-colors cursor-pointer disabled:opacity-50"
        >
          Tarik Semua
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#111827]">Nominal Penarikan</label>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-sm font-semibold text-[#6B7280] pointer-events-none">Rp</span>
            <input
              type="text"
              inputMode="numeric"
              value={amountDisplay}
              onChange={handleAmountInput}
              placeholder="Contoh: 100.000"
              disabled={isLoading}
              className={clsx(
                'w-full pl-10 pr-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF]',
                'border bg-[#FAFAFA] focus:bg-white outline-none transition-all duration-200',
                error
                  ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100'
                  : 'border-[#E5E7EB] focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15'
              )}
            />
          </div>
          {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#111827]">Catatan (Opsional)</label>
          <textarea
            placeholder="Contoh: Tarik dana untuk keperluan mendadak"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            disabled={isLoading}
            rows={2}
            className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-all resize-none disabled:opacity-50"
          />
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-3 pt-1">
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading} className="flex-1">
            Batal
          </Button>
          <Button type="submit" isLoading={isLoading} className="flex-1">
            Tarik ke Saldo
          </Button>
        </div>
      </form>
    </div>
  );
}
