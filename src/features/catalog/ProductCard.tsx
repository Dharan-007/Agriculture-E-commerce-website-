import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Rating } from '../../components/common/Rating';
import { formatINR, formatDistance } from '../../lib/utils';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useCompareStore } from '../../store/useCompareStore';
import { useToastStore } from '../../store/useToastStore';
import {
  Heart,
  ShoppingCart,
  Scale,
  MapPin,
  TrendingDown,
  Sparkles,
  ShieldAlert,
  Leaf,
  Layers,
} from 'lucide-react';

export interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, viewMode = 'grid' }) => {
  const { addItem } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { addProduct: addToCompare, isInCompare, removeProduct: removeFromCompare } = useCompareStore();
  const { addToast } = useToastStore();

  const isFavorited = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    addToast({
      type: 'success',
      title: 'Added to Cart!',
      message: `${product.name} added to your cart.`,
    });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    addToast({
      type: added ? 'success' : 'info',
      title: added ? 'Saved to Wishlist' : 'Removed from Wishlist',
      message: `${product.name} ${added ? 'added to' : 'removed from'} your wishlist.`,
    });
  };

  const handleToggleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isCompared) {
      removeFromCompare(product.id);
      addToast({
        type: 'info',
        title: 'Removed from Comparison',
        message: `${product.name} removed from comparison tray.`,
      });
    } else {
      const added = addToCompare(product);
      if (added) {
        addToast({
          type: 'success',
          title: 'Added to Compare Tray',
          message: 'Compare up to 3 products side-by-side.',
        });
      } else {
        addToast({
          type: 'warning',
          title: 'Comparison Limit Reached',
          message: 'You can compare a maximum of 3 products at a time.',
        });
      }
    }
  };

  if (viewMode === 'list') {
    return (
      <Card hoverEffect className="p-4 flex flex-col sm:flex-row items-center gap-5 relative group">
        <Link to={`/product/${product.id}`} className="relative shrink-0 w-full sm:w-48 aspect-square sm:aspect-auto sm:h-44 rounded-lg overflow-hidden bg-mist-light dark:bg-dark-cardElevated">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {product.discountPercent > 0 && (
            <span className="absolute top-2 left-2 bg-harvest text-ink font-heading font-extrabold text-[11px] px-2 py-0.5 rounded-pill shadow-sm">
              {product.discountPercent}% OFF
            </span>
          )}
        </Link>

        <div className="flex-1 min-w-0 space-y-2 w-full">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="forest" size="sm">
              {product.brand}
            </Badge>
            {product.isOrganic && (
              <Badge variant="organic" size="sm" icon={<Leaf className="w-3 h-3" />}>
                Organic Certified
              </Badge>
            )}
            {product.season && product.season !== 'All Season' && (
              <Badge variant="harvest" size="sm">
                {product.season} Crop
              </Badge>
            )}
          </div>

          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text hover:text-forest dark:hover:text-leaf transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-center gap-3 text-xs text-ink-muted dark:text-dark-textMuted">
            <Rating value={product.rating} count={product.reviewCount} size="sm" />
            <span>•</span>
            <span className="flex items-center gap-1 text-leaf font-semibold">
              <MapPin className="w-3.5 h-3.5" /> {formatDistance(product.sellerDistanceKm)}
            </span>
          </div>

          <p className="text-xs text-ink-light dark:text-dark-textMuted line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-mist dark:border-dark-border flex-wrap gap-3">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-heading font-extrabold text-forest dark:text-leaf tabular-nums">
                  {formatINR(product.price)}
                </span>
                <span className="text-xs text-ink-light line-through tabular-nums">
                  {formatINR(product.mrp)}
                </span>
                <span className="text-xs text-ink-muted">/ {product.unit}</span>
              </div>
              {product.mandiRate && product.mandiRate > product.price && (
                <div className="text-[11px] font-semibold text-leaf flex items-center gap-1 mt-0.5">
                  <TrendingDown className="w-3.5 h-3.5" /> Save {formatINR(product.mandiRate - product.price)} vs Mandi
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleWishlist}
                className={`p-2 rounded-full border transition-colors ${
                  isFavorited ? 'bg-rose-50 border-rose-200 text-rose-600' : 'border-mist-dark text-ink-light hover:text-ink'
                }`}
                aria-label="Add to wishlist"
              >
                <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<ShoppingCart className="w-4 h-4" />}
                onClick={handleAddToCart}
              >
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card hoverEffect className="p-3.5 flex flex-col justify-between relative group h-full">
      <div>
        {/* Image Container with Badges */}
        <div className="relative aspect-square rounded-lg overflow-hidden bg-mist-light dark:bg-dark-cardElevated mb-3">
          <Link to={`/product/${product.id}`} className="block w-full h-full">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </Link>

          {/* Top Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 items-start pointer-events-none">
            {product.discountPercent > 0 && (
              <span className="bg-harvest text-ink font-heading font-extrabold text-[10px] px-2 py-0.5 rounded-pill shadow-sm">
                {product.discountPercent}% OFF
              </span>
            )}
            {product.isOrganic && (
              <span className="bg-green-700/90 text-white font-medium text-[10px] px-1.5 py-0.2 rounded-pill flex items-center gap-0.5 shadow-sm">
                <Leaf className="w-2.5 h-2.5" /> Organic
              </span>
            )}
          </div>

          {/* Action floating buttons: Wishlist & Compare */}
          <div className="absolute top-2 right-2 flex flex-col gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={handleToggleWishlist}
              className={`p-1.5 rounded-full backdrop-blur-md shadow-sm transition-transform hover:scale-110 ${
                isFavorited
                  ? 'bg-rose-50 text-rose-600'
                  : 'bg-white/80 dark:bg-dark-card/80 text-ink-light hover:text-ink dark:hover:text-white'
              }`}
              aria-label={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>

            <button
              type="button"
              onClick={handleToggleCompare}
              className={`p-1.5 rounded-full backdrop-blur-md shadow-sm transition-transform hover:scale-110 ${
                isCompared
                  ? 'bg-forest text-white'
                  : 'bg-white/80 dark:bg-dark-card/80 text-ink-light hover:text-forest dark:hover:text-leaf'
              }`}
              aria-label="Compare Product"
              title="Compare Product"
            >
              <Scale className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Distance Badge on bottom right of image */}
          <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-medium px-2 py-0.5 rounded-pill flex items-center gap-1">
            <MapPin className="w-2.5 h-2.5 text-harvest" />
            <span>{formatDistance(product.sellerDistanceKm)}</span>
          </div>
        </div>

        {/* Brand & Season Category Tags */}
        <div className="flex items-center justify-between gap-1 text-[11px] mb-1">
          <span className="text-soil-light dark:text-amber-300 font-semibold truncate">
            {product.brand}
          </span>
          {product.season && product.season !== 'All Season' && (
            <span className="text-ink-light dark:text-dark-textMuted text-[10px] bg-mist dark:bg-dark-cardElevated px-1.5 py-0.2 rounded">
              {product.season}
            </span>
          )}
        </div>

        {/* Product Title */}
        <Link to={`/product/${product.id}`} className="block group-hover:text-forest dark:group-hover:text-leaf transition-colors">
          <h3 className="font-heading font-bold text-xs sm:text-sm text-ink dark:text-dark-text line-clamp-2 min-h-[38px] leading-snug">
            {product.name}
          </h3>
        </Link>

        {/* Ratings & Reviews */}
        <div className="mt-1.5 flex items-center justify-between">
          <Rating value={product.rating} count={product.reviewCount} size="sm" />
          <span className="text-[10px] text-ink-light dark:text-dark-textMuted truncate max-w-[100px]">
            {product.sellerVillage}
          </span>
        </div>

        {/* PPE Alert for Chemical Pesticides if present */}
        {product.ppeAdvisory && (
          <div className="mt-2 text-[10px] text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 p-1.5 rounded flex items-center gap-1">
            <ShieldAlert className="w-3 h-3 shrink-0 text-amber-600" />
            <span className="truncate">PPE Mask Required</span>
          </div>
        )}
      </div>

      {/* Pricing & CTA Block */}
      <div className="pt-3 mt-2 border-t border-mist/80 dark:border-dark-border/80">
        <div className="flex items-baseline justify-between mb-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base sm:text-lg font-heading font-extrabold text-forest dark:text-leaf tabular-nums">
              {formatINR(product.price)}
            </span>
            {product.mrp > product.price && (
              <span className="text-[11px] text-ink-light line-through tabular-nums">
                {formatINR(product.mrp)}
              </span>
            )}
          </div>
          <span className="text-[11px] text-ink-muted dark:text-dark-textMuted font-medium">
            /{product.unit}
          </span>
        </div>

        {/* Mandi Rate comparison callout */}
        {product.mandiRate && product.mandiRate > product.price && (
          <div className="text-[10px] font-semibold text-leaf dark:text-leaf-light flex items-center gap-1 mb-2 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">
            <TrendingDown className="w-3 h-3" />
            <span>Mandi: {formatINR(product.mandiRate)} (Save {formatINR(product.mandiRate - product.price)})</span>
          </div>
        )}

        <Button
          variant="primary"
          size="sm"
          className="w-full"
          leftIcon={<ShoppingCart className="w-3.5 h-3.5" />}
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </div>
    </Card>
  );
};
