'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, Target } from 'lucide-react';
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
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] h-full flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-[#F5C518] hover:shadow-[0_10px_28px_rgba(17,24,39,0.07)]">
        {/* Header */}
        <div className="flex justify-between items-start gap-3 mb-5">
          <div className="flex items-start gap-2.5 min-w-0 flex-1">
            <div className="w-9 h-9 rounded-xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center shrink-0">
              <Target className="w-4 h-4 text-[#854D0E]" />
            </div>
            <h3 className="text-base font-extrabold text-[#111827] leading-snug line-clamp-2 pt-0.5">
              {goal.title}
            </h3>
          </div>
          <Badge
            variant={
              goal.status === 'active'
                ? 'primary'
                : goal.status === 'completed'
                ? 'success'
                : 'default'
            }
            className="shrink-0"
          >
            {GOAL_STATUS_LABEL[goal.status]}
          </Badge>
        </div>

        {/* Amount grid (2+1 on narrow mobile, 3 cols on sm+) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-5">
          <div className="bg-[#FAFAFA] border border-[#F3F4F6] rounded-2xl p-2.5 text-center">
            <p className="text-[11px] text-[#6B7280] font-medium mb-1">Target</p>
            <p className="text-xs font-extrabold text-[#111827] leading-tight tabular-nums truncate">
              {formatCurrency(goal.targetAmount)}
            </p>
          </div>
          <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-2.5 text-center">
            <p className="text-[11px] text-emerald-700 font-medium mb-1">Terkumpul</p>
            <p className="text-xs font-extrabold text-emerald-700 leading-tight tabular-nums truncate">
              {formatCurrency(goal.totalSaved)}
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1 bg-[#FFFBEB] border border-[#FEF3C7] rounded-2xl p-2.5 text-center">
            <p className="text-[11px] text-[#854D0E] font-medium mb-1">Sisa</p>
            <p className="text-xs font-extrabold text-[#854D0E] leading-tight tabular-nums truncate">
              {formatCurrency(remaining)}
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-4">
          <GoalProgress goal={goal} showLabel />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3.5 border-t border-[#F3F4F6] mt-auto">
          {goal.deadline && daysRemaining !== null ? (
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                daysRemaining === 0 ? 'text-red-600' : 'text-[#6B7280]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {formatDaysRemaining(daysRemaining)}
            </span>
          ) : (
            <span className="text-xs text-[#9CA3AF] font-medium">Tanpa deadline</span>
          )}
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#111827] group-hover:text-[#A16207] group-hover:gap-1.5 transition-all">
            <span>Detail</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
