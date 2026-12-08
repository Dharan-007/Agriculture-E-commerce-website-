import { create } from 'zustand';
import { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  bounceCartIcon: boolean;
  couponCode: string;
  appliedDiscountPercent: number;
  couponError: string | null;
  
  // Actions
  addItem: (product: Product, quantity?: number, selectedUnit?: string, mode?: 'BUY' | 'RENT' | 'BULK', rentalDetails?: Partial<CartItem>) => void;
  removeItem: (productId: string, mode?: string) => void;
  updateQuantity: (productId: string, quantity: number, mode?: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  
  // Calculations
  getSubtotal: () => number;
  getDiscount: () => number;
  getMandiSavings: () => number;
  getDeliveryFee: () => number;
  getGstAmount: () => number;
  getGrandTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: JSON.parse(localStorage.getItem('krishikart_cart') || '[]'),
  bounceCartIcon: false,
  couponCode: '',
  appliedDiscountPercent: 0,
  couponError: null,

  addItem: (product, quantity = 1, selectedUnit, mode = 'BUY', rentalDetails = {}) => {
    set((state) => {
      const unit = selectedUnit || product.unit;
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === product.id && item.mode === mode && item.selectedUnit === unit
      );

      let updatedItems = [...state.items];
      if (existingIndex > -1 && mode === 'BUY') {
        updatedItems[existingIndex].quantity += quantity;
      } else {
        updatedItems.push({
          product,
          quantity,
          selectedUnit: unit,
          mode,
          ...rentalDetails,
        });
      }

      localStorage.setItem('krishikart_cart', JSON.stringify(updatedItems));
      return { items: updatedItems, bounceCartIcon: true };
    });

    // Reset bounce animation trigger
    setTimeout(() => {
      set({ bounceCartIcon: false });
    }, 600);
  },

  removeItem: (productId, mode) => {
    set((state) => {
      const updated = state.items.filter((item) => {
        if (mode) {
          return !(item.product.id === productId && item.mode === mode);
        }
        return item.product.id !== productId;
      });
      localStorage.setItem('krishikart_cart', JSON.stringify(updated));
      return { items: updated };
    });
  },

  updateQuantity: (productId, quantity, mode) => {
    if (quantity <= 0) {
      get().removeItem(productId, mode);
      return;
    }
    set((state) => {
      const updated = state.items.map((item) => {
        if (item.product.id === productId && (!mode || item.mode === mode)) {
          return { ...item, quantity };
        }
        return item;
      });
      localStorage.setItem('krishikart_cart', JSON.stringify(updated));
      return { items: updated };
    });
  },

  clearCart: () => {
    localStorage.removeItem('krishikart_cart');
    set({ items: [], couponCode: '', appliedDiscountPercent: 0, couponError: null });
  },

  applyCoupon: (code) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'KISAN10') {
      set({ couponCode: clean, appliedDiscountPercent: 10, couponError: null });
      return true;
    } else if (clean === 'FIRSTFARM') {
      set({ couponCode: clean, appliedDiscountPercent: 15, couponError: null });
      return true;
    } else if (clean === 'AGRI500') {
      set({ couponCode: clean, appliedDiscountPercent: 12, couponError: null });
      return true;
    } else {
      set({ couponError: 'Invalid promo code. Try KISAN10 or FIRSTFARM' });
      return false;
    }
  },

  removeCoupon: () => {
    set({ couponCode: '', appliedDiscountPercent: 0, couponError: null });
  },

  getSubtotal: () => {
    return get().items.reduce((sum, item) => {
      if (item.mode === 'RENT') {
        const days = item.rentalDays || 1;
        const baseRent = (item.product.rentPerDay || 0) * days;
        const operatorCharge = item.includeOperator ? (item.product.operatorChargePerDay || 500) * days : 0;
        const deposit = item.product.depositAmount || 0;
        return sum + (baseRent + operatorCharge + deposit) * item.quantity;
      }
      
      // Check bulk pricing tier
      let price = item.product.price;
      if (item.mode === 'BULK' && item.product.bulkTiers) {
        const tier = item.product.bulkTiers
          .slice()
          .reverse()
          .find((t) => item.quantity >= t.minQty);
        if (tier) {
          price = tier.unitPrice;
        }
      }

      return sum + price * item.quantity;
    }, 0);
  },

  getDiscount: () => {
    const subtotal = get().getSubtotal();
    const percent = get().appliedDiscountPercent;
    return Math.round((subtotal * percent) / 100);
  },

  getMandiSavings: () => {
    return get().items.reduce((sum, item) => {
      if (item.product.mandiRate && item.product.mandiRate > item.product.price) {
        return sum + (item.product.mandiRate - item.product.price) * item.quantity;
      }
      return sum;
    }, 0);
  },

  getDeliveryFee: () => {
    const subtotal = get().getSubtotal();
    if (subtotal === 0 || subtotal >= 999) return 0;
    return 70;
  },

  getGstAmount: () => {
    // 5% standard agriculture/GST estimate included in calculation
    const subtotal = get().getSubtotal();
    return Math.round(subtotal * 0.05);
  },

  getGrandTotal: () => {
    const subtotal = get().getSubtotal();
    const discount = get().getDiscount();
    const delivery = get().getDeliveryFee();
    return Math.max(0, subtotal - discount + delivery);
  },

  getItemCount: () => {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  },
}));
