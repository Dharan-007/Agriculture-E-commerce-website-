import React from 'react';
import { useCompareStore } from '../../store/useCompareStore';
import { Scale, X, ArrowRight, Trash2 } from 'lucide-react';
import { Button } from '../common/Button';

export const CompareTray: React.FC = () => {
  const { items, setIsOpen, removeProduct, clearCompare } = useCompareStore();

  if (items.length === 0) return null;

  return (
    <aside aria-label="Compare Products" className="fixed bottom-16 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-xl px-4 animate-slide-up">
      <div className="bg-forest-950 text-white border border-forest-800 rounded-card shadow-soft-xl p-3 sm:p-4 flex items-center justify-between gap-3">
        {/* Left: Indicator & Mini thumbnails */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-forest-800 flex items-center justify-center shrink-0">
            <Scale className="w-5 h-5 text-harvest" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-heading font-bold">Compare Products</span>
              <span className="bg-leaf text-white text-[10px] font-bold px-1.5 py-0.2 rounded-pill">
                {items.length}/3
              </span>
            </div>

            <div className="flex items-center gap-1.5 mt-1">
              {items.map((item) => (
                <div key={item.id} className="relative group shrink-0">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-8 h-8 object-cover rounded border border-forest-700"
                  />
                  <button
                    onClick={() => removeProduct(item.id)}
                    className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Remove"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={clearCompare}
            className="text-forest-300 hover:text-white text-xs px-2 py-1 transition-colors"
            title="Clear all"
          >
            Clear
          </button>
          <Button
            size="sm"
            variant="harvest"
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            onClick={() => setIsOpen(true)}
          >
            Compare Now
          </Button>
        </div>
      </div>
    </aside>
  );
};
