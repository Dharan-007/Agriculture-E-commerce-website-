import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { ProductCard } from '../catalog/ProductCard';
import { Flame, Clock, ArrowRight } from 'lucide-react';

interface DealsSectionProps {
  products: Product[];
}

export const DealsSection: React.FC<DealsSectionProps> = ({ products }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 28, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const deals = products.filter((p) => p.dealOfTheDay || p.discountPercent >= 15).slice(0, 4);

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-harvest/20 flex items-center justify-center text-harvest">
            <Flame className="w-5 h-5 fill-harvest text-harvest" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-ink dark:text-dark-text flex items-center gap-2">
              Deals of the Season
            </h2>
            <p className="text-xs text-ink-muted dark:text-dark-textMuted">
              Special producer discounts directly verified by APMC benchmarks
            </p>
          </div>
        </div>

        {/* Live Countdown Timer */}
        <div className="flex items-center gap-2 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80 px-3 py-1.5 rounded-pill shrink-0">
          <Clock className="w-3.5 h-3.5 text-harvest animate-pulse" />
          <span className="text-xs font-semibold text-amber-900 dark:text-amber-200">
            Ends in:
          </span>
          <div className="flex items-center gap-1 font-heading font-bold text-xs text-amber-900 dark:text-amber-200 tabular-nums">
            <span className="bg-white dark:bg-dark-card px-1.5 py-0.5 rounded shadow-xs">
              {String(timeLeft.hours).padStart(2, '0')}h
            </span>
            :
            <span className="bg-white dark:bg-dark-card px-1.5 py-0.5 rounded shadow-xs">
              {String(timeLeft.minutes).padStart(2, '0')}m
            </span>
            :
            <span className="bg-white dark:bg-dark-card px-1.5 py-0.5 rounded shadow-xs">
              {String(timeLeft.seconds).padStart(2, '0')}s
            </span>
          </div>
        </div>
      </div>

      {/* Grid of Deal Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {deals.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
