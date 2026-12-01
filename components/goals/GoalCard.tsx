'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import GoalProgress from '@/components/goals/GoalProgress';
import { Goal } from '@/types';
import { GOAL_STATUS_LABEL } from '@/lib/constants';
import { formatCurrency, formatDaysRemaining, calculateDaysRemaining } from '@/lib/utils/format';
import { calculateRemainingAmount } from '@/lib/utils/goalCalculations';

interface GoalCardProps {
  goal: Goal;
}

export default function GoalCard({ goal }: GoalCardProps) {
  const remaining = calculateRemainingAmount(goal);
  const daysRemaining = goal.deadline ? calculateDaysRemaining(goal.deadline) : null;

  return (
    <Link href={`/goals/${goal.id}`} className="block h-full group">
      <div className="bg-white rounded-3xl p-6 border border-border-light h-full transition-all duration-200 hover:-translate-y-1 hover:border-yellow-brand/40"
        style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.05)' }}>

        {/* Header */}
        <div className="flex justify-between items-start gap-3 mb-5">
          <h3 className="text-base font-extrabold text-dark-800 leading-snug flex-1 line-clamp-2">{goal.title}</h3>
          <Badge
            variant={goal.status === 'active' ? 'info' : goal.status === 'completed' ? 'success' : 'default'}
            className="shrink-0"
          >
            {GOAL_STATUS_LABEL[goal.status]}
          </Badge>
        </div>

        {/* Amount grid */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: 'Target', value: formatCurrency(goal.targetAmount), color: 'text-dark-800' },
            { label: 'Terkumpul', value: formatCurrency(goal.totalSaved), color: 'text-green-600' },
            { label: 'Sisa', value: formatCurrency(remaining), color: 'text-yellow-brand' },
          ].map((item) => (
            <div key={item.label} className="bg-bg-subtle rounded-2xl p-3 text-center">
              <p className="text-xs text-text-tertiary font-medium mb-1">{item.label}</p>
              <p className={`text-xs font-extrabold ${item.color} leading-tight`}>{item.value}</p>
            </div>
          ))}
        </div>

        {/* Progress */}
        <div className="mb-4">
          <GoalProgress goal={goal} showLabel />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border-light">
          {goal.deadline && daysRemaining !== null ? (
            <span className={`text-xs font-semibold ${daysRemaining === 0 ? 'text-red-500' : 'text-text-tertiary'}`}>
              ⏰ {formatDaysRemaining(daysRemaining)}
            </span>
          ) : (
            <span className="text-xs text-text-tertiary">Tanpa deadline</span>
          )}
          <span className="flex items-center gap-1 text-xs font-bold text-yellow-brand group-hover:gap-2 transition-all">
            Detail <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
