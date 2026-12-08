import { Product, CategorySlug, Review, SeasonTag, ListingMode } from '../types';
import { initialProducts } from '../data/seedData';

const PRODUCTS_STORAGE_KEY = 'uzhavankart_products_v15_all_genuine_real_photos';
const REVIEWS_STORAGE_KEY = 'uzhavankart_reviews_v15_all_genuine_real_photos';

// Clean up old cache keys to guarantee fresh catalog immediately
try {
  [
    'krishikart_products_v1',
    'krishikart_products_v2',
    'uzhavankart_products_v1',
    'uzhavankart_products_v2',
    'uzhavankart_products_v3',
    'uzhavankart_products_v4',
    'uzhavankart_products_v5_live_photos',
    'uzhavankart_products_v6_real_machinery_images',
    'uzhavankart_products_v7_verified_machinery_photos',
    'uzhavankart_products_v8_unique_accurate_photos',
    'uzhavankart_products_v9_no_duplicates_real_photos',
    'uzhavankart_products_v10_clean_no_machinery',
    'uzhavankart_reviews_v10_clean_no_machinery',
    'uzhavankart_products_v11_pure_agri_fresh_verified',
    'uzhavankart_reviews_v11_pure_agri_fresh_verified',
    'uzhavankart_products_v12_tn_hybrid_seeds_fertilizers',
    'uzhavankart_reviews_v12_tn_hybrid_seeds_fertilizers',
    'uzhavankart_products_v13_expanded_regional_crops_seeds',
    'uzhavankart_reviews_v13_expanded_regional_crops_seeds',
    'uzhavankart_products_v14_authentic_real_product_photos',
    'uzhavankart_reviews_v14_authentic_real_product_photos',
  ].forEach((k) => {
    localStorage.removeItem(k);
  });
} catch {}

export interface ProductFilterOptions {
  category?: CategorySlug;
  subcategory?: string;
  listingMode?: ListingMode | 'all';
  isOrganic?: boolean;
  season?: SeasonTag | 'all';
  isBulkEligible?: boolean;
  isRentable?: boolean;
  searchQuery?: string;
  search?: string;
  maxDistanceKm?: number;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sortBy?: 'price_asc' | 'price_desc' | 'rating' | 'distance' | 'popularity' | 'featured';
}

// Initial reviews from South Indian farmers & shopkeepers
const initialReviews: Review[] = [
  {
    id: 'rev_1',
    productId: 'crop_01',
    author: 'K. Soundararajan',
    authorVillage: 'Pollachi, Tamil Nadu',
    rating: 5,
    date: '2026-03-12',
    comment: 'Direct farm quality Pollachi coconuts! Thick copra meat and heavy weight. Sourced 100 bags directly from Anaimalai hills.',
    verifiedBuyer: true,
    helpfulCount: 24,
  },
  {
    id: 'rev_2',
    productId: 'crop_03',
    author: 'R. Shanmugasundaram',
    authorVillage: 'Erode APMC Market, TN',
    rating: 5,
    date: '2026-03-10',
    comment: 'Curcumin tested 4.2% in laboratory report. Golden yellow fingers, zero artificial lead polishing. Saved ₹400 per quintal compared to regulated mandi commission fees!',
    verifiedBuyer: true,
    helpfulCount: 18,
  },
  {
    id: 'rev_3',
    productId: 'org_01',
    author: 'Muthuvel Pandian',
    authorVillage: 'Kumbakonam, Thanjavur',
    rating: 5,
    date: '2026-03-14',
    comment: 'Low-EC coir pith compost from Pollachi. Retains water very well in delta sandy clay soil. Excellent for nursery seedbeds.',
    verifiedBuyer: true,
    helpfulCount: 31,
  },
  {
    id: 'rev_4',
    productId: 'fert_01',
    author: 'S. Ramasamy',
    authorVillage: 'Perambalur, Tamil Nadu',
    rating: 5,
    date: '2026-03-15',
    comment: 'Zeo-100 natural zeolite granules improved moisture retention in our dry red soil significantly. Greatly reduced nitrogen leaching.',
    verifiedBuyer: true,
    helpfulCount: 42,
  },
  {
    id: 'rev_5',
    productId: 'seed_01',
    author: 'M. Palanisamy',
    authorVillage: 'Udumalaipettai, Tiruppur',
    rating: 5,
    date: '2026-03-08',
    comment: 'Advanta PAC 751 gives incredible 84% shelling recovery with heavy orange cobs. 96% germination in field conditions!',
    verifiedBuyer: true,
    helpfulCount: 38,
  },
  {
    id: 'rev_6',
    productId: 'seed_03',
    author: 'V. Murugesan',
    authorVillage: 'Attur, Salem',
    rating: 5,
    date: '2026-03-16',
    comment: 'Syngenta NK 6240 Plus gives tight husk cover and withstands dry spells in Salem. Shelling weight is exceptional.',
    verifiedBuyer: true,
    helpfulCount: 29,
  },
  {
    id: 'rev_7',
    productId: 'seed_05',
    author: 'T. Senthil Kumar',
    authorVillage: 'Mayiladuthurai, Thanjavur',
    rating: 5,
    date: '2026-03-17',
    comment: 'Tata Dhaanya DR-8336 yielded 24 tillers per hill in Cauvery delta. Stems are thick and resisted lodging during rains.',
    verifiedBuyer: true,
    helpfulCount: 35,
  },
  {
    id: 'rev_8',
    productId: 'fert_03',
    author: 'K. Thangavel',
    authorVillage: 'Nannilam, Tiruvarur',
    rating: 5,
    date: '2026-03-18',
    comment: 'FACT FACTAMFOS 20:20:0:13 is the best basal fertilizer for delta paddy. 13% sulphur makes the leaves deep green and healthy.',
    verifiedBuyer: true,
    helpfulCount: 47,
  },
];

class ApiService {
  private getStoredProducts(): Product[] {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(initialProducts));
      return initialProducts;
    }
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length < initialProducts.length) {
        localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(initialProducts));
        return initialProducts;
      }
      return parsed;
    } catch {
      return initialProducts;
    }
  }

  private saveProducts(products: Product[]): void {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  }

  private getStoredReviews(): Review[] {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(initialReviews));
      return initialReviews;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return initialReviews;
    }
  }

  private saveReviews(reviews: Review[]): void {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
  }

  // --- Product Methods ---

  async getProducts(filter?: ProductFilterOptions): Promise<Product[]> {
    await new Promise((r) => setTimeout(r, 120));
    let list = this.getStoredProducts().filter((p) => p.status === 'active');

    if (filter) {
      if (filter.category) {
        list = list.filter((p) => p.category === filter.category);
      }
      if (filter.subcategory) {
        list = list.filter((p) => p.subcategory === filter.subcategory);
      }
      if (filter.listingMode && filter.listingMode !== 'all') {
        list = list.filter((p) => p.listingModes.includes(filter.listingMode as ListingMode));
      }
      if (filter.isOrganic !== undefined) {
        list = list.filter((p) => p.isOrganic === filter.isOrganic);
      }
      if (filter.season && filter.season !== 'all') {
        list = list.filter((p) => p.season === filter.season || p.season === 'All Season');
      }
      if (filter.isBulkEligible !== undefined) {
        list = list.filter((p) => p.isBulkEligible === filter.isBulkEligible);
      }
      if (filter.isRentable !== undefined) {
        list = list.filter((p) => p.isRentable === filter.isRentable);
      }
      if (filter.minRating) {
        list = list.filter((p) => p.rating >= filter.minRating!);
      }
      const query = filter.searchQuery || filter.search;
      if (query) {
        const q = query.toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.sellerName.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      if (filter.maxDistanceKm) {
        list = list.filter((p) => p.sellerDistanceKm <= filter.maxDistanceKm!);
      }
      if (filter.minPrice !== undefined) {
        list = list.filter((p) => p.price >= filter.minPrice!);
      }
      if (filter.maxPrice !== undefined) {
        list = list.filter((p) => p.price <= filter.maxPrice!);
      }

      if (filter.sortBy) {
        switch (filter.sortBy) {
          case 'price_asc':
            list.sort((a, b) => a.price - b.price);
            break;
          case 'price_desc':
            list.sort((a, b) => b.price - a.price);
            break;
          case 'rating':
            list.sort((a, b) => b.rating - a.rating);
            break;
          case 'distance':
            list.sort((a, b) => a.sellerDistanceKm - b.sellerDistanceKm);
            break;
          case 'popularity':
          default:
            list.sort((a, b) => b.reviewCount - a.reviewCount);
            break;
        }
      }
    }

    return list;
  }

  async getProductById(id: string): Promise<Product | undefined> {
    await new Promise((r) => setTimeout(r, 80));
    const all = this.getStoredProducts();
    return all.find((p) => p.id === id);
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    await new Promise((r) => setTimeout(r, 80));
    const all = this.getStoredProducts();
    return all.find((p) => p.slug === slug);
  }

  async getRelatedProducts(category: CategorySlug, currentId: string): Promise<Product[]> {
    await new Promise((r) => setTimeout(r, 80));
    return this.getStoredProducts()
      .filter((p) => p.category === category && p.id !== currentId && p.status === 'active')
      .slice(0, 4);
  }

  // --- Seller Operations ---

  async addProduct(newProduct: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewCount' | 'status'>): Promise<Product> {
    await new Promise((r) => setTimeout(r, 200));
    const products = this.getStoredProducts();
    const product: Product = {
      ...newProduct,
      id: `prod_${Date.now()}`,
      rating: 5.0,
      reviewCount: 0,
      status: 'pending', // Requires admin verification
      createdAt: new Date().toISOString(),
    };
    products.unshift(product);
    this.saveProducts(products);
    return product;
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | undefined> {
    await new Promise((r) => setTimeout(r, 150));
    const products = this.getStoredProducts();
    const idx = products.findIndex((p) => p.id === id);
    if (idx === -1) return undefined;
    products[idx] = { ...products[idx], ...updates };
    this.saveProducts(products);
    return products[idx];
  }

  async deleteProduct(id: string): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 150));
    const products = this.getStoredProducts().filter((p) => p.id !== id);
    this.saveProducts(products);
    return true;
  }

  async getSellerProducts(sellerId: string): Promise<Product[]> {
    await new Promise((r) => setTimeout(r, 100));
    return this.getStoredProducts().filter((p) => p.sellerId === sellerId);
  }

  // --- Admin Operations ---

  async getAllProductsForAdmin(): Promise<Product[]> {
    await new Promise((r) => setTimeout(r, 100));
    return this.getStoredProducts();
  }

  async approveProduct(id: string): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 100));
    const products = this.getStoredProducts();
    const target = products.find((p) => p.id === id);
    if (target) {
      target.status = 'active';
      this.saveProducts(products);
      return true;
    }
    return false;
  }

  async rejectProduct(id: string): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 100));
    const products = this.getStoredProducts();
    const target = products.find((p) => p.id === id);
    if (target) {
      target.status = 'rejected';
      this.saveProducts(products);
      return true;
    }
    return false;
  }

  // --- Review Operations ---

  async getReviewsForProduct(productId: string): Promise<Review[]> {
    await new Promise((r) => setTimeout(r, 80));
    return this.getStoredReviews().filter((rev) => rev.productId === productId);
  }

  async getReviews(productId: string): Promise<Review[]> {
    return this.getReviewsForProduct(productId);
  }

  async addReview(reviewData: Omit<Review, 'id' | 'date' | 'helpfulCount'>): Promise<Review> {
    await new Promise((r) => setTimeout(r, 150));
    const reviews = this.getStoredReviews();
    const newReview: Review = {
      ...reviewData,
      id: `rev_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      helpfulCount: 0,
    };
    reviews.unshift(newReview);
    this.saveReviews(reviews);

    // Update product rating average
    const productReviews = reviews.filter((r) => r.productId === reviewData.productId);
    const avgRating =
      productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
    await this.updateProduct(reviewData.productId, {
      rating: parseFloat(avgRating.toFixed(1)),
      reviewCount: productReviews.length,
    });

    return newReview;
  }
}

export const api = new ApiService();
