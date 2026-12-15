export type ShopCategory =
  | 'Bio-Fertilizers'
  | 'Liquid Bio-Fertilizers'
  | 'Organic Fertilizer'
  | 'Organic Manures (Bags)'
  | 'Uncategorized';

export interface ShopProduct {
  id: string;
  name: string;
  subtitle: string;
  category: ShopCategory;
  price: number;
  popularity: number;
  rating: number;
  bagColor: 'white' | 'yellow';
  accentColor: string;
  discountPercent?: number;
  featuredActions?: boolean;
  description: string;
}

export const SHOP_CATEGORIES: ShopCategory[] = [
  'Bio-Fertilizers',
  'Liquid Bio-Fertilizers',
  'Organic Fertilizer',
  'Organic Manures (Bags)',
  'Uncategorized',
];

export const SORT_OPTIONS = [
  { id: 'default', label: 'Default sorting' },
  { id: 'popularity', label: 'Sort by popularity' },
  { id: 'rating', label: 'Sort by average rating' },
  { id: 'latest', label: 'Sort by latest' },
  { id: 'price-asc', label: 'Sort by price: low to high' },
  { id: 'price-desc', label: 'Sort by price: high to low' },
] as const;

export type SortOptionId = (typeof SORT_OPTIONS)[number]['id'];

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'azospirillum',
    name: 'Azospirillum (Bio Fertilizers)-IS:14806',
    subtitle: 'Azospirillum',
    category: 'Bio-Fertilizers',
    price: 520,
    popularity: 88,
    rating: 4.8,
    bagColor: 'white',
    accentColor: '#0284C7',
    description:
      'Nitrogen-fixing bio-fertilizer formulated to boost root growth and natural nitrogen availability in cereal and vegetable crops.',
  },
  {
    id: 'azotobacter',
    name: 'Azotobacter (Bio Fertilizers)-IS:9138',
    subtitle: 'Azotobacter',
    category: 'Bio-Fertilizers',
    price: 540,
    popularity: 85,
    rating: 4.7,
    bagColor: 'white',
    accentColor: '#B45309',
    description:
      'Free-living nitrogen fixer that enhances seed germination and supports vigorous vegetative growth.',
  },
  {
    id: 'bio-enriched-organic-manure',
    name: 'Bio-Enriched Organic Manure',
    subtitle: 'Bio-Enriched Manure',
    category: 'Organic Manures (Bags)',
    price: 480,
    popularity: 82,
    rating: 4.6,
    bagColor: 'white',
    accentColor: '#DC2626',
    description:
      'Composted organic manure enriched with beneficial soil microbes for long-lasting soil fertility.',
  },
  {
    id: 'castorseed-cake',
    name: 'Castorseed Cake IS 3029 (V2)',
    subtitle: 'Castorseed Cake',
    category: 'Organic Fertilizer',
    price: 620,
    popularity: 79,
    rating: 4.5,
    bagColor: 'white',
    accentColor: '#1D4ED8',
    description:
      'Natural oilcake fertilizer rich in organic nitrogen and micronutrients for balanced crop nourishment.',
  },
  {
    id: 'city-compost-v2',
    name: 'City Compost (V2)',
    subtitle: 'City Compost',
    category: 'Organic Manures (Bags)',
    price: 390,
    popularity: 90,
    rating: 4.8,
    bagColor: 'white',
    accentColor: '#15803D',
    description:
      'Stabilized organic humus that improves soil aeration, moisture retention, and microbial activity.',
  },
  {
    id: 'liquid-consortia-v2',
    name: 'Liquid Consortia (V2)',
    subtitle: 'Liquid Consortia',
    category: 'Liquid Bio-Fertilizers',
    price: 780,
    popularity: 92,
    rating: 4.9,
    bagColor: 'white',
    accentColor: '#7C3AED',
    description:
      'Multi-strain liquid bio-fertilizer supplying Nitrogen, Phosphorus, and Potash-mobilizing microbes.',
  },
  {
    id: 'lfom',
    name: 'Liquid Fermented Organic Manure (LFOM)',
    subtitle: 'LFOM Manure',
    category: 'Liquid Bio-Fertilizers',
    price: 850,
    popularity: 84,
    rating: 4.7,
    bagColor: 'white',
    accentColor: '#2563EB',
    description:
      'Fast-acting fermented organic liquid nutrition ideal for drip irrigation and foliar application.',
  },
  {
    id: 'neem-cake-shop',
    name: 'Neem Cake (Neemkhali)',
    subtitle: 'Neem Cake',
    category: 'Organic Manures (Bags)',
    price: 650,
    popularity: 98,
    rating: 4.9,
    bagColor: 'white',
    accentColor: '#1E40AF',
    discountPercent: 16,
    featuredActions: true,
    description:
      '100% pure cold-pressed neem kernel cake that nourishes crops while protecting roots from soil pests.',
  },
  {
    id: 'organic-manure-v2',
    name: 'Organic Manure (V2)',
    subtitle: 'Organic Manure',
    category: 'Organic Manures (Bags)',
    price: 450,
    popularity: 91,
    rating: 4.8,
    bagColor: 'white',
    accentColor: '#DC2626',
    description:
      'Farm-tested organic manure from Bundi that restores soil humus and supports chemical-free farming.',
  },
  {
    id: 'prom-v2-shop',
    name: 'Phosphate Rich Organic Manure (PROM) (V2)',
    subtitle: 'PROM Manure',
    category: 'Organic Fertilizer',
    price: 680,
    popularity: 95,
    rating: 4.9,
    bagColor: 'yellow',
    accentColor: '#B91C1C',
    description:
      'High-grade organic phosphorus alternative to DAP that prevents phosphorus fixation in soil.',
  },
  {
    id: 'psb-shop',
    name: 'Phosphate Solubilizing Bacteria (PSB)',
    subtitle: 'PSB Bio-Fertilizer',
    category: 'Bio-Fertilizers',
    price: 720,
    popularity: 87,
    rating: 4.7,
    bagColor: 'white',
    accentColor: '#047857',
    description:
      'Unlocks insoluble soil phosphates naturally to accelerate root branching and flowering.',
  },
  {
    id: 'kmb-shop',
    name: 'Potassium Mobilizing Bio-Fertilizer (KMB)',
    subtitle: 'KMB Bio-Fertilizer',
    category: 'Liquid Bio-Fertilizers',
    price: 760,
    popularity: 86,
    rating: 4.8,
    bagColor: 'white',
    accentColor: '#4338CA',
    description:
      'Mobilizes bound soil potassium to improve fruit quality, grain filling, and drought resilience.',
  },
  {
    id: 'rhizobium',
    name: 'Rhizobium Inoculants (Bio Fertilizer)-IS:8268',
    subtitle: 'Rhizobium',
    category: 'Bio-Fertilizers',
    price: 560,
    popularity: 77,
    rating: 4.6,
    bagColor: 'white',
    accentColor: '#D97706',
    description:
      'Symbiotic nitrogen-fixing inoculant specially formulated for pulses, groundnut, and leguminous crops.',
  },
  {
    id: 'vermicompost-v2-shop',
    name: 'Vermicompost (V2)',
    subtitle: 'Vermicompost',
    category: 'Organic Manures (Bags)',
    price: 420,
    popularity: 96,
    rating: 4.9,
    bagColor: 'white',
    accentColor: '#1D4ED8',
    description:
      'Rich earthworm-casted organic manure packed with humus, enzymes, and beneficial soil microbes.',
  },
  {
    id: 'zsb',
    name: 'Zinc Solubilizing Biofertilizers (ZSB)',
    subtitle: 'ZSB Bio-Fertilizer',
    category: 'Bio-Fertilizers',
    price: 790,
    popularity: 81,
    rating: 4.7,
    bagColor: 'white',
    accentColor: '#6D28D9',
    description:
      'Solubilizes fixed soil zinc to prevent zinc deficiency and boost crop enzyme activity.',
  },
];
