'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import StatsCard from '@/components/dashboard/StatsCard';
import DashboardGoalCard from '@/components/dashboard/GoalCard';
import RecentDeposits from '@/components/dashboard/RecentDeposits';
import EmptyState from '@/components/dashboard/EmptyState';
import { useAuth } from '@/lib/hooks/useAuth';
import { useGoals, useAllDeposits } from '@/lib/hooks/useGoals';
import { formatCurrency } from '@/lib/utils/format';
import {
  Plus,
  ArrowRight,
  Sparkles,
  Wallet,
  Target,
  Trophy,
  PlusCircle,
  ListChecks,
  History,
  Quote,
} from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { goals, loading: goalsLoading } = useGoals();
  const { deposits, loading: depositsLoading } = useAllDeposits();

  const loading = authLoading || goalsLoading || depositsLoading;

  const activeGoals = goals.filter((g) => g.status === 'active');
  const completedGoals = goals.filter((g) => g.status === 'completed');
  const totalSaved = goals.reduce((sum, g) => sum + g.totalSaved, 0);
  const totalTarget = activeGoals.reduce((sum, g) => sum + g.targetAmount, 0);
  const activeSaved = activeGoals.reduce((sum, g) => sum + g.totalSaved, 0);
  const overallProgress = totalTarget > 0 ? Math.min(Math.round((activeSaved / totalTarget) * 100), 100) : 0;

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="h-40 rounded-3xl skeleton-shimmer border border-[#EAEAEA]" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-28 rounded-3xl skeleton-shimmer border border-[#EAEAEA]" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-52 rounded-3xl skeleton-shimmer border border-[#EAEAEA]" />
          ))}
        </div>
      </div>
    );
  }

  const firstName = user?.fullName?.split(' ')[0] ?? 'Pengguna';

  return (
    <div className="space-y-6 sm:space-y-7 animate-fade-in">
      {/* ── Light-First White & Yellow Hero Banner ── */}
      <div className="relative overflow-hidden rounded-3xl px-5 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-8 bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF5] to-[#FEF9C3] border border-[#FDE68A] shadow-[0_6px_28px_rgba(245,197,24,0.12)]">
        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 opacity-35 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#EAB308 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        {/* Soft yellow ambient circle */}
        <div
          className="absolute -top-16 -right-16 w-64 h-64 rounded-full blur-3xl opacity-45 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #FDE047, transparent 70%)' }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE68A] text-xs font-bold text-[#854D0E]">
              <Sparkles className="w-3.5 h-3.5 text-[#CA8A04]" />
              <span>Ringkasan Tabungan</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight leading-tight">
              Halo, {firstName}!
            </h1>
            <p className="text-[#4B5563] text-sm sm:text-base">
              {activeGoals.length > 0
                ? `Kamu memiliki ${activeGoals.length} goal aktif dengan progres rata-rata ${overallProgress}%. Teruskan konsistensinya.`
                : 'Mulai langkah pertamamu dengan membuat target tabungan baru hari ini.'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 shrink-0 w-full lg:w-auto">
            <Button
              variant="outline"
              onClick={() => router.push('/goals')}
              size="md"
              className="w-full sm:w-auto"
            >
              <span>Kelola Goal</span>
            </Button>
            <Button
              onClick={() => router.push('/goals/new')}
              size="md"
              className="w-full sm:w-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Goal</span>
            </Button>
          </div>
        </div>
      </div>

      {/* ── Bento Stats Cards (1 col mobile, 2+1 tablet, 3 col desktop) ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <StatsCard
            title="Total Tabungan"
            value={formatCurrency(totalSaved)}
            subtitle="Akumulasi seluruh goal"
            icon={<Wallet className="w-5 h-5" />}
            variant="gold"
          />
        </div>
        <StatsCard
          title="Goal Berjalan"
          value={activeGoals.length}
          subtitle={totalTarget > 0 ? `${overallProgress}% dari target aktif` : 'Belum ada goal aktif'}
          icon={<Target className="w-5 h-5" />}
          variant="default"
        />
        <StatsCard
          title="Goal Tercapai"
          value={completedGoals.length}
          subtitle="Target yang telah selesai"
          icon={<Trophy className="w-5 h-5" />}
          variant="success"
        />
      </div>

      {/* ── Active Goals ── */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#111827] tracking-tight">
              Goal Aktif
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
              {activeGoals.length} target tabungan sedang berjalan
            </p>
          </div>
          <button
            onClick={() => router.push('/goals')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#EAEAEA] hover:border-[#F5C518] hover:bg-[#FFFBEB] text-xs sm:text-sm font-bold text-[#111827] transition-all shrink-0 cursor-pointer"
          >
            <span>Lihat semua</span>
            <ArrowRight className="w-4 h-4 text-[#CA8A04]" />
          </button>
        </div>

        {activeGoals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {activeGoals.map((goal) => (
              <DashboardGoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)]">
            <EmptyState
              icon={<Target className="w-7 h-7 text-[#854D0E]" />}
              title="Belum ada goal aktif"
              description="Mulai tracking tabunganmu dengan membuat goal pertama agar progres lebih terukur."
              actionLabel="Buat Goal Sekarang"
              actionHref="/goals/new"
            />
          </div>
        )}
      </div>

      {/* ── Recent Deposits + Quick Actions Bento ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <RecentDeposits deposits={deposits} limit={8} />
        </div>

        {/* Quick Actions — 1/3 */}
        <div className="bg-white rounded-3xl border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#854D0E]" />
              </div>
              <div>
                <h3 className="font-bold text-[#111827] text-sm sm:text-base">Aksi Cepat</h3>
                <p className="text-xs text-[#6B7280]">Navigasi singkat aktivitasmu</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {[
                { icon: PlusCircle, label: 'Buat Goal Baru', desc: 'Tentukan target baru', href: '/goals/new' },
                { icon: ListChecks, label: 'Lihat Semua Goal', desc: 'Filter & kelola target', href: '/goals' },
                { icon: History, label: 'Catat Setoran', desc: 'Pilih goal untuk setor', href: '/goals' },
              ].map(({ icon: Icon, label, desc, href }) => (
                <button
                  key={label}
                  onClick={() => router.push(href)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#FAFAFA] hover:bg-[#FFFBEB] border border-[#EAEAEA] hover:border-[#F5C518] transition-all duration-200 group text-left cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#EAEAEA] group-hover:bg-[#F5C518] group-hover:border-[#EAB308] flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-4 h-4 text-[#111827]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#111827]">{label}</p>
                    <p className="text-[11px] text-[#6B7280]">{desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#111827] group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
          </div>

          {/* Warm yellow motivation card */}
          <div className="mt-5 p-4 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A]">
            <div className="flex items-start gap-2.5">
              <Quote className="w-4 h-4 text-[#CA8A04] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-[#713F12] font-medium leading-relaxed">
                  &ldquo;Konsistensi kecil hari ini membangun kebebasan finansial di masa depan.&rdquo;
                </p>
                <p className="text-[11px] font-bold text-[#854D0E] mt-1.5">— NabungYuk</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
