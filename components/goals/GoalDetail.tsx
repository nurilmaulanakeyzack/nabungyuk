'use client';

import React, { useState } from 'react';
import { Goal, Deposit } from '@/types';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import GoalProgress from '@/components/goals/GoalProgress';
import DepositHistory from '@/components/goals/DepositHistory';
import DepositForm from '@/components/deposits/DepositForm';
import WithdrawGoalForm from '@/components/goals/WithdrawGoalForm';
import { formatCurrency, formatDate, calculateDaysRemaining, formatDaysRemaining } from '@/lib/utils/format';
import { calculateGoalProgress, calculateRemainingAmount, calculateRecommendations } from '@/lib/utils/goalCalculations';
import { GOAL_STATUS_LABEL } from '@/lib/constants';
import { Calendar, Trash2, Edit2, Lightbulb, PlusCircle, Target, ArrowDownLeft, CheckCircle2 } from 'lucide-react';

interface GoalDetailProps {
  goal: Goal;
  deposits: Deposit[];
  onEdit?: () => void;
  onDelete?: () => void;
  onAddDeposit?: (amount: number, note?: string, depositDate?: string) => void;
  onDeleteDeposit?: (depositId: string) => void;
  onWithdrawToBalance?: (amount: number, note?: string) => void;
}

export default function GoalDetail({
  goal,
  deposits,
  onEdit,
  onDelete,
  onAddDeposit,
  onDeleteDeposit,
  onWithdrawToBalance,
}: GoalDetailProps) {
  const [showDepositForm, setShowDepositForm] = useState(false);
  const [showWithdrawForm, setShowWithdrawForm] = useState(false);
  const [withdrawNotice, setWithdrawNotice] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const progress = calculateGoalProgress(goal);
  const remaining = calculateRemainingAmount(goal);
  const daysRemaining = goal.deadline ? calculateDaysRemaining(goal.deadline) : null;
  const recommendations = calculateRecommendations(goal);

  const handleDelete = async () => {
    if (window.confirm('Yakin mau hapus goal ini? Data tidak bisa dikembalikan.')) {
      setIsDeleting(true);
      await new Promise((resolve) => setTimeout(resolve, 800));
      if (onDelete) onDelete();
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6 animate-fade-in">
      {/* ── Light-First White & Yellow Hero Card ── */}
      <div className="relative overflow-hidden rounded-3xl px-5 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-8 bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF7] to-[#FEF9C3] border border-[#FDE68A] shadow-[0_6px_28px_rgba(245,197,24,0.12)]">
        {/* Subtle dot overlay */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#EAB308 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-6">
            <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-[#F5C518] flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(245,197,24,0.28)]">
                <Target className="w-5 h-5 text-[#111827]" />
              </div>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#111827] mb-2 leading-tight break-words">
                  {goal.title}
                </h1>
                <Badge
                  variant={
                    goal.status === 'active'
                      ? 'primary'
                      : goal.status === 'completed'
                      ? 'success'
                      : 'default'
                  }
                >
                  {GOAL_STATUS_LABEL[goal.status]}
                </Badge>
              </div>
            </div>

            {goal.deadline && daysRemaining !== null && (
              <div className="self-start px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5 bg-white border border-[#FDE68A] text-[#854D0E] shadow-xs shrink-0">
                <Calendar className="w-3.5 h-3.5 text-[#CA8A04]" />
                <span>{formatDaysRemaining(daysRemaining)}</span>
              </div>
            )}
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-5 sm:mb-6">
            {[
              { label: 'Target', value: formatCurrency(goal.targetAmount), className: 'text-[#111827]' },
              { label: 'Terkumpul', value: formatCurrency(goal.totalSaved), className: 'text-emerald-700' },
              { label: 'Sisa', value: formatCurrency(remaining), className: 'text-[#854D0E]' },
              {
                label: 'Progress',
                value: `${Math.round(progress)}%`,
                className: progress >= 100 ? 'text-emerald-700' : 'text-[#A16207]',
              },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl px-4 py-3 bg-white/95 border border-[#EAEAEA] shadow-[0_1px_4px_rgba(17,24,39,0.03)]"
              >
                <p className="text-[11px] text-[#6B7280] font-semibold mb-1">{s.label}</p>
                <p className={`text-sm sm:text-base font-extrabold tabular-nums truncate ${s.className}`}>
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white/90 rounded-2xl p-4 border border-[#EAEAEA]">
            <GoalProgress goal={goal} showLabel={false} />
          </div>

          {goal.deadline && (
            <p className="text-xs text-[#6B7280] font-medium mt-3 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#CA8A04]" />
              <span>Deadline target: {formatDate(goal.deadline)}</span>
            </p>
          )}
        </div>
      </div>

      {/* ── Recommendation ── */}
      {remaining > 0 && goal.deadline && recommendations.monthlyRecommendation && (
        <div className="bg-[#FFFBEB] rounded-3xl p-5 sm:p-6 border border-[#FDE68A] shadow-[0_2px_12px_rgba(245,197,24,0.08)]">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#F5C518] flex items-center justify-center shrink-0">
              <Lightbulb className="w-5 h-5 text-[#111827]" />
            </div>
            <div className="flex-1">
              <h3 className="font-extrabold text-[#111827] mb-3 text-sm sm:text-base">
                Rekomendasi Setoran Rutin
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
                {recommendations.monthlyRecommendation && (
                  <div className="bg-white rounded-2xl px-4 py-3 border border-[#FDE68A]">
                    <p className="text-[11px] text-[#6B7280] font-semibold mb-0.5">Per Bulan</p>
                    <p className="text-lg font-extrabold text-[#111827] tabular-nums">
                      {formatCurrency(recommendations.monthlyRecommendation)}
                    </p>
                  </div>
                )}
                {recommendations.weeklyRecommendation && (
                  <div className="bg-white rounded-2xl px-4 py-3 border border-[#FDE68A]">
                    <p className="text-[11px] text-[#6B7280] font-semibold mb-0.5">Per Minggu</p>
                    <p className="text-lg font-extrabold text-[#111827] tabular-nums">
                      {formatCurrency(recommendations.weeklyRecommendation)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Withdraw Success Notice ── */}
      {withdrawNotice && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3 flex items-center gap-2.5 text-sm font-semibold text-emerald-800">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{withdrawNotice}</span>
        </div>
      )}

      {/* ── Deposit Form ── */}
      {showDepositForm && (
        <DepositForm
          onSubmit={(amount, note, depositDate) => {
            if (onAddDeposit) onAddDeposit(amount, note, depositDate);
            setShowDepositForm(false);
          }}
          onCancel={() => setShowDepositForm(false)}
        />
      )}

      {/* ── Withdraw Form ── */}
      {showWithdrawForm && (
        <WithdrawGoalForm
          maxAmount={goal.totalSaved}
          goalTitle={goal.title}
          onSubmit={(amount, note) => {
            if (onWithdrawToBalance) onWithdrawToBalance(amount, note);
            setShowWithdrawForm(false);
            setWithdrawNotice(`${formatCurrency(amount)} berhasil ditarik ke Saldo Anda.`);
          }}
          onCancel={() => setShowWithdrawForm(false)}
        />
      )}

      {/* ── Deposit History ── */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#111827]">Riwayat Setoran</h2>
            <p className="text-xs text-[#6B7280]">Daftar transaksi masuk & penarikan untuk goal ini</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            {onWithdrawToBalance && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setShowDepositForm(false);
                  setWithdrawNotice(null);
                  setShowWithdrawForm(true);
                }}
                disabled={goal.totalSaved <= 0}
                className="w-full sm:w-auto"
              >
                <ArrowDownLeft className="w-4 h-4" />
                <span>Tarik ke Saldo</span>
              </Button>
            )}
            <Button
              size="sm"
              onClick={() => {
                setShowWithdrawForm(false);
                setShowDepositForm(true);
              }}
              disabled={goal.status === 'completed'}
              className="w-full sm:w-auto"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Tambah Setoran</span>
            </Button>
          </div>
        </div>
        <DepositHistory deposits={deposits} onDeleteDeposit={onDeleteDeposit} />
      </div>

      {/* ── Actions ── */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <Button
          variant="outline"
          onClick={onEdit}
          disabled={goal.status === 'completed'}
          className="flex-1"
        >
          <Edit2 className="w-4 h-4" />
          <span>Edit Goal</span>
        </Button>
        <Button
          variant="danger"
          onClick={handleDelete}
          isLoading={isDeleting}
          className="flex-1"
        >
          <Trash2 className="w-4 h-4" />
          <span>Hapus Goal</span>
        </Button>
      </div>
    </div>
  );
}
