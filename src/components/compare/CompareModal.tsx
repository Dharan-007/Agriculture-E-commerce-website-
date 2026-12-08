import React from 'react';
import { Modal } from '../common/Modal';
import { useCompareStore } from '../../store/useCompareStore';
import { useCartStore } from '../../store/useCartStore';
import { useToastStore } from '../../store/useToastStore';
import { formatINR, formatDistance } from '../../lib/utils';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Rating } from '../common/Rating';
import { Trash2, ShoppingCart, Check, X } from 'lucide-react';

export const CompareModal: React.FC = () => {
  const { items, isOpen, setIsOpen, removeProduct, clearCompare } = useCompareStore();
  const { addItem } = useCartStore();
  const { addToast } = useToastStore();

  if (items.length === 0) return null;

  const handleAddToCart = (product: any) => {
    addItem(product, 1);
    addToast({
      type: 'success',
      title: 'Added to Cart',
      message: `${product.name} added to your cart`,
    });
  };

  // Collect all unique specification keys across all items
  const allSpecKeys = Array.from(
    new Set(items.flatMap((item) => Object.keys(item.specifications || {})))
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      size="full"
      title={
        <div className="flex items-center justify-between w-full pr-8">
          <span className="text-lg font-heading font-bold text-ink dark:text-dark-text">
            Compare Products ({items.length}/3)
          </span>
          <button
            onClick={clearCompare}
            className="text-xs text-red-600 hover:text-red-700 dark:text-red-400 font-semibold flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear All
          </button>
        </div>
      }
    >
      <div className="overflow-x-auto pb-4">
        <div className="min-w-[720px]">
          {/* Header Row: Product Cards */}
          <div className="grid grid-cols-4 gap-4 pb-6 border-b border-mist dark:border-dark-border">
            <div className="font-heading font-semibold text-sm text-ink-muted dark:text-dark-textMuted self-end pb-2">
              Product Overview
            </div>

            {items.map((product) => (
              <div key={product.id} className="relative bg-mist-light/60 dark:bg-dark-cardElevated/50 p-3.5 rounded-card border border-mist dark:border-dark-border space-y-3">
                <button
                  type="button"
                  onClick={() => removeProduct(product.id)}
                  className="absolute top-2 right-2 p-1 rounded-full bg-white dark:bg-dark-card text-ink-light hover:text-red-500 shadow-sm transition-colors"
                  aria-label="Remove item"
                >
                  <X className="w-4 h-4" />
                </button>

                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-32 object-cover rounded-md"
                />

                <div>
                  <Badge variant={product.isOrganic ? 'organic' : 'forest'} size="sm">
                    {product.brand}
                  </Badge>
                  <h4 className="font-heading font-bold text-xs text-ink dark:text-dark-text line-clamp-2 mt-1 min-h-[32px]">
                    {product.name}
                  </h4>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="text-base font-heading font-bold text-forest dark:text-leaf tabular-nums">
                    {formatINR(product.price)}
                  </span>
                  <span className="text-xs text-ink-light line-through tabular-nums">
                    {formatINR(product.mrp)}
                  </span>
                  <span className="text-[10px] text-harvest font-bold">
                    ({product.discountPercent}% OFF)
                  </span>
                </div>

                <Button
                  size="sm"
                  variant="primary"
                  className="w-full"
                  leftIcon={<ShoppingCart className="w-3.5 h-3.5" />}
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </Button>
              </div>
            ))}
          </div>

          {/* Comparison Rows */}
          <div className="divide-y divide-mist dark:divide-dark-border text-xs">
            {/* Rating */}
            <div className="grid grid-cols-4 gap-4 py-3 items-center">
              <span className="font-semibold text-ink-muted dark:text-dark-textMuted">Rating</span>
              {items.map((p) => (
                <div key={p.id}>
                  <Rating value={p.rating} count={p.reviewCount} size="sm" />
                </div>
              ))}
            </div>

            {/* Category / Subcategory */}
            <div className="grid grid-cols-4 gap-4 py-3 items-center">
              <span className="font-semibold text-ink-muted dark:text-dark-textMuted">Category</span>
              {items.map((p) => (
                <span key={p.id} className="text-ink dark:text-dark-text font-medium">
                  {p.subcategory || p.category}
                </span>
              ))}
            </div>

            {/* Seller & Distance */}
            <div className="grid grid-cols-4 gap-4 py-3 items-center">
              <span className="font-semibold text-ink-muted dark:text-dark-textMuted">Farmer / Seller</span>
              {items.map((p) => (
                <div key={p.id} className="space-y-0.5">
                  <p className="font-medium text-ink dark:text-dark-text">{p.sellerName}</p>
                  <p className="text-[11px] text-leaf font-semibold">{formatDistance(p.sellerDistanceKm)}</p>
                </div>
              ))}
            </div>

            {/* Organic Certification */}
            <div className="grid grid-cols-4 gap-4 py-3 items-center">
              <span className="font-semibold text-ink-muted dark:text-dark-textMuted">Organic Certified</span>
              {items.map((p) => (
                <div key={p.id}>
                  {p.isOrganic ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                      <Check className="w-4 h-4" /> {p.certification || 'Jaivik Bharat'}
                    </span>
                  ) : (
                    <span className="text-ink-light dark:text-dark-textMuted">—</span>
                  )}
                </div>
              ))}
            </div>

            {/* Mandi Rate Comparison */}
            <div className="grid grid-cols-4 gap-4 py-3 items-center">
              <span className="font-semibold text-ink-muted dark:text-dark-textMuted">Mandi Benchmark</span>
              {items.map((p) => (
                <div key={p.id}>
                  {p.mandiRate ? (
                    <span className="text-soil-light dark:text-amber-300 font-medium">
                      {formatINR(p.mandiRate)} (Save {formatINR(p.mandiRate - p.price)})
                    </span>
                  ) : (
                    <span className="text-ink-light">—</span>
                  )}
                </div>
              ))}
            </div>

            {/* Dynamic Specifications */}
            {allSpecKeys.map((key) => (
              <div key={key} className="grid grid-cols-4 gap-4 py-3 items-center">
                <span className="font-semibold text-ink-muted dark:text-dark-textMuted capitalize">
                  {key}
                </span>
                {items.map((p) => (
                  <span key={p.id} className="text-ink dark:text-dark-text">
                    {p.specifications?.[key] || '—'}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};
