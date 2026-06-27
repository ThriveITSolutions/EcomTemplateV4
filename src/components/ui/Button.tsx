import { cn } from '@/utils/cn';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  loading,
  fullWidth,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        {
          'bg-brand-950 text-white hover:bg-brand-800 focus-visible:ring-brand-950': variant === 'primary',
          'bg-brand-100 text-brand-900 hover:bg-brand-200 focus-visible:ring-brand-300': variant === 'secondary',
          'border border-brand-300 text-brand-900 hover:bg-brand-50 focus-visible:ring-brand-300': variant === 'outline',
          'text-brand-700 hover:bg-brand-100 hover:text-brand-900 focus-visible:ring-brand-300': variant === 'ghost',
          'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500': variant === 'danger',
        },
        {
          'px-3 py-1.5 text-sm rounded-md': size === 'sm',
          'px-4 py-2.5 text-sm rounded-lg': size === 'md',
          'px-6 py-3 text-base rounded-lg': size === 'lg',
        },
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
}
