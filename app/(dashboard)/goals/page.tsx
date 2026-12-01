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
      <div className="space-y-6 animate-fade-in">
        <div className="h-32 rounded-3xl skeleton-shimmer border border-[#EAEAEA]" />
        <div className="h-16 rounded-3xl skeleton-shimmer border border-[#EAEAEA]" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-56 rounded-3xl skeleton-shimmer border border-[#EAEAEA]" />
          ))}
        </div>
      </div>
    );
  }

  const activeGoals = goals.filter((g) => g.status === 'active');
  const completedGoals = goals.filter((g) => g.status === 'completed');

  return (
    <div className="space-y-6 sm:space-y-7 animate-fade-in">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl px-5 py-6 sm:px-8 sm:py-7 bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF5] to-[#FEF9C3] border border-[#FDE68A] shadow-[0_4px_20px_rgba(245,197,24,0.10)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE68A] mb-2.5">
              <Target className="w-3.5 h-3.5 text-[#CA8A04]" />
              <span className="text-xs font-bold text-[#854D0E]">Goal Tracker</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
              Target Tabungan
            </h1>
            <p className="text-[#4B5563] text-sm mt-1">
              <span className="font-bold text-[#111827] tabular-nums">{activeGoals.length}</span> berjalan ·{' '}
              <span className="font-bold text-emerald-700 tabular-nums">{completedGoals.length}</span> tercapai
            </p>
          </div>
          <Button
            onClick={() => router.push('/goals/new')}
            className="w-full sm:w-auto whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Goal</span>
          </Button>
        </div>
      </div>

      {/* Goals List */}
      <GoalList goals={goals} />
    </div>
  );
}
