'use client';

import { useState, useEffect, useCallback } from 'react';
import { Goal, Deposit } from '@/types';
import {
  getGoals,
  getGoalById,
  createGoal,
  updateGoal,
  deleteGoal,
  createDeposit,
  getDepositsByGoalId,
  getAllDeposits,
  deleteDeposit,
} from '@/lib/storage/localStorage';

// Hook untuk seluruh daftar goals
export function useGoals() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setGoals(getGoals());
    setLoading(false);
  }, []);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      refresh();
    });
    return () => cancelAnimationFrame(frameId);
  }, [refresh]);

  const addGoal = (data: { title: string; targetAmount: number; deadline?: string }): Goal | null => {
    const newGoal = createGoal(data);
    if (newGoal) refresh();
    return newGoal;
  };

  const editGoal = (id: string, data: Partial<Goal>): Goal | null => {
    const updated = updateGoal(id, data);
    if (updated) refresh();
    return updated;
  };

  const removeGoal = (id: string): boolean => {
    const success = deleteGoal(id);
    if (success) refresh();
    return success;
  };

  return { goals, loading, refresh, addGoal, editGoal, removeGoal };
}

// Hook untuk satu goal dan deposit-nya
export function useGoalDetail(goalId: string) {
  const [goal, setGoal] = useState<Goal | null>(null);
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    const g = getGoalById(goalId);
    setGoal(g);
    setDeposits(g ? getDepositsByGoalId(goalId) : []);
    setLoading(false);
  }, [goalId]);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      refresh();
    });
    return () => cancelAnimationFrame(frameId);
  }, [refresh]);

  const addDeposit = (amount: number, note?: string, depositDate?: string): Deposit | null => {
    const newDeposit = createDeposit({ goalId, amount, note, depositDate });
    if (newDeposit) refresh();
    return newDeposit;
  };

  const removeDeposit = (depositId: string): boolean => {
    const success = deleteDeposit(depositId);
    if (success) refresh();
    return success;
  };

  const editGoal = (data: Partial<Goal>): Goal | null => {
    const updated = updateGoal(goalId, data);
    if (updated) refresh();
    return updated;
  };

  const removeGoal = (): boolean => {
    return deleteGoal(goalId);
  };

  return { goal, deposits, loading, refresh, addDeposit, removeDeposit, editGoal, removeGoal };
}

// Hook untuk semua deposits (dipakai di dashboard)
export function useAllDeposits() {
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setDeposits(getAllDeposits());
      setLoading(false);
    });
    return () => cancelAnimationFrame(frameId);
  }, []);

  return { deposits, loading };
}
