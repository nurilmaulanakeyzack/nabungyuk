import React from 'react';
import clsx from 'clsx';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';
}

const variantStyles: Record<string, string> = {
  default: 'bg-bg-subtle text-text-secondary border border-border-light',
  primary: 'bg-yellow-50 text-yellow-600 border border-yellow-200',
  success: 'bg-green-50 text-green-700 border border-green-100',
  warning: 'bg-orange-50 text-orange-700 border border-orange-100',
  error: 'bg-red-50 text-red-700 border border-red-100',
  info: 'bg-blue-50 text-blue-700 border border-blue-100',
};

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => (
    <span
      ref={ref}
      className={clsx(
        'inline-flex items-center px-2.5 py-1 rounded-xl text-xs font-bold',
        variantStyles[variant],
        className
      )}
      {...props}
    />
  )
);

Badge.displayName = 'Badge';

export default Badge;
