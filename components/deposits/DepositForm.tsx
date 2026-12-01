'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { X, Wallet } from 'lucide-react';

interface DepositFormProps {
  onSubmit: (amount: number, note?: string, depositDate?: string) => void;
  onCancel: () => void;
}

export default function DepositForm({ onSubmit, onCancel }: DepositFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    amount: '',
    note: '',
    depositDate: new Date().toISOString().split('T')[0],
  });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.amount) newErrors.amount = 'Nominal wajib diisi';
    else if (Number(formData.amount) <= 0) newErrors.amount = 'Nominal harus lebih dari 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => { const n = { ...prev }; delete n[name]; return n; });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    onSubmit(Number(formData.amount), formData.note || undefined, formData.depositDate);
    setIsLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#FDE68A] shadow-[0_8px_28px_rgba(245,197,24,0.14)] animate-slide-up">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F5C518] flex items-center justify-center shrink-0">
            <Wallet className="w-5 h-5 text-[#111827]" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#111827]">Tambah Setoran</h3>
            <p className="text-xs text-[#6B7280]">Catat pemasukan tabungan baru</p>
          </div>
        </div>
        <button
          onClick={onCancel}
          className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-[#FAFAFA] border border-transparent hover:border-[#EAEAEA] text-[#6B7280] transition-colors cursor-pointer"
          aria-label="Tutup form"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Nominal Setoran (Rupiah)"
          type="number"
          name="amount"
          placeholder="Contoh: 500000"
          value={formData.amount}
          onChange={handleChange}
          error={errors.amount}
          disabled={isLoading}
          min="0"
          step="10000"
        />

        <Input
          label="Tanggal Setoran"
          type="date"
          name="depositDate"
          value={formData.depositDate}
          onChange={handleChange}
          disabled={isLoading}
        />

        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#111827]">Catatan (Opsional)</label>
          <textarea
            name="note"
            placeholder="Contoh: Sisihan gaji bulan ini"
            value={formData.note}
            onChange={handleChange}
            disabled={isLoading}
            rows={3}
            className="w-full px-4 py-3 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15 text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-all resize-none disabled:opacity-50"
          />
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-3 pt-1">
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading} className="flex-1">
            Batal
          </Button>
          <Button type="submit" isLoading={isLoading} className="flex-1">
            Simpan Setoran
          </Button>
        </div>
      </form>
    </div>
  );
}
