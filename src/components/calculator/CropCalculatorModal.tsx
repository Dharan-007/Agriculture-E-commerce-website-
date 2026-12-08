import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { calculateCropRequirements, cropDatabase } from '../../lib/cropFormulas';
import { formatINR } from '../../lib/utils';
import { useCartStore } from '../../store/useCartStore';
import { useToastStore } from '../../store/useToastStore';
import { Calculator, ShoppingBag, Leaf } from 'lucide-react';

interface CropCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CropCalculatorModal: React.FC<CropCalculatorModalProps> = ({ isOpen, onClose }) => {
  const [selectedCrop, setSelectedCrop] = useState('ponni_paddy');
  const [acres, setAcres] = useState<number>(2);
  const { addItem } = useCartStore();
  const { addToast } = useToastStore();

  const result = calculateCropRequirements(selectedCrop, acres);

  const handleAddBundleToCart = () => {
    // Add mock bundle items
    addItem(
      {
        id: `bundle_seed_${selectedCrop}`,
        name: result.crop.seedProductName,
        slug: `seed-${selectedCrop}`,
        category: 'seeds-saplings',
        subcategory: 'Seeds',
        brand: 'TNAU Certified Foundation Seeds',
        description: `Precision calculated high-germination seed bundle for ${acres} acres in South India`,
        specifications: { 'Germination': '94%', 'Purity': '99%' },
        price: result.costs.seedCost,
        mrp: Math.round(result.costs.seedCost * 1.15),
        discountPercent: 15,
        unit: 'bag',
        stock: 50,
        rating: 4.9,
        reviewCount: 42,
        images: ['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format&fit=crop&q=80'],
        sellerId: 'seller_farm_01',
        sellerName: 'Muthuvel Pandian (Delta Uzhavar FPO)',
        sellerVillage: 'Kumbakonam, Thanjavur',
        sellerState: 'Tamil Nadu',
        sellerDistanceKm: 16,
        sellerRating: 4.95,
        sellerVerified: true,
        listingModes: ['BUY'],
        isRentable: false,
        isBulkEligible: true,
        deliveryDays: 2,
        isOrganic: false,
        season: 'Kharif',
        tags: ['UzhavanKit Package', 'TNAU Certified Seed'],
        status: 'active',
        createdAt: new Date().toISOString(),
      },
      1,
      'kit',
      'BUY'
    );

    addToast({
      type: 'success',
      title: 'UzhavanKit Package Added to Cart!',
      message: `Complete ${result.crop.cropName} kit for ${acres} acres added to your cart with direct farm pricing.`,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" title="UzhavanKit Agri Agronomy Calculator">
      <div className="space-y-6">
        {/* Intro */}
        <div className="bg-forest-50 dark:bg-forest-950/60 border border-forest-200 dark:border-forest-800 p-4 rounded-card flex items-start gap-3">
          <Leaf className="w-5 h-5 text-forest dark:text-leaf shrink-0 mt-0.5" />
          <p className="text-xs text-forest-900 dark:text-forest-200 leading-relaxed">
            Enter your land acreage and target South Indian crop. Our TNAU / ICAR-guided agronomy algorithm calculates the precise seed/sapling rate, SPIC/FACT fertilizer bags, bio-inputs, and projected harvest profits.
          </p>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink/70 dark:text-dark-textMuted mb-1.5">
              1. Select South Indian Crop
            </label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full bg-white dark:bg-dark-card border border-mist-dark dark:border-dark-border text-ink dark:text-dark-text rounded-input p-2.5 text-sm focus:ring-2 focus:ring-leaf focus:outline-none"
            >
              {Object.entries(cropDatabase).map(([key, info]) => (
                <option key={key} value={key}>
                  {info.cropName} ({info.season})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink/70 dark:text-dark-textMuted mb-1.5">
              2. Land Area (Acres)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0.5"
                max="100"
                step="0.5"
                value={acres}
                onChange={(e) => setAcres(parseFloat(e.target.value) || 1)}
                className="w-full bg-white dark:bg-dark-card border border-mist-dark dark:border-dark-border text-ink dark:text-dark-text rounded-input p-2.5 text-sm focus:ring-2 focus:ring-leaf focus:outline-none"
              />
              <span className="text-xs font-semibold text-ink-muted dark:text-dark-textMuted shrink-0">
                Acres
              </span>
            </div>
          </div>
        </div>

        {/* Requirements Breakdown Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-mist-light dark:bg-dark-cardElevated border border-mist dark:border-dark-border p-3 rounded-card text-center">
            <span className="text-[11px] font-medium text-ink-muted dark:text-dark-textMuted block">Seed / Saplings</span>
            <span className="text-lg font-heading font-bold text-forest dark:text-leaf block mt-1">
              {result.totalSeedsKg} {result.crop.seedsKgPerAcre > 50 ? 'units' : 'kg'}
            </span>
            <span className="text-[10px] text-ink-light dark:text-dark-textMuted">TNAU Certified</span>
          </div>

          <div className="bg-mist-light dark:bg-dark-cardElevated border border-mist dark:border-dark-border p-3 rounded-card text-center">
            <span className="text-[11px] font-medium text-ink-muted dark:text-dark-textMuted block">Neem Coated Urea (45kg)</span>
            <span className="text-lg font-heading font-bold text-ink dark:text-dark-text block mt-1">
              {result.totalUreaBags} Bags
            </span>
            <span className="text-[10px] text-ink-light dark:text-dark-textMuted">SPIC / FACT</span>
          </div>

          <div className="bg-mist-light dark:bg-dark-cardElevated border border-mist dark:border-dark-border p-3 rounded-card text-center">
            <span className="text-[11px] font-medium text-ink-muted dark:text-dark-textMuted block">DAP / FACT 20:20 (50kg)</span>
            <span className="text-lg font-heading font-bold text-ink dark:text-dark-text block mt-1">
              {result.totalDapBags} Bags
            </span>
            <span className="text-[10px] text-ink-light dark:text-dark-textMuted">Basal Nutrition</span>
          </div>

          <div className="bg-mist-light dark:bg-dark-cardElevated border border-mist dark:border-dark-border p-3 rounded-card text-center">
            <span className="text-[11px] font-medium text-ink-muted dark:text-dark-textMuted block">Organic Bio-Compost</span>
            <span className="text-lg font-heading font-bold text-ink dark:text-dark-text block mt-1">
              {result.totalVermicompostBags} Bags
            </span>
            <span className="text-[10px] text-ink-light dark:text-dark-textMuted">Coir Pith & Neem</span>
          </div>
        </div>

        {/* Financial projections banner */}
        <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 p-4 rounded-card">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Estimated Crop Input Cost
              </span>
              <div className="text-2xl font-heading font-bold text-amber-900 dark:text-amber-100">
                {formatINR(result.costs.totalInputCost)}
              </div>
            </div>

            <div className="border-l border-amber-300/80 dark:border-amber-800 pl-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Expected Harvest Revenue ({result.projections.estimatedYieldQuintal} Qtl)
              </span>
              <div className="text-2xl font-heading font-bold text-forest dark:text-leaf">
                {formatINR(result.projections.estimatedGrossRevenue)}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="harvest"
            leftIcon={<ShoppingBag className="w-4 h-4" />}
            onClick={handleAddBundleToCart}
          >
            Add Ready-Made UzhavanKit ({formatINR(result.costs.totalInputCost)})
          </Button>
        </div>
      </div>
    </Modal>
  );
};
