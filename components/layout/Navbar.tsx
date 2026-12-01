'use client';

import React from 'react';
import Link from 'next/link';
import { Bell, Menu, PiggyBank, Sparkles } from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { APP_NAME } from '@/lib/constants';

interface NavbarProps {
  onMenuClick?: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const { user } = useAuth();
  const userName = user?.fullName ?? 'Pengguna';

  return (
    <header className="sticky top-0 z-30 w-full bg-white/90 backdrop-blur-md border-b border-[#EAEAEA]">
      <div className="flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 h-16">
        {/* Left: Hamburger (< lg) + Compact Brand (< lg) + Status Pill (>= lg) */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onMenuClick}
            className="lg:hidden w-10 h-10 rounded-xl bg-[#F5C518] hover:bg-[#E5B308] text-[#111827] flex items-center justify-center shadow-[0_2px_10px_rgba(245,197,24,0.28)] shrink-0 transition-colors cursor-pointer"
            aria-label="Buka menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link href="/dashboard" className="flex lg:hidden items-center gap-2 min-w-0">
            <div className="hidden sm:flex w-8 h-8 rounded-xl bg-[#FEF9C3] border border-[#FDE68A] items-center justify-center shrink-0">
              <PiggyBank className="w-4 h-4 text-[#854D0E]" />
            </div>
            <span className="font-extrabold text-base text-[#111827] tracking-tight truncate">
              {APP_NAME}
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#854D0E] bg-[#FFFBEB] border border-[#FDE68A]">
            <Sparkles className="w-3.5 h-3.5 text-[#CA8A04]" />
            <span>Konsisten menabung, wujudkan targetmu</span>
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            className="relative w-9 h-9 rounded-xl border border-[#EAEAEA] bg-white hover:bg-[#FFFBEB] hover:border-[#FDE68A] flex items-center justify-center transition-all cursor-pointer"
            aria-label="Notifikasi"
          >
            <Bell className="w-4 h-4 text-[#4B5563]" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#F5C518] pulse-dot" />
          </button>

          <div className="flex items-center gap-2.5 pl-2.5 sm:pl-3 border-l border-[#EAEAEA]">
            <div className="w-9 h-9 rounded-xl bg-[#F5C518] flex items-center justify-center font-extrabold text-sm text-[#111827] shrink-0 shadow-[0_2px_8px_rgba(245,197,24,0.25)]">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="hidden sm:block text-sm leading-tight">
              <p className="font-bold text-[#111827] max-w-[120px] truncate">{userName}</p>
              <p className="text-[11px] font-medium text-[#6B7280]">Penabung</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
