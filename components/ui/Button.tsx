import React from 'react';
import clsx from 'clsx';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-[#F5C518] hover:bg-[#E5B308] text-[#111827] shadow-[0_4px_14px_rgba(245,197,24,0.28)] hover:shadow-[0_6px_20px_rgba(245,197,24,0.36)] border border-[#EAB308]/40',
  secondary:
    'bg-[#FEF9C3] hover:bg-[#FDE68A] text-[#111827] border border-[#FDE047]',
  outline:
    'bg-white hover:bg-[#FFFBEB] text-[#111827] border border-[#EAEAEA] hover:border-[#F5C518] shadow-[0_1px_2px_rgba(17,24,39,0.04)]',
  ghost:
    'bg-transparent hover:bg-[#FAFAFA] text-[#4B5563] hover:text-[#111827] border border-transparent hover:border-[#EAEAEA]',
  danger:
    'bg-red-50 hover:bg-red-100 text-red-600 border border-red-200',
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-3.5 py-2 text-xs rounded-xl',
  md: 'px-5 py-2.5 text-sm rounded-2xl',
  lg: 'px-6 py-3.5 text-sm sm:text-base rounded-2xl',
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      fullWidth,
      isLoading,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={clsx(
          'inline-flex items-center justify-center gap-2 font-bold transition-all duration-200 cursor-pointer',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
          'hover:-translate-y-0.5 active:translate-y-0',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] focus-visible:ring-offset-2',
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          className
        )}
        disabled={disabled || isLoading}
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
