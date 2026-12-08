import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Product } from '../types';
import { useToastStore } from '../store/useToastStore';
import { formatINR } from '../lib/utils';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { UserAvatar } from '../components/common/UserAvatar';
import {
  ShieldCheck,
  CheckCircle,
  XCircle,
  Users,
  Package,
  TrendingUp,
  AlertTriangle,
  Building,
} from 'lucide-react';

const mockPendingVerifications = [
  {
    id: 'ver_01',
    farmerName: 'Muthuvel Pandian',
    village: 'Kumbakonam, Thanjavur, Tamil Nadu',
    kisanId: 'TN-UZHAVAN-889104',
    landArea: '22.5 Acres',
    crops: ['Ponni Paddy', 'Samba Seeds'],
    documentType: 'Patta Chitta Land Record & Aadhaar KYC',
    status: 'Pending Verification',
  },
  {
    id: 'ver_02',
    farmerName: 'K. Soundararajan',
    village: 'Anamalai, Pollachi, Tamil Nadu',
    kisanId: 'TN-UZHAVAN-772190',
    landArea: '18 Acres',
    crops: ['T-x-D Coconut', 'Coir Pith'],
    documentType: 'Coconut Board Registration & Patta',
    status: 'Pending Verification',
  },
  {
    id: 'ver_03',
    farmerName: 'Anjaneyulu Reddy',
    village: 'Guntur Rural, Andhra Pradesh',
    kisanId: 'AP-RYTHU-450123',
    landArea: '15 Acres',
    crops: ['Guntur Teja Chilli'],
    documentType: '1B Adangal & Rythu Bharosa Card',
    status: 'Pending Verification',
  },
];

export const AdminDashboardPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [verifications, setVerifications] = useState(mockPendingVerifications);
  const [activeTab, setActiveTab] = useState<'approvals' | 'sellers' | 'stats'>('approvals');
  const { addToast } = useToastStore();

  const loadAdminData = async () => {
    const all = await api.getAllProductsForAdmin();
    setProducts(all);
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleApproveProduct = async (id: string, name: string) => {
    await api.approveProduct(id);
    addToast({
      type: 'success',
      title: 'Product Approved',
      message: `"${name}" is now live on UzhavanKart marketplace across South India.`,
    });
    loadAdminData();
  };

  const handleRejectProduct = async (id: string, name: string) => {
    await api.rejectProduct(id);
    addToast({
      type: 'error',
      title: 'Product Rejected',
      message: `"${name}" listing has been sent back for corrections.`,
    });
    loadAdminData();
  };

  const handleVerifySeller = (id: string, farmerName: string) => {
    setVerifications(verifications.filter((v) => v.id !== id));
    addToast({
      type: 'success',
      title: 'Kisan Verified',
      message: `${farmerName} has been verified with Green Shield on UzhavanKart.`,
    });
  };

  const pendingListings = products.filter((p) => p.status === 'pending');
  const approvedListings = products.filter((p) => p.status === 'active');

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-forest-950 p-6 sm:p-8 rounded-card text-white shadow-soft-lg">
        <div className="flex items-start sm:items-center gap-4">
          <UserAvatar name="Mr.V.Sasidharan - B.Tech(Artificial Intelligence & Data Science)" role="admin" size="xl" />
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="organic" size="sm">
                South India AI & Agri Analytics Directorate
              </Badge>
              <span className="text-xs text-forest-300">UzhavanKart Central Admin Portal</span>
            </div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl mt-1">
              Mr.V.Sasidharan's Admin Desk
            </h1>
            <p className="text-xs sm:text-sm text-forest-200 mt-1 max-w-2xl">
              B.Tech (Artificial Intelligence & Data Science) • Chief Platform Architect & UzhavanKart Admin. Overseeing algorithmic mandi intelligence, farmer KYC Patta verification, crop quality approvals, and South Zone logistics.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="bg-forest-900/80 border border-forest-800 p-3 rounded-card text-center">
            <span className="text-[10px] uppercase font-bold text-forest-300 block">Pending KYC</span>
            <span className="text-xl font-heading font-bold text-harvest">{verifications.length}</span>
          </div>
          <div className="bg-forest-900/80 border border-forest-800 p-3 rounded-card text-center">
            <span className="text-[10px] uppercase font-bold text-forest-300 block">Pending Listings</span>
            <span className="text-xl font-heading font-bold text-leaf">{pendingListings.length}</span>
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-2 border-b border-mist dark:border-dark-border pb-1 overflow-x-auto">
        <button
          onClick={() => setActiveTab('approvals')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'approvals'
              ? 'bg-forest text-white'
              : 'text-ink-muted dark:text-dark-textMuted hover:text-forest dark:hover:text-leaf'
          }`}
        >
          <Package className="w-4 h-4" /> Listing Quality Approvals ({pendingListings.length})
        </button>

        <button
          onClick={() => setActiveTab('sellers')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'sellers'
              ? 'bg-forest text-white'
              : 'text-ink-muted dark:text-dark-textMuted hover:text-forest dark:hover:text-leaf'
          }`}
        >
          <Users className="w-4 h-4" /> Farmer Patta & KYC Verifications ({verifications.length})
        </button>

        <button
          onClick={() => setActiveTab('stats')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'stats'
              ? 'bg-forest text-white'
              : 'text-ink-muted dark:text-dark-textMuted hover:text-forest dark:hover:text-leaf'
          }`}
        >
          <TrendingUp className="w-4 h-4" /> South Zone Trading Analytics
        </button>
      </div>

      {/* TAB 1: LISTING APPROVALS */}
      {activeTab === 'approvals' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-lg text-ink dark:text-dark-text">
              Direct Farmer Produce & Inputs Awaiting Moderator Approval
            </h2>
            <span className="text-xs text-ink-muted dark:text-dark-textMuted">
              {pendingListings.length} items require review
            </span>
          </div>

          {pendingListings.length === 0 ? (
            <Card className="p-12 text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-leaf mx-auto" />
              <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text">
                All South India Listings are Approved & Active!
              </h3>
              <p className="text-xs text-ink-muted dark:text-dark-textMuted max-w-md mx-auto">
                No new submissions currently pending verification. You have {approvedListings.length} total active products on UzhavanKart.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingListings.map((p) => (
                <Card key={p.id} className="p-4 space-y-4 border-amber-200 dark:border-amber-900/50">
                  <div className="flex items-start gap-3">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-20 h-20 rounded-xl object-cover border border-mist-dark dark:border-dark-border shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="harvest" size="sm">
                          Pending Review
                        </Badge>
                        <span className="text-[11px] text-ink-light dark:text-dark-textMuted uppercase font-bold">
                          {p.category}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-sm text-ink dark:text-dark-text mt-1 truncate">
                        {p.name}
                      </h3>
                      <p className="text-xs text-forest dark:text-leaf font-semibold mt-0.5">
                        {p.sellerName} • {p.sellerVillage}, {p.sellerState}
                      </p>
                      <p className="text-xs font-bold text-ink dark:text-dark-text mt-1">
                        {formatINR(p.price)} / {p.unit}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-ink-muted dark:text-dark-textMuted bg-mist-light dark:bg-dark-cardElevated p-2.5 rounded-lg line-clamp-2">
                    {p.description}
                  </p>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-mist dark:border-dark-border">
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<XCircle className="w-4 h-4 text-rose-500" />}
                      onClick={() => handleRejectProduct(p.id, p.name)}
                    >
                      Reject
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<CheckCircle className="w-4 h-4" />}
                      onClick={() => handleApproveProduct(p.id, p.name)}
                    >
                      Approve & Publish
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SELLER KYC VERIFICATIONS */}
      {activeTab === 'sellers' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-lg text-ink dark:text-dark-text">
              Farmer Patta Chitta & Adangal KYC Documents
            </h2>
            <span className="text-xs text-ink-muted dark:text-dark-textMuted">
              {verifications.length} verified applications pending
            </span>
          </div>

          {verifications.length > 0 ? (
            verifications.map((v) => (
              <Card key={v.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-bold text-sm text-ink dark:text-dark-text">
                      {v.farmerName}
                    </span>
                    <Badge variant="harvest" size="sm">
                      {v.kisanId}
                    </Badge>
                  </div>

                  <p className="text-xs text-ink-muted dark:text-dark-textMuted">
                    📍 {v.village} • 🌾 Holding: <strong>{v.landArea}</strong>
                  </p>

                  <div className="text-xs text-ink-light flex items-center gap-3 pt-1">
                    <span>Crops: <strong>{v.crops.join(', ')}</strong></span>
                    <span>•</span>
                    <span className="text-forest dark:text-leaf font-medium">📄 {v.documentType}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="primary"
                    size="sm"
                    leftIcon={<ShieldCheck className="w-4 h-4" />}
                    onClick={() => handleVerifySeller(v.id, v.farmerName)}
                  >
                    Verify & Grant Green Shield
                  </Button>
                </div>
              </Card>
            ))
          ) : (
            <div className="p-12 text-center text-ink-muted">All seller KYC applications verified.</div>
          )}
        </div>
      )}

      {/* TAB 3: PLATFORM ANALYTICS */}
      {activeTab === 'stats' && (
        <Card className="p-6 space-y-4">
          <h3 className="font-heading font-bold text-base text-ink dark:text-dark-text">
            South India Regional Trading Flow & APMC Mandi Benchmarks
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-mist-light dark:bg-dark-cardElevated p-4 rounded-xl space-y-1">
              <span className="font-bold text-forest dark:text-leaf block text-sm">Tamil Nadu Delta & Kongu Hub</span>
              <p className="text-ink-muted">Top produce: Thanjavur Ponni Paddy, Erode Turmeric, Pollachi Coconuts, Salem Mangoes</p>
              <p className="font-bold text-ink dark:text-dark-text pt-2">₹2.45 Cr GMV this season</p>
            </div>

            <div className="bg-mist-light dark:bg-dark-cardElevated p-4 rounded-xl space-y-1">
              <span className="font-bold text-forest dark:text-leaf block text-sm">Andhra Pradesh & Telangana Hub</span>
              <p className="text-ink-muted">Top produce: Guntur Teja Chilli, Cotton, Bio-Fertilizers, Spraying Drones</p>
              <p className="font-bold text-ink dark:text-dark-text pt-2">₹1.88 Cr GMV this season</p>
            </div>

            <div className="bg-mist-light dark:bg-dark-cardElevated p-4 rounded-xl space-y-1">
              <span className="font-bold text-forest dark:text-leaf block text-sm">Karnataka & Kerala Plantation Hub</span>
              <p className="text-ink-muted">Top produce: Coorg Arabica Coffee, Shimoga Sugarcane, Wayanad Black Pepper, Coir Pith</p>
              <p className="font-bold text-ink dark:text-dark-text pt-2">₹1.35 Cr GMV this season</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
