import React from 'react';
import { APP_NAME } from '@/lib/constants';

interface AuthLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
  showLogo = true,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-white flex">
      {/* ── Left panel: branding ── */}
      <div className="hidden lg:flex lg:w-[52%] relative overflow-hidden flex-col justify-between p-14"
        style={{ background: 'linear-gradient(145deg, #1A1A2E 0%, #252540 50%, #0D0D1A 100%)' }}>

        {/* Grid decoration */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '48px 48px' }} />

        {/* Glow orb */}
        <div className="absolute top-1/4 left-1/3 w-80 h-80 rounded-full blur-3xl opacity-30"
          style={{ background: 'radial-gradient(circle, #F5C518, transparent 70%)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full blur-2xl opacity-20"
          style={{ background: 'radial-gradient(circle, #FFE55A, transparent 70%)' }} />

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center glow-yellow-sm"
              style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)' }}>
              <span className="text-xl">💰</span>
            </div>
            <span className="text-2xl font-extrabold text-white tracking-tight">{APP_NAME}</span>
          </div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 space-y-10">
          <div>
            <h1 className="text-5xl font-extrabold text-white leading-tight mb-4">
              Nabung itu{' '}
              <span className="text-gradient-yellow">gampang</span>
              <br />kalau ada plan-nya.
            </h1>
            <p className="text-lg text-white/60 leading-relaxed max-w-sm">
              Track goal tabungan kamu, pantau progress, dan capai mimpi lebih cepat. No ribet, no drama.
            </p>
          </div>

          {/* Feature chips */}
          <div className="flex flex-wrap gap-3">
            {['🎯 Goal Tracker', '📊 Visualisasi Progress', '💸 Catat Setoran', '🏆 Capai Mimpi'].map((f) => (
              <span key={f}
                className="px-4 py-2 rounded-full text-sm font-semibold text-white/80 border border-white/10"
                style={{ background: 'rgba(255,255,255,0.06)' }}>
                {f}
              </span>
            ))}
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {['#F5C518', '#22C55E', '#3B82F6', '#EC4899'].map((c, i) => (
                <div key={i} className="w-9 h-9 rounded-full border-2 border-dark-800 flex items-center justify-center text-xs font-bold"
                  style={{ background: c, color: '#111' }}>
                  {['A', 'B', 'C', 'D'][i]}
                </div>
              ))}
            </div>
            <p className="text-white/50 text-sm">
              <span className="text-white font-semibold">1,200+</span> pengguna udah nabung bareng
            </p>
          </div>
        </div>

        {/* Bottom quote */}
        <div className="relative z-10">
          <p className="text-white/30 text-sm italic">&ldquo;Sedikit demi sedikit, lama-lama jadi bukit.&rdquo;</p>
        </div>
      </div>

      {/* ── Right panel: form ── */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-16 overflow-y-auto">
        {/* Mobile logo */}
        <div className="lg:hidden mb-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)' }}>
            <span className="text-lg">💰</span>
          </div>
          <span className="text-xl font-extrabold text-dark-800">{APP_NAME}</span>
        </div>

        <div className="w-full max-w-sm mx-auto">
          {showLogo && (
            <div className="mb-8">
              <h2 className="text-3xl font-extrabold text-dark-800 leading-tight">
                {title ?? 'Selamat datang'} 👋
              </h2>
              {subtitle && (
                <p className="mt-2 text-text-secondary text-base">{subtitle}</p>
              )}
            </div>
          )}

          {!showLogo && title && (
            <div className="mb-8">
              <h2 className="text-3xl font-extrabold text-dark-800">{title}</h2>
              {subtitle && <p className="mt-2 text-text-secondary">{subtitle}</p>}
            </div>
          )}

          {/* Form card */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-border-light">
            {children}
          </div>

          {/* Trust badge */}
          <div className="mt-6 flex items-center justify-center gap-2 text-text-tertiary text-xs">
            <span className="w-4 h-4 text-yellow-brand">🔒</span>
            <span>Data kamu aman &amp; terenkripsi</span>
          </div>
        </div>
      </div>
    </div>
  );
}
