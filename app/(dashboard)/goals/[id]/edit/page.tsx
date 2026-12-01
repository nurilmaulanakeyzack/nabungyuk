'use client';

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import GoalForm from '@/components/goals/GoalForm';
import { useGoalDetail } from '@/lib/hooks/useGoals';
import { Goal } from '@/types';

export default function EditGoalPage() {
  const router = useRouter();
  const params = useParams();
  const goalId = params.id as string;

  const { goal, loading, editGoal } = useGoalDetail(goalId);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!goal) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-text-primary mb-2">Goal tidak ditemukan</h1>
        <p className="text-text-secondary mb-6">Goal yang Anda cari tidak tersedia</p>
        <button
          onClick={() => router.push('/goals')}
          className="text-accent-gold font-medium hover:text-accent-gold-dark"
        >
          Kembali ke daftar goal
        </button>
      </div>
    );
  }

  const handleSubmit = (data: Partial<Goal>) => {
    editGoal(data);
    router.push(`/goals/${goalId}`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <GoalForm goal={goal} isEditing={true} onSubmit={handleSubmit} />
    </div>
  );
}
