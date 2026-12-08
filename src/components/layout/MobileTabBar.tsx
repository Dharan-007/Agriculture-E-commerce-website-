import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Layers, Heart, ShoppingCart, User } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useAuthStore } from '../../store/useAuthStore';

export const MobileTabBar: React.FC = () => {
  const { getItemCount } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { currentRole } = useAuthStore();
  const cartCount = getItemCount();

  const navItems = [
    { to: '/', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { to: '/category/crops-produce', label: 'Categories', icon: <Layers className="w-5 h-5" /> },
    {
      to: '/wishlist',
      label: 'Wishlist',
      icon: (
        <div className="relative">
          <Heart className="w-5 h-5" />
          {wishlistItems.length > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {wishlistItems.length}
            </span>
          )}
        </div>
      ),
    },
    {
      to: '/cart',
      label: 'Cart',
      icon: (
        <div className="relative">
          <ShoppingCart className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-forest text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
      ),
    },
    {
      to: currentRole === 'seller' ? '/seller' : currentRole === 'shopkeeper' ? '/shopkeeper' : currentRole === 'admin' ? '/admin' : '/profile',
      label: 'Account',
      icon: <User className="w-5 h-5" />,
    },
  ];

  return (
    <nav aria-label="Mobile Navigation" className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-dark-card/95 backdrop-blur-md border-t border-mist dark:border-dark-border py-1.5 px-2 safe-area-bottom">
      <div className="flex items-center justify-around">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center py-1 px-2 rounded-lg text-[10px] font-medium transition-colors ${
                isActive
                  ? 'text-forest dark:text-leaf font-bold'
                  : 'text-ink-light dark:text-dark-textMuted hover:text-ink dark:hover:text-dark-text'
              }`
            }
          >
            {item.icon}
            <span className="mt-1">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
