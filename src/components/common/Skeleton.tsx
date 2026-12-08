import React from 'react';
import { cn } from '../../lib/utils';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'rectangular' | 'circular' | 'rounded';
  width?: string | number;
  height?: string | number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  variant = 'rounded',
  width,
  height,
  style,
  ...props
}) => {
  const variantStyles = {
    rectangular: 'rounded-none',
    circular: 'rounded-full',
    rounded: 'rounded-lg',
  };

  return (
    <div
      className={cn('skeleton-shimmer shrink-0', variantStyles[variant], className)}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        ...style,
      }}
      {...props}
    />
  );
};

export const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-card p-4 space-y-3 shadow-soft-sm">
      <Skeleton className="w-full aspect-square rounded-card" />
      <div className="space-y-2 pt-1">
        <div className="flex justify-between">
          <Skeleton className="w-20 h-4 rounded-pill" />
          <Skeleton className="w-12 h-4 rounded-pill" />
        </div>
        <Skeleton className="w-4/5 h-5 rounded-md" />
        <Skeleton className="w-1/2 h-3.5 rounded-md" />
      </div>
      <div className="pt-2 flex items-center justify-between border-t border-mist/60 dark:border-dark-border">
        <Skeleton className="w-24 h-6 rounded-md" />
        <Skeleton className="w-16 h-8 rounded-input" />
      </div>
    </div>
  );
};
