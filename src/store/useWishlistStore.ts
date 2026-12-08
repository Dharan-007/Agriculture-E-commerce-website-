import { create } from 'zustand';
import { Product } from '../types';

interface WishlistState {
  items: Product[];
  toggleWishlist: (product: Product) => boolean; // returns true if added, false if removed
  isInWishlist: (productId: string) => boolean;
  removeItem: (productId: string) => void;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: JSON.parse(localStorage.getItem('krishikart_wishlist') || '[]'),

  toggleWishlist: (product: Product) => {
    const exists = get().items.some((item) => item.id === product.id);
    let updated: Product[];
    let added = false;

    if (exists) {
      updated = get().items.filter((item) => item.id !== product.id);
      added = false;
    } else {
      updated = [...get().items, product];
      added = true;
    }

    localStorage.setItem('krishikart_wishlist', JSON.stringify(updated));
    set({ items: updated });
    return added;
  },

  isInWishlist: (productId: string) => {
    return get().items.some((item) => item.id === productId);
  },

  removeItem: (productId: string) => {
    const updated = get().items.filter((item) => item.id !== productId);
    localStorage.setItem('krishikart_wishlist', JSON.stringify(updated));
    set({ items: updated });
  },

  clearWishlist: () => {
    localStorage.removeItem('krishikart_wishlist');
    set({ items: [] });
  },
}));
