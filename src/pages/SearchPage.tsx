import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { Product } from '../types';
import { ProductCard } from '../features/catalog/ProductCard';
import { ProductCardSkeleton } from '../components/common/Skeleton';
import { Search, Sparkles, Home, ChevronRight } from 'lucide-react';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [searchInput, setSearchInput] = useState(query);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const popularKeywords = [
    'Advanta PAC 751',
    'Syngenta NK 6240',
    'Tata Dhaanya Paddy',
    'Rasi 659 Cotton',
    'Mahyco Radhika',
    'Zeo-100 Zeolite',
    'SPIC Neem Urea',
    'FACTAMFOS 20:20',
    'IFFCO Nano Urea',
    'Coromandel Gromor',
    'Ponni Paddy',
    'Erode Turmeric',
  ];

  useEffect(() => {
    setSearchInput(query);
  }, [query]);

  useEffect(() => {
    async function executeSearch() {
      try {
        setIsLoading(true);
        const data = await api.getProducts({ searchQuery: query });
        setProducts(data);
      } catch (err) {
        console.error('Error searching products:', err);
      } finally {
        setIsLoading(false);
      }
    }
    executeSearch();
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchParams({ q: searchInput.trim() });
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-ink-light dark:text-dark-textMuted">
        <Link to="/" className="flex items-center gap-1 hover:text-forest dark:hover:text-leaf transition-colors">
          <Home className="w-3.5 h-3.5" /> Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-ink dark:text-dark-text font-semibold">Search Results</span>
      </nav>

      {/* Search Bar Block */}
      <div className="bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-2xl p-6 sm:p-8 shadow-soft-sm space-y-4">
        <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-ink dark:text-dark-text">
          Search Agriculture Catalog
        </h1>

        <form onSubmit={handleSearchSubmit} className="relative max-w-2xl">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 absolute left-4 text-ink-light dark:text-dark-textMuted pointer-events-none" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by crop, brand name, fertilizer grade, equipment, or village..."
              className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-pill py-3 pl-12 pr-28 text-sm text-ink dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-leaf focus:bg-white dark:focus:bg-dark-card transition-all"
            />
            <button
              type="submit"
              className="absolute right-2 bg-forest hover:bg-forest-800 text-white text-xs font-semibold px-4 py-2 rounded-pill shadow-sm transition-colors"
            >
              Search
            </button>
          </div>
        </form>

        {/* Popular Search Suggestions */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs text-ink-light dark:text-dark-textMuted flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-harvest" /> Popular:
          </span>
          {popularKeywords.map((kw) => (
            <button
              key={kw}
              type="button"
              onClick={() => {
                setSearchInput(kw);
                setSearchParams({ q: kw });
              }}
              className="text-xs bg-mist-light dark:bg-dark-cardElevated hover:bg-forest-50 dark:hover:bg-forest-950 border border-mist-dark dark:border-dark-border px-2.5 py-1 rounded-pill text-ink dark:text-dark-text transition-colors"
            >
              {kw}
            </button>
          ))}
        </div>
      </div>

      {/* Result Status */}
      <div className="flex items-center justify-between">
        <h2 className="text-base sm:text-lg font-heading font-bold text-ink dark:text-dark-text">
          {query ? (
            <>
              Results for <span className="text-forest dark:text-leaf">"{query}"</span> ({products.length})
            </>
          ) : (
            'All Products'
          )}
        </h2>
      </div>

      {/* Product Results Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-card p-12 text-center space-y-4 shadow-soft-sm">
          <div className="w-16 h-16 rounded-full bg-mist-light dark:bg-dark-cardElevated flex items-center justify-center mx-auto text-ink-light">
            <Search className="w-8 h-8" />
          </div>
          <div className="space-y-1 max-w-sm mx-auto">
            <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text">
              No results found for "{query}"
            </h3>
            <p className="text-xs text-ink-muted dark:text-dark-textMuted">
              Check spelling or try popular keywords like "Tractor", "Urea", "Wheat", or "Drone".
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
