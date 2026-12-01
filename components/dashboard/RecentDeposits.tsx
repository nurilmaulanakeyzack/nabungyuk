import React from 'react';
import { Deposit } from '@/types';
import { formatCurrency, formatDateShort } from '@/lib/utils/format';
import { TrendingUp } from 'lucide-react';

interface RecentDepositsProps {
  deposits: Deposit[];
  limit?: number;
}

export default function RecentDeposits({ deposits, limit = 5 }: RecentDepositsProps) {
  const recentDeposits = deposits.slice(0, limit);

  return (
    <div className="bg-white rounded-3xl border border-border-light overflow-hidden"
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.05)' }}>

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-border-light">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)' }}>
            <TrendingUp className="w-4 h-4 text-dark-800" />
          </div>
          <h3 className="font-bold text-dark-800">Setoran Terbaru</h3>
        </div>
        {recentDeposits.length > 0 && (
          <span className="text-xs font-semibold text-text-tertiary px-3 py-1 rounded-full bg-bg-subtle">
            {recentDeposits.length} transaksi
          </span>
        )}
      </div>

      {/* List */}
      {recentDeposits.length > 0 ? (
        <div className="divide-y divide-border-light/60">
          {recentDeposits.map((deposit, i) => (
            <div key={deposit.id} className="flex items-center justify-between px-6 py-4 hover:bg-bg-subtle transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-sm font-bold text-dark-800"
                  style={{ background: `linear-gradient(135deg, ${i % 2 === 0 ? '#F5C518, #FFE55A' : '#FFF3A3, #F5C518'})` }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-dark-800">{deposit.note || 'Setoran'}</p>
                  <p className="text-xs text-text-tertiary mt-0.5">{formatDateShort(deposit.depositDate)}</p>
                </div>
              </div>
              <span className="text-sm font-extrabold text-green-600 bg-green-50 px-3 py-1 rounded-xl">
                +{formatCurrency(deposit.amount)}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center px-6">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 text-2xl"
            style={{ background: 'linear-gradient(135deg, #FFF9C4, #FFF3A3)' }}>
            💸
          </div>
          <p className="text-sm font-semibold text-text-secondary">Belum ada setoran</p>
          <p className="text-xs text-text-tertiary mt-1">Mulai setoran pertama kamu sekarang!</p>
        </div>
      )}
    </div>
  );
}
