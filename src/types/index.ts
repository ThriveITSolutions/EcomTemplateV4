// Core domain types for the e-commerce platform

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  brand: string;
  sku: string;
  categoryId: string;
  categoryName: string;
  collectionIds: string[];
  gender: 'men' | 'women' | 'unisex' | 'kids';
  material: string;
  season: string;
  tags: string[];
  basePrice: number;
  salePrice?: number;
  images: ProductImage[];
  variants: ProductVariant[];
  sizeChart?: SizeChart;
  status: 'active' | 'draft' | 'archived';
  featured: boolean;
  newArrival: boolean;
  bestSeller: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  position: number;
  isDefault: boolean;
}

export interface ProductVariant {
  id: string;
  productId: string;
  color: string;
  colorHex: string;
  size: string;
  sku: string;
  price: number;
  salePrice?: number;
  stock: number;
  images: ProductImage[];
  isDefault: boolean;
}

export interface SizeChart {
  headers: string[];
  rows: Array<{ size: string; measurements: string[] }>;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
  parentId?: string;
  productCount: number;
  position: number;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
  featured: boolean;
  season?: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  description?: string;
}

export interface CartItem {
  id: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  shippingMethod: string;
  shippingAddress: Address;
  billingAddress: Address;
  notes?: string;
  trackingNumber?: string;
  couponCode?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  variantId: string;
  color: string;
  size: string;
  sku: string;
  price: number;
  quantity: number;
  total: number;
  image: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded' | 'partially_refunded';

export interface Address {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  addresses?: Address[];
  orderCount: number;
  totalSpent: number;
  createdAt: string;
  lastOrderAt?: string;
  segment: 'new' | 'returning' | 'vip' | 'inactive';
  notes?: string;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrderAmount: number;
  maxUses: number;
  usedCount: number;
  startDate: string;
  endDate: string;
  active: boolean;
}

export interface Review {
  id: string;
  productId: string;
  customerId: string;
  customerName: string;
  rating: number;
  title: string;
  comment: string;
  verified: boolean;
  createdAt: string;
}

export interface HomepageSection {
  id: string;
  type: 'hero' | 'featured-products' | 'new-arrivals' | 'best-sellers' | 'collections' | 'categories' | 'promotions' | 'testimonials' | 'newsletter' | 'custom-content' | 'lookbook';
  title?: string;
  subtitle?: string;
  position: number;
  enabled: boolean;
  config: Record<string, unknown>;
}

export interface DashboardStats {
  revenue: { total: number; change: number; period: string };
  orders: { total: number; change: number; period: string };
  customers: { total: number; change: number; period: string };
  avgOrderValue: { total: number; change: number; period: string };
  recentOrders: Order[];
  topProducts: Array<{ product: Product; sold: number; revenue: number }>;
  salesChart: Array<{ date: string; revenue: number; orders: number }>;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin' | 'manager' | 'editor';
  avatar?: string;
  permissions: string[];
  lastLogin: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  entity: string;
  entityId: string;
  details: string;
  createdAt: string;
}

export interface InventoryLog {
  id: string;
  productId: string;
  productName: string;
  variantId: string;
  variantSku: string;
  previousStock: number;
  newStock: number;
  adjustment: number;
  reason: string;
  userId: string;
  createdAt: string;
}
