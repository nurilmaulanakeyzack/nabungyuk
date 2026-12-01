'use client';

import React from 'react';
import { Bell, Sparkles } from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';

export default function Navbar() {
  const { user } = useAuth();
  const userName = user?.fullName ?? 'Pengguna';

  return (
    <header className="sticky top-0 z-30 w-full"
      style={{ background: 'rgba(255,255,255,0.80)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid #EBEBEB' }}>
      <div className="flex items-center justify-between px-4 md:px-6 h-16">

        {/* Left — spacer for mobile menu button */}
        <div className="w-10 md:hidden" />

        {/* Center tag */}
        <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold text-dark-800"
          style={{ background: 'linear-gradient(135deg, #FFF3A3, #F5C518)' }}>
          <Sparkles className="w-3.5 h-3.5" />
          <span>Semangat nabung hari ini! 🔥</span>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Notif bell */}
          <button
            className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-yellow-50"
            aria-label="Notifikasi"
          >
            <Bell className="w-5 h-5 text-text-secondary" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-yellow-brand pulse-dot" />
          </button>

          {/* User pill */}
          <div className="flex items-center gap-2.5 pl-3 ml-1 border-l border-border-light">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm text-dark-800 shrink-0"
              style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)' }}>
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="hidden sm:block text-sm leading-tight">
              <p className="font-bold text-dark-800">{userName}</p>
              <p className="text-xs text-text-tertiary">Pengguna</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
