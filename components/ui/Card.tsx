import React from 'react';
import clsx from 'clsx';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outlined' | 'yellow' | 'dark';
  children: React.ReactNode;
}

const variantStyles: Record<string, React.CSSProperties> = {
  default: { background: '#FFFFFF', border: '1px solid #EBEBEB', boxShadow: '0 4px 24px rgba(0,0,0,0.05)' },
  elevated: { background: '#FFFFFF', border: '1px solid #EBEBEB', boxShadow: '0 8px 40px rgba(0,0,0,0.09)' },
  outlined: { background: '#FFFFFF', border: '2px solid #EBEBEB', boxShadow: 'none' },
  yellow: { background: 'linear-gradient(135deg, #F5C518 0%, #FFE55A 100%)', border: 'none', boxShadow: '0 8px 32px rgba(245,197,24,0.30)' },
  dark: { background: 'linear-gradient(135deg, #1A1A2E 0%, #252540 100%)', border: 'none', boxShadow: '0 8px 32px rgba(26,26,46,0.20)' },
};

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', style, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx('rounded-3xl transition-all duration-200', className)}
      style={{ ...variantStyles[variant], ...style }}
      {...props}
    />
  )
);

Card.displayName = 'Card';

export default Card;
