export const GOAL_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  ABANDONED: 'abandoned',
} as const;

export const GOAL_STATUS_LABEL: Record<string, string> = {
  active: 'Berjalan',
  completed: 'Tercapai',
  abandoned: 'Dibatalkan',
};

export const GOAL_STATUS_COLOR: Record<string, string> = {
  active: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  abandoned: 'bg-gray-100 text-gray-800',
};

export const MENU_ITEMS = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: 'LayoutDashboard',
  },
  {
    label: 'Target Tabungan',
    href: '/goals',
    icon: 'Target',
  },
  {
    label: 'Saldo & Top Up',
    href: '/saldo',
    icon: 'Wallet',
  },
  {
    label: 'Profil',
    href: '/profil',
    icon: 'UserCircle',
  },
];

export const APP_NAME = 'NabungYuk';
export const APP_DESCRIPTION = 'Aplikasi Tracking Target Tabungan Anda';
