import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Order, OrderStatus } from '../types';
import { formatINR, formatDate } from '../lib/utils';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  ExternalLink,
} from 'lucide-react';

const mockSampleOrders: Order[] = [
  {
    id: 'ord_sample_1',
    orderNumber: 'KK-849201',
    date: '2026-03-16T14:30:00Z',
    items: [
      {
        product: {
          id: 'crop_01',
          name: 'MP Sharbati Premium Golden Wheat (गेहूं)',
          slug: 'mp-sharbati-wheat',
          category: 'crops-produce',
          subcategory: 'Grains & Cereals',
          brand: 'Sehore Kisan Samiti',
          description: 'GI Tagged Sehore Sharbati wheat grains',
          specifications: { 'Moisture': '11.5%', 'Grain Length': '8.2mm', 'Purity': '99%' },
          price: 3150,
          mrp: 3800,
          discountPercent: 17,
          unit: 'quintal',
          stock: 450,
          rating: 4.95,
          reviewCount: 142,
          images: ['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&auto=format&fit=crop&q=80'],
          sellerId: 'seller_farm_01',
          sellerName: 'Muthuvel Pandian (Delta Uzhavar FPO)',
          sellerVillage: 'Kumbakonam, Thanjavur',
          sellerState: 'Tamil Nadu',
          sellerDistanceKm: 16,
          sellerRating: 4.95,
          sellerVerified: true,
          listingModes: ['BUY'],
          isRentable: false,
          isBulkEligible: true,
          deliveryDays: 2,
          isOrganic: true,
          season: 'Kharif',
          tags: ['GI Tagged', 'Direct Farm Gate'],
          status: 'active',
          createdAt: '2026-03-01T10:00:00Z',
        },
        quantity: 2,
        selectedUnit: 'quintal (100kg)',
        mode: 'BUY',
      },
    ],
    subtotal: 6300,
    discount: 630,
    mandiSavings: 650,
    gstAmount: 280,
    deliveryFee: 0,
    total: 5670,
    address: {
      id: 'addr_1',
      fullName: 'Kavinesh Duraisamy',
      phone: '+91 98422 10984',
      street: 'Coconut Grove Farm, Anamalai Road',
      villageOrCity: 'Pollachi, Coimbatore',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      pincode: '642001',
    },
    deliverySlot: 'Morning (7:00 AM - 11:00 AM)',
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    status: 'Out for Delivery',
    trackingSteps: [
      { status: 'Placed', date: '16 Mar, 2:30 PM', completed: true, current: false, description: 'Order confirmed with Delta Uzhavar FPO' },
      { status: 'Packed at Farm', date: '17 Mar, 9:00 AM', completed: true, current: false, description: 'Quality inspection & bagging at Thanjavur farm gate' },
      { status: 'Shipped', date: '17 Mar, 2:00 PM', completed: true, current: false, description: 'Dispatched via Uzhavan Direct Agri-Logistics' },
      { status: 'Out for Delivery', date: '18 Mar, 8:00 AM', completed: false, current: true, description: 'Uzhavan Express delivery truck reaching Pollachi farm destination' },
      { status: 'Delivered', date: 'Expected 18 Mar, 11:30 AM', completed: false, current: false, description: 'Delivered at farm gate' },
    ],
    estimatedDelivery: '18 March 2026',
    userRole: 'customer',
    userId: 'user_cust_01',
  },
];

export const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>('ord_sample_1');

  useEffect(() => {
    const saved = localStorage.getItem('uzhavankart_orders_v1');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setOrders(parsed.length > 0 ? parsed : mockSampleOrders);
        if (parsed.length > 0) setExpandedOrderId(parsed[0].id);
      } catch {
        setOrders(mockSampleOrders);
      }
    } else {
      setOrders(mockSampleOrders);
    }
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedOrderId(expandedOrderId === id ? null : id);
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Delivered':
        return <Badge variant="organic">Delivered</Badge>;
      case 'Out for Delivery':
        return <Badge variant="harvest">Out for Delivery</Badge>;
      case 'Shipped':
        return <Badge variant="blue">Shipped</Badge>;
      case 'Packed at Farm':
        return <Badge variant="forest">Packed at Farm</Badge>;
      case 'Placed':
      default:
        return <Badge variant="neutral">Order Placed</Badge>;
    }
  };

  if (orders.length === 0) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <Package className="w-16 h-16 text-forest mx-auto" />
        <h2 className="text-xl font-heading font-bold text-ink dark:text-dark-text">No Orders Yet</h2>
        <p className="text-xs text-ink-muted dark:text-dark-textMuted">
          Direct farm orders you place will appear here with live tracking.
        </p>
        <Link to="/">
          <Button variant="primary">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <div>
        <h1 className="font-heading font-extrabold text-2xl text-ink dark:text-dark-text">
          My Direct Farm Orders & Tracking
        </h1>
        <p className="text-xs text-ink-muted dark:text-dark-textMuted mt-0.5">
          Live supply chain visibility from farmer harvest to doorstep delivery
        </p>
      </div>

      <div className="space-y-6">
        {orders.map((order) => {
          const isExpanded = expandedOrderId === order.id;

          return (
            <Card key={order.id} className="p-0 overflow-hidden shadow-soft-md">
              {/* Order Card Header */}
              <div
                className="p-5 sm:p-6 bg-mist-light/50 dark:bg-dark-cardElevated/40 border-b border-mist dark:border-dark-border cursor-pointer flex flex-wrap items-center justify-between gap-4"
                onClick={() => toggleExpand(order.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-forest text-white flex items-center justify-center font-bold">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-extrabold text-sm text-ink dark:text-dark-text">
                        {order.orderNumber}
                      </span>
                      {getStatusBadge(order.status)}
                    </div>
                    <p className="text-xs text-ink-muted dark:text-dark-textMuted mt-0.5">
                      Placed on {formatDate(order.date)} • {order.items.length} item(s)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-xs text-ink-light block">Total Amount</span>
                    <span className="font-heading font-extrabold text-base text-forest dark:text-leaf">
                      {formatINR(order.total)}
                    </span>
                  </div>
                  <button className="p-1.5 rounded-full hover:bg-mist dark:hover:bg-dark-card">
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-ink" /> : <ChevronDown className="w-5 h-5 text-ink" />}
                  </button>
                </div>
              </div>

              {/* Collapsible Order Details & Visual Tracking Timeline */}
              {isExpanded && (
                <div className="p-5 sm:p-6 space-y-8 animate-fade-in">
                  {/* Tracking Timeline Stepper */}
                  <div className="space-y-4">
                    <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-ink/70 dark:text-dark-textMuted flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-forest dark:text-leaf" /> Live Tracking Timeline
                    </h3>

                    <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-leaf/40">
                      {order.trackingSteps?.map((step, idx) => {
                        const isDone = step.completed;
                        const isCurrent = step.current;

                        return (
                          <div key={idx} className="relative flex items-start gap-4">
                            {/* Dot indicator */}
                            <div
                              className={`absolute -left-6 sm:-left-8 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-white ${
                                isDone
                                  ? 'bg-leaf'
                                  : isCurrent
                                  ? 'bg-harvest animate-pulse ring-4 ring-harvest/20'
                                  : 'bg-mist-dark dark:bg-gray-700'
                              }`}
                            >
                              {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </div>

                            <div className="space-y-0.5">
                              <div className="flex items-center gap-2">
                                <span className={`text-xs font-bold ${isCurrent ? 'text-harvest' : 'text-ink dark:text-dark-text'}`}>
                                  {step.status}
                                </span>
                                <span className="text-[11px] text-ink-light dark:text-dark-textMuted">({step.date})</span>
                              </div>
                              <p className="text-xs text-ink-muted dark:text-dark-textMuted">
                                {step.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Ordered Items Grid */}
                  <div className="space-y-3 pt-4 border-t border-mist dark:border-dark-border">
                    <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-ink/70 dark:text-dark-textMuted">
                      Purchased Items
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-mist-light dark:bg-dark-cardElevated border border-mist dark:border-dark-border">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-14 h-14 rounded-lg object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <h4 className="font-heading font-bold text-xs text-ink dark:text-dark-text truncate">
                              {item.product.name}
                            </h4>
                            <p className="text-[11px] text-ink-light dark:text-dark-textMuted">
                              Qty: {item.quantity} {item.selectedUnit || item.product.unit} • ₹{item.product.price}/{item.product.unit}
                            </p>
                            <Link
                              to={`/product/${item.product.id}`}
                              className="text-[11px] text-forest dark:text-leaf hover:underline font-semibold flex items-center gap-0.5 mt-0.5"
                            >
                              Buy Again <ExternalLink className="w-2.5 h-2.5" />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Details Footer */}
                  <div className="pt-4 border-t border-mist dark:border-dark-border flex flex-wrap justify-between gap-4 text-xs text-ink-muted dark:text-dark-textMuted">
                    <div>
                      <span className="font-bold text-ink dark:text-dark-text block">Delivery Address:</span>
                      <p>{order.address.fullName}, {order.address.street}, {order.address.villageOrCity} - {order.address.pincode}</p>
                    </div>
                    <div>
                      <span className="font-bold text-ink dark:text-dark-text block">Payment Info:</span>
                      <p>{order.paymentMethod} ({order.paymentStatus})</p>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};
