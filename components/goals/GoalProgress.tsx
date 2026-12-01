import React from 'react';
import { formatPercentage } from '@/lib/utils/format';
import { Goal } from '@/types';
import { calculateGoalProgress } from '@/lib/utils/goalCalculations';

interface GoalProgressProps {
  goal: Goal;
  showLabel?: boolean;
}

export default function GoalProgress({ goal, showLabel = true }: GoalProgressProps) {
  const progress = calculateGoalProgress(goal);
  const pct = Math.min(progress, 100);
  const isComplete = pct >= 100;

  return (
    <div className="w-full">
      {showLabel ? (
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-[#6B7280]">Progress</span>
          <span
            className={`text-xs font-extrabold tabular-nums ${
              isComplete ? 'text-emerald-600' : 'text-[#A16207]'
            }`}
          >
            {formatPercentage(progress)}
          </span>
        </div>
      ) : (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs font-semibold text-[#6B7280]">Persentase Tercapai</span>
          <span
            className={`text-xs font-extrabold tabular-nums ${
              isComplete ? 'text-emerald-600' : 'text-[#A16207]'
            }`}
          >
            {formatPercentage(progress)}
          </span>
        </div>
      )}
      <div className="w-full h-2.5 rounded-full overflow-hidden bg-[#F3F4F6]">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${pct}%`,
            background: isComplete
              ? 'linear-gradient(90deg, #16A34A, #4ADE80)'
              : 'linear-gradient(90deg, #F5C518, #FACC15)',
          }}
        />
      </div>
    </div>
  );
}
