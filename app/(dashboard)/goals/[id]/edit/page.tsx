'use client';

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import GoalForm from '@/components/goals/GoalForm';
import Button from '@/components/ui/Button';
import { useGoalDetail } from '@/lib/hooks/useGoals';
import { Goal } from '@/types';
import { ArrowLeft, Target } from 'lucide-react';

export default function EditGoalPage() {
  const router = useRouter();
  const params = useParams();
  const goalId = params.id as string;

  const { goal, loading, editGoal } = useGoalDetail(goalId);

  if (loading) {
    return (
      <div className="max-w-xl mx-auto">
        <div className="h-96 rounded-3xl skeleton-shimmer border border-[#EAEAEA]" />
      </div>
    );
  }

  if (!goal) {
    return (
      <div className="bg-white rounded-3xl border border-[#EAEAEA] p-12 text-center shadow-[0_2px_12px_rgba(17,24,39,0.04)] max-w-xl mx-auto">
        <div className="w-14 h-14 rounded-2xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center mx-auto mb-4">
          <Target className="w-6 h-6 text-[#854D0E]" />
        </div>
        <h1 className="text-xl font-extrabold text-[#111827] mb-2">Goal tidak ditemukan</h1>
        <p className="text-[#6B7280] text-sm mb-6">Goal yang Anda cari tidak tersedia atau telah dihapus.</p>
        <Button variant="outline" onClick={() => router.push('/goals')}>
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke daftar goal</span>
        </Button>
      </div>
    );
  }

  const handleSubmit = (data: Partial<Goal>) => {
    editGoal(data);
    router.push(`/goals/${goalId}`);
  };

  return (
    <div className="max-w-xl mx-auto">
      <GoalForm goal={goal} isEditing={true} onSubmit={handleSubmit} />
    </div>
  );
}
