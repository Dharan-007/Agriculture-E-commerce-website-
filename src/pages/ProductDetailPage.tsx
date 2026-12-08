import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Product, Review } from '../types';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { useCompareStore } from '../store/useCompareStore';
import { useToastStore } from '../store/useToastStore';
import { useAuthStore } from '../store/useAuthStore';
import { formatINR, formatDistance, formatDate } from '../lib/utils';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { Rating } from '../components/common/Rating';
import { Modal } from '../components/common/Modal';
import { Skeleton } from '../components/common/Skeleton';
import {
  Heart,
  ShoppingCart,
  Scale,
  ShieldCheck,
  Truck,
  MapPin,
  TrendingDown,
  Calendar,
  UserCheck,
  Leaf,
  ShieldAlert,
  MessageCircle,
  Sparkles,
  ChevronRight,
  Home,
  Star,
  CheckCircle2,
  Plus,
  Minus,
} from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedUnit, setSelectedUnit] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  // Rental states
  const [rentalStartDate, setRentalStartDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [rentalEndDate, setRentalEndDate] = useState<string>(
    new Date(Date.now() + 86400000 * 4).toISOString().split('T')[0]
  );
  const [includeOperator, setIncludeOperator] = useState(true);

  // Chat & Review Modals
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: string; text: string; time: string }>>([
    { sender: 'seller', text: 'Namaste! I am the producer of this crop. How can I help your farm today?', time: 'Just now' },
  ]);

  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [userRating, setUserRating] = useState(5);
  const [userReviewComment, setUserReviewComment] = useState('');

  const { addItem } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { addProduct: addToCompare, isInCompare, removeProduct: removeFromCompare } = useCompareStore();
  const { addToast } = useToastStore();
  const { user } = useAuthStore();

  useEffect(() => {
    async function loadProduct() {
      if (!id) return;
      try {
        setIsLoading(true);
        const [prod, revs] = await Promise.all([
          api.getProductById(id),
          api.getReviews(id),
        ]);
        if (prod) {
          setProduct(prod);
          setSelectedUnit(prod.availableUnits?.[0] || prod.unit);
          setReviews(revs);
        }
      } catch (err) {
        console.error('Error fetching product:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <Skeleton className="w-1/3 h-5 rounded-md" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Skeleton className="w-full aspect-square rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="w-1/4 h-6 rounded-pill" />
            <Skeleton className="w-3/4 h-8 rounded-lg" />
            <Skeleton className="w-1/2 h-10 rounded-lg" />
            <Skeleton className="w-full h-32 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-xl font-heading font-bold text-ink dark:text-dark-text">Product Not Found</h2>
        <Link to="/">
          <Button variant="primary">Return to Marketplace</Button>
        </Link>
      </div>
    );
  }

  // Calculate rental duration
  const startD = new Date(rentalStartDate).getTime();
  const endD = new Date(rentalEndDate).getTime();
  const rentalDays = Math.max(1, Math.ceil((endD - startD) / (1000 * 60 * 60 * 24)));
  const baseRentTotal = (product.rentPerDay || 0) * rentalDays;
  const operatorFee = includeOperator ? (product.operatorChargePerDay || 500) * rentalDays : 0;
  const totalRentalAmount = baseRentTotal + operatorFee + (product.depositAmount || 0);

  const isFavorited = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  const handleAddToCart = (mode: 'BUY' | 'RENT' | 'BULK' = 'BUY') => {
    if (mode === 'RENT') {
      addItem(product, quantity, selectedUnit, 'RENT', {
        rentalStartDate,
        rentalEndDate,
        rentalDays,
        includeOperator,
      });
      addToast({
        type: 'success',
        title: 'Machinery Rental Added!',
        message: `${product.name} booked for ${rentalDays} days.`,
      });
    } else {
      addItem(product, quantity, selectedUnit, mode);
      addToast({
        type: 'success',
        title: 'Added to Cart!',
        message: `${quantity} ${selectedUnit} of ${product.name} added to your cart.`,
      });
    }
  };

  const handleBuyNow = (mode: 'BUY' | 'RENT' = 'BUY') => {
    handleAddToCart(mode);
    navigate('/checkout');
  };

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    const userMsg = { sender: 'user', text: chatMessage.trim(), time: 'Just now' };
    setChatHistory((prev) => [...prev, userMsg]);
    setChatMessage('');

    setTimeout(() => {
      setChatHistory((prev) => [
        ...prev,
        {
          sender: 'seller',
          text: `Ji bilkul! We have fresh stock ready at ${product.sellerVillage}. We can dispatch within 24 hours of confirmation.`,
          time: 'Just now',
        },
      ]);
    }, 1200);
  };

  const handleAddReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userReviewComment.trim()) return;

    const newRev = await api.addReview({
      productId: product.id,
      author: user.name,
      authorVillage: user.village || 'Pollachi, Coimbatore, TN',
      rating: userRating,
      comment: userReviewComment.trim(),
      verifiedBuyer: true,
    });

    setReviews([newRev, ...reviews]);
    setUserReviewComment('');
    setIsReviewModalOpen(false);
    addToast({
      type: 'success',
      title: 'Review Submitted!',
      message: 'Thank you for rating direct farmer produce.',
    });
  };

  return (
    <div className="space-y-10 pb-20">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-ink-light dark:text-dark-textMuted">
        <Link to="/" className="flex items-center gap-1 hover:text-forest dark:hover:text-leaf">
          <Home className="w-3.5 h-3.5" /> Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/category/${product.category}`} className="hover:text-forest dark:hover:text-leaf capitalize">
          {product.category.replace(/-/g, ' ')}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-ink dark:text-dark-text font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Gallery */}
        <div className="lg:col-span-5 space-y-4 sticky top-28">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-white dark:bg-dark-card border border-mist dark:border-dark-border shadow-soft-md group">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {product.discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-harvest text-ink font-heading font-extrabold text-xs px-3 py-1 rounded-pill shadow-sm">
                {product.discountPercent}% OFF
              </span>
            )}
            {product.isOrganic && (
              <span className="absolute top-4 right-4 bg-green-700 text-white text-xs font-semibold px-3 py-1 rounded-pill flex items-center gap-1 shadow-sm">
                <Leaf className="w-3.5 h-3.5" /> Jaivik Bharat
              </span>
            )}
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImageIndex === idx ? 'border-leaf ring-2 ring-leaf/20' : 'border-mist dark:border-dark-border opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info, Price, Modes, CTAs */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Header & Badges */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="forest" size="md">
                {product.brand}
              </Badge>
              {product.season && (
                <Badge variant="harvest" size="md">
                  {product.season} Season
                </Badge>
              )}
              {product.isRentable && (
                <Badge variant="soil" size="md" icon={<UserCheck className="w-3.5 h-3.5" />}>
                  Tractor / Equipment Rental Available
                </Badge>
              )}
              <span className="text-xs text-leaf font-semibold flex items-center gap-1 ml-auto">
                <MapPin className="w-3.5 h-3.5" /> {formatDistance(product.sellerDistanceKm)}
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-3xl text-ink dark:text-dark-text leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 pt-1">
              <Rating value={product.rating} count={product.reviewCount} size="md" />
              <span className="text-xs text-ink-light">|</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                100% Direct Farm Verified
              </span>
            </div>
          </div>

          {/* Pricing Block */}
          <div className="bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-2xl p-5 shadow-soft-sm space-y-3">
            <div className="flex items-baseline justify-between flex-wrap gap-2">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-heading font-extrabold text-forest dark:text-leaf tabular-nums">
                  {formatINR(product.price)}
                </span>
                {product.mrp > product.price && (
                  <span className="text-sm text-ink-light line-through tabular-nums">
                    MRP: {formatINR(product.mrp)}
                  </span>
                )}
                <span className="text-xs text-ink-muted dark:text-dark-textMuted font-medium">
                  per {product.unit}
                </span>
              </div>

              {product.stock > 0 ? (
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-pill">
                  ✓ {product.stock} {product.unit}s in Farm Godown
                </span>
              ) : (
                <span className="text-xs font-bold text-red-600 bg-red-50 px-3 py-1 rounded-pill">
                  Out of Stock
                </span>
              )}
            </div>

            {product.mandiRate && product.mandiRate > product.price && (
              <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 p-3 rounded-xl text-xs">
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-leaf" />
                  <span className="text-emerald-900 dark:text-emerald-200 font-medium">
                    APMC Mandi Rate: <strong>{formatINR(product.mandiRate)}</strong>
                  </span>
                </div>
                <span className="font-heading font-bold text-emerald-800 dark:text-emerald-300">
                  You Save {formatINR(product.mandiRate - product.price)} / {product.unit}
                </span>
              </div>
            )}
          </div>

          {/* RENTAL FLOW (If rentable) */}
          {product.isRentable && (
            <div className="bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-700 dark:text-amber-400" />
                <h3 className="font-heading font-bold text-base text-amber-950 dark:text-amber-100">
                  Book Machinery Rental
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-ink/70 dark:text-dark-textMuted mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={rentalStartDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setRentalStartDate(e.target.value)}
                    className="w-full bg-white dark:bg-dark-card border border-mist-dark dark:border-dark-border text-xs sm:text-sm rounded-input p-2.5"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-ink/70 dark:text-dark-textMuted mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={rentalEndDate}
                    min={rentalStartDate}
                    onChange={(e) => setRentalEndDate(e.target.value)}
                    className="w-full bg-white dark:bg-dark-card border border-mist-dark dark:border-dark-border text-xs sm:text-sm rounded-input p-2.5"
                  />
                </div>
              </div>

              {product.hasOperatorOption && (
                <div className="flex items-center justify-between bg-white dark:bg-dark-card p-3 rounded-xl border border-amber-200 dark:border-amber-800/80">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-leaf" />
                    <div>
                      <span className="text-xs font-bold text-ink dark:text-dark-text block">
                        Include Trained Field Operator (+₹{product.operatorChargePerDay || 500}/day)
                      </span>
                      <span className="text-[11px] text-ink-light dark:text-dark-textMuted">
                        Expert tractor/drone driver with field experience
                      </span>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeOperator}
                    onChange={(e) => setIncludeOperator(e.target.checked)}
                    className="w-5 h-5 rounded text-forest focus:ring-leaf cursor-pointer"
                  />
                </div>
              )}

              <div className="flex items-center justify-between text-xs pt-2 border-t border-amber-200 dark:border-amber-800">
                <span className="text-ink-muted dark:text-dark-textMuted">
                  {rentalDays} Days @ ₹{product.rentPerDay}/day + ₹{product.depositAmount} deposit:
                </span>
                <span className="text-base font-heading font-bold text-forest dark:text-leaf">
                  {formatINR(totalRentalAmount)}
                </span>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="harvest"
                  size="md"
                  className="w-full"
                  leftIcon={<Calendar className="w-4 h-4" />}
                  onClick={() => handleAddToCart('RENT')}
                >
                  Reserve Rental Dates
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => handleBuyNow('RENT')}
                >
                  Rent Now & Pay
                </Button>
              </div>
            </div>
          )}

          {/* BUY FLOW */}
          <div className="bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-2xl p-5 space-y-4 shadow-soft-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {product.availableUnits && product.availableUnits.length > 1 && (
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-ink/70 dark:text-dark-textMuted mb-1.5">
                    Select Packaging Unit
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.availableUnits.map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => setSelectedUnit(u)}
                        className={`text-xs px-3 py-1.5 rounded-pill border font-medium transition-all ${
                          selectedUnit === u
                            ? 'bg-forest text-white border-forest shadow-sm'
                            : 'bg-mist-light dark:bg-dark-cardElevated border-mist-dark text-ink dark:text-dark-text'
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-ink/70 dark:text-dark-textMuted mb-1.5">
                  Quantity ({product.unit})
                </span>
                <div className="flex items-center bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-pill p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1.5 rounded-full hover:bg-white dark:hover:bg-dark-card text-ink transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-12 text-center text-sm font-bold tabular-nums text-ink dark:text-dark-text">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1.5 rounded-full hover:bg-white dark:hover:bg-dark-card text-ink transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <Button
                variant="secondary"
                size="lg"
                leftIcon={<ShoppingCart className="w-5 h-5" />}
                onClick={() => handleAddToCart('BUY')}
              >
                Add to Cart
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={() => handleBuyNow('BUY')}
              >
                Buy Now
              </Button>
            </div>
          </div>

          {/* SELLER CARD */}
          <Card className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={product.sellerPhoto || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80'}
                alt={product.sellerName}
                className="w-12 h-12 rounded-full object-cover border-2 border-leaf/60 shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-heading font-bold text-sm text-ink dark:text-dark-text truncate">
                    {product.sellerName}
                  </h4>
                  {product.sellerVerified && (
                    <ShieldCheck className="w-4 h-4 text-leaf shrink-0" />
                  )}
                </div>
                <p className="text-xs text-ink-muted dark:text-dark-textMuted flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-harvest" /> {product.sellerVillage}, {product.sellerState}
                </p>
                <p className="text-[11px] text-leaf font-semibold">
                  {formatDistance(product.sellerDistanceKm)}
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              leftIcon={<MessageCircle className="w-4 h-4 text-forest" />}
              onClick={() => setIsChatOpen(true)}
            >
              Chat With Farmer
            </Button>
          </Card>
        </div>
      </div>

      {/* Product Details Tabs & Specifications Table */}
      <div className="bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-2xl p-6 sm:p-8 shadow-soft-sm space-y-6">
        <div>
          <h3 className="font-heading font-bold text-lg text-ink dark:text-dark-text mb-2">
            Product Specifications & Farm Details
          </h3>
          <p className="text-xs text-ink-muted dark:text-dark-textMuted leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* PPE Alert */}
        {product.ppeAdvisory && (
          <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 p-4 rounded-xl flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h5 className="font-heading font-bold text-xs uppercase tracking-wider text-rose-900 dark:text-rose-200">
                Mandatory Safety & PPE Advisory
              </h5>
              <p className="text-xs text-rose-800 dark:text-rose-300 mt-0.5 leading-relaxed">
                {product.ppeAdvisory}
              </p>
            </div>
          </div>
        )}

        {/* Specifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-2">
          {Object.entries(product.specifications || {}).map(([key, value]) => (
            <div key={key} className="flex justify-between py-2 border-b border-mist dark:border-dark-border text-xs">
              <span className="font-semibold text-ink-muted dark:text-dark-textMuted capitalize">{key}</span>
              <span className="font-medium text-ink dark:text-dark-text text-right">{value}</span>
            </div>
          ))}
          {product.isOrganic && (
            <div className="flex justify-between py-2 border-b border-mist dark:border-dark-border text-xs">
              <span className="font-semibold text-ink-muted dark:text-dark-textMuted">Certification</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">{product.certification || 'Jaivik Bharat'}</span>
            </div>
          )}
        </div>
      </div>

      {/* Customer Reviews & Star Breakdown */}
      <div className="bg-white dark:bg-dark-card border border-mist dark:border-dark-border rounded-2xl p-6 sm:p-8 shadow-soft-sm space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="font-heading font-bold text-lg text-ink dark:text-dark-text">
              Verified Buyer Reviews ({reviews.length})
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <Rating value={product.rating} count={product.reviewCount} size="md" />
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={() => setIsReviewModalOpen(true)}>
            Write a Review
          </Button>
        </div>

        <div className="space-y-4 pt-4 divide-y divide-mist dark:divide-dark-border">
          {reviews.map((rev) => (
            <div key={rev.id} className="pt-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-xs text-ink dark:text-dark-text">
                    {rev.author}
                  </span>
                  {rev.verifiedBuyer && (
                    <span className="text-[10px] text-leaf font-bold bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.2 rounded-pill">
                      ✓ Verified Buyer
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-ink-light dark:text-dark-textMuted">{formatDate(rev.date)}</span>
              </div>
              <p className="text-[11px] text-ink-light dark:text-dark-textMuted">{rev.authorVillage}</p>
              <Rating value={rev.rating} max={5} showNumber={false} size="sm" />
              <p className="text-xs text-ink dark:text-dark-text leading-relaxed pt-1">{rev.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Modal */}
      <Modal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        size="md"
        title={`Chat with ${product.sellerName}`}
      >
        <div className="flex flex-col h-80">
          <div className="flex-1 overflow-y-auto space-y-3 p-2">
            {chatHistory.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-forest text-white rounded-br-none'
                      : 'bg-mist-light dark:bg-dark-cardElevated text-ink dark:text-dark-text border border-mist dark:border-dark-border rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-ink-light dark:text-dark-textMuted mt-0.5 px-1">{msg.time}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendChatMessage} className="pt-3 border-t border-mist dark:border-dark-border flex gap-2">
            <input
              type="text"
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              placeholder="Ask about dispatch, crop quality, mandi rate..."
              className="flex-1 bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-pill px-4 py-2 text-xs focus:ring-2 focus:ring-leaf focus:outline-none"
            />
            <Button variant="primary" size="sm" type="submit">
              Send
            </Button>
          </form>
        </div>
      </Modal>

      {/* Review Modal */}
      <Modal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        size="md"
        title={`Review ${product.name}`}
      >
        <form onSubmit={handleAddReviewSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-ink/70 dark:text-dark-textMuted mb-1.5">
              Your Rating
            </label>
            <Rating value={userRating} max={5} size="lg" interactive onRate={setUserRating} />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-ink/70 dark:text-dark-textMuted mb-1.5">
              Your Feedback
            </label>
            <textarea
              rows={4}
              value={userReviewComment}
              onChange={(e) => setUserReviewComment(e.target.value)}
              placeholder="Share details on germination rate, moisture content, packaging..."
              className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-3 text-xs focus:ring-2 focus:ring-leaf"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" type="button" onClick={() => setIsReviewModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Submit Review
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
