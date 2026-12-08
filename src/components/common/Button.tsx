import React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'harvest' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isPill?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  isPill = false,
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none';

  const variantStyles = {
    primary: 'bg-forest hover:bg-forest-800 text-white shadow-soft-sm hover:shadow-soft-md focus:ring-leaf',
    secondary: 'bg-leaf hover:bg-leaf-hover text-white shadow-soft-sm hover:shadow-soft-md focus:ring-leaf-dark',
    harvest: 'bg-harvest hover:bg-harvest-hover text-ink font-semibold shadow-soft-sm hover:shadow-soft-md focus:ring-harvest',
    outline: 'border border-mist-dark dark:border-dark-border text-ink dark:text-dark-text bg-white dark:bg-dark-card hover:bg-mist-light dark:hover:bg-dark-cardElevated focus:ring-leaf',
    ghost: 'text-ink dark:text-dark-text hover:bg-mist-light dark:hover:bg-dark-cardElevated focus:ring-leaf',
    danger: 'bg-red-600 hover:bg-red-700 text-white shadow-soft-sm focus:ring-red-400',
  };

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5 rounded-input',
    md: 'text-sm px-4 py-2.5 gap-2 rounded-input',
    lg: 'text-base px-6 py-3 gap-2.5 rounded-input',
  };

  return (
    <button
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        isPill && 'rounded-pill',
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
};
