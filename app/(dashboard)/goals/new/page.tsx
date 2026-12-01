'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import GoalForm from '@/components/goals/GoalForm';
import { useGoals } from '@/lib/hooks/useGoals';
import { Goal } from '@/types';

export default function NewGoalPage() {
  const router = useRouter();
  const { addGoal } = useGoals();

  const handleSubmit = (data: Partial<Goal>) => {
    const newGoal = addGoal({
      title: data.title!,
      targetAmount: data.targetAmount!,
      deadline: data.deadline as string | undefined,
    });

    if (newGoal) {
      router.push('/goals');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <GoalForm onSubmit={handleSubmit} />
    </div>
  );
}
