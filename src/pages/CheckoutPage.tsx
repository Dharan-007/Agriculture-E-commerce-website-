import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { Address, DeliverySlot, PaymentMethod, Order, CartItem } from '../types';
import { formatINR } from '../lib/utils';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import {
  CheckCircle2,
  MapPin,
  Clock,
  CreditCard,
  QrCode,
  Truck,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

const ORDERS_STORAGE_KEY = 'krishikart_orders_v1';

export const CheckoutPage: React.FC = () => {
  const { items, getSubtotal, getDiscount, getMandiSavings, getDeliveryFee, getGstAmount, getGrandTotal, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Step 1: Address
  const [selectedAddressId, setSelectedAddressId] = useState<string>(user.savedAddresses[0]?.id || 'addr_1');

  // Step 2: Delivery Slot
  const [selectedSlot, setSelectedSlot] = useState<DeliverySlot>('Morning (7:00 AM - 11:00 AM)');

  // Step 3: Payment
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('UPI');
  const [upiId, setUpiId] = useState('farmer@okaxis');
  const [isProcessingOrder, setIsProcessingOrder] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const grandTotal = getGrandTotal();

  if (items.length === 0 && !completedOrder) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <h2 className="text-xl font-heading font-bold text-ink dark:text-dark-text">No Items to Checkout</h2>
        <Link to="/">
          <Button variant="primary">Browse Agriculture Catalog</Button>
        </Link>
      </div>
    );
  }

  // Order Confirmed Success Screen
  if (completedOrder) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4 text-center space-y-6 animate-slide-up">
        <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center mx-auto text-leaf">
          <CheckCircle2 className="w-12 h-12" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase font-bold tracking-wider text-harvest bg-harvest/20 px-3 py-1 rounded-pill">
            Order ID: {completedOrder.orderNumber}
          </span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink dark:text-dark-text">
            Order Confirmed & Placed!
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted dark:text-dark-textMuted max-w-md mx-auto leading-relaxed">
            Your direct farm order has been dispatched to the producer. You can track GPS movement from the farm gate in real-time.
          </p>
        </div>

        {/* Order Summary Card */}
        <Card className="p-6 text-left space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-mist dark:border-dark-border">
            <div>
              <span className="text-xs text-ink-light dark:text-dark-textMuted block">Delivery Address</span>
              <p className="text-xs font-semibold text-ink dark:text-dark-text">
                {completedOrder.address.street}, {completedOrder.address.villageOrCity} ({completedOrder.address.pincode})
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-ink-light dark:text-dark-textMuted block">Total Paid</span>
              <span className="font-heading font-bold text-base text-forest dark:text-leaf">
                {formatINR(completedOrder.total)}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase text-ink-muted dark:text-dark-textMuted">
              Items Ordered ({completedOrder.items.length})
            </span>
            {completedOrder.items.map((item: CartItem, idx: number) => (
              <div key={idx} className="flex justify-between text-xs py-1">
                <span className="text-ink dark:text-dark-text">
                  {item.quantity}x {item.product.name} ({item.selectedUnit || item.product.unit})
                </span>
                <span className="font-semibold text-ink dark:text-dark-text">
                  {formatINR(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex justify-center gap-3 pt-2">
          <Link to="/orders">
            <Button variant="primary" leftIcon={<Truck className="w-4 h-4" />}>
              Track Order Timeline
            </Button>
          </Link>
          <Link to="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    setIsProcessingOrder(true);
    setTimeout(() => {
      const orderId = `UK-${Math.floor(100000 + Math.random() * 900000)}`;
      const activeAddress = user.savedAddresses.find((a: Address) => a.id === selectedAddressId) || user.savedAddresses[0] || {
        id: 'addr_temp',
        fullName: user.name,
        phone: user.phone,
        street: 'Coconut Grove Farm, Anamalai Road',
        villageOrCity: user.village || 'Pollachi, Coimbatore',
        district: 'Coimbatore',
        state: 'Tamil Nadu',
        pincode: '642001',
      };

      const newOrder: Order = {
        id: `ord_${Date.now()}`,
        orderNumber: orderId,
        date: new Date().toISOString(),
        items: [...items],
        subtotal: getSubtotal(),
        discount: getDiscount(),
        mandiSavings: getMandiSavings(),
        gstAmount: getGstAmount(),
        deliveryFee: getDeliveryFee(),
        total: grandTotal,
        address: activeAddress,
        deliverySlot: selectedSlot as DeliverySlot,
        paymentMethod: selectedPaymentMethod,
        paymentStatus: selectedPaymentMethod === 'COD' ? 'COD' : 'Paid',
        status: 'Placed',
        trackingSteps: [
          { status: 'Placed', date: 'Today, 2:30 PM', completed: true, current: true, description: 'Order confirmed with South Indian farmer / FPO' },
          { status: 'Packed at Farm', date: 'Tomorrow, 9:00 AM', completed: false, current: false, description: 'Quality inspection & bagging at farm gate' },
          { status: 'Shipped', date: 'Tomorrow, 2:00 PM', completed: false, current: false, description: 'Dispatched via Uzhavan Direct Agri-Logistics' },
          { status: 'Out for Delivery', date: 'Day 3, 8:00 AM', completed: false, current: false, description: 'Direct delivery truck reaching farm gate' },
          { status: 'Delivered', date: 'Day 3, 11:30 AM', completed: false, current: false, description: 'Delivered directly without intermediaries' },
        ],
        estimatedDelivery: '2-3 Days from today',
        userRole: user.role,
        userId: user.id,
      };

      const existingOrders: Order[] = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '[]');
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([newOrder, ...existingOrders]));

      clearCart();
      setIsProcessingOrder(false);
      setCompletedOrder(newOrder);

      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#14532D', '#22A45D', '#F5A524', '#ffffff'],
        });
      } catch (err) {
        // Fallback
      }
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-20">
      <h1 className="font-heading font-extrabold text-2xl text-ink dark:text-dark-text">
        Secure Checkout
      </h1>

      {/* Stepper Header */}
      <div className="grid grid-cols-3 gap-2 border-b border-mist dark:border-dark-border pb-4">
        {[
          { step: 1, label: 'Delivery Address', icon: <MapPin className="w-4 h-4" /> },
          { step: 2, label: 'Delivery Slot', icon: <Clock className="w-4 h-4" /> },
          { step: 3, label: 'Payment', icon: <CreditCard className="w-4 h-4" /> },
        ].map((s) => (
          <button
            key={s.step}
            type="button"
            onClick={() => s.step < currentStep && setCurrentStep(s.step as any)}
            className={`flex items-center gap-2 p-2 rounded-xl text-xs font-heading font-bold transition-colors ${
              currentStep === s.step
                ? 'bg-forest text-white'
                : currentStep > s.step
                ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300'
                : 'bg-mist-light dark:bg-dark-cardElevated text-ink-light'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-black/20 flex items-center justify-center text-[10px]">
              {s.step}
            </span>
            <span className="hidden sm:inline">{s.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Step Content (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* STEP 1: Address Selection */}
          {currentStep === 1 && (
            <Card className="p-6 space-y-4 animate-fade-in">
              <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text">
                1. Select Delivery Destination / Farm Address
              </h3>

              <div className="space-y-3">
                {user.savedAddresses.map((addr: Address) => (
                  <label
                    key={addr.id}
                    className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedAddressId === addr.id
                        ? 'border-leaf bg-emerald-50/50 dark:bg-emerald-950/40 ring-1 ring-leaf'
                        : 'border-mist dark:border-dark-border hover:bg-mist-light'
                    }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      checked={selectedAddressId === addr.id}
                      onChange={() => setSelectedAddressId(addr.id)}
                      className="mt-1 text-forest focus:ring-leaf cursor-pointer"
                    />
                    <div className="text-xs space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-heading font-bold text-ink dark:text-dark-text">{addr.fullName}</span>
                        <span className="text-ink-muted">{addr.phone}</span>
                      </div>
                      <p className="text-ink-muted dark:text-dark-textMuted">
                        {addr.street}, {addr.villageOrCity}, {addr.district}, {addr.state} - {addr.pincode}
                      </p>
                    </div>
                  </label>
                ))}
              </div>

              <div className="flex justify-end pt-4">
                <Button
                  variant="harvest"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={() => setCurrentStep(2)}
                >
                  Proceed to Delivery Slot
                </Button>
              </div>
            </Card>
          )}

          {/* STEP 2: Delivery Slot */}
          {currentStep === 2 && (
            <Card className="p-6 space-y-4 animate-fade-in">
              <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text">
                2. Choose Delivery Slot & Timing
              </h3>

              <div className="space-y-3">
                {[
                  {
                    slot: 'Morning (7:00 AM - 11:00 AM)' as DeliverySlot,
                    desc: 'Early morning farm delivery before field hours',
                  },
                  {
                    slot: 'Evening (4:00 PM - 8:00 PM)' as DeliverySlot,
                    desc: 'Post-field work delivery',
                  },
                  {
                    slot: 'Express Farm Direct (Same Day, within 4 hrs)' as DeliverySlot,
                    desc: 'Express dispatch from nearby district godowns',
                  },
                ].map((s) => (
                  <label
                    key={s.slot}
                    className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedSlot === s.slot
                        ? 'border-leaf bg-emerald-50/50 dark:bg-emerald-950/40 ring-1 ring-leaf'
                        : 'border-mist dark:border-dark-border hover:bg-mist-light'
                    }`}
                  >
                    <input
                      type="radio"
                      name="slot"
                      checked={selectedSlot === s.slot}
                      onChange={() => setSelectedSlot(s.slot)}
                      className="mt-1 text-forest focus:ring-leaf cursor-pointer"
                    />
                    <div className="text-xs">
                      <span className="font-heading font-bold text-ink dark:text-dark-text block">{s.slot}</span>
                      <span className="text-ink-muted dark:text-dark-textMuted mt-0.5 block">{s.desc}</span>
                    </div>
                  </label>
                ))}
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" leftIcon={<ArrowLeft className="w-4 h-4" />} onClick={() => setCurrentStep(1)}>
                  Back to Address
                </Button>
                <Button variant="harvest" rightIcon={<ArrowRight className="w-4 h-4" />} onClick={() => setCurrentStep(3)}>
                  Proceed to Payment
                </Button>
              </div>
            </Card>
          )}

          {/* STEP 3: Payment Method */}
          {currentStep === 3 && (
            <Card className="p-6 space-y-5 animate-fade-in">
              <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text">
                3. Select Payment Method
              </h3>

              <div className="space-y-3">
                {/* UPI Option */}
                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer ${
                    selectedPaymentMethod === 'UPI' ? 'border-leaf bg-emerald-50/50 dark:bg-emerald-950/40' : 'border-mist'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={selectedPaymentMethod === 'UPI'}
                    onChange={() => setSelectedPaymentMethod('UPI')}
                    className="mt-1 text-forest focus:ring-leaf"
                  />
                  <div className="text-xs space-y-2 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-bold text-ink dark:text-dark-text">
                        Instant UPI (GPay, PhonePe, Paytm, BHIM)
                      </span>
                      <QrCode className="w-4 h-4 text-leaf" />
                    </div>
                    {selectedPaymentMethod === 'UPI' && (
                      <div className="pt-2 space-y-2">
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="Enter your UPI VPA (e.g. mobile@upi)"
                          className="w-full bg-white dark:bg-dark-card border border-mist-dark rounded-input p-2 text-xs focus:ring-2 focus:ring-leaf"
                        />
                        <p className="text-[11px] text-ink-light">A collect request will be sent to your UPI app.</p>
                      </div>
                    )}
                  </div>
                </label>

                {/* Kisan Credit Card */}
                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer ${
                    selectedPaymentMethod === 'KISAN_CREDIT_CARD' ? 'border-leaf bg-emerald-50/50 dark:bg-emerald-950/40' : 'border-mist'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={selectedPaymentMethod === 'KISAN_CREDIT_CARD'}
                    onChange={() => setSelectedPaymentMethod('KISAN_CREDIT_CARD')}
                    className="mt-1 text-forest focus:ring-leaf"
                  />
                  <div className="text-xs">
                    <span className="font-heading font-bold text-ink dark:text-dark-text block">
                      Kisan Credit Card (KCC) / RuPay Agri Card
                    </span>
                    <span className="text-ink-muted dark:text-dark-textMuted mt-0.5 block">
                      Subsidized 4% interest rate settlement via NABARD gateway
                    </span>
                  </div>
                </label>

                {/* COD */}
                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer ${
                    selectedPaymentMethod === 'COD' ? 'border-leaf bg-emerald-50/50 dark:bg-emerald-950/40' : 'border-mist'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={selectedPaymentMethod === 'COD'}
                    onChange={() => setSelectedPaymentMethod('COD')}
                    className="mt-1 text-forest focus:ring-leaf"
                  />
                  <div className="text-xs">
                    <span className="font-heading font-bold text-ink dark:text-dark-text block">
                      Cash on Delivery / Pay at Farm Gate
                    </span>
                    <span className="text-ink-muted dark:text-dark-textMuted mt-0.5 block">
                      Verify produce weight & quality before paying delivery partner
                    </span>
                  </div>
                </label>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" leftIcon={<ArrowLeft className="w-4 h-4" />} onClick={() => setCurrentStep(2)}>
                  Back
                </Button>
                <Button
                  variant="harvest"
                  size="lg"
                  isLoading={isProcessingOrder}
                  onClick={handlePlaceOrder}
                >
                  Confirm & Place Order ({formatINR(grandTotal)})
                </Button>
              </div>
            </Card>
          )}
        </div>

        {/* Mini Order Summary Sidebar (4 Cols) */}
        <div className="lg:col-span-4">
          <Card className="p-5 space-y-4">
            <h3 className="font-heading font-bold text-sm text-ink dark:text-dark-text pb-2 border-b border-mist dark:border-dark-border">
              Items in Order ({items.length})
            </h3>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {items.map((it: CartItem, idx: number) => (
                <div key={idx} className="flex justify-between text-xs py-1 border-b border-mist/40 dark:border-dark-border/40">
                  <div className="min-w-0 pr-2">
                    <p className="font-medium text-ink dark:text-dark-text truncate">{it.product.name}</p>
                    <p className="text-[11px] text-ink-light">Qty: {it.quantity} {it.selectedUnit || it.product.unit}</p>
                  </div>
                  <span className="font-bold text-ink dark:text-dark-text tabular-nums">
                    {formatINR(it.product.price * it.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-mist dark:border-dark-border flex justify-between items-baseline">
              <span className="text-xs font-bold text-ink dark:text-dark-text">Total Payable:</span>
              <span className="text-xl font-heading font-extrabold text-forest dark:text-leaf">
                {formatINR(grandTotal)}
              </span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
