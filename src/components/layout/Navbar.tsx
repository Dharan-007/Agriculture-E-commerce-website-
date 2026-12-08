import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useCompareStore } from '../../store/useCompareStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useLangStore } from '../../store/useLangStore';
import { VoiceSearchModal } from '../voice/VoiceSearchModal';
import { CropCalculatorModal } from '../calculator/CropCalculatorModal';
import { UserAvatar } from '../common/UserAvatar';
import {
  Search,
  Mic,
  ShoppingCart,
  Heart,
  Scale,
  Calculator,
  User,
  ChevronDown,
  Menu,
  X,
  Sprout,
  Layers,
  ShieldCheck,
  Store,
  FileText,
} from 'lucide-react';
import { categories } from '../../data/categories';

export const Navbar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigate = useNavigate();

  const { getItemCount, bounceCartIcon } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { items: compareItems, setIsOpen: setCompareOpen } = useCompareStore();
  const { currentRole, user } = useAuthStore();
  const { t } = useLangStore();

  const cartCount = getItemCount();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-dark-card/95 backdrop-blur-md border-b border-mist dark:border-dark-border transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-3 sm:gap-6">
            
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-leaf rounded-md shrink-0"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-forest to-leaf flex items-center justify-center shadow-soft-sm group-hover:scale-105 transition-transform duration-200">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-xl sm:text-2xl text-forest-900 dark:text-forest-100 tracking-tight flex items-center">
                  Uzhavan<span className="text-leaf">Kart</span>
                  <span className="ml-1.5 text-[9px] font-bold bg-harvest/20 text-soil dark:text-harvest px-1.5 py-0.2 rounded-pill uppercase tracking-wider hidden md:inline">
                    South India Direct
                  </span>
                </span>
                <span className="text-[10px] text-soil dark:text-dark-textMuted font-medium tracking-tight -mt-1 hidden sm:block">
                  {t('noMiddlemen')}
                </span>
              </div>
            </Link>

            {/* Category Dropdown (Desktop) */}
            <div className="relative hidden lg:block">
              <button
                type="button"
                onClick={() => setIsCategoryMenuOpen(!isCategoryMenuOpen)}
                onBlur={() => setTimeout(() => setIsCategoryMenuOpen(false), 200)}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-ink dark:text-dark-text hover:text-forest dark:hover:text-leaf rounded-md hover:bg-mist-light dark:hover:bg-dark-cardElevated transition-colors"
                aria-expanded={isCategoryMenuOpen}
              >
                <Layers className="w-4 h-4 text-leaf" />
                <span>Categories</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isCategoryMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isCategoryMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-card shadow-soft-xl py-2 z-50 animate-slide-down">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-light dark:text-dark-textMuted border-b border-mist dark:border-dark-border">
                    South India Agricultural Categories
                  </div>
                  <div className="max-h-80 overflow-y-auto py-1">
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/category/${cat.id}`}
                        onClick={() => setIsCategoryMenuOpen(false)}
                        className="flex items-center justify-between px-3.5 py-2 text-xs text-ink dark:text-dark-text hover:bg-mist-light dark:hover:bg-dark-cardElevated hover:text-forest dark:hover:text-leaf transition-colors"
                      >
                        <span className="font-medium">{cat.name}</span>
                        <span className="text-[10px] text-ink-light dark:text-dark-textMuted bg-mist dark:bg-dark-card rounded-pill px-1.5 py-0.5">
                          {cat.itemCount}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Central Search Bar */}
            <form onSubmit={handleSearchSubmit} className="flex-1 max-w-xl relative">
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-ink-light dark:text-dark-textMuted pointer-events-none">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="w-full bg-mist-light/70 dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-pill py-2 sm:py-2.5 pl-10 pr-20 text-xs sm:text-sm text-ink dark:text-dark-text placeholder:text-ink-light dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-leaf focus:bg-white dark:focus:bg-dark-card transition-all"
                />
                <button
                  type="button"
                  onClick={() => setIsVoiceOpen(true)}
                  className="absolute right-2 p-1.5 rounded-full text-forest-700 dark:text-leaf hover:bg-forest-50 dark:hover:bg-forest-950 transition-colors focus:outline-none"
                  aria-label="Voice Search"
                  title="Voice Search (Tamil / English / Hindi)"
                >
                  <Mic className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Right Action Icons (Desktop) */}
            <div className="hidden md:flex items-center gap-1.5 lg:gap-3">
              {/* Crop Calculator */}
              <button
                type="button"
                onClick={() => setIsCalculatorOpen(true)}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-ink dark:text-dark-text hover:text-forest dark:hover:text-leaf rounded-pill hover:bg-mist-light dark:hover:bg-dark-cardElevated border border-transparent hover:border-mist-dark dark:hover:border-dark-border transition-colors"
                title="Crop Seed & Fertilizer Calculator"
              >
                <Calculator className="w-4 h-4 text-forest dark:text-leaf" />
                <span className="hidden xl:inline">Calculator</span>
              </button>

              {/* Compare Tray Trigger */}
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="relative p-2 rounded-full text-ink dark:text-dark-text hover:bg-mist-light dark:hover:bg-dark-cardElevated transition-colors"
                aria-label="Compare Products"
                title="Compare Products"
              >
                <Scale className="w-5 h-5 text-ink dark:text-dark-text" />
                {compareItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-forest text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {compareItems.length}
                  </span>
                )}
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-2 rounded-full text-ink dark:text-dark-text hover:bg-mist-light dark:hover:bg-dark-cardElevated transition-colors"
                aria-label="Wishlist"
                title="My Wishlist"
              >
                <Heart className="w-5 h-5 text-ink dark:text-dark-text" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              {/* Cart with Bounce animation */}
              <Link
                to="/cart"
                className="relative flex items-center gap-2 bg-forest-50 dark:bg-forest-950/80 border border-forest-200 dark:border-forest-800 text-forest dark:text-forest-200 hover:bg-forest-100 dark:hover:bg-forest-900 px-3.5 py-2 rounded-pill transition-all"
                aria-label="Shopping Cart"
              >
                <ShoppingCart className={`w-4 h-4 ${bounceCartIcon ? 'animate-bounce-short text-harvest' : ''}`} />
                <span className="text-xs font-bold tabular-nums">
                  Cart ({cartCount})
                </span>
              </Link>

              {/* User Profile / Dashboard dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  onBlur={() => setTimeout(() => setIsUserMenuOpen(false), 200)}
                  className="flex items-center gap-2 p-1 pl-1.5 bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-pill hover:border-leaf/50 transition-colors"
                  aria-label="User Account"
                >
                  <UserAvatar name={user.name} role={currentRole} size="sm" />
                  <span className="text-xs font-semibold text-ink dark:text-dark-text max-w-[90px] truncate hidden xl:inline">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-ink-light" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-card shadow-soft-xl py-2 z-50 animate-slide-down">
                    <div className="px-4 py-2 border-b border-mist dark:border-dark-border">
                      <p className="text-xs font-bold text-ink dark:text-dark-text truncate">{user.name}</p>
                      <p className="text-[11px] text-leaf font-semibold uppercase tracking-wider mt-0.5">
                        Role: {currentRole}
                      </p>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/profile"
                        className="flex items-center gap-2 px-4 py-2 text-xs text-ink dark:text-dark-text hover:bg-mist-light dark:hover:bg-dark-cardElevated"
                      >
                        <User className="w-3.5 h-3.5 text-forest" /> Profile & Addresses
                      </Link>
                      <Link
                        to="/orders"
                        className="flex items-center gap-2 px-4 py-2 text-xs text-ink dark:text-dark-text hover:bg-mist-light dark:hover:bg-dark-cardElevated"
                      >
                        <FileText className="w-3.5 h-3.5 text-forest" /> My Orders & Tracking
                      </Link>
                      <Link
                        to="/wishlist"
                        className="flex items-center gap-2 px-4 py-2 text-xs text-ink dark:text-dark-text hover:bg-mist-light dark:hover:bg-dark-cardElevated"
                      >
                        <Heart className="w-3.5 h-3.5 text-forest" /> Saved Wishlist
                      </Link>

                      {/* Dedicated role dashboards */}
                      {currentRole === 'seller' && (
                        <Link
                          to="/seller"
                          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-forest dark:text-leaf hover:bg-forest-50 dark:hover:bg-forest-950"
                        >
                          <Store className="w-3.5 h-3.5" /> Farmer Seller Dashboard
                        </Link>
                      )}
                      {currentRole === 'shopkeeper' && (
                        <Link
                          to="/shopkeeper"
                          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-forest dark:text-leaf hover:bg-forest-50 dark:hover:bg-forest-950"
                        >
                          <Store className="w-3.5 h-3.5" /> Shopkeeper B2B Dashboard
                        </Link>
                      )}
                      {currentRole === 'admin' && (
                        <Link
                          to="/admin"
                          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-forest dark:text-leaf hover:bg-forest-50 dark:hover:bg-forest-950"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" /> Admin Portal & Approvals
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 md:hidden">
              <Link
                to="/cart"
                className="relative p-2 text-forest dark:text-leaf"
                aria-label="Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-forest text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md text-ink dark:text-dark-text hover:bg-mist-light dark:hover:bg-dark-cardElevated"
                aria-label="Open mobile navigation"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-mist dark:border-dark-border bg-white dark:bg-dark-card px-4 py-4 space-y-4 animate-slide-down">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setIsCalculatorOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 p-2.5 rounded-card bg-forest-50 dark:bg-forest-950/60 text-xs font-semibold text-forest dark:text-leaf"
              >
                <Calculator className="w-4 h-4" /> Uzhavan Calculator
              </button>
              <button
                onClick={() => {
                  setCompareOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 p-2.5 rounded-card bg-amber-50 dark:bg-amber-950/60 text-xs font-semibold text-amber-800 dark:text-amber-300"
              >
                <Scale className="w-4 h-4" /> Compare ({compareItems.length})
              </button>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-ink-light px-2 py-1">
                Navigation
              </div>
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-sm font-medium text-ink dark:text-dark-text hover:bg-mist-light dark:hover:bg-dark-cardElevated"
              >
                Home (முகப்பு)
              </Link>
              <Link
                to="/wishlist"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-sm font-medium text-ink dark:text-dark-text hover:bg-mist-light dark:hover:bg-dark-cardElevated"
              >
                My Wishlist (விருப்பப் பட்டியல்)
              </Link>
              <Link
                to="/orders"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-sm font-medium text-ink dark:text-dark-text hover:bg-mist-light dark:hover:bg-dark-cardElevated"
              >
                My Orders & Tracking (ஆர்டர் கண்காணிப்பு)
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-sm font-medium text-ink dark:text-dark-text hover:bg-mist-light dark:hover:bg-dark-cardElevated"
              >
                Why No Middlemen? (உழவர் சந்தை நேரடி பயன்கள்)
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Voice Search Modal */}
      <VoiceSearchModal isOpen={isVoiceOpen} onClose={() => setIsVoiceOpen(false)} />

      {/* Crop Calculator Modal */}
      <CropCalculatorModal isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
    </>
  );
};
