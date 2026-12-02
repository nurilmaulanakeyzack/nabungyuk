'use client';

import React from 'react';
import { BalanceTransaction } from '@/types';
import { formatCurrency } from '@/lib/utils/format';
import { CheckCircle, Receipt } from 'lucide-react';
import Button from '@/components/ui/Button';

interface TransactionInvoiceProps {
  transaction: BalanceTransaction;
  onDone: () => void;
  doneLabel?: string;
}

function formatDateTime(iso: string | Date): string {
  const dateObj = typeof iso === 'string' ? new Date(iso) : iso;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(dateObj);
}

export default function TransactionInvoice({
  transaction,
  onDone,
  doneLabel = 'Transaksi Baru',
}: TransactionInvoiceProps) {
  const titleMap: Record<BalanceTransaction['type'], string> = {
    transfer_bank: 'Transfer Bank',
    transfer_ewallet: 'Transfer E-Wallet',
    allocate_goal: 'Alokasi ke Target',
    withdraw_goal: 'Penarikan dari Target',
  };

  return (
    <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_8px_28px_rgba(17,24,39,0.06)] overflow-hidden animate-slide-up">
      {/* Top Banner */}
      <div className="bg-gradient-to-br from-emerald-50 via-white to-[#FFFBEB] px-6 py-6 text-center border-b border-[#EAEAEA]">
        <div className="w-14 h-14 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center mx-auto mb-3">
          <CheckCircle className="w-8 h-8 text-emerald-600" />
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200">
          Status: BERHASIL
        </span>
        <h3 className="text-lg font-extrabold text-[#111827] mt-3">
          {titleMap[transaction.type]}
        </h3>
        <p className="text-3xl font-extrabold text-[#111827] mt-1 tabular-nums">
          {formatCurrency(transaction.amount)}
        </p>
      </div>

      {/* Invoice Details */}
      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-[#6B7280] uppercase tracking-wider">
          <Receipt className="w-4 h-4 text-[#854D0E]" />
          <span>Detail Invoice</span>
        </div>

        <div className="rounded-2xl bg-[#FAFAFA] border border-[#EAEAEA] divide-y divide-[#EAEAEA] text-sm">
          <div className="flex justify-between gap-4 px-4 py-3">
            <span className="text-[#6B7280]">No. Referensi</span>
            <span className="font-bold text-[#111827] font-mono text-xs sm:text-sm">
              {transaction.referenceId}
            </span>
          </div>
          <div className="flex justify-between gap-4 px-4 py-3">
            <span className="text-[#6B7280]">Waktu Transaksi</span>
            <span className="font-semibold text-[#111827] text-right">
              {formatDateTime(transaction.createdAt)}
            </span>
          </div>
          <div className="flex justify-between gap-4 px-4 py-3">
            <span className="text-[#6B7280]">Status</span>
            <span className="font-extrabold text-emerald-700">BERHASIL</span>
          </div>

          {transaction.type === 'transfer_bank' && (
            <>
              <div className="flex justify-between gap-4 px-4 py-3">
                <span className="text-[#6B7280]">Bank Tujuan</span>
                <span className="font-bold text-[#111827]">{transaction.bankName}</span>
              </div>
              <div className="flex justify-between gap-4 px-4 py-3">
                <span className="text-[#6B7280]">No. Rekening</span>
                <span className="font-bold text-[#111827] font-mono">{transaction.accountNumber}</span>
              </div>
            </>
          )}

          {transaction.type === 'transfer_ewallet' && (
            <>
              <div className="flex justify-between gap-4 px-4 py-3">
                <span className="text-[#6B7280]">E-Wallet Tujuan</span>
                <span className="font-bold text-[#111827]">{transaction.ewalletName}</span>
              </div>
              <div className="flex justify-between gap-4 px-4 py-3">
                <span className="text-[#6B7280]">No. Telepon</span>
                <span className="font-bold text-[#111827] font-mono">{transaction.phoneNumber}</span>
              </div>
            </>
          )}

          {transaction.type === 'allocate_goal' && (
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-[#6B7280]">Target Tujuan</span>
              <span className="font-bold text-[#111827] text-right">{transaction.goalTitle}</span>
            </div>
          )}

          {transaction.note && (
            <div className="flex justify-between gap-4 px-4 py-3">
              <span className="text-[#6B7280]">Catatan</span>
              <span className="font-medium text-[#111827] text-right">{transaction.note}</span>
            </div>
          )}

          <div className="flex justify-between gap-4 px-4 py-3 bg-[#FFFBEB]">
            <span className="font-semibold text-[#92400E]">Sisa Saldo</span>
            <span className="font-extrabold text-[#111827] tabular-nums">
              {formatCurrency(transaction.balanceAfter)}
            </span>
          </div>
        </div>

        <Button onClick={onDone} fullWidth>
          {doneLabel}
        </Button>
      </div>
    </div>
  );
}
