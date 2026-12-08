import React from 'react';
import { ProductFilterOptions } from '../../services/api';
import { categories } from '../../data/categories';
import { formatINR } from '../../lib/utils';
import { Filter, RotateCcw, Check, Sparkles, Leaf, Tractor, ShieldCheck } from 'lucide-react';
import { SeasonTag, ListingMode } from '../../types';

interface FilterSidebarProps {
  filters: ProductFilterOptions;
  onChange: (newFilters: ProductFilterOptions) => void;
  onReset: () => void;
  resultCount?: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onChange,
  onReset,
  resultCount,
}) => {
  const currentCategory = categories.find((c) => c.id === filters.category);

  return (
    <div className="space-y-6 bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-card p-4 sm:p-5 shadow-soft-sm">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-mist dark:border-dark-border">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-forest dark:text-leaf" />
          <h3 className="font-heading font-bold text-sm text-ink dark:text-dark-text">Filters</h3>
          {resultCount !== undefined && (
            <span className="text-xs text-ink-light dark:text-dark-textMuted font-semibold">
              ({resultCount})
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-soil dark:text-harvest hover:text-forest dark:hover:text-leaf font-semibold flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Mode Toggle: All vs Buy vs Bulk */}
      <div className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-ink/70 dark:text-dark-textMuted">
          Listing Mode
        </label>
        <div className="grid grid-cols-3 gap-1.5 bg-mist-light dark:bg-dark-cardElevated p-1 rounded-lg">
          {[
            { id: 'all', label: 'All Items' },
            { id: 'BUY', label: 'Direct Buy' },
            { id: 'BULK', label: '📦 Bulk B2B' },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => onChange({ ...filters, listingMode: mode.id as ListingMode | 'all' })}
              className={`text-xs py-1.5 px-2 rounded-md font-medium transition-all ${
                (filters.listingMode || 'all') === mode.id
                  ? 'bg-forest text-white shadow-sm'
                  : 'text-ink dark:text-dark-text hover:bg-mist dark:hover:bg-dark-border'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Organic Certified Toggle */}
      <div className="pt-3 border-t border-mist dark:border-dark-border">
        <label className="flex items-center justify-between cursor-pointer group">
          <div className="flex items-center gap-2">
            <Leaf className="w-4 h-4 text-green-600 dark:text-leaf" />
            <div>
              <span className="text-xs font-bold text-ink dark:text-dark-text block">
                Jaivik Bharat / Organic
              </span>
              <span className="text-[11px] text-ink-light dark:text-dark-textMuted">
                Pesticide & chemical free
              </span>
            </div>
          </div>
          <input
            type="checkbox"
            checked={!!filters.isOrganic}
            onChange={(e) => onChange({ ...filters, isOrganic: e.target.checked || undefined })}
            className="w-4 h-4 rounded text-forest focus:ring-leaf border-mist-dark cursor-pointer"
          />
        </label>
      </div>

      {/* Price Range Slider */}
      <div className="pt-3 border-t border-mist dark:border-dark-border space-y-2">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink/70 dark:text-dark-textMuted">
          <span>Max Price</span>
          <span className="text-forest dark:text-leaf font-bold tabular-nums">
            {filters.maxPrice ? formatINR(filters.maxPrice) : 'Any Price'}
          </span>
        </div>
        <input
          type="range"
          min="100"
          max="20000"
          step="200"
          value={filters.maxPrice || 20000}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-forest dark:accent-leaf cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-ink-light dark:text-dark-textMuted">
          <span>₹100</span>
          <span>₹10,000</span>
          <span>₹20,000+</span>
        </div>
      </div>

      {/* Season Filter */}
      <div className="pt-3 border-t border-mist dark:border-dark-border space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-ink/70 dark:text-dark-textMuted">
          Seasonal Crop Tag
        </label>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All' },
            { id: 'Kharif', label: '🌧️ Kharif (Monsoon)' },
            { id: 'Rabi', label: '☀️ Rabi (Winter)' },
            { id: 'Zaid', label: '🌱 Zaid (Summer)' },
          ].map((season) => (
            <button
              key={season.id}
              type="button"
              onClick={() => onChange({ ...filters, season: season.id as SeasonTag | 'all' })}
              className={`text-xs px-2.5 py-1 rounded-pill border transition-all ${
                (filters.season || 'all') === season.id
                  ? 'bg-amber-100 border-amber-300 text-amber-900 font-bold dark:bg-amber-950 dark:border-amber-700 dark:text-amber-200'
                  : 'bg-mist-light dark:bg-dark-cardElevated border-mist-dark dark:border-dark-border text-ink dark:text-dark-text hover:bg-mist'
              }`}
            >
              {season.label}
            </button>
          ))}
        </div>
      </div>

      {/* Distance Radius Slider */}
      <div className="pt-3 border-t border-mist dark:border-dark-border space-y-2">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink/70 dark:text-dark-textMuted">
          <span>Seller Distance</span>
          <span className="text-leaf font-bold tabular-nums">
            {filters.maxDistanceKm ? `Within ${filters.maxDistanceKm} km` : 'Any Distance'}
          </span>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          step="5"
          value={filters.maxDistanceKm || 100}
          onChange={(e) => onChange({ ...filters, maxDistanceKm: Number(e.target.value) })}
          className="w-full accent-leaf cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-ink-light dark:text-dark-textMuted">
          <span>10 km</span>
          <span>50 km</span>
          <span>100 km</span>
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="pt-3 border-t border-mist dark:border-dark-border space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-ink/70 dark:text-dark-textMuted">
          Minimum Rating
        </label>
        <div className="space-y-1">
          {[
            { val: 0, label: 'All Ratings' },
            { val: 4.5, label: '4.5 ★ and above' },
            { val: 4.0, label: '4.0 ★ and above' },
            { val: 3.5, label: '3.5 ★ and above' },
          ].map((r) => (
            <button
              key={r.val}
              type="button"
              onClick={() => onChange({ ...filters, minRating: r.val || undefined })}
              className={`w-full text-left text-xs px-2 py-1.5 rounded-md flex items-center justify-between transition-colors ${
                (filters.minRating || 0) === r.val
                  ? 'bg-forest-50 dark:bg-forest-950 font-bold text-forest dark:text-leaf'
                  : 'text-ink-muted dark:text-dark-textMuted hover:bg-mist-light dark:hover:bg-dark-cardElevated'
              }`}
            >
              <span>{r.label}</span>
              {(filters.minRating || 0) === r.val && <Check className="w-3.5 h-3.5 text-leaf" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
