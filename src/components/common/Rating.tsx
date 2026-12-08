import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface RatingProps {
  value: number;
  max?: number;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
  showNumber?: boolean;
  className?: string;
  onRate?: (rating: number) => void;
  interactive?: boolean;
}

export const Rating: React.FC<RatingProps> = ({
  value,
  max = 5,
  count,
  size = 'md',
  showNumber = true,
  className,
  onRate,
  interactive = false,
}) => {
  const sizeMap = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <div className={cn('inline-flex items-center gap-1.5', className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: max }).map((_, index) => {
          const filled = index + 1 <= Math.floor(value);
          const half = !filled && index < value;

          return (
            <button
              key={index}
              type="button"
              disabled={!interactive}
              onClick={() => onRate && onRate(index + 1)}
              className={cn(
                'transition-transform',
                interactive && 'hover:scale-110 cursor-pointer focus:outline-none'
              )}
            >
              <Star
                className={cn(
                  sizeMap[size],
                  filled
                    ? 'fill-harvest text-harvest'
                    : half
                    ? 'fill-harvest/50 text-harvest'
                    : 'fill-transparent text-mist-dark dark:text-gray-600'
                )}
              />
            </button>
          );
        })}
      </div>

      {showNumber && (
        <span className="text-xs font-semibold tabular-nums text-ink dark:text-dark-text ml-0.5">
          {value.toFixed(1)}
        </span>
      )}

      {count !== undefined && (
        <span className="text-xs text-ink-light dark:text-dark-textMuted">
          ({count.toLocaleString('en-IN')})
        </span>
      )}
    </div>
  );
};
