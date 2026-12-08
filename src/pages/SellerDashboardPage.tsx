import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Product, CategorySlug } from '../types';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';
import { formatINR } from '../lib/utils';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { UserAvatar } from '../components/common/UserAvatar';
import { categories } from '../data/categories';
import {
  Plus,
  Calendar,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

const earningsData = [
  { month: 'Oct', revenue: 42000, orders: 18 },
  { month: 'Nov', revenue: 68000, orders: 26 },
  { month: 'Dec', revenue: 84000, orders: 34 },
  { month: 'Jan', revenue: 95000, orders: 41 },
  { month: 'Feb', revenue: 124000, orders: 58 },
  { month: 'Mar', revenue: 168500, orders: 72 },
];

export const SellerDashboardPage: React.FC = () => {
  const { user } = useAuthStore();
  const { addToast } = useToastStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'listings' | 'add' | 'rentals'>('overview');
  const [products, setProducts] = useState<Product[]>([]);

  // Add Listing Form State
  const [newListing, setNewListing] = useState({
    name: '',
    category: 'crops-produce' as CategorySlug,
    subcategory: 'Grains & Cereals',
    brand: user.name,
    description: '',
    price: 2500,
    mrp: 3000,
    discountPercent: 16,
    unit: 'quintal' as any,
    stock: 100,
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format&fit=crop&q=80',
    isRentable: false,
    rentPerDay: 1500,
    rentPerAcre: 500,
    depositAmount: 4000,
    isOrganic: true,
    certification: 'Jaivik Bharat',
    season: 'Rabi' as any,
    mandiRate: 2800,
    isBulkEligible: true,
  });

  const loadSellerProducts = async () => {
    const all = await api.getProducts();
    setProducts(all);
  };

  useEffect(() => {
    loadSellerProducts();
  }, []);

  const handleAddListingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.addProduct({
        name: newListing.name,
        slug: newListing.name.toLowerCase().replace(/\s+/g, '-'),
        category: newListing.category,
        subcategory: newListing.subcategory,
        brand: newListing.brand,
        description: newListing.description,
        specifications: { 'Direct From Farm': 'Yes', 'Purity': '99%' },
        price: Number(newListing.price),
        mrp: Number(newListing.mrp),
        discountPercent: Math.round(((newListing.mrp - newListing.price) / newListing.mrp) * 100),
        unit: newListing.unit,
        stock: Number(newListing.stock),
        images: [newListing.image],
        sellerId: user.id,
        sellerName: user.name,
        sellerVillage: user.village || 'Kumbakonam, Thanjavur',
        sellerState: user.state || 'Tamil Nadu',
        sellerDistanceKm: 14,
        sellerRating: 5.0,
        sellerVerified: true,
        listingModes: newListing.isRentable ? ['BUY', 'RENT'] : ['BUY', 'BULK'],
        isRentable: newListing.isRentable,
        rentPerDay: newListing.isRentable ? Number(newListing.rentPerDay) : undefined,
        rentPerAcre: newListing.isRentable ? Number(newListing.rentPerAcre) : undefined,
        depositAmount: newListing.isRentable ? Number(newListing.depositAmount) : undefined,
        hasOperatorOption: true,
        isBulkEligible: newListing.isBulkEligible,
        deliveryDays: 2,
        isOrganic: newListing.isOrganic,
        certification: newListing.certification,
        season: newListing.season,
        mandiRate: Number(newListing.mandiRate),
        tags: ['Direct Farm', 'Producer Listing'],
      });

      addToast({
        type: 'success',
        title: 'Listing Published!',
        message: `${newListing.name} is now live on the marketplace.`,
      });

      setNewListing({
        name: '',
        category: 'crops-produce',
        subcategory: 'Grains & Cereals',
        brand: user.name,
        description: '',
        price: 2500,
        mrp: 3000,
        discountPercent: 16,
        unit: 'quintal',
        stock: 100,
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format&fit=crop&q=80',
        isRentable: false,
        rentPerDay: 1500,
        rentPerAcre: 500,
        depositAmount: 4000,
        isOrganic: true,
        certification: 'Jaivik Bharat',
        season: 'Rabi',
        mandiRate: 2800,
        isBulkEligible: true,
      });

      setActiveTab('listings');
      loadSellerProducts();
    } catch (err) {
      addToast({ type: 'error', title: 'Error', message: 'Could not create listing' });
    }
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Seller Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-forest-950 text-white p-6 rounded-2xl border border-forest-900 shadow-soft-lg">
        <div className="flex items-center gap-4">
          <UserAvatar name={user.name} role="seller" size="lg" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                {user.name}
              </h1>
              <ShieldCheck className="w-5 h-5 text-leaf" />
            </div>
            <p className="text-xs text-forest-200 mt-0.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-harvest" /> {user.village}, {user.state} • Kisan ID: <strong>{user.kisanId || 'PB-KISAN-984210'}</strong>
            </p>
          </div>
        </div>

        <Button
          variant="harvest"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setActiveTab('add')}
        >
          Add New Crop / Machinery Listing
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-mist dark:border-dark-border pb-2 overflow-x-auto">
        {[
          { id: 'overview', label: 'Overview & Earnings' },
          { id: 'listings', label: `My Inventory (${products.length})` },
          { id: 'add', label: 'Add New Listing' },
          { id: 'rentals', label: 'Machinery Rental Schedule' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`text-xs font-bold px-4 py-2 rounded-pill transition-colors ${
              activeTab === tab.id
                ? 'bg-forest text-white shadow-sm'
                : 'text-ink-muted dark:text-dark-textMuted hover:bg-mist-light dark:hover:bg-dark-cardElevated'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW & EARNINGS CHARTS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 space-y-1">
              <span className="text-xs text-ink-muted dark:text-dark-textMuted font-medium">Total Gross Earnings</span>
              <div className="text-2xl font-heading font-extrabold text-forest dark:text-leaf">
                {formatINR(583500)}
              </div>
              <span className="text-[11px] text-leaf font-semibold">↑ +24% vs last harvest season</span>
            </Card>

            <Card className="p-4 space-y-1">
              <span className="text-xs text-ink-muted dark:text-dark-textMuted font-medium">Total Orders Fulfilled</span>
              <div className="text-2xl font-heading font-extrabold text-ink dark:text-dark-text">
                198 Direct Orders
              </div>
              <span className="text-[11px] text-leaf font-semibold">0% Middleman Commission Saved: ₹68,000</span>
            </Card>

            <Card className="p-4 space-y-1">
              <span className="text-xs text-ink-muted dark:text-dark-textMuted font-medium">Active Equipment Rentals</span>
              <div className="text-2xl font-heading font-extrabold text-soil dark:text-harvest">
                3 Machines on Field
              </div>
              <span className="text-[11px] text-ink-light">Mahindra 575 DI + Harvester</span>
            </Card>

            <Card className="p-4 space-y-1">
              <span className="text-xs text-ink-muted dark:text-dark-textMuted font-medium">Buyer Satisfaction Rating</span>
              <div className="text-2xl font-heading font-extrabold text-amber-500">
                4.9 ★★★★★
              </div>
              <span className="text-[11px] text-ink-light">Based on 140+ buyer reviews</span>
            </Card>
          </div>

          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text">
                  Direct Farm Revenue Trend (₹ INR)
                </h3>
                <p className="text-xs text-ink-muted dark:text-dark-textMuted">
                  Monthly earnings from direct produce sales and tractor rentals
                </p>
              </div>
            </div>

            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={earningsData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22A45D" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#22A45D" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(val) => `₹${val / 1000}k`} />
                  <Tooltip formatter={(value: any) => [formatINR(Number(value)), 'Direct Revenue']} />
                  <Area type="monotone" dataKey="revenue" stroke="#14532D" fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {/* TAB 2: INVENTORY TABLE */}
      {activeTab === 'listings' && (
        <Card className="p-0 overflow-hidden shadow-soft-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-mist-light dark:bg-dark-cardElevated text-ink-muted dark:text-dark-textMuted border-b border-mist dark:border-dark-border uppercase font-semibold">
                <tr>
                  <th className="p-4">Product Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">Modes</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-mist dark:divide-dark-border">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-mist-light/50 dark:hover:bg-dark-cardElevated/30">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={p.images[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="font-heading font-bold text-ink dark:text-dark-text">{p.name}</p>
                          <p className="text-[11px] text-ink-light">{p.brand}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 capitalize">{p.category.replace(/-/g, ' ')}</td>
                    <td className="p-4 font-bold text-forest dark:text-leaf">{formatINR(p.price)} / {p.unit}</td>
                    <td className="p-4">{p.stock} {p.unit}s</td>
                    <td className="p-4">
                      <div className="flex gap-1">
                        {p.listingModes.map((m) => (
                          <span key={m} className="bg-mist dark:bg-dark-card text-[10px] font-bold px-1.5 py-0.5 rounded">
                            {m}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-leaf font-bold bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-pill">
                        Live Active
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <Link to={`/product/${p.id}`} className="text-forest hover:underline font-semibold mr-2">
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 3: ADD LISTING FORM */}
      {activeTab === 'add' && (
        <Card className="p-6 sm:p-8 space-y-6 max-w-3xl mx-auto shadow-soft-md">
          <div>
            <h2 className="font-heading font-bold text-xl text-ink dark:text-dark-text">
              List Your Harvest Produce or Machinery
            </h2>
            <p className="text-xs text-ink-muted dark:text-dark-textMuted mt-0.5">
              Set your price directly. 0% middlemen commission deductions.
            </p>
          </div>

          <form onSubmit={handleAddListingSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase text-ink/70 dark:text-dark-textMuted mb-1">
                  Product / Crop / Machine Title
                </label>
                <input
                  type="text"
                  value={newListing.name}
                  onChange={(e) => setNewListing({ ...newListing, name: e.target.value })}
                  placeholder="e.g. Certified Sharbati Golden Wheat Grain (100kg Bag)"
                  className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2.5 text-xs focus:ring-2 focus:ring-leaf"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-ink/70 dark:text-dark-textMuted mb-1">
                  Category
                </label>
                <select
                  value={newListing.category}
                  onChange={(e) => setNewListing({ ...newListing, category: e.target.value as any })}
                  className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2.5 text-xs"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-ink/70 dark:text-dark-textMuted mb-1">
                  Packaging Unit
                </label>
                <select
                  value={newListing.unit}
                  onChange={(e) => setNewListing({ ...newListing, unit: e.target.value as any })}
                  className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2.5 text-xs"
                >
                  <option value="quintal">Quintal (100 kg)</option>
                  <option value="kg">Kilogram (kg)</option>
                  <option value="bag">50kg Bag</option>
                  <option value="litre">Litre</option>
                  <option value="piece">Piece / Equipment</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-ink/70 dark:text-dark-textMuted mb-1">
                  Your Direct Selling Price (₹)
                </label>
                <input
                  type="number"
                  value={newListing.price}
                  onChange={(e) => setNewListing({ ...newListing, price: Number(e.target.value) })}
                  className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2.5 text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-ink/70 dark:text-dark-textMuted mb-1">
                  Local Mandi Benchmark Rate (₹)
                </label>
                <input
                  type="number"
                  value={newListing.mandiRate}
                  onChange={(e) => setNewListing({ ...newListing, mandiRate: Number(e.target.value) })}
                  className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2.5 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-ink/70 dark:text-dark-textMuted mb-1">
                  Available Quantity in Stock
                </label>
                <input
                  type="number"
                  value={newListing.stock}
                  onChange={(e) => setNewListing({ ...newListing, stock: Number(e.target.value) })}
                  className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2.5 text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-ink/70 dark:text-dark-textMuted mb-1">
                  Crop Season Tag
                </label>
                <select
                  value={newListing.season}
                  onChange={(e) => setNewListing({ ...newListing, season: e.target.value as any })}
                  className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2.5 text-xs"
                >
                  <option value="Rabi">Rabi (Winter)</option>
                  <option value="Kharif">Kharif (Monsoon)</option>
                  <option value="Zaid">Zaid (Summer)</option>
                  <option value="All Season">All Season</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase text-ink/70 dark:text-dark-textMuted mb-1">
                  Description & Quality Details
                </label>
                <textarea
                  rows={3}
                  value={newListing.description}
                  onChange={(e) => setNewListing({ ...newListing, description: e.target.value })}
                  placeholder="Explain moisture percentage, seed grading, packaging material, and farm location..."
                  className="w-full bg-mist-light dark:bg-dark-cardElevated border border-mist-dark dark:border-dark-border rounded-input p-2.5 text-xs"
                  required
                />
              </div>

              {/* Machinery Rental Toggle */}
              <div className="sm:col-span-2 bg-mist-light dark:bg-dark-cardElevated p-4 rounded-xl space-y-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newListing.isRentable}
                    onChange={(e) => setNewListing({ ...newListing, isRentable: e.target.checked })}
                    className="w-4 h-4 rounded text-forest"
                  />
                  <span className="text-xs font-bold text-ink dark:text-dark-text">
                    This is an Agricultural Machine available for Rent
                  </span>
                </label>

                {newListing.isRentable && (
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div>
                      <label className="block text-[11px] text-ink-muted">Rent Rate / Day (₹)</label>
                      <input
                        type="number"
                        value={newListing.rentPerDay}
                        onChange={(e) => setNewListing({ ...newListing, rentPerDay: Number(e.target.value) })}
                        className="w-full bg-white dark:bg-dark-card border rounded p-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-ink-muted">Rent Rate / Acre (₹)</label>
                      <input
                        type="number"
                        value={newListing.rentPerAcre}
                        onChange={(e) => setNewListing({ ...newListing, rentPerAcre: Number(e.target.value) })}
                        className="w-full bg-white dark:bg-dark-card border rounded p-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-ink-muted">Security Deposit (₹)</label>
                      <input
                        type="number"
                        value={newListing.depositAmount}
                        onChange={(e) => setNewListing({ ...newListing, depositAmount: Number(e.target.value) })}
                        className="w-full bg-white dark:bg-dark-card border rounded p-2 text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-mist dark:border-dark-border">
              <Button variant="outline" type="button" onClick={() => setActiveTab('listings')}>
                Cancel
              </Button>
              <Button variant="harvest" size="lg" type="submit">
                Publish Product Listing (Instant Live)
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* TAB 4: RENTAL CALENDAR */}
      {activeTab === 'rentals' && (
        <Card className="p-6 space-y-4">
          <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text flex items-center gap-2">
            <Calendar className="w-5 h-5 text-harvest" /> Equipment Booking Schedule
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-4 rounded-xl space-y-2">
              <span className="text-xs font-bold text-amber-900 dark:text-amber-200">
                🚜 Mahindra 575 DI Tractor
              </span>
              <p className="text-xs text-ink-muted dark:text-dark-textMuted">
                Booked by: <strong>Ramesh Patel</strong> (Sanwer Village)
              </p>
              <p className="text-xs text-leaf font-bold">18 Mar 2026 - 24 Mar 2026 (6 Days)</p>
              <span className="text-[11px] text-amber-800 dark:text-amber-300 block">Status: Dispatched with Driver</span>
            </div>

            <div className="bg-mist-light dark:bg-dark-cardElevated border border-mist dark:border-dark-border p-4 rounded-xl space-y-2">
              <span className="text-xs font-bold text-ink dark:text-dark-text">
                🚁 Garuda Spraying Drone 10L
              </span>
              <p className="text-xs text-ink-muted dark:text-dark-textMuted">
                Available for booking starting tomorrow
              </p>
              <p className="text-xs text-forest dark:text-leaf font-semibold">Base rate: ₹3,500/day or ₹350/acre</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
