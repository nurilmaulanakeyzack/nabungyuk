import React from 'react';
import Link from 'next/link';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function EmptyState({ icon = '📭', title, description, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mb-5 float-anim"
        style={{ background: 'linear-gradient(135deg, #FFF9C4, #FFF3A3)', boxShadow: '0 8px 32px rgba(245,197,24,0.20)' }}>
        {icon}
      </div>
      <h3 className="text-xl font-extrabold text-dark-800 mb-2">{title}</h3>
      <p className="text-text-secondary text-sm max-w-xs mb-8 leading-relaxed">{description}</p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm text-dark-800 transition-all hover:-translate-y-0.5"
          style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)', boxShadow: '0 4px 16px rgba(245,197,24,0.35)' }}
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
