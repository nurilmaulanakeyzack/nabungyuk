export interface Goal {
  id: string;
  userId: string;
  title: string;
  targetAmount: number;
  totalSaved: number;
  deadline?: Date | string;
  status: 'active' | 'completed' | 'abandoned';
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface Deposit {
  id: string;
  goalId: string;
  amount: number;
  note?: string;
  depositDate: Date | string;
  createdAt: Date | string;
}

export interface GoalWithProgress extends Goal {
  progressPercent: number;
  remainingAmount: number;
  monthlyRecommendation?: number;
  weeklyRecommendation?: number;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  createdAt: Date | string;
}
