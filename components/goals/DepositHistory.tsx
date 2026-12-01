import React from 'react';
import { Deposit } from '@/types';
import { formatCurrency, formatDateShort } from '@/lib/utils/format';
import EmptyState from '@/components/dashboard/EmptyState';
import { Trash2 } from 'lucide-react';

interface DepositHistoryProps {
  deposits: Deposit[];
  onDeleteDeposit?: (depositId: string) => void;
}

export default function DepositHistory({ deposits, onDeleteDeposit }: DepositHistoryProps) {
  if (deposits.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-border-light"
        style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.04)' }}>
        <EmptyState
          icon="📝"
          title="Belum ada setoran"
          description="Tambah setoran pertama kamu untuk mulai tracking!"
        />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-border-light overflow-hidden"
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.05)' }}>

      {/* Desktop */}
      <div className="hidden md:block">
        <div className="grid grid-cols-[1fr_1.5fr_2fr_auto] gap-0">
          {/* Header */}
          <div className="contents">
            {['Tanggal', 'Nominal', 'Catatan', ...(onDeleteDeposit ? ['Aksi'] : [])].map((h) => (
              <div key={h} className="px-6 py-4 text-xs font-bold text-text-tertiary uppercase tracking-widest bg-bg-subtle border-b border-border-light">
                {h}
              </div>
            ))}
          </div>
          {/* Rows */}
          {deposits.map((deposit, i) => (
            <React.Fragment key={deposit.id}>
              <div className={`px-6 py-4 text-sm font-medium text-text-secondary border-b border-border-light/60 ${i % 2 === 1 ? 'bg-bg-subtle/50' : ''}`}>
                {formatDateShort(deposit.depositDate)}
              </div>
              <div className={`px-6 py-4 border-b border-border-light/60 ${i % 2 === 1 ? 'bg-bg-subtle/50' : ''}`}>
                <span className="inline-flex items-center px-3 py-1 rounded-xl text-sm font-extrabold text-green-700 bg-green-50 border border-green-100">
                  +{formatCurrency(deposit.amount)}
                </span>
              </div>
              <div className={`px-6 py-4 text-sm text-text-secondary border-b border-border-light/60 ${i % 2 === 1 ? 'bg-bg-subtle/50' : ''}`}>
                {deposit.note || <span className="text-text-tertiary italic">-</span>}
              </div>
              {onDeleteDeposit && (
                <div className={`px-6 py-4 border-b border-border-light/60 ${i % 2 === 1 ? 'bg-bg-subtle/50' : ''}`}>
                  <button
                    onClick={() => onDeleteDeposit(deposit.id)}
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-text-tertiary hover:text-red-500 hover:bg-red-50 transition-all"
                    title="Hapus setoran"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden divide-y divide-border-light/60">
        {deposits.map((deposit) => (
          <div key={deposit.id} className="px-5 py-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-sm font-extrabold text-dark-800"
              style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)' }}>
              💸
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-dark-800">{deposit.note || 'Setoran'}</p>
              <p className="text-xs text-text-tertiary mt-0.5">{formatDateShort(deposit.depositDate)}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-sm font-extrabold text-green-600">+{formatCurrency(deposit.amount)}</span>
              {onDeleteDeposit && (
                <button
                  onClick={() => onDeleteDeposit(deposit.id)}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-text-tertiary hover:text-red-500 hover:bg-red-50 transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
