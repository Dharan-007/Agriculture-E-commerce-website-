export type UserRole = 'customer' | 'seller' | 'shopkeeper' | 'admin';

export type LanguageCode = 'en' | 'hi' | 'ta';

export type SeasonTag = 'Kharif' | 'Rabi' | 'Zaid' | 'All Season';

export type ListingMode = 'BUY' | 'RENT' | 'BULK';

export type CategorySlug =
  | 'crops-produce'
  | 'seeds-saplings'
  | 'fertilizers'
  | 'organic-bio-inputs'
  | 'pesticides'
  | 'plants-nursery'
  | 'livestock-dairy';

export interface CategoryInfo {
  id: CategorySlug;
  name: string;
  nameHi: string;
  nameTa: string;
  description: string;
  iconName: string;
  itemCount: number;
  image: string;
  subcategories: string[];
}

export interface BulkTier {
  minQty: number;
  discountPercent: number;
  unitPrice: number;
}

export type UnitType = 'kg' | 'quintal' | 'tonne' | 'litre' | 'piece' | 'bag' | 'acre' | 'day' | 'pack';

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  subcategory: string;
  brand: string;
  description: string;
  shortDescription?: string;
  specifications: Record<string, string>;
  price: number;
  mrp: number;
  discountPercent: number;
  unit: UnitType;
  availableUnits?: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  images: string[];
  sellerId: string;
  sellerName: string;
  sellerVillage: string;
  sellerState: string;
  sellerDistanceKm: number;
  sellerRating: number;
  sellerVerified: boolean;
  sellerPhoto?: string;
  
  // Modes & flags
  listingModes: ListingMode[];
  isRentable?: boolean;
  rentPerDay?: number;
  rentPerAcre?: number;
  depositAmount?: number;
  hasOperatorOption?: boolean;
  operatorChargePerDay?: number;
  
  isBulkEligible: boolean;
  bulkTiers?: BulkTier[];
  
  deliveryDays: number;
  isOrganic: boolean;
  certification?: string;
  season: SeasonTag;
  mandiRate?: number; // Benchmark market rate for price comparison
  ppeAdvisory?: string; // Safety warning for chemical pesticides
  germinationRate?: string; // For seeds
  npkRatio?: string; // For fertilizers
  tags: string[];
  status: 'active' | 'pending' | 'rejected';
  createdAt: string;
  featured?: boolean;
  dealOfTheDay?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedUnit: string;
  mode: 'BUY' | 'RENT' | 'BULK';
  rentalDays?: number;
  rentalStartDate?: string;
  rentalEndDate?: string;
  includeOperator?: boolean;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  street: string;
  villageOrCity: string;
  district: string;
  state: string;
  pincode: string;
  landmark?: string;
  isDefault?: boolean;
}

export type DeliverySlot = 
  | 'Morning (7:00 AM - 11:00 AM)'
  | 'Evening (4:00 PM - 8:00 PM)'
  | 'Express Farm Direct (Same Day, within 4 hrs)'
  | 'Standard 2-3 Days Delivery';

export type PaymentMethod = 'UPI' | 'CARD' | 'COD' | 'KISAN_CREDIT_CARD';

export type OrderStatus = 'Placed' | 'Packed at Farm' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export interface TrackingStep {
  status: OrderStatus;
  date: string;
  completed: boolean;
  current: boolean;
  description: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  mandiSavings: number;
  gstAmount: number;
  deliveryFee: number;
  total: number;
  address: Address;
  deliverySlot: DeliverySlot;
  paymentMethod: PaymentMethod;
  paymentStatus: 'Paid' | 'Pending' | 'COD';
  status: OrderStatus;
  trackingSteps: TrackingStep[];
  estimatedDelivery: string;
  userRole: UserRole;
  userId: string;
}

export interface RentalBooking {
  id: string;
  bookingNumber: string;
  productId: string;
  productName: string;
  productImage: string;
  sellerName: string;
  sellerPhone: string;
  sellerVillage: string;
  startDate: string;
  endDate: string;
  days: number;
  unitType: 'day' | 'acre';
  rentRate: number;
  depositAmount: number;
  includeOperator: boolean;
  operatorCharge: number;
  totalAmount: number;
  status: 'Active' | 'Upcoming' | 'Completed' | 'Returned';
  equipmentCondition: 'Dispatched in good condition' | 'Pending Return Inspection' | 'Verified Return';
  customerName: string;
  customerPhone: string;
}

export interface QuoteMessage {
  id: string;
  sender: 'shopkeeper' | 'seller';
  senderName: string;
  pricePerUnit: number;
  message: string;
  timestamp: string;
}

export interface QuoteRequest {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  sellerId: string;
  sellerName: string;
  shopkeeperId: string;
  shopkeeperName: string;
  shopkeeperPhone: string;
  businessName: string;
  requestedQty: number;
  unit: string;
  mrp: number;
  initialOfferedPrice: number;
  currentOfferPrice: number;
  status: 'submitted' | 'counter_offered' | 'accepted' | 'rejected';
  createdAt: string;
  updatedAt: string;
  messages: QuoteMessage[];
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  authorVillage: string;
  rating: number;
  date: string;
  comment: string;
  verifiedBuyer: boolean;
  helpfulCount: number;
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: UserRole;
  avatar: string;
  village: string;
  state: string;
  farmSizeAcres?: number;
  cropsGrown?: string[];
  kisanId?: string;
  gstin?: string;
  savedAddresses: Address[];
}
