import React, { useState, useEffect } from 'react';
import { HeroCarousel } from '../features/home/HeroCarousel';
import { CategoryTiles } from '../features/home/CategoryTiles';
import { DealsSection } from '../features/home/DealsSection';
import { DirectFarmersStrip } from '../features/home/DirectFarmersStrip';
import { TrustBar } from '../features/home/TrustBar';
import { ProductCardSkeleton } from '../components/common/Skeleton';
import { api } from '../services/api';
import { Product } from '../types';

export const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        const all = await api.getProducts();
        setProducts(all);
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-12 sm:space-y-16 pb-12">
      {/* Hero Carousel with Seasonal Banners */}
      <HeroCarousel />

      {/* Trust Highlights Bar */}
      <TrustBar />

      {/* Agriculture Category Quick Navigation Tiles */}
      <CategoryTiles />

      {/* Deals of the Season with Live Countdown */}
      {isLoading ? (
        <div className="space-y-4">
          <div className="w-48 h-6 bg-mist-dark dark:bg-dark-cardElevated rounded skeleton-shimmer" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </div>
      ) : (
        <DealsSection products={products} />
      )}

      {/* Direct From Real Farmers Strip with Village Badges */}
      <DirectFarmersStrip />
    </div>
  );
};
