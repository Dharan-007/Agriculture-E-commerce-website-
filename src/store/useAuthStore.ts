import { create } from 'zustand';
import { UserProfile, UserRole } from '../types';

export function makeLetterAvatarSvg(letter: string, bg1: string, bg2: string, textCol = '#ffffff'): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
    <defs>
      <linearGradient id="g_${letter}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="160" height="160" rx="80" fill="url(#g_${letter})"/>
    <text x="50%" y="54%" font-family="system-ui, -apple-system, sans-serif" font-size="78" font-weight="900" fill="${textCol}" text-anchor="middle" dominant-baseline="middle">${letter}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const mockUsers: Record<UserRole, UserProfile> = {
  customer: {
    id: 'user_cust_01',
    name: 'K. Soundararajan (விவசாயி)',
    phone: '+91 94432 18920',
    email: 'soundar.farmer@uzhavanmail.in',
    role: 'customer',
    avatar: makeLetterAvatarSvg('K', '#14532D', '#22A45D'),
    village: 'Pollachi, Coimbatore',
    state: 'Tamil Nadu',
    farmSizeAcres: 8.0,
    cropsGrown: ['Pollachi Coconut', 'Banana (Robusta)', 'Ponni Paddy'],
    savedAddresses: [
      {
        id: 'addr_1',
        fullName: 'K. Soundararajan Farm House',
        phone: '+91 94432 18920',
        street: 'Thondamuthur Main Road, Near Uzhavar Santhai',
        villageOrCity: 'Pollachi, Coimbatore',
        district: 'Coimbatore',
        state: 'Tamil Nadu',
        pincode: '642001',
        landmark: 'Opp. Primary Agricultural Co-op Bank',
        isDefault: true,
      },
    ],
  },
  seller: {
    id: 'seller_farm_01',
    name: 'Muthuvel Pandian (Delta Uzhavar FPO)',
    phone: '+91 98421 76543',
    email: 'muthuvel.thanjavur@uzhavankart.in',
    role: 'seller',
    avatar: makeLetterAvatarSvg('M', '#14532D', '#16A34A'),
    village: 'Kumbakonam, Thanjavur',
    state: 'Tamil Nadu',
    kisanId: 'TN-UZHAVAN-889104',
    farmSizeAcres: 32,
    cropsGrown: ['Thanjavur Ponni Rice', 'Seeraga Samba Paddy', 'Organic Cauvery Sugarcane'],
    savedAddresses: [
      {
        id: 'addr_seller_1',
        fullName: 'Muthuvel Delta Godown & Processing Mill',
        phone: '+91 98421 76543',
        street: 'Cauvery Delta Agro Yard, Papanasam Road',
        villageOrCity: 'Kumbakonam',
        district: 'Thanjavur',
        state: 'Tamil Nadu',
        pincode: '612001',
        isDefault: true,
      },
    ],
  },
  shopkeeper: {
    id: 'user_shop_01',
    name: 'Sri Murugan Agro Agencies (மொத்த வியாபாரம்)',
    phone: '+91 98940 55123',
    email: 'orders@srimuruganagro.com',
    role: 'shopkeeper',
    avatar: makeLetterAvatarSvg('S', '#78350F', '#D97706'),
    village: 'APMC Market Yard, Erode',
    state: 'Tamil Nadu',
    gstin: '33AABCS9821K1Z5',
    savedAddresses: [
      {
        id: 'addr_shop_1',
        fullName: 'Sri Murugan Wholesale Terminal',
        phone: '+91 98940 55123',
        street: 'Shop No. 12-16, Turmeric Market Complex, Perundurai Road',
        villageOrCity: 'Erode',
        district: 'Erode',
        state: 'Tamil Nadu',
        pincode: '638002',
        landmark: 'Near Erode Regulated Market Weighbridge',
        isDefault: true,
      },
    ],
  },
  admin: {
    id: 'user_admin_01',
    name: 'Mr.V.Sasidharan - B.Tech(Artificial Intelligence & Data Science)',
    phone: '+91 98420 54321',
    email: 'v.sasidharan.aids@uzhavankart.in',
    role: 'admin',
    avatar: makeLetterAvatarSvg('S', '#052E16', '#15803D', '#FBBF24'),
    village: 'AI & Agri Data Intelligence Hub, Coimbatore',
    state: 'Tamil Nadu',
    savedAddresses: [],
  },
};

interface AuthState {
  currentRole: UserRole;
  user: UserProfile;
  setRole: (role: UserRole) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
}

export const useAuthStore = create<AuthState>((set) => {
  const savedRole = (localStorage.getItem('uzhavankart_role') || localStorage.getItem('krishikart_role') || 'customer') as UserRole;
  const initialRole = ['customer', 'seller', 'shopkeeper', 'admin'].includes(savedRole) ? savedRole : 'customer';

  return {
    currentRole: initialRole,
    user: mockUsers[initialRole],

    setRole: (role: UserRole) => {
      localStorage.setItem('uzhavankart_role', role);
      set({
        currentRole: role,
        user: mockUsers[role],
      });
    },

    updateProfile: (updates: Partial<UserProfile>) => {
      set((state) => ({
        user: { ...state.user, ...updates },
      }));
    },
  };
});
