export interface StoreConfig {
  /**
   * Optional Google Maps link to the physical store location.
   * Example: "https://maps.google.com/?q=..."
   * Leave as null to scroll smoothly to the configurable store info panel.
   */
  googleMapsUrl: string | null;
  storeName: string;
  storeNote: string;
}

export const STORE_CONFIG: StoreConfig = {
  googleMapsUrl: null,
  storeName: 'Authorized MOLINOL® Retail Store',
  storeNote: 'Visit your nearest participating MOLINOL® retailer or authorized lubricant outlet to avail eligible in-store offers.',
};

export interface OfferStage {
  id: number;
  amount: number;
  fromAmount: number;
  emoji: string;
  extraEmojis?: string[];
  headline: string;
  cardTitle: string;
  accentColor: string;
  badgeText: string;
}

export const OFFER_STAGES: OfferStage[] = [
  {
    id: 1,
    amount: 50,
    fromAmount: 0,
    emoji: '🎉',
    headline: 'The Savings Begin!',
    cardTitle: 'Start Saving',
    accentColor: '#FFEB00',
    badgeText: 'STARTER OFFER',
  },
  {
    id: 2,
    amount: 100,
    fromAmount: 50,
    emoji: '😍',
    headline: 'It Gets Even Better!',
    cardTitle: 'Double the Excitement',
    accentColor: '#FFD700',
    badgeText: 'VALUE BOOST',
  },
  {
    id: 3,
    amount: 150,
    fromAmount: 100,
    emoji: '🔥',
    headline: 'More Power. More Savings!',
    cardTitle: 'Bigger Savings',
    accentColor: '#E30613',
    badgeText: 'POWER DEAL',
  },
  {
    id: 4,
    amount: 200,
    fromAmount: 150,
    emoji: '🎁',
    extraEmojis: ['🎁', '🥳', '🎊'],
    headline: 'The Biggest Savings Await!',
    cardTitle: 'Maximum Savings',
    accentColor: '#FFD700',
    badgeText: 'TOP SAVINGS',
  },
];

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  accent: 'gold' | 'red' | 'blue';
}

export const MOLINOL_PRODUCTS: ProductItem[] = [
  {
    id: 'power-15w40',
    name: 'MOLINOL Power 15W40',
    subtitle: 'Heavy Duty Engine Oil',
    image: '/products/power-15w40.png',
    accent: 'gold',
  },
  {
    id: 'super-power-15w40',
    name: 'MOLINOL Super Power 15W40',
    subtitle: 'High-Performance Protection',
    image: '/products/super-power-15w40.png',
    accent: 'red',
  },
  {
    id: 'tractor-15w40',
    name: 'MOLINOL Tractor 15W40',
    subtitle: 'Agricultural Power Formula',
    image: '/products/tractor-15w40.png',
    accent: 'blue',
  },
  {
    id: 'hydraulic-oil',
    name: 'MOLINOL Hydraulic Oil',
    subtitle: 'Smooth Fluid Precision',
    image: '/products/hydraulic-oil.png',
    accent: 'gold',
  },
  {
    id: 'gear-oil',
    name: 'MOLINOL Gear Oil',
    subtitle: 'Extreme Pressure Shield',
    image: '/products/gear-oil.png',
    accent: 'blue',
  },
];
