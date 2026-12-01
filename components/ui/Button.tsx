import React from 'react';
import clsx from 'clsx';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<string, React.CSSProperties> = {
  primary: { background: 'linear-gradient(135deg, #F5C518, #FFE55A)', color: '#111111', boxShadow: '0 4px 16px rgba(245,197,24,0.35)', border: 'none' },
  secondary: { background: 'linear-gradient(135deg, #1A1A2E, #252540)', color: '#FFFFFF', boxShadow: '0 4px 16px rgba(26,26,46,0.25)', border: 'none' },
  danger: { background: 'linear-gradient(135deg, #EF4444, #F87171)', color: '#FFFFFF', boxShadow: '0 4px 16px rgba(239,68,68,0.25)', border: 'none' },
  outline: {},
  ghost: {},
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, isLoading, children, disabled, style, ...props }, ref) => {
    const sizeClass = {
      sm: 'px-4 py-2 text-xs',
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-7 py-3.5 text-base',
    }[size];

    const baseClass = 'inline-flex items-center justify-center gap-2 font-bold rounded-2xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-brand focus-visible:ring-offset-2';

    const ghostClass = variant === 'ghost' ? 'bg-transparent text-text-secondary hover:bg-bg-subtle hover:text-dark-800 border border-border-light' : '';
    const outlineClass = variant === 'outline' ? 'bg-transparent text-yellow-brand border-2 border-yellow-brand hover:bg-yellow-50' : '';

    return (
      <button
        ref={ref}
        className={clsx(baseClass, sizeClass, fullWidth && 'w-full', ghostClass, outlineClass, className)}
        disabled={disabled || isLoading}
        style={{ ...variantStyles[variant], ...style }}
        {...props}
      >
        {isLoading && (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        )}
        {isLoading ? 'Memproses...' : children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
