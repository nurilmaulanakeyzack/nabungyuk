/**
 * Local Storage Database
 * Database sementara menggunakan localStorage untuk testing sebelum backend
 */

import { Goal, Deposit, User } from '@/types';

const STORAGE_KEYS = {
  USERS: 'nabungyuk_users',
  GOALS: 'nabungyuk_goals',
  DEPOSITS: 'nabungyuk_deposits',
  CURRENT_USER: 'nabungyuk_current_user',
  SESSION: 'nabungyuk_session',
} as const;

// Helper functions untuk localStorage
function getFromStorage<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return null;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving to localStorage (${key}):`, error);
  }
}

function removeFromStorage(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing from localStorage (${key}):`, error);
  }
}

// Generate unique ID
function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// ==================== USER OPERATIONS ====================

export function initializeStorage(): void {
  // Initialize storage with empty arrays if not exists
  if (!getFromStorage(STORAGE_KEYS.USERS)) {
    saveToStorage(STORAGE_KEYS.USERS, []);
  }
  if (!getFromStorage(STORAGE_KEYS.GOALS)) {
    saveToStorage(STORAGE_KEYS.GOALS, []);
  }
  if (!getFromStorage(STORAGE_KEYS.DEPOSITS)) {
    saveToStorage(STORAGE_KEYS.DEPOSITS, []);
  }
}

export function registerUser(email: string, password: string, fullName: string): User | null {
  const users = getFromStorage<User[]>(STORAGE_KEYS.USERS) || [];
  
  // Check if user already exists
  if (users.some(u => u.email === email)) {
    return null;
  }

  const newUser: User = {
    id: generateId('user'),
    email,
    fullName,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveToStorage(STORAGE_KEYS.USERS, users);
  
  // Save password separately (simple hash - for demo only!)
  const passwords = getFromStorage<Record<string, string>>('nabungyuk_passwords') || {};
  passwords[newUser.id] = btoa(password); // Base64 encode (NOT secure for production!)
  saveToStorage('nabungyuk_passwords', passwords);

  return newUser;
}

export function loginUser(email: string, password: string): User | null {
  const users = getFromStorage<User[]>(STORAGE_KEYS.USERS) || [];
  const user = users.find(u => u.email === email);
  
  if (!user) return null;

  // Check password
  const passwords = getFromStorage<Record<string, string>>('nabungyuk_passwords') || {};
  const storedPassword = passwords[user.id];
  
  if (!storedPassword || btoa(password) !== storedPassword) {
    return null;
  }

  // Set current user and session
  saveToStorage(STORAGE_KEYS.CURRENT_USER, user);
  saveToStorage(STORAGE_KEYS.SESSION, {
    userId: user.id,
    loginAt: new Date().toISOString(),
  });

  return user;
}

export function logoutUser(): void {
  removeFromStorage(STORAGE_KEYS.CURRENT_USER);
  removeFromStorage(STORAGE_KEYS.SESSION);
}

export function getCurrentUser(): User | null {
  return getFromStorage<User>(STORAGE_KEYS.CURRENT_USER);
}

export function isAuthenticated(): boolean {
  const session = getFromStorage(STORAGE_KEYS.SESSION);
  return session !== null;
}

// ==================== GOAL OPERATIONS ====================

export function createGoal(goalData: {
  title: string;
  targetAmount: number;
  deadline?: string;
}): Goal | null {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const goals = getFromStorage<Goal[]>(STORAGE_KEYS.GOALS) || [];
  
  const newGoal: Goal = {
    id: generateId('goal'),
    userId: currentUser.id,
    title: goalData.title,
    targetAmount: goalData.targetAmount,
    totalSaved: 0,
    deadline: goalData.deadline,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  goals.push(newGoal);
  saveToStorage(STORAGE_KEYS.GOALS, goals);

  return newGoal;
}

export function getGoals(): Goal[] {
  const currentUser = getCurrentUser();
  if (!currentUser) return [];

  const goals = getFromStorage<Goal[]>(STORAGE_KEYS.GOALS) || [];
  return goals.filter(g => g.userId === currentUser.id);
}

export function getGoalById(id: string): Goal | null {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const goals = getFromStorage<Goal[]>(STORAGE_KEYS.GOALS) || [];
  const goal = goals.find(g => g.id === id && g.userId === currentUser.id);
  return goal || null;
}

export function updateGoal(id: string, updates: Partial<Goal>): Goal | null {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const goals = getFromStorage<Goal[]>(STORAGE_KEYS.GOALS) || [];
  const index = goals.findIndex(g => g.id === id && g.userId === currentUser.id);
  
  if (index === -1) return null;

  const existingGoal = goals[index];
  const nextTotalSaved = updates.totalSaved ?? existingGoal.totalSaved;
  const nextTargetAmount = updates.targetAmount ?? existingGoal.targetAmount;
  const nextStatus =
    updates.status ??
    (updates.targetAmount !== undefined
      ? nextTotalSaved >= nextTargetAmount
        ? 'completed'
        : existingGoal.status === 'abandoned'
          ? 'abandoned'
          : 'active'
      : existingGoal.status);

  goals[index] = {
    ...existingGoal,
    ...updates,
    status: nextStatus,
    updatedAt: new Date().toISOString(),
  };

  saveToStorage(STORAGE_KEYS.GOALS, goals);
  return goals[index];
}

export function deleteGoal(id: string): boolean {
  const currentUser = getCurrentUser();
  if (!currentUser) return false;

  const goals = getFromStorage<Goal[]>(STORAGE_KEYS.GOALS) || [];
  const filteredGoals = goals.filter(g => !(g.id === id && g.userId === currentUser.id));
  
  if (filteredGoals.length === goals.length) return false;

  saveToStorage(STORAGE_KEYS.GOALS, filteredGoals);
  
  // Also delete related deposits
  const deposits = getFromStorage<Deposit[]>(STORAGE_KEYS.DEPOSITS) || [];
  const filteredDeposits = deposits.filter(d => d.goalId !== id);
  saveToStorage(STORAGE_KEYS.DEPOSITS, filteredDeposits);

  return true;
}

// ==================== DEPOSIT OPERATIONS ====================

export function createDeposit(depositData: {
  goalId: string;
  amount: number;
  note?: string;
  depositDate?: string;
}): Deposit | null {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const goal = getGoalById(depositData.goalId);
  if (!goal) return null;

  const deposits = getFromStorage<Deposit[]>(STORAGE_KEYS.DEPOSITS) || [];
  
  const newDeposit: Deposit = {
    id: generateId('deposit'),
    goalId: depositData.goalId,
    amount: depositData.amount,
    note: depositData.note,
    depositDate: depositData.depositDate || new Date().toISOString(),
    createdAt: new Date().toISOString(),
  };

  deposits.push(newDeposit);
  saveToStorage(STORAGE_KEYS.DEPOSITS, deposits);

  // Update goal's totalSaved
  const newTotalSaved = goal.totalSaved + depositData.amount;
  const newStatus = newTotalSaved >= goal.targetAmount ? 'completed' : 'active';
  
  updateGoal(goal.id, {
    totalSaved: newTotalSaved,
    status: newStatus,
  });

  return newDeposit;
}

export function getDepositsByGoalId(goalId: string): Deposit[] {
  const currentUser = getCurrentUser();
  if (!currentUser) return [];

  const goal = getGoalById(goalId);
  if (!goal) return [];

  const deposits = getFromStorage<Deposit[]>(STORAGE_KEYS.DEPOSITS) || [];
  return deposits
    .filter(d => d.goalId === goalId)
    .sort((a, b) => new Date(b.depositDate).getTime() - new Date(a.depositDate).getTime());
}

export function getAllDeposits(): Deposit[] {
  const currentUser = getCurrentUser();
  if (!currentUser) return [];

  const goals = getGoals();
  const goalIds = goals.map(g => g.id);

  const deposits = getFromStorage<Deposit[]>(STORAGE_KEYS.DEPOSITS) || [];
  return deposits
    .filter(d => goalIds.includes(d.goalId))
    .sort((a, b) => new Date(b.depositDate).getTime() - new Date(a.depositDate).getTime());
}

export function deleteDeposit(id: string): boolean {
  const currentUser = getCurrentUser();
  if (!currentUser) return false;

  const deposits = getFromStorage<Deposit[]>(STORAGE_KEYS.DEPOSITS) || [];
  const deposit = deposits.find(d => d.id === id);
  
  if (!deposit) return false;

  const goal = getGoalById(deposit.goalId);
  if (!goal) return false;

  // Remove deposit
  const filteredDeposits = deposits.filter(d => d.id !== id);
  saveToStorage(STORAGE_KEYS.DEPOSITS, filteredDeposits);

  // Update goal's totalSaved
  const newTotalSaved = Math.max(goal.totalSaved - deposit.amount, 0);
  const newStatus = newTotalSaved >= goal.targetAmount ? 'completed' : 'active';
  
  updateGoal(goal.id, {
    totalSaved: newTotalSaved,
    status: newStatus,
  });

  return true;
}

// ==================== UTILITY FUNCTIONS ====================

export function clearAllData(): void {
  Object.values(STORAGE_KEYS).forEach(key => {
    removeFromStorage(key);
  });
  removeFromStorage('nabungyuk_passwords');
}

export function exportData() {
  return {
    users: getFromStorage<User[]>(STORAGE_KEYS.USERS) || [],
    goals: getFromStorage<Goal[]>(STORAGE_KEYS.GOALS) || [],
    deposits: getFromStorage<Deposit[]>(STORAGE_KEYS.DEPOSITS) || [],
  };
}

export function importData(data: { users?: User[]; goals?: Goal[]; deposits?: Deposit[] }): void {
  if (data.users) saveToStorage(STORAGE_KEYS.USERS, data.users);
  if (data.goals) saveToStorage(STORAGE_KEYS.GOALS, data.goals);
  if (data.deposits) saveToStorage(STORAGE_KEYS.DEPOSITS, data.deposits);
}
