import { Goal, Deposit, User } from '@/types';

export const MOCK_USER: User = {
  id: 'user_001',
  email: 'user@example.com',
  fullName: 'Rudi Hartono',
  username: 'Rudi Hartono',
  bio: '',
  balance: 0,
  createdAt: '2024-01-15',
};

export const MOCK_DEPOSITS: Deposit[] = [
  {
    id: 'dep_001',
    goalId: 'goal_001',
    amount: 500000,
    note: 'Gaji bulan Januari',
    depositDate: '2024-01-20',
    createdAt: '2024-01-20',
  },
  {
    id: 'dep_002',
    goalId: 'goal_001',
    amount: 300000,
    note: 'Bonus bonus proyek',
    depositDate: '2024-02-05',
    createdAt: '2024-02-05',
  },
  {
    id: 'dep_003',
    goalId: 'goal_001',
    amount: 200000,
    note: '',
    depositDate: '2024-02-20',
    createdAt: '2024-02-20',
  },
  {
    id: 'dep_004',
    goalId: 'goal_002',
    amount: 1000000,
    note: 'Tabungan awal',
    depositDate: '2024-01-10',
    createdAt: '2024-01-10',
  },
  {
    id: 'dep_005',
    goalId: 'goal_002',
    amount: 500000,
    note: '',
    depositDate: '2024-02-15',
    createdAt: '2024-02-15',
  },
];

export const MOCK_GOALS: Goal[] = [
  {
    id: 'goal_001',
    userId: 'user_001',
    title: 'Liburan ke Bali',
    targetAmount: 5000000,
    totalSaved: 1000000,
    deadline: '2024-06-30',
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-02-20',
  },
  {
    id: 'goal_002',
    userId: 'user_001',
    title: 'Beli Laptop Baru',
    targetAmount: 10000000,
    totalSaved: 1500000,
    deadline: '2024-12-31',
    status: 'active',
    createdAt: '2024-01-10',
    updatedAt: '2024-02-15',
  },
  {
    id: 'goal_003',
    userId: 'user_001',
    title: 'Dana Darurat',
    targetAmount: 15000000,
    totalSaved: 15000000,
    deadline: '2024-05-01',
    status: 'completed',
    createdAt: '2023-06-01',
    updatedAt: '2024-02-01',
  },
];

export function getGoalById(id: string): Goal | undefined {
  return MOCK_GOALS.find((goal) => goal.id === id);
}

export function getDepositsByGoalId(goalId: string): Deposit[] {
  return MOCK_DEPOSITS.filter((deposit) => deposit.goalId === goalId);
}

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
  if (!goal.deadline) {
    return {};
  }

  const remaining = calculateRemainingAmount(goal);
  if (remaining <= 0) {
    return {};
  }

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
