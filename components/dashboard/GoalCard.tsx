import React from 'react';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { Goal } from '@/types';
import { GOAL_STATUS_LABEL } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils/format';
import { calculateRemainingAmount, calculateGoalProgress } from '@/lib/utils/goalCalculations';
import { ArrowRight, Target } from 'lucide-react';

interface DashboardGoalCardProps {
  goal: Goal;
}

export default function DashboardGoalCard({ goal }: DashboardGoalCardProps) {
  const remaining = calculateRemainingAmount(goal);
  const progress = Math.min(calculateGoalProgress(goal), 100);
  const isComplete = progress >= 100;

  return (
    <Link href={`/goals/${goal.id}`} className="block group h-full">
      <div className="bg-white rounded-3xl p-5 border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#F5C518] hover:shadow-[0_10px_28px_rgba(17,24,39,0.07)] h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-start gap-2.5 min-w-0 flex-1">
            <div className="w-8 h-8 rounded-xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center shrink-0 mt-0.5">
              <Target className="w-4 h-4 text-[#854D0E]" />
            </div>
            <h4 className="font-bold text-[#111827] text-sm leading-snug line-clamp-2">
              {goal.title}
            </h4>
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

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs font-semibold text-[#6B7280]">Progress</span>
            <span
              className={`text-xs font-extrabold tabular-nums ${
                isComplete ? 'text-emerald-600' : 'text-[#A16207]'
              }`}
            >
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#F3F4F6] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
                background: isComplete
                  ? 'linear-gradient(90deg, #16A34A, #4ADE80)'
                  : 'linear-gradient(90deg, #F5C518, #FACC15)',
              }}
            />
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          <div className="bg-[#FAFAFA] border border-[#F3F4F6] rounded-2xl p-3">
            <p className="text-[11px] text-[#6B7280] font-medium mb-0.5">Target</p>
            <p className="text-sm font-bold text-[#111827] tabular-nums truncate">
              {formatCurrency(goal.targetAmount)}
            </p>
          </div>
          <div className="bg-[#FFFBEB] border border-[#FEF3C7] rounded-2xl p-3">
            <p className="text-[11px] text-[#854D0E] font-medium mb-0.5">Terkumpul</p>
            <p className="text-sm font-bold text-[#111827] tabular-nums truncate">
              {formatCurrency(goal.totalSaved)}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-[#F3F4F6] mt-auto">
          <span className="text-xs font-semibold text-[#6B7280] tabular-nums">
            Sisa: <strong className="text-[#111827]">{formatCurrency(remaining)}</strong>
          </span>
          <span className="w-7 h-7 rounded-xl bg-[#FEF9C3] group-hover:bg-[#F5C518] border border-[#FDE68A] flex items-center justify-center text-[#111827] transition-all group-hover:translate-x-0.5">
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
