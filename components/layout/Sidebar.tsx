'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  X,
  LayoutDashboard,
  Target,
  LogOut,
  PiggyBank,
  Plus,
  Wallet,
  UserCircle,
} from 'lucide-react';
import { MENU_ITEMS, APP_NAME } from '@/lib/constants';
import { useAuth } from '@/lib/hooks/useAuth';
import { useBalance } from '@/lib/hooks/useBalance';
import { formatCurrency } from '@/lib/utils/format';
import clsx from 'clsx';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, user } = useAuth();
  const { balance } = useBalance();

  const isActive = (href: string) => {
    if (href === '/goals') {
      return pathname.startsWith('/goals') && pathname !== '/goals/new';
    }
    return pathname.startsWith(href);
  };

  const iconMap: Record<string, React.ReactNode> = {
    LayoutDashboard: <LayoutDashboard className="w-[18px] h-[18px]" strokeWidth={2} />,
    Target: <Target className="w-[18px] h-[18px]" strokeWidth={2} />,
    Wallet: <Wallet className="w-[18px] h-[18px]" strokeWidth={2} />,
    UserCircle: <UserCircle className="w-[18px] h-[18px]" strokeWidth={2} />,
  };

  const handleLogout = () => {
    onClose();
    logout();
    router.push('/login');
  };

  const userName = user?.fullName ?? 'Pengguna';

  return (
    <>
      {/* Overlay for mobile & tablet drawer (< lg) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-[#111827]/30 backdrop-blur-xs z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar: drawer on mobile/tablet (< 1024px), persistent on desktop (>= 1024px) */}
      <aside
        className={clsx(
          'fixed left-0 top-0 h-dvh w-72 lg:w-64 z-50 lg:z-20 flex flex-col bg-white border-r border-[#EAEAEA] transition-transform duration-300 ease-out shrink-0',
          'lg:relative lg:translate-x-0',
          isOpen ? 'translate-x-0 shadow-2xl lg:shadow-none' : '-translate-x-full'
        )}
      >
        {/* Logo + close button on mobile/tablet */}
        <div className="p-5 sm:p-6 pb-5 border-b border-[#F3F4F6] flex items-center justify-between gap-2">
          <Link href="/dashboard" className="flex items-center gap-3 group" onClick={onClose}>
            <div className="w-10 h-10 rounded-2xl bg-[#F5C518] flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(245,197,24,0.28)] group-hover:scale-105 transition-transform">
              <PiggyBank className="w-5 h-5 text-[#111827]" strokeWidth={2.2} />
            </div>
            <div>
              <span className="text-lg font-extrabold text-[#111827] tracking-tight block leading-none">
                {APP_NAME}
              </span>
              <span className="text-[11px] text-[#6B7280] font-semibold mt-1 block">
                Smart Saving Tracker
              </span>
            </div>
          </Link>

          <button
            onClick={onClose}
            className="lg:hidden w-9 h-9 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] hover:bg-[#FFFBEB] flex items-center justify-center text-[#4B5563] cursor-pointer"
            aria-label="Tutup menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Saldo mini di sidebar */}
        <div className="mx-4 mt-4 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#111827] to-[#1F2937] text-white">
          <p className="text-[10px] font-semibold text-white/60 uppercase tracking-wide">Saldo Anda</p>
          <p className="text-sm font-extrabold mt-0.5">{formatCurrency(balance)}</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto mt-2">
          <p className="text-[#9CA3AF] text-[11px] font-bold uppercase tracking-wider px-3 mb-2">
            Menu Utama
          </p>
          {MENU_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={clsx(
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200',
                  active
                    ? 'bg-[#FEF9C3] text-[#111827] border border-[#FDE047] shadow-[0_2px_8px_rgba(245,197,24,0.16)]'
                    : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#FAFAFA] border border-transparent'
                )}
              >
                <span
                  className={clsx(
                    'w-8 h-8 rounded-xl flex items-center justify-center transition-colors',
                    active ? 'bg-[#F5C518] text-[#111827]' : 'bg-[#F3F4F6] text-[#6B7280]'
                  )}
                >
                  {iconMap[item.icon]}
                </span>
                <span className="flex-1">{item.label}</span>
                {active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CA8A04]" />
                )}
              </Link>
            );
          })}

          {/* Quick Add Goal Link */}
          <div className="pt-4">
            <Link
              href="/goals/new"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-2xl bg-[#F5C518] hover:bg-[#E5B308] text-[#111827] text-sm font-bold shadow-[0_4px_12px_rgba(245,197,24,0.24)] transition-all hover:-translate-y-0.5"
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} />
              <span>Goal Baru</span>
            </Link>
          </div>
        </nav>

        {/* User + logout */}
        <div className="p-4 border-t border-[#F3F4F6] bg-[#FFFDF7]">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-white border border-[#EAEAEA] mb-2">
            <div className="w-9 h-9 rounded-xl bg-[#FEF9C3] border border-[#FDE047] flex items-center justify-center shrink-0 font-extrabold text-sm text-[#111827]">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#111827] truncate">{userName}</p>
              <p className="text-[11px] font-medium text-[#6B7280] truncate">Akun Aktif</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl w-full text-sm font-semibold text-[#6B7280] hover:text-red-600 hover:bg-red-50 transition-all duration-200 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>
    </>
  );
}
