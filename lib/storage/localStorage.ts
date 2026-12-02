/**
 * Local Storage Database
 * Database sementara menggunakan localStorage untuk testing sebelum backend
 */

import { Goal, Deposit, User, TopUpRecord, BalanceTransaction } from '@/types';

const STORAGE_KEYS = {
  USERS: 'nabungyuk_users',
  GOALS: 'nabungyuk_goals',
  DEPOSITS: 'nabungyuk_deposits',
  CURRENT_USER: 'nabungyuk_current_user',
  SESSION: 'nabungyuk_session',
  TOPUP_RECORDS: 'nabungyuk_topup_records',
  BALANCE_TRANSACTIONS: 'nabungyuk_balance_transactions',
} as const;

export const BALANCE_UPDATED_EVENT = 'nabungyuk:balance-updated';
export const USER_UPDATED_EVENT = 'nabungyuk:user-updated';

function notifyBalanceUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(BALANCE_UPDATED_EVENT));
  }
}

function notifyUserUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(USER_UPDATED_EVENT));
  }
}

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
  if (!getFromStorage(STORAGE_KEYS.TOPUP_RECORDS)) {
    saveToStorage(STORAGE_KEYS.TOPUP_RECORDS, []);
  }
  if (!getFromStorage(STORAGE_KEYS.BALANCE_TRANSACTIONS)) {
    saveToStorage(STORAGE_KEYS.BALANCE_TRANSACTIONS, []);
  }

  // Migration: ensure all existing users have new fields
  const users = getFromStorage<User[]>(STORAGE_KEYS.USERS) || [];
  let migrated = false;
  const updatedUsers = users.map((u) => {
    if (u.balance === undefined || u.balance === null) {
      migrated = true;
      return { ...u, balance: 0, username: u.username ?? u.fullName, bio: u.bio ?? '' };
    }
    return u;
  });
  if (migrated) saveToStorage(STORAGE_KEYS.USERS, updatedUsers);

  // Also update CURRENT_USER if present
  const currentUser = getFromStorage<User>(STORAGE_KEYS.CURRENT_USER);
  if (currentUser && (currentUser.balance === undefined || currentUser.balance === null)) {
    const refreshed = updatedUsers.find((u) => u.id === currentUser.id);
    if (refreshed) saveToStorage(STORAGE_KEYS.CURRENT_USER, refreshed);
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
    username: fullName,
    bio: '',
    balance: 0,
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
    type: 'deposit',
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

// ==================== USER PROFILE OPERATIONS ====================

export function updateUserProfile(updates: {
  fullName?: string;
  username?: string;
  bio?: string;
}): User | null {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const users = getFromStorage<User[]>(STORAGE_KEYS.USERS) || [];
  const index = users.findIndex(u => u.id === currentUser.id);
  if (index === -1) return null;

  users[index] = { ...users[index], ...updates };
  saveToStorage(STORAGE_KEYS.USERS, users);
  saveToStorage(STORAGE_KEYS.CURRENT_USER, users[index]);
  notifyUserUpdated();
  return users[index];
}

export function changePassword(oldPassword: string, newPassword: string): { success: boolean; error?: string } {
  const currentUser = getCurrentUser();
  if (!currentUser) return { success: false, error: 'Tidak ada sesi aktif.' };

  const passwords = getFromStorage<Record<string, string>>('nabungyuk_passwords') || {};
  if (btoa(oldPassword) !== passwords[currentUser.id]) {
    return { success: false, error: 'Password lama salah.' };
  }
  passwords[currentUser.id] = btoa(newPassword);
  saveToStorage('nabungyuk_passwords', passwords);
  return { success: true };
}

// ==================== BALANCE & TOP UP OPERATIONS ====================

export function getUserBalance(): number {
  const currentUser = getCurrentUser();
  if (!currentUser) return 0;
  return currentUser.balance ?? 0;
}

export function topUpBalance(
  amount: number,
  method: 'qr' | 'va',
  bank?: string,
  vaNumber?: string
): TopUpRecord | null {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const users = getFromStorage<User[]>(STORAGE_KEYS.USERS) || [];
  const index = users.findIndex(u => u.id === currentUser.id);
  if (index === -1) return null;

  const newBalance = (users[index].balance ?? 0) + amount;
  users[index] = { ...users[index], balance: newBalance };
  saveToStorage(STORAGE_KEYS.USERS, users);
  saveToStorage(STORAGE_KEYS.CURRENT_USER, users[index]);

  const record: TopUpRecord = {
    id: generateId('topup'),
    userId: currentUser.id,
    amount,
    method,
    bank,
    vaNumber,
    createdAt: new Date().toISOString(),
  };
  const records = getFromStorage<TopUpRecord[]>(STORAGE_KEYS.TOPUP_RECORDS) || [];
  records.push(record);
  saveToStorage(STORAGE_KEYS.TOPUP_RECORDS, records);

  notifyBalanceUpdated();
  notifyUserUpdated();

  return record;
}

export function getTopUpRecords(): TopUpRecord[] {
  const currentUser = getCurrentUser();
  if (!currentUser) return [];
  const records = getFromStorage<TopUpRecord[]>(STORAGE_KEYS.TOPUP_RECORDS) || [];
  return records
    .filter(r => r.userId === currentUser.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

function generateReferenceId(): string {
  const now = new Date();
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const randPart = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `INV-${datePart}-${randPart}`;
}

function updateCurrentUserBalance(newBalance: number): User | null {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const users = getFromStorage<User[]>(STORAGE_KEYS.USERS) || [];
  const index = users.findIndex(u => u.id === currentUser.id);
  if (index === -1) return null;

  users[index] = { ...users[index], balance: newBalance };
  saveToStorage(STORAGE_KEYS.USERS, users);
  saveToStorage(STORAGE_KEYS.CURRENT_USER, users[index]);
  notifyBalanceUpdated();
  notifyUserUpdated();
  return users[index];
}

function saveBalanceTransaction(tx: BalanceTransaction): void {
  const list = getFromStorage<BalanceTransaction[]>(STORAGE_KEYS.BALANCE_TRANSACTIONS) || [];
  list.push(tx);
  saveToStorage(STORAGE_KEYS.BALANCE_TRANSACTIONS, list);
}

export function getBalanceTransactions(): BalanceTransaction[] {
  const currentUser = getCurrentUser();
  if (!currentUser) return [];
  const list = getFromStorage<BalanceTransaction[]>(STORAGE_KEYS.BALANCE_TRANSACTIONS) || [];
  return list
    .filter(t => t.userId === currentUser.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function allocateBalanceToGoal(
  goalId: string,
  amount: number,
  note?: string
): { transaction: BalanceTransaction; deposit: Deposit } | null {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const currentBalance = currentUser.balance ?? 0;
  if (amount <= 0 || amount > currentBalance) return null;

  const goal = getGoalById(goalId);
  if (!goal) return null;

  const newBalance = currentBalance - amount;
  if (!updateCurrentUserBalance(newBalance)) return null;

  const deposit = createDeposit({
    goalId,
    amount,
    note: note?.trim() || 'Alokasi dari Saldo',
    depositDate: new Date().toISOString(),
  });
  if (!deposit) return null;

  const transaction: BalanceTransaction = {
    id: generateId('tx'),
    userId: currentUser.id,
    type: 'allocate_goal',
    amount,
    status: 'success',
    referenceId: generateReferenceId(),
    goalId: goal.id,
    goalTitle: goal.title,
    note: note?.trim() || `Alokasi ke target "${goal.title}"`,
    balanceAfter: newBalance,
    createdAt: new Date().toISOString(),
  };
  saveBalanceTransaction(transaction);
  notifyBalanceUpdated();

  return { transaction, deposit };
}

export function withdrawGoalToBalance(
  goalId: string,
  amount: number,
  note?: string
): { transaction: BalanceTransaction; deposit: Deposit } | null {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const goal = getGoalById(goalId);
  if (!goal || amount <= 0 || amount > goal.totalSaved) return null;

  const newTotalSaved = Math.max(goal.totalSaved - amount, 0);
  const newStatus = newTotalSaved >= goal.targetAmount ? 'completed' : 'active';
  updateGoal(goal.id, {
    totalSaved: newTotalSaved,
    status: newStatus,
  });

  const deposits = getFromStorage<Deposit[]>(STORAGE_KEYS.DEPOSITS) || [];
  const withdrawRecord: Deposit = {
    id: generateId('deposit'),
    goalId: goal.id,
    amount,
    type: 'withdraw',
    note: note?.trim() || 'Tarik ke Saldo',
    depositDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  };
  deposits.push(withdrawRecord);
  saveToStorage(STORAGE_KEYS.DEPOSITS, deposits);

  const currentBalance = currentUser.balance ?? 0;
  const newBalance = currentBalance + amount;
  updateCurrentUserBalance(newBalance);

  const transaction: BalanceTransaction = {
    id: generateId('tx'),
    userId: currentUser.id,
    type: 'withdraw_goal',
    amount,
    status: 'success',
    referenceId: generateReferenceId(),
    goalId: goal.id,
    goalTitle: goal.title,
    note: note?.trim() || `Penarikan dari target "${goal.title}"`,
    balanceAfter: newBalance,
    createdAt: new Date().toISOString(),
  };
  saveBalanceTransaction(transaction);
  notifyBalanceUpdated();

  return { transaction, deposit: withdrawRecord };
}

export function transferBalanceToBank(params: {
  bankCode: string;
  bankName: string;
  accountNumber: string;
  amount: number;
  note?: string;
}): BalanceTransaction | null {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const currentBalance = currentUser.balance ?? 0;
  if (params.amount <= 0 || params.amount > currentBalance) return null;

  const newBalance = currentBalance - params.amount;
  if (!updateCurrentUserBalance(newBalance)) return null;

  const transaction: BalanceTransaction = {
    id: generateId('tx'),
    userId: currentUser.id,
    type: 'transfer_bank',
    amount: params.amount,
    status: 'success',
    referenceId: generateReferenceId(),
    bankCode: params.bankCode,
    bankName: params.bankName,
    accountNumber: params.accountNumber,
    note: params.note?.trim() || undefined,
    balanceAfter: newBalance,
    createdAt: new Date().toISOString(),
  };
  saveBalanceTransaction(transaction);
  notifyBalanceUpdated();

  return transaction;
}

export function transferBalanceToEwallet(params: {
  ewalletName: string;
  phoneNumber: string;
  amount: number;
  note?: string;
}): BalanceTransaction | null {
  const currentUser = getCurrentUser();
  if (!currentUser) return null;

  const currentBalance = currentUser.balance ?? 0;
  if (params.amount <= 0 || params.amount > currentBalance) return null;

  const newBalance = currentBalance - params.amount;
  if (!updateCurrentUserBalance(newBalance)) return null;

  const transaction: BalanceTransaction = {
    id: generateId('tx'),
    userId: currentUser.id,
    type: 'transfer_ewallet',
    amount: params.amount,
    status: 'success',
    referenceId: generateReferenceId(),
    ewalletName: params.ewalletName,
    phoneNumber: params.phoneNumber,
    note: params.note?.trim() || undefined,
    balanceAfter: newBalance,
    createdAt: new Date().toISOString(),
  };
  saveBalanceTransaction(transaction);
  notifyBalanceUpdated();

  return transaction;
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
