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
  type?: 'deposit' | 'withdraw';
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
  username?: string;
  bio?: string;
  balance: number;
  createdAt: Date | string;
}

export interface TopUpRecord {
  id: string;
  userId: string;
  amount: number;
  method: 'qr' | 'va';
  bank?: string;
  vaNumber?: string;
  createdAt: Date | string;
}

export interface BalanceTransaction {
  id: string;
  userId: string;
  type: 'allocate_goal' | 'withdraw_goal' | 'transfer_bank' | 'transfer_ewallet';
  amount: number;
  status: 'success';
  referenceId: string;
  goalId?: string;
  goalTitle?: string;
  bankCode?: string;
  bankName?: string;
  accountNumber?: string;
  ewalletName?: string;
  phoneNumber?: string;
  note?: string;
  balanceAfter: number;
  createdAt: Date | string;
}
