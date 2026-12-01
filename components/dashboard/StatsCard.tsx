import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  variant?: 'default' | 'gold' | 'success' | 'dark';
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
}

export default function StatsCard({ title, value, icon, variant = 'default', trend }: StatsCardProps) {
  const styles: Record<string, { card: React.CSSProperties; icon: React.CSSProperties; label: string; value: string }> = {
    gold: {
      card: { background: 'linear-gradient(135deg, #F5C518 0%, #FFE55A 60%, #FFF9C4 100%)', boxShadow: '0 8px 32px rgba(245,197,24,0.30)', border: 'none' },
      icon: { background: 'rgba(0,0,0,0.10)', color: '#1A1A2E' },
      label: 'text-dark-800/70',
      value: 'text-dark-800',
    },
    dark: {
      card: { background: 'linear-gradient(135deg, #1A1A2E 0%, #252540 100%)', boxShadow: '0 8px 32px rgba(26,26,46,0.20)', border: 'none' },
      icon: { background: 'rgba(245,197,24,0.15)', color: '#F5C518' },
      label: 'text-white/60',
      value: 'text-white',
    },
    success: {
      card: { background: 'linear-gradient(135deg, #DCFCE7 0%, #BBF7D0 100%)', boxShadow: '0 8px 32px rgba(34,197,94,0.15)', border: 'none' },
      icon: { background: 'rgba(34,197,94,0.15)', color: '#16A34A' },
      label: 'text-green-700/70',
      value: 'text-green-800',
    },
    default: {
      card: { background: '#FFFFFF', boxShadow: '0 4px 24px rgba(0,0,0,0.05)', border: '1px solid #EBEBEB' },
      icon: { background: 'rgba(245,197,24,0.12)', color: '#E0A800' },
      label: 'text-text-secondary',
      value: 'text-dark-800',
    },
  };

  const s = styles[variant];

  return (
    <div className="rounded-3xl p-6 transition-all duration-200 hover:-translate-y-1" style={s.card}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className={`text-sm font-semibold mb-1.5 ${s.label}`}>{title}</p>
          <p className={`text-2xl font-extrabold truncate ${s.value}`}>{value}</p>
          {trend && (
            <p className={`text-xs mt-2 font-semibold flex items-center gap-1 ${trend.direction === 'up' ? 'text-green-500' : 'text-red-500'}`}>
              <span>{trend.direction === 'up' ? '↑' : '↓'}</span>
              <span>{trend.value}% bulan ini</span>
            </p>
          )}
        </div>
        {icon && (
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-2xl" style={s.icon}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
