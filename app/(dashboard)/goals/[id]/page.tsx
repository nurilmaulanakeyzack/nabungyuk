'use client';

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import GoalDetail from '@/components/goals/GoalDetail';
import { useGoalDetail } from '@/lib/hooks/useGoals';

export default function GoalDetailPage() {
  const router = useRouter();
  const params = useParams();
  const goalId = params.id as string;

  const { goal, deposits, loading, addDeposit, removeDeposit, removeGoal } = useGoalDetail(goalId);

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

  const handleEdit = () => {
    router.push(`/goals/${goalId}/edit`);
  };

  const handleDelete = () => {
    removeGoal();
    router.push('/goals');
  };

  const handleAddDeposit = (amount: number, note?: string, depositDate?: string) => {
    addDeposit(amount, note, depositDate);
  };

  const handleDeleteDeposit = (depositId: string) => {
    removeDeposit(depositId);
  };

  return (
    <GoalDetail
      goal={goal}
      deposits={deposits}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onAddDeposit={handleAddDeposit}
      onDeleteDeposit={handleDeleteDeposit}
    />
  );
}
