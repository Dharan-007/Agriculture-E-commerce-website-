import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api, ProductFilterOptions } from '../services/api';
import { Product, CategorySlug } from '../types';
import { categories } from '../data/categories';
import { ProductCard } from '../features/catalog/ProductCard';
import { FilterSidebar } from '../features/catalog/FilterSidebar';
import { ProductCardSkeleton } from '../components/common/Skeleton';
import { Drawer } from '../components/common/Drawer';
import { Button } from '../components/common/Button';
import {
  LayoutGrid,
  List,
  SlidersHorizontal,
  ChevronRight,
  Home,
  X,
  RotateCcw,
} from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find((c) => c.id === slug) || categories[0];

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const [filters, setFilters] = useState<ProductFilterOptions>({
    category: category.id as CategorySlug,
    sortBy: 'popularity',
  });

  useEffect(() => {
    setFilters((prev: ProductFilterOptions) => ({ ...prev, category: (slug as CategorySlug) || 'crops-produce' }));
  }, [slug]);

  useEffect(() => {
    async function fetchCategoryProducts() {
      try {
        setIsLoading(true);
        const data = await api.getProducts(filters);
        setProducts(data);
      } catch (err) {
        console.error('Error fetching category products:', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchCategoryProducts();
  }, [filters]);

  const handleResetFilters = () => {
    setFilters({
      category: category.id as CategorySlug,
      listingMode: 'all',
      sortBy: 'featured',
    });
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-ink-light dark:text-dark-textMuted">
        <Link to="/" className="flex items-center gap-1 hover:text-forest dark:hover:text-leaf transition-colors">
          <Home className="w-3.5 h-3.5" /> Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-ink dark:text-dark-text font-semibold">{category.name}</span>
      </nav>

      {/* Category Header Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-forest-950 text-white p-6 sm:p-8 border border-forest-900 shadow-soft-md">
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-20 pointer-events-none">
          <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="text-xs uppercase font-bold tracking-wider text-harvest bg-harvest/20 px-2.5 py-0.5 rounded-pill inline-block">
            {category.itemCount}+ Items Listed
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
            {category.name}
          </h1>
          <p className="text-xs sm:text-sm text-forest-200 leading-relaxed">
            {category.description}
          </p>
        </div>

        {/* Subcategory Pills */}
        {category.subcategories && (
          <div className="relative z-10 flex flex-wrap gap-2 pt-4">
            <button
              onClick={() => setFilters({ ...filters, subcategory: undefined })}
              className={`text-xs px-3 py-1 rounded-pill font-medium transition-colors ${
                !filters.subcategory
                  ? 'bg-harvest text-ink font-bold shadow-sm'
                  : 'bg-forest-900/80 text-forest-200 hover:bg-forest-800'
              }`}
            >
              All {category.name}
            </button>
            {category.subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setFilters({ ...filters, subcategory: sub })}
                className={`text-xs px-3 py-1 rounded-pill font-medium transition-colors ${
                  filters.subcategory === sub
                    ? 'bg-harvest text-ink font-bold shadow-sm'
                    : 'bg-forest-900/80 text-forest-200 hover:bg-forest-800'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Content Layout: Sidebar + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Desktop Sidebar Filters */}
        <aside aria-label="Filters" className="hidden lg:block lg:col-span-1 sticky top-28">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            onReset={handleResetFilters}
            resultCount={products.length}
          />
        </aside>

        {/* Product Grid Area */}
        <main className="lg:col-span-3 space-y-4">
          
          {/* Controls Bar */}
          <div className="bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-card p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-soft-sm">
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden"
              leftIcon={<SlidersHorizontal className="w-4 h-4" />}
              onClick={() => setIsMobileFilterOpen(true)}
            >
              Filters ({products.length})
            </Button>

            <span className="text-xs font-semibold text-ink-muted dark:text-dark-textMuted hidden sm:inline">
              Showing <strong className="text-ink dark:text-dark-text">{products.length}</strong> products
            </span>

            {/* Sort Dropdown & Layout Toggles */}
            <div className="flex items-center gap-3 ml-auto">
              <div className="flex items-center gap-2">
                <span className="text-xs text-ink-light dark:text-dark-textMuted font-medium hidden sm:inline">Sort:</span>
                <select
                  value={filters.sortBy || 'featured'}
                  onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as any })}
                  className="bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border text-xs font-semibold text-ink dark:text-dark-text rounded-input px-3 py-1.5 focus:ring-2 focus:ring-leaf focus:outline-none"
                  aria-label="Sort products"
                >
                  <option value="featured">Featured / Best Match</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="distance">Nearest Distance (km)</option>
                  <option value="discount">Biggest Savings / Off</option>
                </select>
              </div>

              {/* Grid / List Layout Switcher */}
              <div className="flex items-center bg-mist-light dark:bg-dark-cardElevated p-0.5 rounded-lg border border-mist-dark dark:border-dark-border">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-white dark:bg-dark-card shadow-xs text-forest dark:text-leaf' : 'text-ink-light hover:text-ink'}`}
                  aria-label="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-white dark:bg-dark-card shadow-xs text-forest dark:text-leaf' : 'text-ink-light hover:text-ink'}`}
                  aria-label="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Chips */}
          {(filters.isOrganic || (filters.listingMode && filters.listingMode !== 'all') || (filters.season && filters.season !== 'all') || filters.subcategory || filters.maxPrice) && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-ink-light dark:text-dark-textMuted font-medium">Active Filters:</span>
              {filters.subcategory && (
                <span className="bg-forest-50 dark:bg-forest-950 text-forest dark:text-leaf text-xs px-2.5 py-0.5 rounded-pill border border-forest-200 flex items-center gap-1">
                  Subcategory: {filters.subcategory}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setFilters({ ...filters, subcategory: undefined })} />
                </span>
              )}
              {filters.isOrganic && (
                <span className="bg-green-100 text-green-900 text-xs px-2.5 py-0.5 rounded-pill border border-green-300 flex items-center gap-1">
                  Organic Only
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setFilters({ ...filters, isOrganic: undefined })} />
                </span>
              )}
              {filters.listingMode && filters.listingMode !== 'all' && (
                <span className="bg-amber-50 text-amber-900 text-xs px-2.5 py-0.5 rounded-pill border border-amber-300 flex items-center gap-1">
                  Mode: {filters.listingMode}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setFilters({ ...filters, listingMode: 'all' })} />
                </span>
              )}
              {filters.season && filters.season !== 'all' && (
                <span className="bg-mist text-ink text-xs px-2.5 py-0.5 rounded-pill border border-mist-dark flex items-center gap-1">
                  Season: {filters.season}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setFilters({ ...filters, season: 'all' })} />
                </span>
              )}
              {filters.maxPrice && (
                <span className="bg-mist text-ink text-xs px-2.5 py-0.5 rounded-pill border border-mist-dark flex items-center gap-1">
                  Max: ₹{filters.maxPrice}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setFilters({ ...filters, maxPrice: undefined })} />
                </span>
              )}
              <button
                onClick={handleResetFilters}
                className="text-xs text-red-600 hover:underline font-semibold ml-1"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Product Grid / List */}
          {isLoading ? (
            <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} viewMode={viewMode} />
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-card p-12 text-center space-y-4 shadow-soft-sm">
              <div className="w-16 h-16 rounded-full bg-mist-light dark:bg-dark-cardElevated flex items-center justify-center mx-auto text-ink-light">
                <SlidersHorizontal className="w-8 h-8" />
              </div>
              <div className="space-y-1 max-w-sm mx-auto">
                <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text">
                  No Matching Products Found
                </h3>
                <p className="text-xs text-ink-muted dark:text-dark-textMuted">
                  Try widening your price range, clearing the organic filter, or changing your seasonal selection.
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={handleResetFilters} leftIcon={<RotateCcw className="w-4 h-4" />}>
                Reset All Filters
              </Button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Drawer Filter */}
      <Drawer
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        title="Filter & Refine"
        position="right"
      >
        <FilterSidebar
          filters={filters}
          onChange={(newF) => {
            setFilters(newF);
          }}
          onReset={handleResetFilters}
          resultCount={products.length}
        />
        <div className="pt-4 mt-4 border-t border-mist dark:border-dark-border">
          <Button
            variant="harvest"
            className="w-full"
            onClick={() => setIsMobileFilterOpen(false)}
          >
            Apply Filters ({products.length} Results)
          </Button>
        </div>
      </Drawer>
    </div>
  );
};
