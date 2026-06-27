// Store Configuration - White-label config that changes per client deployment
export interface StoreConfig {
  name: string;
  tagline: string;
  description: string;
  currency: { code: string; symbol: string; position: 'before' | 'after' };
  logo?: string;
  theme: ThemeConfig;
  features: FeatureFlags;
  seo: SEOConfig;
  shipping: ShippingConfig;
  checkout: CheckoutConfig;
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontHeading: string;
  fontBody: string;
  headerLayout: 'centered' | 'left-aligned' | 'minimal';
  footerLayout: 'standard' | 'minimal' | 'extended';
  productCardStyle: 'minimal' | 'detailed' | 'overlay';
  heroStyle: 'fullwidth' | 'split' | 'carousel';
}

export interface FeatureFlags {
  wishlist: boolean;
  reviews: boolean;
  guestCheckout: boolean;
  coupons: boolean;
  inventoryTracking: boolean;
  wholesalePricing: boolean;
  blog: boolean;
  newsletter: boolean;
  sizeChart: boolean;
  recentlyViewed: boolean;
  recommendations: boolean;
  lookbooks: boolean;
  compareProducts: boolean;
  quickView: boolean;
}

export interface SEOConfig {
  titleTemplate: string;
  defaultDescription: string;
  ogImage?: string;
  twitterHandle?: string;
}

export interface ShippingConfig {
  freeShippingThreshold: number;
  defaultMethod: string;
  methods: Array<{
    id: string;
    name: string;
    description: string;
    price: number;
    estimatedDays: string;
    enabled: boolean;
  }>;
}

export interface CheckoutConfig {
  requireAccount: boolean;
  enableGuestCheckout: boolean;
  enableCOD: boolean;
  enableBankTransfer: boolean;
  termsRequired: boolean;
}

export const defaultStoreConfig: StoreConfig = {
  name: 'ThriveEtemplateV4',
  tagline: 'Curated Fashion, Timeless Style',
  description: 'Discover premium fashion collections crafted for the modern individual.',
  currency: { code: 'USD', symbol: '$', position: 'before' },
  theme: {
    primaryColor: '#1a1a1a',
    secondaryColor: '#f5f5f5',
    accentColor: '#9333ea',
    fontHeading: 'Playfair Display',
    fontBody: 'Inter',
    headerLayout: 'centered',
    footerLayout: 'standard',
    productCardStyle: 'minimal',
    heroStyle: 'fullwidth',
  },
  features: {
    wishlist: true,
    reviews: true,
    guestCheckout: true,
    coupons: true,
    inventoryTracking: true,
    wholesalePricing: false,
    blog: true,
    newsletter: true,
    sizeChart: true,
    recentlyViewed: true,
    recommendations: true,
    lookbooks: true,
    compareProducts: false,
    quickView: true,
  },
  seo: {
    titleTemplate: '%s | ThriveEtemplateV4',
    defaultDescription: 'Discover curated fashion collections. Premium clothing and accessories.',
  },
  shipping: {
    freeShippingThreshold: 100,
    defaultMethod: 'standard',
    methods: [
      { id: 'standard', name: 'Standard Shipping', description: '5-7 business days', price: 5.99, estimatedDays: '5-7', enabled: true },
      { id: 'express', name: 'Express Shipping', description: '2-3 business days', price: 12.99, estimatedDays: '2-3', enabled: true },
      { id: 'overnight', name: 'Overnight Shipping', description: 'Next business day', price: 24.99, estimatedDays: '1', enabled: true },
      { id: 'free', name: 'Free Shipping', description: `Free on orders over $100`, price: 0, estimatedDays: '5-7', enabled: true },
    ],
  },
  checkout: {
    requireAccount: false,
    enableGuestCheckout: true,
    enableCOD: true,
    enableBankTransfer: false,
    termsRequired: true,
  },
};
