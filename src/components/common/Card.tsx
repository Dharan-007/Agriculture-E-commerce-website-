import React from 'react';
import { cn } from '../../lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  elevated?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hoverEffect = true,
  padding = 'md',
  elevated = false,
  ...props
}) => {
  const paddingStyles = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-4 sm:p-5',
    lg: 'p-6 sm:p-8',
  };

  return (
    <div
      className={cn(
        'bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-card transition-all duration-200',
        elevated ? 'shadow-soft-md dark:shadow-dark-md' : 'shadow-soft-sm dark:shadow-dark-sm',
        hoverEffect && 'card-hover hover:shadow-soft-lg dark:hover:shadow-dark-lg hover:border-leaf/30 dark:hover:border-leaf/40',
        paddingStyles[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
