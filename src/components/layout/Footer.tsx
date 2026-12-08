import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, ShieldCheck, Truck, Phone, Mail, Award, HeartHandshake } from 'lucide-react';
import { categories } from '../../data/categories';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-forest-950 text-mist-light border-t border-forest-900 mt-20 pb-20 md:pb-12 pt-16">
      {/* Trust Highlights Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-forest-900/80">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-forest-900 flex items-center justify-center shrink-0 text-leaf">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-white">0% Middlemen Cut (இடைத்தரகர் இல்லை)</h4>
              <p className="text-xs text-forest-300 mt-1 leading-relaxed">
                100% direct South Indian farmer to buyer transactions with guaranteed fair rates.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-forest-900 flex items-center justify-center shrink-0 text-harvest">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-white text-sm">Farm Gate Direct Delivery</h4>
              <p className="text-xs text-forest-300 mt-1 leading-relaxed">
                Reaching 10,000+ villages across Tamil Nadu, Karnataka, AP, Telangana & Kerala.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-forest-900 flex items-center justify-center shrink-0 text-leaf">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-white text-sm">TNAU & ICAR Verified</h4>
              <p className="text-xs text-forest-300 mt-1 leading-relaxed">
                Certified foundation seeds, seed rhizomes and Jaivik organic certifications.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-forest-900 flex items-center justify-center shrink-0 text-harvest">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-white text-sm">Regulated Mandi Index</h4>
              <p className="text-xs text-forest-300 mt-1 leading-relaxed">
                Real-time price feeds from Erode, Guntur, Thanjavur, Shimoga & Madurai APMCs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-leaf flex items-center justify-center text-white">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="font-heading font-bold text-xl text-white">
                Uzhavan<span className="text-leaf">Kart</span>
              </span>
            </Link>
            <p className="text-xs text-forest-300 leading-relaxed max-w-sm">
              தென்னிந்திய விவசாயிகளின் நேரடி டிஜிட்டல் சந்தை. Empowering South Indian farmers, FPOs, and agribusinesses with direct commerce, equipment sharing, and fair pricing.
            </p>
            <div className="pt-2 flex flex-col gap-1.5 text-xs text-forest-200">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-harvest" />
                <span>Uzhavan Toll-Free Helpline: <strong>1800-425-UZHAVAN</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-leaf" />
                <span>Support: <strong>vanakkam@uzhavankart.in</strong></span>
              </div>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="font-heading font-semibold text-xs text-white uppercase tracking-wider mb-3">
              Popular Categories
            </h4>
            <ul className="space-y-2 text-xs text-forest-300">
              {categories.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link to={`/category/${c.id}`} className="hover:text-leaf transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Farm Inputs & Nursery */}
          <div>
            <h4 className="font-heading font-semibold text-xs text-white uppercase tracking-wider mb-3">
              Farm Inputs & Nursery
            </h4>
            <ul className="space-y-2 text-xs text-forest-300">
              {categories.slice(4).map((c) => (
                <li key={c.id}>
                  <Link to={`/category/${c.id}`} className="hover:text-leaf transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/about" className="text-leaf hover:underline font-semibold">
                  Why 0% Middlemen? →
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform & Roles */}
          <div>
            <h4 className="font-heading font-semibold text-xs text-white uppercase tracking-wider mb-3">
              Direct Transparency
            </h4>
            <ul className="space-y-2 text-xs text-forest-300">
              <li>
                <Link to="/about" className="hover:text-leaf transition-colors">
                  Why No Middlemen? (உழவர் சந்தை நன்மை)
                </Link>
              </li>
              <li>
                <Link to="/seller" className="hover:text-leaf transition-colors">
                  Farmer Seller Portal
                </Link>
              </li>
              <li>
                <Link to="/shopkeeper" className="hover:text-leaf transition-colors">
                  Shopkeeper Wholesale Quotes
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-leaf transition-colors">
                  Admin Verification Portal
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-leaf transition-colors">
                  Track Delivery Timeline
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-forest-900 flex flex-col sm:flex-row items-center justify-between text-xs text-forest-400 gap-4">
        <p>© 2026 UzhavanKart Agri-Tech Platforms South India Pvt. Ltd. All rights reserved.</p>
        <p className="flex items-center gap-2">
          <span>🌴 Dedicated to South Indian Cultivators & Agri Ecosystem</span>
        </p>
      </div>
    </footer>
  );
};
