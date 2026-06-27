import type { Order, Customer, Coupon, DashboardStats, ActivityLog } from '@/types';
import { products } from './products';

export const customers: Customer[] = [
  { id: 'cust-1', name: 'Sarah Mitchell', email: 'sarah.m@email.com', phone: '+1 555-0101', orderCount: 8, totalSpent: 1245.00, createdAt: '2024-03-15', lastOrderAt: '2025-01-10', segment: 'vip', notes: 'Prefers express shipping' },
  { id: 'cust-2', name: 'James Chen', email: 'j.chen@email.com', phone: '+1 555-0102', orderCount: 3, totalSpent: 485.00, createdAt: '2024-07-22', lastOrderAt: '2024-12-20', segment: 'returning' },
  { id: 'cust-3', name: 'Emma Rodriguez', email: 'emma.r@email.com', phone: '+1 555-0103', orderCount: 1, totalSpent: 95.00, createdAt: '2025-01-05', lastOrderAt: '2025-01-05', segment: 'new' },
  { id: 'cust-4', name: 'Michael Park', email: 'm.park@email.com', phone: '+1 555-0104', orderCount: 12, totalSpent: 2890.00, createdAt: '2024-01-10', lastOrderAt: '2025-01-14', segment: 'vip' },
  { id: 'cust-5', name: 'Olivia Turner', email: 'olivia.t@email.com', phone: '+1 555-0105', orderCount: 5, totalSpent: 780.00, createdAt: '2024-05-30', lastOrderAt: '2024-11-15', segment: 'returning' },
  { id: 'cust-6', name: 'Daniel Kim', email: 'd.kim@email.com', phone: '+1 555-0106', orderCount: 0, totalSpent: 0, createdAt: '2024-09-01', segment: 'inactive' },
  { id: 'cust-7', name: 'Isabella Rossi', email: 'i.rossi@email.com', phone: '+1 555-0107', orderCount: 6, totalSpent: 1560.00, createdAt: '2024-04-18', lastOrderAt: '2025-01-12', segment: 'vip' },
  { id: 'cust-8', name: 'Alexander Wong', email: 'a.wong@email.com', phone: '+1 555-0108', orderCount: 2, totalSpent: 310.00, createdAt: '2024-10-12', lastOrderAt: '2024-12-28', segment: 'returning' },
];

export const orders: Order[] = [
  {
    id: 'ord-1', orderNumber: 'THR-2025-0001', customerId: 'cust-1', customerName: 'Sarah Mitchell', customerEmail: 'sarah.m@email.com',
    items: [
      { id: 'oi-1', productId: 'prod-2', productName: 'Tailored Wool Blazer', variantId: 'prod-2-ivory-m', color: 'Ivory', size: 'M', sku: 'ML-TWB-IV-M', price: 229, quantity: 1, total: 229, image: products[1].images[0].url },
      { id: 'oi-2', productId: 'prod-5', productName: 'Silk Midi Dress', variantId: 'prod-5-champagne-s', color: 'Champagne', size: 'S', sku: 'ML-SMD-CH-S', price: 245, quantity: 1, total: 245, image: products[4].images[0].url },
    ],
    subtotal: 474, shippingCost: 0, tax: 38.00, discount: 0, total: 512.00,
    status: 'delivered', paymentStatus: 'paid', paymentMethod: 'Credit Card', shippingMethod: 'Express Shipping',
    shippingAddress: { fullName: 'Sarah Mitchell', phone: '+1 555-0101', street: '123 Fashion Ave', city: 'New York', state: 'NY', postalCode: '10001', country: 'US' },
    billingAddress: { fullName: 'Sarah Mitchell', phone: '+1 555-0101', street: '123 Fashion Ave', city: 'New York', state: 'NY', postalCode: '10001', country: 'US' },
    trackingNumber: 'TRK-9876543210', createdAt: '2025-01-10T14:30:00Z', updatedAt: '2025-01-13T09:15:00Z',
  },
  {
    id: 'ord-2', orderNumber: 'THR-2025-0002', customerId: 'cust-4', customerName: 'Michael Park', customerEmail: 'm.park@email.com',
    items: [
      { id: 'oi-3', productId: 'prod-1', productName: 'Essential Cotton Tee', variantId: 'prod-1-black-l', color: 'Black', size: 'L', sku: 'AT-ECT-BL-L', price: 45, quantity: 2, total: 90, image: products[0].images[0].url },
      { id: 'oi-4', productId: 'prod-7', productName: 'High-Rise Straight Jeans', variantId: 'prod-7-raw-indigo-l', color: 'Raw Indigo', size: 'L', sku: 'UC-HSJ-RA-L', price: 165, quantity: 1, total: 165, image: products[6].images[0].url },
    ],
    subtotal: 255, shippingCost: 5.99, tax: 20.40, discount: 25.50, total: 255.89,
    status: 'shipped', paymentStatus: 'paid', paymentMethod: 'Credit Card', shippingMethod: 'Standard Shipping',
    shippingAddress: { fullName: 'Michael Park', phone: '+1 555-0104', street: '456 Style Blvd', city: 'Los Angeles', state: 'CA', postalCode: '90001', country: 'US' },
    billingAddress: { fullName: 'Michael Park', phone: '+1 555-0104', street: '456 Style Blvd', city: 'Los Angeles', state: 'CA', postalCode: '90001', country: 'US' },
    couponCode: 'WELCOME10', trackingNumber: 'TRK-1234567890', createdAt: '2025-01-14T10:00:00Z', updatedAt: '2025-01-15T16:45:00Z',
  },
  {
    id: 'ord-3', orderNumber: 'THR-2025-0003', customerId: 'cust-3', customerName: 'Emma Rodriguez', customerEmail: 'emma.r@email.com',
    items: [
      { id: 'oi-5', productId: 'prod-4', productName: 'Minimal Hoodie', variantId: 'prod-4-heather-grey-m', color: 'Heather Grey', size: 'M', sku: 'UC-MH-HG-M', price: 79, quantity: 1, total: 79, image: products[3].images[0].url },
    ],
    subtotal: 79, shippingCost: 5.99, tax: 6.32, discount: 0, total: 91.31,
    status: 'processing', paymentStatus: 'paid', paymentMethod: 'Cash On Delivery', shippingMethod: 'Standard Shipping',
    shippingAddress: { fullName: 'Emma Rodriguez', phone: '+1 555-0103', street: '789 Trend St', city: 'Miami', state: 'FL', postalCode: '33101', country: 'US' },
    billingAddress: { fullName: 'Emma Rodriguez', phone: '+1 555-0103', street: '789 Trend St', city: 'Miami', state: 'FL', postalCode: '33101', country: 'US' },
    createdAt: '2025-01-15T08:20:00Z', updatedAt: '2025-01-15T08:20:00Z',
  },
  {
    id: 'ord-4', orderNumber: 'THR-2025-0004', customerId: 'cust-7', customerName: 'Isabella Rossi', customerEmail: 'i.rossi@email.com',
    items: [
      { id: 'oi-6', productId: 'prod-3', productName: 'Oversized Trench Coat', variantId: 'prod-3-camel-s', color: 'Camel', size: 'S', sku: 'ML-OTC-CA-S', price: 395, quantity: 1, total: 395, image: products[2].images[0].url },
      { id: 'oi-7', productId: 'prod-8', productName: 'Cashmere Crew Sweater', variantId: 'prod-8-cream-s', color: 'Cream', size: 'S', sku: 'ND-CCS-CR-S', price: 189, quantity: 1, total: 189, image: products[7].images[0].url },
    ],
    subtotal: 584, shippingCost: 0, tax: 46.72, discount: 0, total: 630.72,
    status: 'confirmed', paymentStatus: 'paid', paymentMethod: 'Credit Card', shippingMethod: 'Free Shipping',
    shippingAddress: { fullName: 'Isabella Rossi', phone: '+1 555-0107', street: '321 Couture Lane', city: 'Chicago', state: 'IL', postalCode: '60601', country: 'US' },
    billingAddress: { fullName: 'Isabella Rossi', phone: '+1 555-0107', street: '321 Couture Lane', city: 'Chicago', state: 'IL', postalCode: '60601', country: 'US' },
    createdAt: '2025-01-12T11:45:00Z', updatedAt: '2025-01-12T14:00:00Z',
  },
  {
    id: 'ord-5', orderNumber: 'THR-2025-0005', customerId: 'cust-2', customerName: 'James Chen', customerEmail: 'j.chen@email.com',
    items: [
      { id: 'oi-8', productId: 'prod-6', productName: 'Relaxed Linen Shirt', variantId: 'prod-6-white-l', color: 'White', size: 'L', sku: 'ND-RLS-WH-L', price: 89, quantity: 1, total: 89, image: products[5].images[0].url },
      { id: 'oi-9', productId: 'prod-10', productName: 'Performance Track Pants', variantId: 'prod-10-black-l', color: 'Black', size: 'L', sku: 'UC-PTP-BL-L', price: 85, quantity: 1, total: 85, image: products[9].images[0].url },
    ],
    subtotal: 174, shippingCost: 0, tax: 13.92, discount: 0, total: 187.92,
    status: 'pending', paymentStatus: 'pending', paymentMethod: 'Bank Transfer', shippingMethod: 'Free Shipping',
    shippingAddress: { fullName: 'James Chen', phone: '+1 555-0102', street: '654 Modern Ave', city: 'San Francisco', state: 'CA', postalCode: '94102', country: 'US' },
    billingAddress: { fullName: 'James Chen', phone: '+1 555-0102', street: '654 Modern Ave', city: 'San Francisco', state: 'CA', postalCode: '94102', country: 'US' },
    createdAt: '2025-01-15T15:30:00Z', updatedAt: '2025-01-15T15:30:00Z',
  },
];

export const coupons: Coupon[] = [
  { id: 'coup-1', code: 'WELCOME10', description: '10% off for new customers', type: 'percentage', value: 10, minOrderAmount: 50, maxUses: 500, usedCount: 147, startDate: '2024-01-01', endDate: '2025-12-31', active: true },
  { id: 'coup-2', code: 'SUMMER25', description: '$25 off summer collection', type: 'fixed', value: 25, minOrderAmount: 100, maxUses: 200, usedCount: 89, startDate: '2025-04-01', endDate: '2025-08-31', active: true },
  { id: 'coup-3', code: 'VIP20', description: '20% off for VIP customers', type: 'percentage', value: 20, minOrderAmount: 0, maxUses: 100, usedCount: 34, startDate: '2025-01-01', endDate: '2025-06-30', active: true },
  { id: 'coup-4', code: 'FLASH50', description: '$50 off flash sale', type: 'fixed', value: 50, minOrderAmount: 200, maxUses: 50, usedCount: 50, startDate: '2025-01-10', endDate: '2025-01-12', active: false },
];

export const activityLogs: ActivityLog[] = [
  { id: 'log-1', userId: 'admin-1', userName: 'Admin User', action: 'created', entity: 'product', entityId: 'prod-10', details: 'Created product "Performance Track Pants"', createdAt: '2025-01-14T10:30:00Z' },
  { id: 'log-2', userId: 'admin-1', userName: 'Admin User', action: 'updated', entity: 'order', entityId: 'ord-2', details: 'Updated order ATL-2025-0002 status to "shipped"', createdAt: '2025-01-15T16:45:00Z' },
  { id: 'log-3', userId: 'admin-1', userName: 'Admin User', action: 'updated', entity: 'product', entityId: 'prod-4', details: 'Updated sale price for "Minimal Hoodie"', createdAt: '2025-01-15T09:00:00Z' },
  { id: 'log-4', userId: 'admin-1', userName: 'Admin User', action: 'created', entity: 'coupon', entityId: 'coup-4', details: 'Created coupon "FLASH50"', createdAt: '2025-01-10T08:00:00Z' },
  { id: 'log-5', userId: 'admin-1', userName: 'Admin User', action: 'updated', entity: 'settings', entityId: 'store', details: 'Updated shipping methods', createdAt: '2025-01-09T14:20:00Z' },
];

export const dashboardStats: DashboardStats = {
  revenue: { total: 24680, change: 12.5, period: 'vs last month' },
  orders: { total: 156, change: 8.3, period: 'vs last month' },
  customers: { total: 89, change: 15.2, period: 'vs last month' },
  avgOrderValue: { total: 158.20, change: 3.8, period: 'vs last month' },
  recentOrders: orders.slice(0, 5),
  topProducts: [
    { product: products[0], sold: 124, revenue: 5580 },
    { product: products[7], sold: 76, revenue: 14364 },
    { product: products[3], sold: 89, revenue: 7031 },
    { product: products[6], sold: 98, revenue: 16170 },
    { product: products[1], sold: 67, revenue: 15343 },
  ],
  salesChart: [
    { date: 'Jan 1', revenue: 1200, orders: 8 },
    { date: 'Jan 2', revenue: 980, orders: 6 },
    { date: 'Jan 3', revenue: 1450, orders: 10 },
    { date: 'Jan 4', revenue: 1890, orders: 12 },
    { date: 'Jan 5', revenue: 1320, orders: 9 },
    { date: 'Jan 6', revenue: 2100, orders: 14 },
    { date: 'Jan 7', revenue: 1760, orders: 11 },
    { date: 'Jan 8', revenue: 2340, orders: 15 },
    { date: 'Jan 9', revenue: 1980, orders: 13 },
    { date: 'Jan 10', revenue: 2560, orders: 17 },
    { date: 'Jan 11', revenue: 2890, orders: 19 },
    { date: 'Jan 12', revenue: 2150, orders: 14 },
    { date: 'Jan 13', revenue: 1870, orders: 12 },
    { date: 'Jan 14', revenue: 2430, orders: 16 },
  ],
};
