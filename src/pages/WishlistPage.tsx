import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlistStore } from '../store/useWishlistStore';
import { ProductCard } from '../features/catalog/ProductCard';
import { Button } from '../components/common/Button';
import { Product } from '../types';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { items, clearWishlist } = useWishlistStore();

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <div className="w-20 h-20 rounded-full bg-rose-50 dark:bg-rose-950/60 flex items-center justify-center mx-auto text-rose-500">
          <Heart className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-heading font-bold text-ink dark:text-dark-text">Your Wishlist is Empty</h2>
        <p className="text-xs text-ink-muted dark:text-dark-textMuted">
          Click the heart icon on any crop, seed, or fertilizer to save it for later.
        </p>
        <Link to="/">
          <Button variant="primary" leftIcon={<ShoppingBag className="w-4 h-4" />}>
            Explore Products
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-extrabold text-2xl text-ink dark:text-dark-text flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            My Wishlist ({items.length})
          </h1>
          <p className="text-xs text-ink-muted dark:text-dark-textMuted mt-0.5">
            Saved direct farm produce & farm inputs
          </p>
        </div>

        <button
          onClick={clearWishlist}
          className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" /> Clear Wishlist
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
