export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dateObj);
}

export function formatDateShort(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(dateObj);
}

export function formatPercentage(percent: number): string {
  return `${Math.round(percent)}%`;
}

export function calculateDaysRemaining(deadline: string | Date): number {
  const deadlineDate = typeof deadline === 'string' ? new Date(deadline) : deadline;
  const now = new Date();
  const daysRemaining = Math.ceil((deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(daysRemaining, 0);
}

export function formatDaysRemaining(days: number): string {
  if (days === 0) return 'Hari ini';
  if (days === 1) return '1 hari lagi';
  if (days < 7) return `${days} hari lagi`;
  if (days < 30) {
    const weeks = Math.floor(days / 7);
    return `${weeks} minggu lagi`;
  }
  const months = Math.floor(days / 30);
  return `${months} bulan lagi`;
}
