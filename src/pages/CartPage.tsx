import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useToastStore } from '../store/useToastStore';
import { formatINR } from '../lib/utils';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { CartItem } from '../types';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
  ArrowRight,
  Tag,
  Sprout,
  Calendar,
  ShoppingBag,
} from 'lucide-react';

export const CartPage: React.FC = () => {
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    couponCode,
    appliedDiscountPercent,
    couponError,
    applyCoupon,
    removeCoupon,
    getSubtotal,
    getDiscount,
    getMandiSavings,
    getDeliveryFee,
    getGstAmount,
    getGrandTotal,
    getItemCount,
  } = useCartStore();

  const [couponInput, setCouponInput] = useState('');
  const { addToast } = useToastStore();
  const navigate = useNavigate();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput.trim());
    if (success) {
      addToast({
        type: 'success',
        title: 'Coupon Applied!',
        message: `${couponInput.toUpperCase()} discount applied to your order.`,
      });
      setCouponInput('');
    } else {
      addToast({
        type: 'error',
        title: 'Invalid Coupon',
        message: 'Try promo code KISAN10 or FIRSTFARM',
      });
    }
  };

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const mandiSavings = getMandiSavings();
  const deliveryFee = getDeliveryFee();
  const grandTotal = getGrandTotal();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center space-y-6">
        <div className="w-24 h-24 rounded-full bg-forest-50 dark:bg-forest-950 flex items-center justify-center mx-auto text-forest dark:text-leaf">
          <ShoppingCart className="w-12 h-12" />
        </div>
        <div className="space-y-2">
          <h1 className="font-heading font-extrabold text-2xl text-ink dark:text-dark-text">
            Your Cart is Empty
          </h1>
          <p className="text-xs text-ink-muted dark:text-dark-textMuted max-w-md mx-auto">
            You haven't added any direct farm crops, foundation seeds, or organic bio-inputs yet.
          </p>
        </div>
        <div className="flex justify-center gap-3">
          <Link to="/category/crops-produce">
            <Button variant="primary" leftIcon={<ShoppingBag className="w-4 h-4" />}>
              Explore Direct Crops
            </Button>
          </Link>
          <Link to="/category/seeds-saplings">
            <Button variant="outline" leftIcon={<Sprout className="w-4 h-4" />}>
              Explore Seeds & Inputs
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-extrabold text-2xl text-ink dark:text-dark-text">
            Shopping Cart ({getItemCount()} Items)
          </h1>
          <p className="text-xs text-ink-muted dark:text-dark-textMuted mt-0.5">
            100% direct farmer goods • Verified farm gate packaging
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" /> Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Cart Line Items (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {items.map((item: CartItem, index: number) => {
            const isRental = item.mode === 'RENT';
            const unitPrice = item.product.price;
            const lineTotal = isRental
              ? ((item.product.rentPerDay || 0) * (item.rentalDays || 1) + (item.includeOperator ? 500 * (item.rentalDays || 1) : 0) + (item.product.depositAmount || 0)) * item.quantity
              : unitPrice * item.quantity;

            return (
              <Card key={`${item.product.id}_${item.mode}_${index}`} className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0 border border-mist dark:border-dark-border"
                  />
                  <div className="min-w-0 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-soil dark:text-harvest">
                      {isRental ? '🚜 Equipment Rental' : item.product.brand}
                    </span>
                    <Link to={`/product/${item.product.id}`}>
                      <h3 className="font-heading font-bold text-sm text-ink dark:text-dark-text truncate hover:text-forest dark:hover:text-leaf">
                        {item.product.name}
                      </h3>
                    </Link>

                    {isRental ? (
                      <div className="text-[11px] text-ink-muted dark:text-dark-textMuted space-y-0.5">
                        <p className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-harvest" /> {item.rentalDays} Days ({item.rentalStartDate} to {item.rentalEndDate})
                        </p>
                        {item.includeOperator && <p className="text-leaf font-semibold">✓ Operator Included (+₹500/day)</p>}
                      </div>
                    ) : (
                      <p className="text-xs text-ink-muted dark:text-dark-textMuted">
                        Unit: <strong>{item.selectedUnit || item.product.unit}</strong> • Farmer: {item.product.sellerName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Quantity & Line Total */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-mist dark:border-dark-border">
                  {!isRental && (
                    <div className="flex items-center bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-pill p-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.mode)}
                        className="p-1 rounded-full hover:bg-white dark:hover:bg-dark-card text-ink"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold tabular-nums text-ink dark:text-dark-text">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.mode)}
                        className="p-1 rounded-full hover:bg-white dark:hover:bg-dark-card text-ink"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <div className="text-right">
                    <span className="font-heading font-extrabold text-base text-forest dark:text-leaf tabular-nums block">
                      {formatINR(lineTotal)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.product.id, item.mode)}
                      className="text-xs text-red-500 hover:text-red-700 font-medium inline-block mt-0.5"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Price Breakdown Sidebar (4 Cols) */}
        <div className="lg:col-span-4 space-y-4 sticky top-28">
          
          {/* Promo Code Box */}
          <Card className="p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink/70 dark:text-dark-textMuted">
              <Tag className="w-4 h-4 text-harvest" />
              <span>Apply Kisan Promo Code</span>
            </div>

            {couponCode ? (
              <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 p-2.5 rounded-xl text-xs">
                <span className="font-bold text-leaf">{couponCode} ({appliedDiscountPercent}% Applied)</span>
                <button onClick={removeCoupon} className="text-red-500 hover:underline text-xs">
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="e.g. KISAN10, FIRSTFARM"
                  className="flex-1 bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input px-3 py-2 text-xs focus:ring-2 focus:ring-leaf focus:outline-none uppercase"
                />
                <Button variant="secondary" size="sm" type="submit">
                  Apply
                </Button>
              </form>
            )}
            {couponError && <p className="text-xs text-red-500">{couponError}</p>}
          </Card>

          {/* Bill Summary Card */}
          <Card className="p-5 space-y-4">
            <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text pb-2 border-b border-mist dark:border-dark-border">
              Order Summary
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-ink-muted dark:text-dark-textMuted">
                <span>Cart Subtotal</span>
                <span className="font-semibold text-ink dark:text-dark-text tabular-nums">{formatINR(subtotal)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-leaf font-semibold">
                  <span>Promo Discount ({appliedDiscountPercent}%)</span>
                  <span className="tabular-nums">- {formatINR(discount)}</span>
                </div>
              )}

              {mandiSavings > 0 && (
                <div className="flex justify-between text-emerald-700 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/40 p-2 rounded-lg">
                  <span>Mandi Benchmark Savings</span>
                  <span className="tabular-nums">{formatINR(mandiSavings)}</span>
                </div>
              )}

              <div className="flex justify-between text-ink-muted dark:text-dark-textMuted">
                <span>GST & Agriculture Cess</span>
                <span className="font-semibold text-ink dark:text-dark-text tabular-nums">Included in Price</span>
              </div>

              <div className="flex justify-between text-ink-muted dark:text-dark-textMuted">
                <span>Farm Gate Delivery</span>
                <span className="font-semibold tabular-nums">
                  {deliveryFee === 0 ? <span className="text-leaf font-bold">FREE (Above ₹999)</span> : formatINR(deliveryFee)}
                </span>
              </div>

              <div className="pt-3 border-t border-mist dark:border-dark-border flex justify-between items-baseline">
                <div>
                  <span className="font-heading font-extrabold text-base text-ink dark:text-dark-text block">
                    Grand Total
                  </span>
                  <span className="text-[11px] text-ink-light dark:text-dark-textMuted">
                    (Inclusive of all taxes)
                  </span>
                </div>
                <span className="text-2xl font-heading font-extrabold text-forest dark:text-leaf tabular-nums">
                  {formatINR(grandTotal)}
                </span>
              </div>
            </div>

            <Button
              variant="harvest"
              size="lg"
              className="w-full"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout ({formatINR(grandTotal)})
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
