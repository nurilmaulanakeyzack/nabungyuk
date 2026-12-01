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
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-text-secondary">Progress</span>
          <span className={`text-sm font-extrabold ${isComplete ? 'text-green-500' : 'text-yellow-brand'}`}>
            {formatPercentage(progress)}
          </span>
        </div>
      )}
      {!showLabel && (
        <div className="flex justify-end mb-1">
          <span className={`text-xs font-extrabold ${isComplete ? 'text-green-500' : 'text-yellow-brand'}`}>
            {formatPercentage(progress)}
          </span>
        </div>
      )}
      <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: '#F0F0F0' }}>
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${pct}%`,
            background: isComplete
              ? 'linear-gradient(90deg, #22C55E, #86EFAC)'
              : 'linear-gradient(90deg, #F5C518, #FFE55A)',
            boxShadow: isComplete
              ? '0 0 8px rgba(34,197,94,0.40)'
              : '0 0 8px rgba(245,197,24,0.40)',
          }}
        />
      </div>
    </div>
  );
}
