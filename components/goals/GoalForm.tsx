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

export default function GoalForm({ goal, isEditing = false, onSubmit }: GoalFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    title: goal?.title || '',
    targetAmount: goal?.targetAmount || '',
    deadline: goal?.deadline ? new Date(goal.deadline).toISOString().split('T')[0] : '',
  });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = 'Judul goal wajib diisi';
    else if (formData.title.trim().length < 3) newErrors.title = 'Judul minimal 3 karakter';
    if (!formData.targetAmount) newErrors.targetAmount = 'Target nominal wajib diisi';
    else if (Number(formData.targetAmount) <= 0) newErrors.targetAmount = 'Target nominal harus lebih dari 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (onSubmit) {
      onSubmit({
        title: formData.title,
        targetAmount: Number(formData.targetAmount),
        deadline: formData.deadline || undefined,
      });
    } else {
      router.push('/goals');
    }
    setIsLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl max-w-xl border border-[#EAEAEA] shadow-[0_8px_32px_rgba(17,24,39,0.06)] overflow-hidden">
      {/* Light white-to-yellow header banner */}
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
              {isEditing ? 'Sesuaikan detail target tabunganmu' : 'Tentukan target dan mulai menabung secara konsisten'}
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

          <Input
            label="Target Nominal (Rupiah)"
            type="number"
            name="targetAmount"
            placeholder="Contoh: 5000000"
            value={String(formData.targetAmount)}
            onChange={handleChange}
            error={errors.targetAmount}
            disabled={isLoading}
            min="0"
            step="100000"
          />

          <Input
            label="Deadline (Opsional)"
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            disabled={isLoading}
            hint="Boleh dikosongkan jika tidak memiliki tenggat waktu"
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
