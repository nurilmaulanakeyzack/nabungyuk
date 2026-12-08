import React from 'react';
import {
  PiggyBank,
  Target,
  TrendingUp,
  Wallet,
  Trophy,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

interface AuthLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
}

const FEATURES = [
  { icon: Target, label: 'Goal Tracker' },
  { icon: TrendingUp, label: 'Pantau Progres' },
  { icon: Wallet, label: 'Catat Setoran' },
  { icon: Trophy, label: 'Capai Target' },
];

export default function AuthLayout({
  children,
  title,
  subtitle,
  showLogo = true,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-white flex">
      {/* ── Left panel: warm light yellow & white branding ── */}
      <div className="hidden lg:flex lg:w-[50%] relative overflow-hidden flex-col justify-between p-12 xl:p-16 bg-gradient-to-br from-[#FFFDF7] via-[#FFFBEB] to-[#FEF3C7] border-r border-[#FDE68A]/70">
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#EAB308 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Soft yellow glow */}
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-45 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #FDE047, transparent 70%)' }}
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#F5C518] flex items-center justify-center shadow-[0_6px_16px_rgba(245,197,24,0.3)]">
            <PiggyBank className="w-6 h-6 text-[#111827]" strokeWidth={2.2} />
          </div>
          <div>
            <span className="text-2xl font-extrabold text-[#111827] tracking-tight block leading-none">
              {APP_NAME}
            </span>
            <span className="text-xs font-semibold text-[#854D0E] mt-1 block">
              Smart Saving Tracker
            </span>
          </div>
        </div>

        {/* Hero content + UI preview card */}
        <div className="relative z-10 space-y-8 max-w-lg">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#FDE68A] text-xs font-bold text-[#854D0E] mb-4 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#CA8A04]" />
              <span>Atur tabungan lebih terencana</span>
            </div>
            <h1 className="text-4xl xl:text-5xl font-extrabold text-[#111827] leading-[1.15] tracking-tight mb-4">
              Nabung lebih{' '}
              <span className="relative inline-block">
                <span className="relative z-10">terarah</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-[#F5C518]/60 rounded-sm -z-0" />
              </span>
              <br />
              capai mimpi lebih cepat.
            </h1>
            <p className="text-base text-[#4B5563] leading-relaxed">
              Pantau setiap target tabungan, catat setoran harian, dan lihat progresmu bertumbuh dalam satu tempat yang bersih dan simpel.
            </p>
          </div>

          {/* Mini Fintech Preview Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-5 border border-[#FDE68A] shadow-[0_12px_32px_rgba(17,24,39,0.06)]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#FEF9C3] border border-[#FDE047] flex items-center justify-center">
                  <Target className="w-4 h-4 text-[#854D0E]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#111827]">Dana Liburan Jepang</p>
                  <p className="text-xs text-[#6B7280]">Target Rp 15.000.000</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#FEF9C3] text-[#854D0E] text-xs font-extrabold tabular-nums">
                75%
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#F3F4F6] overflow-hidden mb-3">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#F5C518] to-[#FACC15]" />
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#6B7280] font-medium">
                Terkumpul: <strong className="text-[#111827] tabular-nums">Rp 11.250.000</strong>
              </span>
              <span className="text-emerald-700 font-bold">+Rp 500rb minggu ini</span>
            </div>
          </div>

          {/* Feature chips */}
          <div className="flex flex-wrap gap-2.5">
            {FEATURES.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold text-[#111827] bg-white border border-[#EAEAEA] shadow-xs"
              >
                <Icon className="w-3.5 h-3.5 text-[#CA8A04]" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="relative z-10">
          <p className="text-[#6B7280] text-xs font-medium">
            &ldquo;Konsistensi kecil setiap hari membawa hasil besar di masa depan.&rdquo;
          </p>
        </div>
      </div>

      {/* ── Right panel: form (Mobile + Tablet + Desktop) ── */}
      <div className="flex-1 flex flex-col justify-center px-4 py-8 sm:px-8 sm:py-12 lg:px-14 xl:px-16 bg-gradient-to-b from-[#FFFDF7] via-white to-white lg:bg-none lg:bg-white overflow-y-auto">
        {/* Mobile & Tablet logo */}
        <div className="lg:hidden mb-6 sm:mb-8 flex items-center justify-center sm:justify-start gap-3 max-w-md mx-auto w-full">
          <div className="w-10 h-10 rounded-2xl bg-[#F5C518] flex items-center justify-center shadow-[0_4px_12px_rgba(245,197,24,0.28)]">
            <PiggyBank className="w-5 h-5 text-[#111827]" strokeWidth={2.2} />
          </div>
          <div>
            <span className="text-xl font-extrabold text-[#111827] block leading-none">{APP_NAME}</span>
            <span className="text-[11px] font-semibold text-[#854D0E] mt-1 block">Smart Saving Tracker</span>
          </div>
        </div>

        <div className="w-full max-w-md mx-auto">
          {(showLogo || title) && (
            <div className="mb-6 sm:mb-7 text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight leading-tight">
                {title ?? 'Selamat datang'}
              </h2>
              {subtitle && (
                <p className="mt-1.5 sm:mt-2 text-[#6B7280] text-sm sm:text-base">{subtitle}</p>
              )}
            </div>
          )}

          {/* Form card */}
          <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-[0_8px_32px_rgba(17,24,39,0.06)] border border-[#EAEAEA]">
            {children}
          </div>

          {/* Trust badge */}
          <div className="mt-6 flex items-center justify-center gap-2 text-[#6B7280] text-xs font-medium">
            <ShieldCheck className="w-4 h-4 text-[#CA8A04]" />
            <span>Data tabungan kamu terlindungi dengan aman</span>
          </div>
        </div>
      </div>
    </div>
  );
}
