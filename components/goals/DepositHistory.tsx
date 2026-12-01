import React from 'react';
import { Deposit } from '@/types';
import { formatCurrency, formatDateShort } from '@/lib/utils/format';
import EmptyState from '@/components/dashboard/EmptyState';
import { Trash2, ArrowUpRight, FileText } from 'lucide-react';

interface DepositHistoryProps {
  deposits: Deposit[];
  onDeleteDeposit?: (depositId: string) => void;
}

export default function DepositHistory({ deposits, onDeleteDeposit }: DepositHistoryProps) {
  if (deposits.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)]">
        <EmptyState
          icon={<FileText className="w-7 h-7 text-[#854D0E]" />}
          title="Belum ada setoran"
          description="Tambah setoran pertama kamu untuk mulai mencatat progres tabungan!"
        />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] overflow-hidden">
      {/* Desktop */}
      <div className="hidden md:block">
        <div className="grid grid-cols-[1fr_1.5fr_2fr_auto] gap-0">
          {/* Header */}
          <div className="contents">
            {['Tanggal', 'Nominal', 'Catatan', ...(onDeleteDeposit ? ['Aksi'] : [])].map((h) => (
              <div
                key={h}
                className="px-6 py-3.5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider bg-[#FAFAFA] border-b border-[#EAEAEA]"
              >
                {h}
              </div>
            ))}
          </div>
          {/* Rows */}
          {deposits.map((deposit, i) => (
            <React.Fragment key={deposit.id}>
              <div
                className={`px-6 py-4 text-sm font-medium text-[#4B5563] border-b border-[#F3F4F6] ${
                  i % 2 === 1 ? 'bg-[#FAFAFA]/50' : ''
                }`}
              >
                {formatDateShort(deposit.depositDate)}
              </div>
              <div
                className={`px-6 py-4 border-b border-[#F3F4F6] ${
                  i % 2 === 1 ? 'bg-[#FAFAFA]/50' : ''
                }`}
              >
                <span className="inline-flex items-center px-3 py-1 rounded-xl text-sm font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 tabular-nums">
                  +{formatCurrency(deposit.amount)}
                </span>
              </div>
              <div
                className={`px-6 py-4 text-sm text-[#111827] font-medium border-b border-[#F3F4F6] ${
                  i % 2 === 1 ? 'bg-[#FAFAFA]/50' : ''
                }`}
              >
                {deposit.note || <span className="text-[#9CA3AF] italic">-</span>}
              </div>
              {onDeleteDeposit && (
                <div
                  className={`px-6 py-4 border-b border-[#F3F4F6] ${
                    i % 2 === 1 ? 'bg-[#FAFAFA]/50' : ''
                  }`}
                >
                  <button
                    onClick={() => onDeleteDeposit(deposit.id)}
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-[#9CA3AF] hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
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
      <div className="md:hidden divide-y divide-[#F3F4F6]">
        {deposits.map((deposit) => (
          <div key={deposit.id} className="px-5 py-4 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center shrink-0 text-[#854D0E]">
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-[#111827] truncate">{deposit.note || 'Setoran'}</p>
              <p className="text-xs text-[#6B7280] mt-0.5">{formatDateShort(deposit.depositDate)}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-sm font-extrabold text-emerald-700 tabular-nums">
                +{formatCurrency(deposit.amount)}
              </span>
              {onDeleteDeposit && (
                <button
                  onClick={() => onDeleteDeposit(deposit.id)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#9CA3AF] hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
