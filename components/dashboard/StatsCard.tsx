import React from 'react';
import clsx from 'clsx';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  variant?: 'default' | 'gold' | 'success' | 'dark';
  subtitle?: string;
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
}

export default function StatsCard({
  title,
  value,
  icon,
  variant = 'default',
  subtitle,
  trend,
}: StatsCardProps) {
  const isGold = variant === 'gold';
  const isSuccess = variant === 'success';
  const isAccent = variant === 'dark';

  return (
    <div
      className={clsx(
        'rounded-3xl p-6 transition-all duration-200 hover:-translate-y-0.5',
        isGold
          ? 'bg-gradient-to-br from-[#F5C518] via-[#FACC15] to-[#FDE047] border border-[#EAB308]/40 shadow-[0_8px_24px_rgba(245,197,24,0.24)]'
          : isAccent
          ? 'bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF7] to-[#FEF9C3] border border-[#FDE68A] shadow-[0_2px_12px_rgba(245,197,24,0.08)]'
          : 'bg-white border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)] hover:border-[#FDE68A]'
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p
            className={clsx(
              'text-xs font-bold uppercase tracking-wider mb-2',
              isGold ? 'text-[#713F12]' : 'text-[#6B7280]'
            )}
          >
            {title}
          </p>
          <p className="text-2xl sm:text-[26px] font-extrabold text-[#111827] truncate tabular-nums leading-tight">
            {value}
          </p>
          {subtitle && (
            <p className={clsx('text-xs mt-1.5 font-medium', isGold ? 'text-[#713F12]/80' : 'text-[#6B7280]')}>
              {subtitle}
            </p>
          )}
          {trend && (
            <p
              className={clsx(
                'text-xs mt-2 font-semibold flex items-center gap-1 tabular-nums',
                trend.direction === 'up' ? 'text-emerald-600' : 'text-red-500'
              )}
            >
              <span>{trend.direction === 'up' ? '↑' : '↓'}</span>
              <span>{trend.value}% bulan ini</span>
            </p>
          )}
        </div>
        {icon && (
          <div
            className={clsx(
              'w-12 h-12 rounded-2xl flex items-center justify-center shrink-0',
              isGold
                ? 'bg-white/70 text-[#111827] shadow-xs'
                : isSuccess
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                : 'bg-[#FEF9C3] border border-[#FDE68A] text-[#854D0E]'
            )}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
