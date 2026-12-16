import { ImageSourcePropType } from 'react-native';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroSlide {
  id: string;
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle?: string;
  ctaLabel: string;
}

export interface FeatureTickerItem {
  id: string;
  icon: 'tractor' | 'globe' | 'leaf' | 'sprout';
  label: string;
}

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  image: ImageSourcePropType;
  badgeText?: string;
  bagColor: 'white' | 'yellow';
  accentColor: string;
  discountPercent?: number;
  featuredActions?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: 'calendar-check' | 'truck-fast' | 'book' | 'trophy';
}

export type ProjectCategory = 'ALL' | 'FARMING' | 'FARM HOUSE';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  imageKey: 'potatoes' | 'wheat' | 'castor' | 'groundnut' | 'farmhouse';
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'products', label: 'All Products', href: '#products' },
  { id: 'contact', label: 'Contact', href: '#contact' },
  { id: 'blog', label: 'Blog', href: '#blog' },
  { id: 'account', label: 'My Account', href: '#account' },
];

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/profile.php?id=61597390181449',
  instagram: 'https://www.instagram.com/terr.abotanics',
  youtube: 'https://www.youtube.com/channel/UCs1xHsLt4AYvE9ZiyVaQ1aA',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    badge: 'Rooted in Bundi, Rajasthan',
    titleLine1: 'Natural Soil Nutrition',
    titleLine2: 'for Thriving Rajasthan Farms',
    ctaLabel: 'Contact us',
  },
  {
    id: 'slide-2',
    badge: '100% Chemical-Free & Eco-Safe',
    titleLine1: 'Enriching Soil Naturally',
    titleLine2: 'from Root to Harvest',
    subtitle:
      'We consistently deliver reliable, farm-tested organic manures\nfrom Bundi, Rajasthan for lasting soil fertility',
    ctaLabel: 'Contact us',
  },
];

export const FEATURE_TICKER_ITEMS: FeatureTickerItem[] = [
  { id: 'f1', icon: 'tractor', label: 'Bundi Farm-Tested Manure' },
  { id: 'f2', icon: 'globe', label: 'Regenerative Soil Nutrition' },
  { id: 'f3', icon: 'leaf', label: '100% Organic Manure' },
  { id: 'f4', icon: 'sprout', label: 'Bio-Enriched Compost' },
];

export const TOP_SELLING_PRODUCTS: ProductItem[] = [
  {
    id: 'neem-cake',
    name: 'Neem Cake Organic Manure',
    subtitle: 'Neem Cake',
    image: require('../../assets/images/NEEM_CAKE.png'),
    bagColor: 'white',
    accentColor: '#1E40AF',
    discountPercent: 16,
    featuredActions: true,
  },
  {
    id: 'prom-v2',
    name: 'Phosphate Rich Organic Manure (PROM)',
    subtitle: 'PROM Manure',
    image: require('../../assets/images/PROM.png'),
    bagColor: 'yellow',
    accentColor: '#B91C1C',
  },
  {
    id: 'vermicompost-v2',
    name: 'Pure Farm Vermicompost',
    subtitle: 'Vermicompost',
    image: require('../../assets/images/VERMICOMPOST_V2.png'),
    bagColor: 'white',
    accentColor: '#1D4ED8',
  },
  {
    id: 'organic-manure-v2',
    name: 'Enriched Organic Manure',
    subtitle: 'Organic Manure',
    image: require('../../assets/images/ORGANIC_MANURE_V2.png'),
    bagColor: 'white',
    accentColor: '#DC2626',
  },
  {
    id: 'city-compost',
    name: 'Bio Compost Soil Booster',
    subtitle: 'Bio Compost',
    image: require('../../assets/images/CITY_COMPOST.png'),
    bagColor: 'white',
    accentColor: '#15803D',
  },
];

export const SERVICES_ITEMS: ServiceItem[] = [
  {
    id: 'easy-returns',
    title: 'Hassle-Free Returns',
    icon: 'calendar-check',
  },
  {
    id: 'fast-shipping',
    title: 'Timely Farm Delivery',
    icon: 'truck-fast',
  },
  {
    id: 'detailed-docs',
    title: 'Complete Soil Guidance',
    icon: 'book',
  },
  {
    id: 'organic-products',
    title: '100% Pure Organic Inputs',
    icon: 'trophy',
  },
];

export const PROJECT_FILTERS: ProjectCategory[] = [
  'ALL',
  'FARMING',
  'FARM HOUSE',
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Organic Potato Harvest',
    category: 'FARMING',
    imageKey: 'potatoes',
  },
  {
    id: 'proj-2',
    title: 'High-Yield Wheat Crop',
    category: 'FARMING',
    imageKey: 'wheat',
  },
  {
    id: 'proj-3',
    title: 'Organic Castor Cultivation',
    category: 'FARMING',
    imageKey: 'castor',
  },
  {
    id: 'proj-4',
    title: 'Sustainable Groundnut Rows',
    category: 'FARMING',
    imageKey: 'groundnut',
  },
  {
    id: 'proj-5',
    title: 'Eco Farm House & Nursery',
    category: 'FARM HOUSE',
    imageKey: 'farmhouse',
  },
];
