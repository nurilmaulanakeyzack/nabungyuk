'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Target, Wallet, UserCircle } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import clsx from 'clsx';

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const bottomItems = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      active: pathname === '/dashboard',
    },
    {
      label: 'Target',
      href: '/goals',
      icon: Target,
      active: pathname.startsWith('/goals') && pathname !== '/goals/new',
    },
    {
      label: 'Saldo',
      href: '/saldo',
      icon: Wallet,
      active: pathname.startsWith('/saldo'),
    },
    {
      label: 'Profil',
      href: '/profil',
      icon: UserCircle,
      active: pathname.startsWith('/profil'),
    },
  ];

  return (
    <div className="min-h-dvh lg:h-dvh flex bg-[#FAFAFA] overflow-x-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 lg:overflow-hidden">
        <Navbar onMenuClick={() => setSidebarOpen((prev) => !prev)} />

        <main className="flex-1 lg:overflow-y-auto pb-24 md:pb-8">
          <div className="max-w-7xl mx-auto px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (< 768px) */}
      <nav
        aria-label="Navigasi mobile"
        className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-white/95 backdrop-blur-md border-t border-[#EAEAEA] px-2 py-2 shadow-[0_-4px_20px_rgba(17,24,39,0.06)]"
      >
        <div className="grid grid-cols-4 gap-1 max-w-md mx-auto">
          {bottomItems.map(({ label, href, icon: Icon, active }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                'flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-2xl text-[10px] font-bold transition-all',
                active
                  ? 'bg-[#FEF9C3] text-[#111827] border border-[#FDE047]'
                  : 'text-[#6B7280] hover:text-[#111827]'
              )}
            >
              <Icon
                className={clsx(
                  'w-5 h-5',
                  active ? 'text-[#A16207]' : 'text-[#6B7280]'
                )}
                strokeWidth={active ? 2.4 : 2}
              />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
