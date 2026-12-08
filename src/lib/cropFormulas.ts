export interface CropRecommendation {
  cropName: string;
  season: string;
  seedsKgPerAcre: number;
  seedProductName: string;
  seedPriceEstimate: number;
  ureaBagsPerAcre: number;
  dapBagsPerAcre: number;
  potashBagsPerAcre: number;
  vermicompostBagsPerAcre: number;
  estimatedHarvestYieldQuintalPerAcre: number;
  estimatedGrossRevenuePerAcre: number;
}

export const cropDatabase: Record<string, CropRecommendation> = {
  ponni_paddy: {
    cropName: 'Thanjavur Ponni Paddy (தஞ்சாவூர் பொன்னி நெல்)',
    season: 'Samba / Kuruvai',
    seedsKgPerAcre: 15,
    seedProductName: 'TNAU Certified CR-1009 Sub-1 Ponni Paddy Foundation Seeds (15kg)',
    seedPriceEstimate: 1420,
    ureaBagsPerAcre: 3,
    dapBagsPerAcre: 1.5,
    potashBagsPerAcre: 1,
    vermicompostBagsPerAcre: 5,
    estimatedHarvestYieldQuintalPerAcre: 26,
    estimatedGrossRevenuePerAcre: 81900, // 26 qtl * ₹3,150/qtl
  },
  erode_turmeric: {
    cropName: 'Erode Salem Turmeric (ஈரோடு மஞ்சள் கிழங்கு)',
    season: 'Aadi Pattam / Perennial',
    seedsKgPerAcre: 800, // 800 kg mother rhizomes per acre
    seedProductName: 'Erode GI-Tagged High-Curcumin Mother Seed Rhizomes (800kg)',
    seedPriceEstimate: 18500,
    ureaBagsPerAcre: 3.5,
    dapBagsPerAcre: 2,
    potashBagsPerAcre: 2.5,
    vermicompostBagsPerAcre: 8,
    estimatedHarvestYieldQuintalPerAcre: 28,
    estimatedGrossRevenuePerAcre: 358400, // 28 qtl * ₹12,800/qtl
  },
  guntur_chilli: {
    cropName: 'Guntur Teja Red Chilli (குண்டூர் கார மிளகாய்)',
    season: 'Kharif / Rabi',
    seedsKgPerAcre: 0.25, // 250g nursery seeds
    seedProductName: 'Guntur Teja Hybrid Hot Red Chilli Foundation Seeds (250g)',
    seedPriceEstimate: 1650,
    ureaBagsPerAcre: 3,
    dapBagsPerAcre: 2,
    potashBagsPerAcre: 2,
    vermicompostBagsPerAcre: 6,
    estimatedHarvestYieldQuintalPerAcre: 16,
    estimatedGrossRevenuePerAcre: 312000, // 16 qtl * ₹19,500/qtl
  },
  pollachi_coconut: {
    cropName: 'Pollachi Dwarf-x-Tall Coconut (பொள்ளாச்சி தென்னை)',
    season: 'All Season Perennial',
    seedsKgPerAcre: 65, // 65 saplings per acre
    seedProductName: 'Pollachi Certified T-x-D High-Yield Hybrid Coconut Seedlings (65 Pl)',
    seedPriceEstimate: 11700, // 65 * ₹180
    ureaBagsPerAcre: 2,
    dapBagsPerAcre: 1,
    potashBagsPerAcre: 3,
    vermicompostBagsPerAcre: 10,
    estimatedHarvestYieldQuintalPerAcre: 95, // 9,500 nuts ~ 95 qtl equivalent
    estimatedGrossRevenuePerAcre: 247000, // 9,500 nuts * ₹26/nut
  },
  banana_grand_naine: {
    cropName: 'Theni G-9 Grand Naine Banana (தேனி வாழை)',
    season: 'Annual Crop',
    seedsKgPerAcre: 1000, // 1000 tissue culture suckers
    seedProductName: 'NRCB Certified G-9 Grand Naine Tissue Culture Suckers (1000 Pcs)',
    seedPriceEstimate: 16000,
    ureaBagsPerAcre: 4,
    dapBagsPerAcre: 2,
    potashBagsPerAcre: 4,
    vermicompostBagsPerAcre: 12,
    estimatedHarvestYieldQuintalPerAcre: 320,
    estimatedGrossRevenuePerAcre: 448000,
  },
  sugarcane_co86032: {
    cropName: 'Co-86032 High-Brix Sugarcane (கரும்பு)',
    season: 'Early Season',
    seedsKgPerAcre: 2500, // 2.5 tonnes setts
    seedProductName: 'SBI Coimbatore Co-86032 Pure Foundation Setts (2.5 Tons)',
    seedPriceEstimate: 9500,
    ureaBagsPerAcre: 4.5,
    dapBagsPerAcre: 2,
    potashBagsPerAcre: 2.5,
    vermicompostBagsPerAcre: 6,
    estimatedHarvestYieldQuintalPerAcre: 550, // 55 tons
    estimatedGrossRevenuePerAcre: 187000,
  },
  advanta_hybrid_maize: {
    cropName: 'Advanta PAC 751 / Syngenta NK Maize (மக்காச்சோளம்)',
    season: 'Kharif / Rabi / Adipattam',
    seedsKgPerAcre: 8, // 8 kg hybrid seeds per acre (2x 4kg packs)
    seedProductName: 'Advanta PAC 751 Elite / Syngenta NK 6240 Hybrid Maize Seeds (8kg)',
    seedPriceEstimate: 3700, // 2 packs @ ~₹1,850
    ureaBagsPerAcre: 3,
    dapBagsPerAcre: 1.5,
    potashBagsPerAcre: 1,
    vermicompostBagsPerAcre: 4,
    estimatedHarvestYieldQuintalPerAcre: 42,
    estimatedGrossRevenuePerAcre: 105000, // 42 qtl * ₹2,500/qtl
  },
  rasi_hybrid_cotton: {
    cropName: 'Rasi 659 BG-II Bollgard Cotton (பருத்தி)',
    season: 'Kharif / Winter Irrigated',
    seedsKgPerAcre: 1, // 2 packets of 475g ~ 0.95kg
    seedProductName: 'Rasi 659 (RCH-659 BG-II) Heavy Bollgard Hybrid Cotton Seeds (2 Packets)',
    seedPriceEstimate: 1720, // 2 packs @ ₹860
    ureaBagsPerAcre: 2.5,
    dapBagsPerAcre: 1.5,
    potashBagsPerAcre: 1.5,
    vermicompostBagsPerAcre: 5,
    estimatedHarvestYieldQuintalPerAcre: 14,
    estimatedGrossRevenuePerAcre: 109200, // 14 qtl * ₹7,800/qtl
  },
  seeraga_samba: {
    cropName: 'Seeraga Samba Heritage Biryani Paddy (சீரக சம்பா நெல்)',
    season: 'Samba / Thaladi (Aug - Jan)',
    seedsKgPerAcre: 12,
    seedProductName: 'Chettinad Pure Seeraga Samba Traditional Heritage Foundation Seeds (12kg)',
    seedPriceEstimate: 1680,
    ureaBagsPerAcre: 2.5,
    dapBagsPerAcre: 1.5,
    potashBagsPerAcre: 1,
    vermicompostBagsPerAcre: 6,
    estimatedHarvestYieldQuintalPerAcre: 21,
    estimatedGrossRevenuePerAcre: 142800, // 21 qtl * ₹6,800/qtl
  },
  dharmapuri_samai: {
    cropName: 'Dharmapuri Little Millet & Ragi (சாமை & கேழ்வரகு)',
    season: 'Adipattam / Purattasi Rainfed',
    seedsKgPerAcre: 4,
    seedProductName: 'TNAU Paiyur-2 High-Yield Samai & CO-15 Ragi Foundation Seeds (4kg)',
    seedPriceEstimate: 420,
    ureaBagsPerAcre: 1,
    dapBagsPerAcre: 1,
    potashBagsPerAcre: 0.5,
    vermicompostBagsPerAcre: 4,
    estimatedHarvestYieldQuintalPerAcre: 12,
    estimatedGrossRevenuePerAcre: 57600, // 12 qtl * ₹4,800/qtl
  },
  salem_mango: {
    cropName: 'Salem Malgova & Alphonso Mango Orchard (சேலம் மாம்பழம்)',
    season: 'Perennial Orchard',
    seedsKgPerAcre: 70, // 70 grafted grafts per acre
    seedProductName: 'GI Salem Certified Malgova & Alphonso Grafted Saplings (70 Pl)',
    seedPriceEstimate: 13650, // 70 * ₹195
    ureaBagsPerAcre: 2,
    dapBagsPerAcre: 1.5,
    potashBagsPerAcre: 2.5,
    vermicompostBagsPerAcre: 12,
    estimatedHarvestYieldQuintalPerAcre: 65,
    estimatedGrossRevenuePerAcre: 273000, // 65 qtl * ₹4,200/qtl
  },
  wayanad_pepper: {
    cropName: 'Wayanad Malabar Black Pepper & Cardamom (வயநாடு கருமிளகு)',
    season: 'Western Ghats Perennial',
    seedsKgPerAcre: 400, // 400 live rooted runners per acre
    seedProductName: 'IISR Thevam / Panniyur-1 Certified Pepper Runners (400 Pcs)',
    seedPriceEstimate: 22400, // 400 * ₹56
    ureaBagsPerAcre: 1.5,
    dapBagsPerAcre: 1,
    potashBagsPerAcre: 2,
    vermicompostBagsPerAcre: 8,
    estimatedHarvestYieldQuintalPerAcre: 7.5,
    estimatedGrossRevenuePerAcre: 480000, // 7.5 qtl * ₹64,000/qtl
  },
  dindigul_tomato: {
    cropName: 'Dindigul Arka Rakshak Hybrid Tomato (திண்டுக்கல் தக்காளி)',
    season: 'All Season Irrigated',
    seedsKgPerAcre: 0.15, // 150g hybrid seed
    seedProductName: 'IIHR Arka Rakshak Triple Disease Resistant F1 Hybrid Seeds (150g)',
    seedPriceEstimate: 2550,
    ureaBagsPerAcre: 4,
    dapBagsPerAcre: 2.5,
    potashBagsPerAcre: 3,
    vermicompostBagsPerAcre: 8,
    estimatedHarvestYieldQuintalPerAcre: 380, // 38 tons
    estimatedGrossRevenuePerAcre: 380000, // 380 qtl * ₹1,000/qtl
  },
  kovilpatti_urad: {
    cropName: 'Kovilpatti VBN-8 Blackgram / Urad (கோவில்பட்டி உளுந்து)',
    season: 'Rice Fallow / Purattasi Pattam',
    seedsKgPerAcre: 10,
    seedProductName: 'TNAU Certified VBN-8 High-Protein MYMV Resistant Seeds (10kg)',
    seedPriceEstimate: 1300,
    ureaBagsPerAcre: 1,
    dapBagsPerAcre: 1.5,
    potashBagsPerAcre: 1,
    vermicompostBagsPerAcre: 4,
    estimatedHarvestYieldQuintalPerAcre: 9,
    estimatedGrossRevenuePerAcre: 76500, // 9 qtl * ₹8,500/qtl
  },
  villupuram_groundnut: {
    cropName: 'Villupuram TMV-7 Bold Pod Groundnut (விழுப்புரம் நிலக்கடலை)',
    season: 'Chithirai / Karthigai Pattam',
    seedsKgPerAcre: 55,
    seedProductName: 'TNAU TMV-7 High-Oil Spanish Bunch Certified Groundnut Pod Seeds (55kg)',
    seedPriceEstimate: 7975,
    ureaBagsPerAcre: 1.5,
    dapBagsPerAcre: 2,
    potashBagsPerAcre: 1.5,
    vermicompostBagsPerAcre: 6,
    estimatedHarvestYieldQuintalPerAcre: 19,
    estimatedGrossRevenuePerAcre: 136800, // 19 qtl * ₹7,200/qtl
  },
};

export function calculateCropRequirements(cropKey: string, acres: number) {
  const crop = cropDatabase[cropKey] || cropDatabase.ponni_paddy;
  const safeAcres = Math.max(0.25, acres || 1);

  const totalSeedsKg = Math.round(crop.seedsKgPerAcre * safeAcres * 10) / 10;
  const totalUreaBags = Math.ceil(crop.ureaBagsPerAcre * safeAcres);
  const totalDapBags = Math.ceil(crop.dapBagsPerAcre * safeAcres);
  const totalPotashBags = Math.ceil(crop.potashBagsPerAcre * safeAcres);
  const totalVermicompostBags = Math.ceil(crop.vermicompostBagsPerAcre * safeAcres);
  
  // Pricing assumptions (Govt subsidized + Mandi rates in South India)
  const ureaCost = totalUreaBags * 268; // SPIC / FACT Urea standard ₹268/bag
  const dapCost = totalDapBags * 1350; // standard ₹1,350/bag
  const potashCost = totalPotashBags * 1700; // MOP ₹1,700/bag
  const vermicompostCost = totalVermicompostBags * 350; // ₹350/bag
  const seedCost = Math.round(crop.seedPriceEstimate * safeAcres);

  const totalInputCost = ureaCost + dapCost + potashCost + vermicompostCost + seedCost;
  const estimatedGrossRevenue = Math.round(crop.estimatedGrossRevenuePerAcre * safeAcres);
  const estimatedNetProfit = Math.max(0, estimatedGrossRevenue - totalInputCost - (safeAcres * 12000)); // South Indian drip/labour provision

  return {
    crop,
    acres: safeAcres,
    totalSeedsKg,
    totalUreaBags,
    totalDapBags,
    totalPotashBags,
    totalVermicompostBags,
    costs: {
      seedCost,
      ureaCost,
      dapCost,
      potashCost,
      vermicompostCost,
      totalInputCost,
    },
    projections: {
      estimatedYieldQuintal: Math.round(crop.estimatedHarvestYieldQuintalPerAcre * safeAcres),
      estimatedGrossRevenue,
      estimatedNetProfit,
    },
  };
}
