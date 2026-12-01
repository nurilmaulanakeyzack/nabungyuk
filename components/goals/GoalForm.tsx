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
    <div className="bg-white rounded-3xl max-w-xl border border-border-light overflow-hidden"
      style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}>
      {/* Header banner */}
      <div className="px-8 py-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1A1A2E, #252540)' }}>
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #F5C518, transparent)' }} />
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)' }}>
            {isEditing ? <Target className="w-5 h-5 text-dark-800" /> : <Sparkles className="w-5 h-5 text-dark-800" />}
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white leading-tight">
              {isEditing ? 'Edit Goal' : 'Buat Goal Baru'}
            </h2>
            <p className="text-white/40 text-xs mt-0.5">
              {isEditing ? 'Ubah target tabunganmu' : 'Tentukan goal dan mulai nabung!'}
            </p>
          </div>
        </div>
      </div>

      {/* Form body */}
      <div className="p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Judul Goal"
            type="text"
            name="title"
            placeholder="Contoh: Liburan ke Bali 🌴"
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
            hint="Tanpa deadline juga oke kok!"
          />

          <div className="flex gap-3 pt-1">
            <Button type="submit" isLoading={isLoading} className="flex-1">
              {isEditing ? 'Simpan Perubahan' : 'Buat Goal 🎯'}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => router.back()}
              disabled={isLoading}
              className="flex-1"
            >
              Batal
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
