import React from 'react';
import clsx from 'clsx';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outlined' | 'yellow' | 'soft-yellow';
  children: React.ReactNode;
}

const variantClasses: Record<NonNullable<CardProps['variant']>, string> = {
  default: 'bg-white border border-[#EAEAEA] shadow-[0_2px_12px_rgba(17,24,39,0.04)]',
  elevated: 'bg-white border border-[#EAEAEA] shadow-[0_10px_28px_rgba(17,24,39,0.07)]',
  outlined: 'bg-white border-2 border-[#EAEAEA] shadow-none',
  yellow:
    'bg-gradient-to-br from-[#F5C518] via-[#FACC15] to-[#FDE047] border border-[#EAB308]/30 shadow-[0_8px_24px_rgba(245,197,24,0.24)]',
  'soft-yellow':
    'bg-gradient-to-br from-[#FFFFFF] via-[#FFFBEB] to-[#FEF9C3] border border-[#FDE68A] shadow-[0_2px_12px_rgba(245,197,24,0.08)]',
};

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', ...props }, ref) => (
    <div
      ref={ref}
      className={clsx(
        'rounded-3xl transition-all duration-200',
        variantClasses[variant],
        className
      )}
      {...props}
    />
  )
);

Card.displayName = 'Card';

export default Card;
