import React from 'react';
import { Deposit } from '@/types';
import { formatCurrency, formatDateShort } from '@/lib/utils/format';
import { TrendingUp, ArrowUpRight, ArrowDownLeft, Wallet } from 'lucide-react';

interface RecentDepositsProps {
  deposits: Deposit[];
  limit?: number;
}

export default function RecentDeposits({ deposits, limit = 5 }: RecentDepositsProps) {
  const recentDeposits = deposits.slice(0, limit);

  return (
    <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-[#F3F4F6]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-[#854D0E]" />
          </div>
          <div>
            <h3 className="font-bold text-[#111827] text-sm sm:text-base">Setoran Terbaru</h3>
          </div>
        </div>
        {recentDeposits.length > 0 && (
          <span className="text-xs font-bold text-[#6B7280] px-2.5 sm:px-3 py-1 rounded-full bg-[#FAFAFA] border border-[#EAEAEA] tabular-nums shrink-0">
            {recentDeposits.length} transaksi
          </span>
        )}
      </div>

      {/* List */}
      {recentDeposits.length > 0 ? (
        <div className="divide-y divide-[#F3F4F6]">
          {recentDeposits.map((deposit, i) => {
            const isWithdraw = deposit.type === 'withdraw';
            return (
              <div
                key={deposit.id}
                className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 hover:bg-[#FFFDF7] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-xs font-extrabold tabular-nums ${
                      isWithdraw
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : i % 2 === 0
                          ? 'bg-[#F5C518] text-[#111827]'
                          : 'bg-[#FEF9C3] text-[#854D0E] border border-[#FDE68A]'
                    }`}
                  >
                    {isWithdraw ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#111827] truncate">
                      {deposit.note || (isWithdraw ? 'Tarik ke Saldo' : 'Setoran Tabungan')}
                    </p>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      {formatDateShort(deposit.depositDate)}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-xs sm:text-sm font-extrabold border px-3 py-1 rounded-xl shrink-0 tabular-nums ${
                    isWithdraw
                      ? 'text-amber-700 bg-amber-50 border-amber-200'
                      : 'text-emerald-700 bg-emerald-50 border-emerald-200'
                  }`}
                >
                  {isWithdraw ? '-' : '+'}
                  {formatCurrency(deposit.amount)}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center px-6">
          <div className="w-14 h-14 rounded-2xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center mb-3">
            <Wallet className="w-6 h-6 text-[#854D0E]" />
          </div>
          <p className="text-sm font-bold text-[#111827]">Belum ada setoran</p>
          <p className="text-xs text-[#6B7280] mt-1">
            Mulai setoran pertama kamu sekarang!
          </p>
        </div>
      )}
    </div>
  );
}
