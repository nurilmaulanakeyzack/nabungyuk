'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import GoalList from '@/components/goals/GoalList';
import { useGoals } from '@/lib/hooks/useGoals';
import { Plus, Target } from 'lucide-react';

export default function GoalsPage() {
  const router = useRouter();
  const { goals, loading } = useGoals();

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 gap-3">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center animate-pulse"
          style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)' }}>
          <span className="text-xl">🎯</span>
        </div>
        <p className="text-sm font-semibold text-text-secondary animate-pulse">Memuat goal...</p>
      </div>
    );
  }

  const activeGoals = goals.filter((g) => g.status === 'active');
  const completedGoals = goals.filter((g) => g.status === 'completed');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl px-7 py-7"
        style={{ background: 'linear-gradient(135deg, #FFFDE7, #FFF9C4)', border: '1px solid #FFE55A' }}>
        <div className="flex justify-between items-center gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Target className="w-5 h-5 text-yellow-500" />
              <span className="text-xs font-bold text-yellow-600 uppercase tracking-widest">Goal Tracker</span>
            </div>
            <h1 className="text-2xl font-extrabold text-dark-800">Target Tabungan</h1>
            <p className="text-text-secondary text-sm mt-1">
              {activeGoals.length} aktif · {completedGoals.length} tercapai
            </p>
          </div>
          <Button
            onClick={() => router.push('/goals/new')}
            className="flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            Buat Goal
          </Button>
        </div>
      </div>

      {/* Goals List */}
      <GoalList goals={goals} />
    </div>
  );
}
