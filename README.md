# UzhavanKart (உழவன் கார்ட்) — Direct Farmer-to-Buyer Marketplace

> **Zero Middleman Agriculture Marketplace**: A direct farmer-to-buyer e-commerce web platform for agricultural produce, foundation seeds, bio-inputs, fertilizers, tools, and heavy machinery & drone rentals.

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-purple.svg)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

---

## 🌾 Project Overview

**UzhavanKart** is built to solve India's severe agricultural supply chain problem where 4 layers of middlemen and commission agents (APMC Arhtiyas, village aggregators, wholesalers) extract up to 45% of crop value while delaying transit. 

UzhavanKart delivers:
1. **0% Middleman Commission**: Farmers set their selling price directly and retain 100% of the realization.
2. **Tri-Mode Listings**: Every item supports **BUY** (retail), **RENT** (tractors, rotavators, spraying drones with driver), and **BULK** (wholesale slab tiers + RFQ quote negotiation).
3. **Four Role-Based Personas & Dashboards**:
   - **Customer / Buyer**: Browse, multi-facet filtering, visual order tracking, crop calculator.
   - **Farmer / Seller**: Revenue analytics charts (Recharts), inventory management, listing creation, rental calendar.
   - **Shopkeeper**: B2B wholesale slabs, RFQ negotiation threads with live counter-offers, digital GST invoices.
   - **Platform Admin**: Moderation queue, 1-click Approve/Reject, Kisan Aadhaar & land record KYC verification, regional GMV analytics.
4. **Mandi Live Benchmark Comparison**: Real-time comparison displaying how much money buyers save compared to local APMC mandi benchmark rates.
5. **Crop Seed & Fertilizer Calculator**: Agronomy calculator recommending required seeds (kg), Neem urea, IFFCO DAP, Potash, and organic compost for any entered acreage with 1-click cart addition.
6. **Voice Search & Tri-Language Support**: English, हिन्दी (Hindi), and தமிழ் (Tamil).
7. **Side-by-Side Comparison Tray**: Compare up to 3 products simultaneously on specifications, organic certification, distance, and price.

---

## 🎨 Visual Design System & Tokens

- **Palette**:
  - `--forest: #14532D` (Primary brand, headers, primary CTAs)
  - `--leaf: #22A45D` (Accents, success badges, in-stock indicators)
  - `--harvest: #F5A524` (Offers, ratings, sale badges, timer)
  - `--soil: #6B4423` (Secondary category chips, earthy tones)
  - `--cream: #FDFBF4` (Warm organic page background)
  - `--ink: #1A1D1A` (High readability body text)
  - `--mist: #E8EDE6` (Borders, dividers, skeleton loaders)
- **Typography**: `Sora` (Headings, 600/700 weight) & `Plus Jakarta Sans` (Body & UI, 400/500/600) with `tabular-nums` for aligned pricing columns.
- **Dark Mode**: Full system and manual toggle support (`class="dark"`).
- **Responsive Architecture**: Mobile-first with collapsible sidebar filter drawers and a sticky bottom navigation bar.

---

## 📂 Project Directory Structure

```
sasi WAD project/
├── index.html                    # SEO tags, Google Fonts (Sora & Plus Jakarta Sans)
├── package.json                  # Dependencies (Lucide, Zustand, Recharts, Canvas-Confetti)
├── tsconfig.json                 # TypeScript project configuration
├── vite.config.ts                # Vite build bundler configuration
├── tailwind.config.js            # Custom color tokens, radii, shadows, and animations
├── postcss.config.js             # PostCSS Tailwind integration
├── src/
│   ├── components/
│   │   ├── common/               # Reusable UI Primitives
│   │   │   ├── Button.tsx        # Variants: primary, secondary, harvest, outline, ghost
│   │   │   ├── Card.tsx          # 12px radius with 2px lift hover
│   │   │   ├── Badge.tsx         # Pill-shaped badges (organic, verified, season, discount)
│   │   │   ├── Input.tsx         # 8px radius inputs with icon slots
│   │   │   ├── Select.tsx        # Styled dropdown selects
│   │   │   ├── Rating.tsx        # Interactive & display star ratings
│   │   │   ├── Skeleton.tsx      # Shimmer placeholder skeleton loaders
│   │   │   ├── Modal.tsx         # Accessible modal dialog with backdrop blur
│   │   │   ├── Drawer.tsx        # Slide-over filter drawers
│   │   │   └── Toast.tsx         # Top-right animated toast notifications
│   │   ├── layout/
│   │   │   ├── TopBar.tsx        # Mandi live ticker, location pin, language & theme toggles
│   │   │   ├── Navbar.tsx        # Brand logo, search, categories, cart bounce, role dropdown
│   │   │   ├── MobileTabBar.tsx  # Fixed mobile bottom bar (Home, Categories, Rentals, Cart, Account)
│   │   │   └── Footer.tsx        # Trust bar, 100% direct guarantee, Kisan helpline
│   │   ├── compare/
│   │   │   ├── CompareTray.tsx   # Floating bottom tray for up to 3 products
│   │   │   └── CompareModal.tsx  # Side-by-side spec comparison matrix
│   │   ├── calculator/
│   │   │   └── CropCalculatorModal.tsx # Agronomy seed & fertilizer bundle calculator
│   │   └── voice/
│   │       └── VoiceSearchModal.tsx # Audio assistant with speech recognition simulation
│   ├── features/
│   │   ├── home/
│   │   │   ├── HeroCarousel.tsx      # Seasonal banners with dynamic gradients
│   │   │   ├── CategoryTiles.tsx     # 10 visual category tiles with icons
│   │   │   ├── DealsSection.tsx      # Deals of the season with live countdown timer
│   │   │   ├── RentMachinerySection.tsx # Tractor & drone rental strip with operator options
│   │   │   ├── DirectFarmersStrip.tsx# Farmer spotlight cards with village distance
│   │   │   └── TrustBar.tsx          # 4-point platform guarantee
│   │   └── catalog/
│   │       ├── ProductCard.tsx       # Mandi savings chip, distance badge, wishlist, compare
│   │       └── FilterSidebar.tsx     # Price slider, mode toggle, season, rating, organic switch
│   ├── pages/
│   │   ├── HomePage.tsx              # Home landing experience
│   │   ├── CategoryPage.tsx          # Category grid with sorting, filters, list/grid toggle
│   │   ├── ProductDetailPage.tsx     # Buy/Rent/Bulk modes, image zoom, reviews, farmer chat
│   │   ├── SearchPage.tsx            # Debounced live search with popular tags
│   │   ├── CartPage.tsx              # Line items, quantity edit, coupons (KISAN10), GST summary
│   │   ├── CheckoutPage.tsx          # 3-Step Stepper (Address -> Slot -> UPI/KCC/COD) + Confetti
│   │   ├── OrdersPage.tsx            # Order tracking timeline (Placed -> Packed -> Shipped -> Delivered)
│   │   ├── RentalsPage.tsx           # Active equipment bookings with return date countdown
│   │   ├── WishlistPage.tsx          # Saved favorite produce & inputs
│   │   ├── SellerDashboardPage.tsx   # Farmer portal: Revenue chart, Inventory, Add Listing form
│   │   ├── ShopkeeperDashboardPage.tsx # B2B wholesale: RFQ negotiations, Invoices, Slab tiers
│   │   ├── AdminDashboardPage.tsx    # Moderation queue, Seller KYC verification, GMV stats
│   │   ├── ProfilePage.tsx           # Kisan ID, contact credentials, saved address book
│   │   └── AboutPage.tsx             # Supply chain comparison: Traditional APMC vs UzhavanKart
│   ├── types/
│   │   └── index.ts                  # Strict TypeScript interfaces (Product, Order, Rental, Quote, etc.)
│   ├── data/
│   │   ├── seedData.ts               # 65+ realistic agricultural products across all 10 categories
│   │   ├── categories.ts             # 10 categories with custom metadata and subcategories
│   │   └── translations.ts           # Multi-language dictionary (English, हिन्दी, தமிழ்)
│   ├── services/
│   │   └── api.ts                    # Simulated async API service layer with localStorage persistence
│   ├── store/
│   │   ├── useAuthStore.ts           # Role switcher (Customer, Seller, Shopkeeper, Admin)
│   │   ├── useCartStore.ts           # Cart management, coupons, rental items, bill math
│   │   ├── useWishlistStore.ts       # Wishlist management
│   │   ├── useCompareStore.ts        # Up to 3 products comparison
│   │   ├── useRentalStore.ts         # Machinery rental booking manager
│   │   ├── useQuoteStore.ts          # Shopkeeper RFQ quote negotiations
│   │   ├── useLangStore.ts           # Language switcher (en, hi, ta)
│   │   ├── useThemeStore.ts          # Light / Dark mode switcher
│   │   └── useToastStore.ts          # Animated slide-in toasts
│   ├── lib/
│   │   ├── utils.ts                  # Currency (₹ INR), distance, date formatters
│   │   └── cropFormulas.ts           # Agronomy dosage calculation logic
│   ├── App.tsx                       # Route configurations & layout shell
│   └── main.tsx                      # Root entry
```

---

## 🚀 Getting Started & Installation

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Setup Steps
```bash
# 1. Clone the repository
git clone <repository-url>
cd "sasi WAD project"

# 2. Install all dependencies
npm install

# 3. Start the local development server
npm run dev
```

The application will launch locally at `http://localhost:5173`.

### Production Build
```bash
npm run build
npm run preview
```

---

## 🛠️ Key Features Walkthrough

### 1. Instant Role Switcher (4 Dashboards)
Evaluate the application from any perspective using the quick role switcher in the top navigation bar:
- **Farmer / Buyer**: Browse, filter, calculate crop packages, checkout with mock UPI/COD, and track orders.
- **Farmer / Seller**: Monitor gross revenue charts via Recharts, list new farm harvest produce with custom mandi benchmark comparisons, update inventory stock, and manage rental schedules.
- **Shopkeeper / Bulk Buyer**: Request custom RFQ bulk quotes, negotiate prices in real-time with simulated counter-offers, view wholesale slab tiers, and download B2B tax invoices.
- **Admin**: Review new produce listings with 1-click Approve/Reject, verify Kisan Aadhaar & land ownership records, and monitor regional agricultural GMV flow.

### 2. Tri-Mode Product Functionality
- **BUY**: Standard agricultural commerce with unit selectors (1kg, 50kg bag, quintal) and quantity steppers.
- **RENT**: Tractor, rotavator, and drone rentals featuring date-range calendar pickers, security deposit escrow calculations, and optional trained field operators (+₹500/day).
- **BULK**: Wholesale slab pricing (e.g. 10+ units = 10% off, 50+ units = 20% off) and an interactive RFQ quote submission flow.

### 3. Smart Agronomy Crop Calculator
- Enter land size (in acres) and pick a crop (Wheat, Paddy, Bt Cotton, Soybean, Maize, Tomato).
- Instantly computes seed requirement (kg), split Neem Urea bags, basal IFFCO DAP bags, Potash, and organic vermicompost.
- Displays estimated total input cost vs projected harvest revenue with a **1-click "Add Ready-Made Crop Kit to Cart"** button.

### 4. Direct Farmer Connection & Transparency
- Distance radius badge on every product (`18 km from you`).
- Mandi comparison rate (`Mandi: ₹3,100 — Save ₹250`).
- "Chat with Farmer" modal with instant response simulation.
- Verified badges for Kisan Aadhaar, GI Tagged produce, and Jaivik Bharat organic certifications.

---

## 🏆 Academic & Production Submission Note
This web application was engineered for modern agritech e-commerce workflows without third-party template bloat. All components, styling tokens, state stores, and service layer mock backends are completely standalone and run out-of-the-box with `npm install && npm run dev`.
