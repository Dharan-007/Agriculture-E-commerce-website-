import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/common/Card';
import { MapPin, ShieldCheck, Sprout, ArrowRight } from 'lucide-react';
import { formatDistance } from '../../lib/utils';

interface FarmerProfile {
  id: string;
  name: string;
  photo: string;
  village: string;
  state: string;
  distanceKm: number;
  experienceYears: number;
  specialty: string;
  rating: number;
  verified: boolean;
  activeListingsCount: number;
}

const featuredFarmers: FarmerProfile[] = [
  {
    id: 'f_01',
    name: 'Muthuvel Pandian (Delta Uzhavar FPO)',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80',
    village: 'Kumbakonam, Thanjavur',
    state: 'Tamil Nadu',
    distanceKm: 16,
    experienceYears: 28,
    specialty: 'GI Ponni Paddy, Samba Seeds & Vermicompost',
    rating: 4.95,
    verified: true,
    activeListingsCount: 6,
  },
  {
    id: 'f_02',
    name: 'K. Soundararajan (Kongu Agro Planter)',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    village: 'Anamalai, Pollachi',
    state: 'Tamil Nadu',
    distanceKm: 12,
    experienceYears: 22,
    specialty: 'Pollachi Hybrid Coconuts, Coir Pith & Desi Copra',
    rating: 4.9,
    verified: true,
    activeListingsCount: 5,
  },
  {
    id: 'f_03',
    name: 'Anjaneyulu Reddy (Mirchi Growers Asscn)',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80',
    village: 'Guntur Rural',
    state: 'Andhra Pradesh',
    distanceKm: 45,
    experienceYears: 30,
    specialty: 'GI Guntur Teja Red Chilli, Foundation Seeds & Neem Cake',
    rating: 4.88,
    verified: true,
    activeListingsCount: 4,
  },
  {
    id: 'f_04',
    name: 'B. S. Manjunatha Gowda (Rytha Sangha)',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80',
    village: 'Mandya / Shimoga',
    state: 'Karnataka',
    distanceKm: 24,
    experienceYears: 18,
    specialty: 'Sona Masoori Aged Paddy & G-9 Banana Bunches',
    rating: 4.92,
    verified: true,
    activeListingsCount: 4,
  },
];

export const DirectFarmersStrip: React.FC = () => {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-forest-100 dark:bg-forest-900 flex items-center justify-center text-forest dark:text-leaf">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-ink dark:text-dark-text">
              Direct From South Indian Farmers & FPOs
            </h2>
            <p className="text-xs text-ink-muted dark:text-dark-textMuted">
              0% middleman commission. Connect directly with authentic South Indian cultivators.
            </p>
          </div>
        </div>

        <Link
          to="/category/crops-produce"
          className="text-xs font-semibold text-forest dark:text-leaf hover:underline flex items-center gap-1"
        >
          View All Farmers <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Farmer Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {featuredFarmers.map((farmer) => (
          <Card key={farmer.id} hoverEffect className="p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={farmer.photo}
                  alt={farmer.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-leaf/60"
                />
                {farmer.verified && (
                  <div
                    className="absolute -bottom-1 -right-1 bg-leaf text-white rounded-full p-0.5"
                    title="Kisan Aadhaar & Land Record Verified"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <h3 className="font-heading font-bold text-sm text-ink dark:text-dark-text truncate">
                  {farmer.name}
                </h3>
                <p className="text-xs text-ink-muted dark:text-dark-textMuted flex items-center gap-1 mt-0.5 truncate">
                  <MapPin className="w-3 h-3 text-harvest shrink-0" />
                  <span>{farmer.village}, {farmer.state}</span>
                </p>
                <span className="text-[11px] text-leaf font-semibold">
                  {formatDistance(farmer.distanceKm)}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-mist dark:border-dark-border text-xs space-y-1.5">
              <div>
                <span className="text-[10px] uppercase font-bold text-ink-light dark:text-dark-textMuted block">
                  Crops & Offerings:
                </span>
                <p className="text-xs font-medium text-ink dark:text-dark-text line-clamp-1">
                  {farmer.specialty}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-ink-muted dark:text-dark-textMuted pt-1">
                <span>⭐ {farmer.rating} (65+ reviews)</span>
                <span className="text-forest dark:text-leaf font-semibold">{farmer.activeListingsCount} Direct Listings</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
