'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, LayoutDashboard, Target, LogOut, Zap } from 'lucide-react';
import { MENU_ITEMS, APP_NAME } from '@/lib/constants';
import { useAuth } from '@/lib/hooks/useAuth';
import clsx from 'clsx';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { logout, user } = useAuth();

  const isActive = (href: string) => pathname.startsWith(href);

  const iconMap: Record<string, React.ReactNode> = {
    LayoutDashboard: <LayoutDashboard className="w-5 h-5" />,
    Target: <Target className="w-5 h-5" />,
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const userName = user?.fullName ?? 'Pengguna';

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-all"
        style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)', boxShadow: '0 4px 12px rgba(245,197,24,0.40)' }}
        aria-label="Toggle sidebar"
      >
        {isOpen ? <X className="w-5 h-5 text-dark-800" /> : <Menu className="w-5 h-5 text-dark-800" />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={clsx(
          'fixed left-0 top-0 h-screen w-64 z-40 flex flex-col transition-transform duration-300',
          'md:relative md:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        style={{ background: 'linear-gradient(180deg, #1A1A2E 0%, #0D0D1A 100%)' }}
      >
        {/* Subtle grid bg */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

        {/* Yellow glow */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #F5C518, transparent)' }} />

        {/* Logo */}
        <div className="relative z-10 p-6 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)', boxShadow: '0 4px 12px rgba(245,197,24,0.40)' }}>
              <span className="text-lg">💰</span>
            </div>
            <div>
              <span className="text-lg font-extrabold text-white tracking-tight">{APP_NAME}</span>
              <div className="flex items-center gap-1 mt-0.5">
                <Zap className="w-3 h-3 text-yellow-brand" />
                <span className="text-xs text-white/40 font-medium">Saving tracker</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mx-5 h-px bg-white/[0.06]" />

        {/* Nav */}
        <nav className="relative z-10 flex-1 p-4 space-y-1 overflow-y-auto">
          <p className="text-white/25 text-xs font-semibold uppercase tracking-widest px-4 mb-3">Menu</p>
          {MENU_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={clsx(
                'flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200',
                isActive(item.href)
                  ? 'text-dark-800'
                  : 'text-white/50 hover:text-white hover:bg-white/[0.06]'
              )}
              style={isActive(item.href) ? { background: 'linear-gradient(135deg, #F5C518, #FFE55A)', boxShadow: '0 4px 16px rgba(245,197,24,0.35)' } : {}}
            >
              <span className={isActive(item.href) ? 'text-dark-800' : 'text-white/50'}>
                {iconMap[item.icon]}
              </span>
              <span>{item.label}</span>
              {isActive(item.href) && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-dark-800/50" />
              )}
            </Link>
          ))}
        </nav>

        {/* Divider */}
        <div className="mx-5 h-px bg-white/[0.06]" />

        {/* User + logout */}
        <div className="relative z-10 p-4">
          <div className="flex items-center gap-3 px-3 py-3 rounded-2xl mb-2"
            style={{ background: 'rgba(255,255,255,0.04)' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm text-dark-800"
              style={{ background: 'linear-gradient(135deg, #F5C518, #FFE55A)' }}>
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">{userName}</p>
              <p className="text-xs text-white/35 truncate">Pengguna Aktif</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl w-full text-sm font-semibold text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>
    </>
  );
}
