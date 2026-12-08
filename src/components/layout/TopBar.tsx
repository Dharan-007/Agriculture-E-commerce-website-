import React from 'react';
import { useThemeStore } from '../../store/useThemeStore';
import { useLangStore } from '../../store/useLangStore';
import { useAuthStore } from '../../store/useAuthStore';
import { Sun, Moon, MapPin, Globe, Shield, TrendingUp } from 'lucide-react';
import { UserRole, LanguageCode } from '../../types';

export const TopBar: React.FC = () => {
  const { isDark, toggleTheme } = useThemeStore();
  const { currentLang, setLang } = useLangStore();
  const { currentRole, setRole, user } = useAuthStore();

  const roleOptions: { role: UserRole; label: string; desc: string }[] = [
    { role: 'customer', label: 'Farmer / Buyer (உழவர் / வாங்குபவர்)', desc: 'Browse & Buy' },
    { role: 'seller', label: 'Producer / Seller (விவசாய உற்பத்தியாளர்)', desc: 'Manage Listings' },
    { role: 'shopkeeper', label: 'Shopkeeper / Bulk (உர & தானிய வியாபாரி)', desc: 'B2B Quotes & Invoices' },
    { role: 'admin', label: 'Platform Admin (கள மேலாளர்)', desc: 'Approvals & Analytics' },
  ];

  return (
    <div className="bg-forest-950 text-mist-light text-xs border-b border-forest-900/60 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Location & Live South Indian Mandi Ticker */}
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex items-center gap-1.5 text-forest-200 shrink-0">
            <MapPin className="w-3.5 h-3.5 text-harvest" />
            <span className="font-medium text-white">{user.village || 'Pollachi, Coimbatore, TN'}</span>
            <span className="text-forest-400 text-[11px] hidden sm:inline">(Direct Farm Hub)</span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-[11px] text-forest-300 border-l border-forest-800/80 pl-3">
            <span className="inline-flex items-center gap-1 font-semibold text-harvest uppercase tracking-wider text-[10px] bg-forest-900 px-1.5 py-0.5 rounded">
              <TrendingUp className="w-3 h-3 text-leaf" /> Live Mandi Rates
            </span>
            <span className="truncate max-w-xs lg:max-w-md animate-pulse-subtle">
              Ponni Paddy: ₹3,150/q (+1.5%) • Erode Turmeric: ₹12,800/q (+2.1%) • Guntur Chilli: ₹19,500/q • Pollachi Coconut: ₹26/nut • Robusta Banana: ₹2,400/q
            </span>
          </div>
        </div>

        {/* Right: Role Switcher, Language Toggle, Theme Toggle */}
        <div className="flex items-center gap-3 shrink-0 ml-auto">
          {/* Quick Role Switcher for evaluation */}
          <div className="flex items-center gap-1.5 bg-forest-900/90 border border-forest-800 rounded-pill px-2.5 py-0.5 shadow-inner">
            <Shield className="w-3 h-3 text-harvest" />
            <span className="text-[10px] uppercase font-bold text-forest-300 hidden sm:inline">Role:</span>
            <select
              value={currentRole}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="bg-transparent text-white font-medium text-xs focus:outline-none cursor-pointer pr-1"
              aria-label="Switch User Role"
            >
              {roleOptions.map((opt) => (
                <option key={opt.role} value={opt.role} className="bg-forest-950 text-white py-1">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-1 bg-forest-900/70 border border-forest-800/80 rounded-pill px-2 py-0.5">
            <Globe className="w-3 h-3 text-forest-300" />
            <select
              value={currentLang}
              onChange={(e) => setLang(e.target.value as LanguageCode)}
              className="bg-transparent text-forest-100 font-medium text-xs focus:outline-none cursor-pointer"
              aria-label="Select Language"
            >
              <option value="en" className="bg-forest-950 text-white">English</option>
              <option value="ta" className="bg-forest-950 text-white">தமிழ்</option>
              <option value="hi" className="bg-forest-950 text-white">हिंदी</option>
            </select>
          </div>

          {/* Dark Mode Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-1 rounded-full text-forest-200 hover:text-white hover:bg-forest-800/80 transition-colors focus:outline-none"
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-harvest" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};
