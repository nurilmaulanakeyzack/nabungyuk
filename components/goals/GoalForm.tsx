'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Goal } from '@/types';
import { Target, Sparkles } from 'lucide-react';

interface GoalFormProps {
  goal?: Goal;
  isEditing?: boolean;
  onSubmit?: (data: Partial<Goal>) => void;
}

/** Kembalikan string YYYY-MM-DD untuk tanggal H+1 (minimum deadline yang boleh dipilih). */
function getTomorrowDateStr(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

/** Format angka menjadi tampilan Rupiah saat diketik, contoh: 1234567 → "1.234.567" */
function formatThousands(value: string): string {
  const digits = value.replace(/\D/g, '');
  if (!digits) return '';
  return Number(digits).toLocaleString('id-ID');
}

export default function GoalForm({ goal, isEditing = false, onSubmit }: GoalFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Simpan tampilan nominal sebagai string yang diformat (misalnya "1.500.000")
  const initialAmountDisplay = goal?.targetAmount
    ? Number(goal.targetAmount).toLocaleString('id-ID')
    : '';

  const [formData, setFormData] = useState({
    title: goal?.title || '',
    targetAmountDisplay: initialAmountDisplay,
    deadline: goal?.deadline ? new Date(goal.deadline).toISOString().split('T')[0] : '',
  });

  const minDeadline = getTomorrowDateStr();

  const getNumericAmount = (): number => {
    return Number(formData.targetAmountDisplay.replace(/\./g, '').replace(/,/g, ''));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Judul goal wajib diisi';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Judul minimal 3 karakter';
    }

    const amount = getNumericAmount();
    if (!formData.targetAmountDisplay) {
      newErrors.targetAmount = 'Target nominal wajib diisi';
    } else if (isNaN(amount) || amount <= 0) {
      newErrors.targetAmount = 'Target nominal harus lebih dari Rp 0';
    }

    if (formData.deadline) {
      if (formData.deadline < minDeadline) {
        newErrors.deadline = 'Deadline minimal 1 hari ke depan (H+1)';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === 'targetAmount') {
      // Hanya ambil digit, lalu format ribuan
      const formatted = formatThousands(value);
      setFormData((prev) => ({ ...prev, targetAmountDisplay: formatted }));
      if (errors.targetAmount) {
        setErrors((prev) => { const n = { ...prev }; delete n.targetAmount; return n; });
      }
      return;
    }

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
    if (onSubmit) {
      onSubmit({
        title: formData.title,
        targetAmount: getNumericAmount(),
        deadline: formData.deadline || undefined,
      });
    } else {
      router.push('/goals');
    }
    setIsLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl max-w-xl border border-[#EAEAEA] shadow-[0_8px_32px_rgba(17,24,39,0.06)] overflow-hidden">
      {/* Header */}
      <div className="px-5 py-5 sm:px-7 sm:py-6 bg-gradient-to-r from-[#FFFDF7] via-[#FFFBEB] to-[#FEF9C3] border-b border-[#FDE68A]">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#F5C518] flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(245,197,24,0.25)]">
            {isEditing ? (
              <Target className="w-5 h-5 text-[#111827]" />
            ) : (
              <Sparkles className="w-5 h-5 text-[#111827]" />
            )}
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#111827] leading-tight">
              {isEditing ? 'Edit Target Tabungan' : 'Buat Goal Baru'}
            </h2>
            <p className="text-[#6B7280] text-xs sm:text-sm mt-0.5">
              {isEditing
                ? 'Sesuaikan detail target tabunganmu'
                : 'Tentukan target dan mulai menabung secara konsisten'}
            </p>
          </div>
        </div>
      </div>

      {/* Form body */}
      <div className="p-5 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Judul Goal"
            type="text"
            name="title"
            placeholder="Contoh: Liburan ke Bali"
            value={formData.title}
            onChange={handleChange}
            error={errors.title}
            disabled={isLoading}
          />

          {/* Input nominal dengan prefix Rp */}
          <div className="w-full space-y-1.5">
            <label className="block text-sm font-semibold text-[#111827]">
              Target Nominal (Rupiah)
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-4 text-sm font-semibold text-[#6B7280] pointer-events-none select-none">
                Rp
              </span>
              <input
                type="text"
                inputMode="numeric"
                name="targetAmount"
                placeholder="Contoh: 150.000"
                value={formData.targetAmountDisplay}
                onChange={handleChange}
                disabled={isLoading}
                className={[
                  'w-full pl-10 pr-4 py-3 rounded-2xl text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF]',
                  'border bg-[#FAFAFA] focus:bg-white outline-none transition-all duration-200',
                  errors.targetAmount
                    ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-100'
                    : 'border-[#E5E7EB] focus:border-[#F5C518] focus:ring-4 focus:ring-[#F5C518]/15',
                  isLoading ? 'opacity-50 cursor-not-allowed' : '',
                ].join(' ')}
              />
            </div>
            {errors.targetAmount && (
              <p className="text-xs font-semibold text-red-600 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <circle cx="12" cy="12" r="10" strokeWidth="2" />
                  <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2" />
                  <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="2" />
                </svg>
                <span>{errors.targetAmount}</span>
              </p>
            )}
            {!errors.targetAmount && (
              <p className="text-xs text-[#6B7280]">
                Masukkan nominal bebas, contoh: 123456 atau 1500000
              </p>
            )}
          </div>

          <Input
            label="Deadline (Opsional)"
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            disabled={isLoading}
            min={minDeadline}
            error={errors.deadline}
            hint={!errors.deadline ? 'Minimum besok (H+1). Boleh dikosongkan jika tidak ada tenggat.' : undefined}
          />

          <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={isLoading}
              className="flex-1"
            >
              Batal
            </Button>
            <Button type="submit" isLoading={isLoading} className="flex-1">
              {isEditing ? 'Simpan Perubahan' : 'Buat Goal'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
