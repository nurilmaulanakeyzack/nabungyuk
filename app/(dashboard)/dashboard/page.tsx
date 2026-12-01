'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import StatsCard from '@/components/dashboard/StatsCard';
import DashboardGoalCard from '@/components/dashboard/GoalCard';
import RecentDeposits from '@/components/dashboard/RecentDeposits';
import EmptyState from '@/components/dashboard/EmptyState';
import { useAuth } from '@/lib/hooks/useAuth';
import { useGoals } from '@/lib/hooks/useGoals';
import { useAllDeposits } from '@/lib/hooks/useGoals';
import { formatCurrency } from '@/lib/utils/format';
import { Plus, ArrowRight, Sparkles } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { goals, loading: goalsLoading } = useGoals();
  const { deposits, loading: depositsLoading } = useAllDeposits();

  const loading = authLoading || goalsLoading || depositsLoading;

  const activeGoals = goals.filter((g) => g.status === 'active');
  const completedGoals = goals.filter((g) => g.status === 'completed');
  const totalSaved = goals.reduce((sum, g) => sum + g.totalSaved, 0);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 gap-3">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)' }}>
          <span className="text-xl animate-pulse">💰</span>
        </div>
        <p className="text-sm font-semibold text-text-secondary animate-pulse">Memuat data...</p>
      </div>
    );
  }

  const firstName = user?.fullName?.split(' ')[0] ?? 'Pengguna';

  return (
    <div className="space-y-8 animate-fade-in">

      {/* ── Hero greeting banner ── */}
      <div className="relative overflow-hidden rounded-3xl px-7 py-8"
        style={{ background: 'linear-gradient(135deg, #1A1A2E 0%, #252540 100%)', boxShadow: '0 8px 40px rgba(26,26,46,0.20)' }}>
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        {/* Yellow glow */}
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #F5C518, transparent)' }} />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-yellow-brand" />
              <span className="text-xs font-semibold text-white/50 uppercase tracking-widest">Dashboard</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white leading-tight">
              Halo, <span className="text-gradient-yellow">{firstName}</span>! 👋
            </h1>
            <p className="text-white/50 mt-1.5 text-sm">
              {activeGoals.length > 0
                ? `Kamu punya ${activeGoals.length} goal aktif. Keep it up! 🔥`
                : 'Yuk mulai buat goal pertama kamu!'}
            </p>
          </div>
          <Button
            onClick={() => router.push('/goals/new')}
            className="shrink-0 flex items-center gap-2"
            size="md"
          >
            <Plus className="w-4 h-4" />
            Buat Goal
          </Button>
        </div>
      </div>

      {/* ── Stats Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard
          title="Total Tabungan"
          value={formatCurrency(totalSaved)}
          icon="💰"
          variant="gold"
        />
        <StatsCard
          title="Goal Berjalan"
          value={activeGoals.length}
          icon="🎯"
          variant="dark"
        />
        <StatsCard
          title="Goal Tercapai"
          value={completedGoals.length}
          icon="🏆"
          variant="success"
        />
      </div>

      {/* ── Active Goals ── */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-extrabold text-dark-800">Goal Aktif</h2>
            <p className="text-sm text-text-secondary mt-0.5">
              {activeGoals.length} goal sedang ditrack
            </p>
          </div>
          <button
            onClick={() => router.push('/goals')}
            className="flex items-center gap-1.5 text-sm font-bold text-yellow-brand hover:text-yellow-500 transition-colors"
          >
            Lihat semua <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {activeGoals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeGoals.map((goal) => (
              <DashboardGoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-border-light"
            style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.04)' }}>
            <EmptyState
              icon="🎯"
              title="Belum ada goal aktif"
              description="Mulai tracking tabunganmu dengan membuat goal pertama. Setengah langkah lebih baik dari nol!"
              actionLabel="+ Buat Goal Sekarang"
              actionHref="/goals/new"
            />
          </div>
        )}
      </div>

      {/* ── Recent + Quick Actions ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Recent Deposits — 2/3 */}
        <div className="lg:col-span-2">
          <RecentDeposits deposits={deposits} limit={8} />
        </div>

        {/* Quick Actions — 1/3 */}
        <div className="rounded-3xl overflow-hidden border border-border-light"
          style={{ background: 'linear-gradient(145deg, #FFFDE7, #FFFFFF)', boxShadow: '0 4px 24px rgba(0,0,0,0.04)' }}>
          <div className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)' }}>
                <Sparkles className="w-4 h-4 text-dark-800" />
              </div>
              <h3 className="font-extrabold text-dark-800 text-sm">Aksi Cepat</h3>
            </div>

            <div className="space-y-2.5">
              {[
                { icon: '➕', label: 'Buat Goal Baru', href: '/goals/new' },
                { icon: '📊', label: 'Lihat Semua Goal', href: '/goals' },
                { icon: '💸', label: 'Riwayat Setoran', href: '/goals' },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => router.push(item.href)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-border-light hover:border-yellow-brand hover:shadow-glow-yellow-sm transition-all duration-200 group text-left"
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-sm font-semibold text-dark-800">{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-text-tertiary ml-auto group-hover:text-yellow-brand transition-colors" />
                </button>
              ))}
            </div>

            {/* Mini motivasi */}
            <div className="mt-5 p-4 rounded-2xl text-center"
              style={{ background: 'linear-gradient(135deg, #1A1A2E, #252540)' }}>
              <p className="text-xs text-white/60 leading-relaxed italic">
                &ldquo;Konsistensi kecil hari ini = kebebasan besar besok.&rdquo;
              </p>
              <p className="text-yellow-brand text-xs font-semibold mt-1">— NabungYuk</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
