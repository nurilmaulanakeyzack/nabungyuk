'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { X } from 'lucide-react';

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
    <div className="bg-white rounded-3xl p-6 border-2 border-yellow-brand/40"
      style={{ boxShadow: '0 8px 32px rgba(245,197,24,0.15)' }}>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl"
            style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)' }}>
            💸
          </div>
          <h3 className="text-lg font-extrabold text-dark-800">Tambah Setoran</h3>
        </div>
        <button onClick={onCancel} className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-bg-subtle text-text-tertiary transition-colors">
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
          <label className="block text-sm font-semibold text-dark-800">Catatan (Opsional)</label>
          <textarea
            name="note"
            placeholder="Contoh: Gaji bulan Februari"
            value={formData.note}
            onChange={handleChange}
            disabled={isLoading}
            rows={3}
            className="w-full px-4 py-3 rounded-2xl border-2 border-border-light bg-bg-subtle focus:bg-white focus:border-yellow-brand focus:ring-2 focus:ring-yellow-brand/20 text-sm font-medium text-dark-800 placeholder:text-text-tertiary outline-none transition-all resize-none disabled:opacity-50"
          />
        </div>

        <div className="flex gap-3 pt-1">
          <Button type="submit" isLoading={isLoading} className="flex-1">
            Simpan Setoran
          </Button>
          <Button type="button" variant="ghost" onClick={onCancel} disabled={isLoading} className="flex-1">
            Batal
          </Button>
        </div>
      </form>
    </div>
  );
}
