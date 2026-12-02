'use client';

import { useState, useEffect, useCallback } from 'react';
import { TopUpRecord, BalanceTransaction } from '@/types';
import {
  getUserBalance,
  topUpBalance,
  getTopUpRecords,
  getBalanceTransactions,
  allocateBalanceToGoal,
  withdrawGoalToBalance,
  transferBalanceToBank,
  transferBalanceToEwallet,
  BALANCE_UPDATED_EVENT,
} from '@/lib/storage/localStorage';

export function useBalance() {
  const [balance, setBalance] = useState(0);
  const [records, setRecords] = useState<TopUpRecord[]>([]);
  const [transactions, setTransactions] = useState<BalanceTransaction[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setBalance(getUserBalance());
    setRecords(getTopUpRecords());
    setTransactions(getBalanceTransactions());
    setLoading(false);
  }, []);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      refresh();
    });

    const handleSync = () => {
      refresh();
    };

    window.addEventListener(BALANCE_UPDATED_EVENT, handleSync);
    window.addEventListener('storage', handleSync);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener(BALANCE_UPDATED_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, [refresh]);

  const doTopUp = async (
    amount: number,
    method: 'qr' | 'va',
    bank?: string,
    vaNumber?: string
  ): Promise<TopUpRecord | null> => {
    return new Promise((resolve) => {
      // Simulasi delay verifikasi 2.5 detik
      setTimeout(() => {
        const record = topUpBalance(amount, method, bank, vaNumber);
        if (record) refresh();
        resolve(record);
      }, 2500);
    });
  };

  const doAllocateToGoal = (goalId: string, amount: number, note?: string) => {
    const res = allocateBalanceToGoal(goalId, amount, note);
    if (res) refresh();
    return res;
  };

  const doWithdrawFromGoal = (goalId: string, amount: number, note?: string) => {
    const res = withdrawGoalToBalance(goalId, amount, note);
    if (res) refresh();
    return res;
  };

  const doTransferBank = async (params: {
    bankCode: string;
    bankName: string;
    accountNumber: string;
    amount: number;
    note?: string;
  }): Promise<BalanceTransaction | null> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const tx = transferBalanceToBank(params);
        if (tx) refresh();
        resolve(tx);
      }, 1200);
    });
  };

  const doTransferEwallet = async (params: {
    ewalletName: string;
    phoneNumber: string;
    amount: number;
    note?: string;
  }): Promise<BalanceTransaction | null> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const tx = transferBalanceToEwallet(params);
        if (tx) refresh();
        resolve(tx);
      }, 1200);
    });
  };

  return {
    balance,
    records,
    transactions,
    loading,
    refresh,
    doTopUp,
    doAllocateToGoal,
    doWithdrawFromGoal,
    doTransferBank,
    doTransferEwallet,
  };
}
