import { Goal } from '@/types';

export function calculateGoalProgress(goal: Goal): number {
  if (goal.targetAmount === 0) return 0;
  return Math.min((goal.totalSaved / goal.targetAmount) * 100, 100);
}

export function calculateRemainingAmount(goal: Goal): number {
  return Math.max(goal.targetAmount - goal.totalSaved, 0);
}

export function calculateRecommendations(goal: Goal): {
  monthlyRecommendation?: number;
  weeklyRecommendation?: number;
} {
  if (!goal.deadline) return {};

  const remaining = calculateRemainingAmount(goal);
  if (remaining <= 0) return {};

  const deadlineDate = new Date(goal.deadline);
  const now = new Date();
  const daysRemaining = Math.max(
    Math.ceil((deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)),
    1
  );

  const monthsRemaining = Math.ceil(daysRemaining / 30);
  const weeksRemaining = Math.ceil(daysRemaining / 7);

  return {
    monthlyRecommendation: Math.ceil(remaining / monthsRemaining),
    weeklyRecommendation: Math.ceil(remaining / weeksRemaining),
  };
}
