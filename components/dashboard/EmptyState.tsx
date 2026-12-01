import React from 'react';
import Link from 'next/link';
import { Inbox, Plus } from 'lucide-react';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
      <div className="w-16 h-16 rounded-3xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center mb-5 shadow-[0_8px_20px_rgba(245,197,24,0.16)] float-anim">
        {icon ?? <Inbox className="w-7 h-7 text-[#854D0E]" />}
      </div>
      <h3 className="text-lg font-extrabold text-[#111827] mb-1.5">{title}</h3>
      <p className="text-[#6B7280] text-sm max-w-sm mb-6 leading-relaxed">{description}</p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm text-[#111827] bg-[#F5C518] hover:bg-[#E5B308] border border-[#EAB308]/40 shadow-[0_4px_14px_rgba(245,197,24,0.28)] transition-all hover:-translate-y-0.5"
        >
          <Plus className="w-4 h-4" />
          <span>{actionLabel.replace(/^\+\s*/, '')}</span>
        </Link>
      )}
    </div>
  );
}
