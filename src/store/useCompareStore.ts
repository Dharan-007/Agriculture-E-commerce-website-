import { create } from 'zustand';
import { Product } from '../types';

interface CompareState {
  items: Product[];
  isOpen: boolean;
  addProduct: (product: Product) => boolean;
  removeProduct: (productId: string) => void;
  clearCompare: () => void;
  setIsOpen: (isOpen: boolean) => void;
  isInCompare: (productId: string) => boolean;
}

export const useCompareStore = create<CompareState>((set, get) => ({
  items: [],
  isOpen: false,

  addProduct: (product: Product) => {
    const items = get().items;
    if (items.some((p) => p.id === product.id)) {
      return false; // already added
    }
    if (items.length >= 3) {
      return false; // max 3 items
    }
    set({ items: [...items, product] });
    return true;
  },

  removeProduct: (productId: string) => {
    set((state) => ({ items: state.items.filter((p) => p.id !== productId) }));
  },

  clearCompare: () => {
    set({ items: [], isOpen: false });
  },

  setIsOpen: (isOpen: boolean) => {
    set({ isOpen });
  },

  isInCompare: (productId: string) => {
    return get().items.some((p) => p.id === productId);
  },
}));
