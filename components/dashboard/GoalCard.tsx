import React from 'react';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { Goal } from '@/types';
import { GOAL_STATUS_LABEL } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils/format';
import { calculateRemainingAmount, calculateGoalProgress } from '@/lib/utils/goalCalculations';
import { ArrowRight } from 'lucide-react';

interface DashboardGoalCardProps {
  goal: Goal;
}

export default function DashboardGoalCard({ goal }: DashboardGoalCardProps) {
  const remaining = calculateRemainingAmount(goal);
  const progress = Math.min(calculateGoalProgress(goal), 100);
  const isComplete = progress >= 100;

  return (
    <Link href={`/goals/${goal.id}`} className="block group">
      <div className="bg-white rounded-3xl p-5 border border-border-light transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover h-full"
        style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.05)' }}>

        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-4">
          <h4 className="font-bold text-dark-800 text-sm leading-snug flex-1 line-clamp-2">
            {goal.title}
          </h4>
          <Badge
            variant={goal.status === 'active' ? 'info' : goal.status === 'completed' ? 'success' : 'default'}
            className="shrink-0 text-xs font-semibold"
          >
            {GOAL_STATUS_LABEL[goal.status]}
          </Badge>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs font-semibold text-text-secondary">Progress</span>
            <span className={`text-xs font-extrabold ${isComplete ? 'text-green-500' : 'text-yellow-brand'}`}>
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-bg-subtle overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
                background: isComplete
                  ? 'linear-gradient(90deg, #22C55E, #86EFAC)'
                  : 'linear-gradient(90deg, #F5C518, #FFE55A)',
              }}
            />
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-bg-subtle rounded-2xl p-3">
            <p className="text-xs text-text-tertiary font-medium mb-0.5">Target</p>
            <p className="text-sm font-bold text-dark-800">{formatCurrency(goal.targetAmount)}</p>
          </div>
          <div className="bg-bg-subtle rounded-2xl p-3">
            <p className="text-xs text-text-tertiary font-medium mb-0.5">Terkumpul</p>
            <p className="text-sm font-bold text-green-600">{formatCurrency(goal.totalSaved)}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-yellow-brand">
            Sisa: {formatCurrency(remaining)}
          </span>
          <span className="w-7 h-7 rounded-xl flex items-center justify-center text-dark-800 group-hover:translate-x-0.5 transition-transform"
            style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)' }}>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
