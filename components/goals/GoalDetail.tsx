'use client';

import React, { useState } from 'react';
import { Goal, Deposit } from '@/types';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import GoalProgress from '@/components/goals/GoalProgress';
import DepositHistory from '@/components/goals/DepositHistory';
import DepositForm from '@/components/deposits/DepositForm';
import { formatCurrency, formatDate, calculateDaysRemaining, formatDaysRemaining } from '@/lib/utils/format';
import { calculateGoalProgress, calculateRemainingAmount, calculateRecommendations } from '@/lib/utils/goalCalculations';
import { GOAL_STATUS_LABEL } from '@/lib/constants';
import { Calendar, Trash2, Edit2, Lightbulb, PlusCircle } from 'lucide-react';

interface GoalDetailProps {
  goal: Goal;
  deposits: Deposit[];
  onEdit?: () => void;
  onDelete?: () => void;
  onAddDeposit?: (amount: number, note?: string, depositDate?: string) => void;
  onDeleteDeposit?: (depositId: string) => void;
}

export default function GoalDetail({ goal, deposits, onEdit, onDelete, onAddDeposit, onDeleteDeposit }: GoalDetailProps) {
  const [showDepositForm, setShowDepositForm] = useState(false);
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
    <div className="space-y-6">

      {/* ── Hero Card ── */}
      <div className="relative overflow-hidden rounded-3xl px-7 py-8"
        style={{ background: 'linear-gradient(135deg, #1A1A2E 0%, #252540 100%)', boxShadow: '0 8px 40px rgba(26,26,46,0.20)' }}>
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        {/* Glow */}
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #F5C518, transparent)' }} />

        <div className="relative z-10">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
            <div>
              <h1 className="text-2xl font-extrabold text-white mb-2 leading-tight">{goal.title}</h1>
              <Badge
                variant={goal.status === 'active' ? 'info' : goal.status === 'completed' ? 'success' : 'default'}
              >
                {GOAL_STATUS_LABEL[goal.status]}
              </Badge>
            </div>
            {goal.deadline && daysRemaining !== null && (
              <div className="px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5"
                style={{ background: 'rgba(245,197,24,0.15)', color: '#F5C518', border: '1px solid rgba(245,197,24,0.25)' }}>
                <Calendar className="w-3.5 h-3.5" />
                {formatDaysRemaining(daysRemaining)}
              </div>
            )}
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: 'Target', value: formatCurrency(goal.targetAmount), color: '#ffffff' },
              { label: 'Terkumpul', value: formatCurrency(goal.totalSaved), color: '#4ADE80' },
              { label: 'Sisa', value: formatCurrency(remaining), color: '#F5C518' },
              { label: 'Progress', value: `${Math.round(progress)}%`, color: progress >= 100 ? '#4ADE80' : '#F5C518' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl px-4 py-3"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <p className="text-xs text-white/40 font-medium mb-1">{s.label}</p>
                <p className="text-sm font-extrabold" style={{ color: s.color }}>{s.value}</p>
              </div>
            ))}
          </div>

          <GoalProgress goal={goal} showLabel={false} />

          {goal.deadline && (
            <p className="text-xs text-white/35 mt-2 flex items-center gap-1.5">
              <Calendar className="w-3 h-3" />
              Deadline: {formatDate(goal.deadline)}
            </p>
          )}
        </div>
      </div>

      {/* ── Recommendation ── */}
      {remaining > 0 && goal.deadline && recommendations.monthlyRecommendation && (
        <div className="bg-white rounded-3xl p-5 border border-yellow-200"
          style={{ boxShadow: '0 4px 24px rgba(245,197,24,0.10)' }}>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'linear-gradient(135deg, #FFF3A3, #F5C518)' }}>
              <Lightbulb className="w-4 h-4 text-dark-800" />
            </div>
            <div>
              <h3 className="font-extrabold text-dark-800 mb-3">Rekomendasi Nabung</h3>
              <div className="flex gap-6 flex-wrap">
                {recommendations.monthlyRecommendation && (
                  <div>
                    <p className="text-xs text-text-tertiary font-medium mb-0.5">Per Bulan</p>
                    <p className="text-lg font-extrabold text-yellow-brand">{formatCurrency(recommendations.monthlyRecommendation)}</p>
                  </div>
                )}
                {recommendations.weeklyRecommendation && (
                  <div>
                    <p className="text-xs text-text-tertiary font-medium mb-0.5">Per Minggu</p>
                    <p className="text-lg font-extrabold text-dark-800">{formatCurrency(recommendations.weeklyRecommendation)}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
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

      {/* ── Deposit History ── */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-extrabold text-dark-800">Riwayat Setoran</h2>
          <Button
            size="sm"
            onClick={() => setShowDepositForm(true)}
            disabled={goal.status === 'completed'}
            className="flex items-center gap-1.5"
          >
            <PlusCircle className="w-4 h-4" />
            Tambah
          </Button>
        </div>
        <DepositHistory deposits={deposits} onDeleteDeposit={onDeleteDeposit} />
      </div>

      {/* ── Actions ── */}
      <div className="flex gap-3 pt-2">
        <Button
          variant="outline"
          onClick={onEdit}
          disabled={goal.status === 'completed'}
          className="flex-1 gap-2"
        >
          <Edit2 className="w-4 h-4" />
          Edit Goal
        </Button>
        <Button
          variant="danger"
          onClick={handleDelete}
          isLoading={isDeleting}
          className="flex-1 gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Hapus
        </Button>
      </div>
    </div>
  );
}
