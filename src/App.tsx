import { HashRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

// Storefront
import { Header } from '@/components/storefront/Header';
import { Footer } from '@/components/storefront/Footer';
import { CartDrawer } from '@/components/storefront/CartDrawer';
import { HomePage } from '@/pages/storefront/HomePage';
import { ProductsPage } from '@/pages/storefront/ProductsPage';
import { ProductDetailPage } from '@/pages/storefront/ProductDetailPage';
import { CollectionsPage } from '@/pages/storefront/CollectionsPage';

// Admin
import { AdminLayout } from '@/components/admin/AdminLayout';
import { DashboardPage } from '@/pages/admin/DashboardPage';
import { AdminProductsPage } from '@/pages/admin/ProductsPage';
import { AdminOrdersPage } from '@/pages/admin/OrdersPage';
import { AdminCustomersPage } from '@/pages/admin/CustomersPage';
import { AdminInventoryPage } from '@/pages/admin/InventoryPage';
import { AdminMarketingPage } from '@/pages/admin/MarketingPage';
import { AdminContentPage } from '@/pages/admin/ContentPage';
import { AdminReportsPage } from '@/pages/admin/ReportsPage';
import { AdminSettingsPage } from '@/pages/admin/SettingsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function StorefrontLayout() {
  return (
    <>
      <Header />
      <CartDrawer />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        {/* Storefront Routes */}
        <Route element={<StorefrontLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/account" element={<AccountPage />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="customers" element={<AdminCustomersPage />} />
          <Route path="inventory" element={<AdminInventoryPage />} />
          <Route path="marketing" element={<AdminMarketingPage />} />
          <Route path="content" element={<AdminContentPage />} />
          <Route path="reports" element={<AdminReportsPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

// Simple pages
function WishlistPage() {
  return (
    <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-brand-950 mb-4">Wishlist</h1>
      <p className="text-brand-500">Your saved items will appear here. Click the heart icon on any product to add it to your wishlist.</p>
    </div>
  );
}

function CheckoutPage() {
  return (
    <div className="pt-28 pb-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-brand-950 mb-8">Checkout</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-brand-200 p-6 space-y-4">
            <h2 className="text-lg font-semibold text-brand-900">Shipping Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-700">First Name</label>
                <input className="w-full border border-brand-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-700">Last Name</label>
                <input className="w-full border border-brand-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-brand-700">Email</label>
              <input type="email" className="w-full border border-brand-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-brand-700">Address</label>
              <input className="w-full border border-brand-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-700">City</label>
                <input className="w-full border border-brand-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-700">State</label>
                <input className="w-full border border-brand-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-brand-700">ZIP</label>
                <input className="w-full border border-brand-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-brand-200 p-6 space-y-4">
            <h2 className="text-lg font-semibold text-brand-900">Payment Method</h2>
            <div className="space-y-2">
              {['Credit Card', 'Cash on Delivery', 'Bank Transfer'].map((method) => (
                <label key={method} className="flex items-center gap-3 p-3 border border-brand-200 rounded-lg cursor-pointer hover:bg-brand-50">
                  <input type="radio" name="payment" className="w-4 h-4" defaultChecked={method === 'Credit Card'} />
                  <span className="text-sm font-medium text-brand-900">{method}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-brand-50 rounded-xl border border-brand-200 p-6 space-y-4 sticky top-28">
            <h2 className="text-lg font-semibold text-brand-900">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-brand-600">Subtotal</span><span>$0.00</span></div>
              <div className="flex justify-between"><span className="text-brand-600">Shipping</span><span>Calculated at next step</span></div>
              <div className="flex justify-between"><span className="text-brand-600">Tax</span><span>Calculated at next step</span></div>
              <div className="flex justify-between pt-3 border-t border-brand-200 text-lg font-semibold"><span>Total</span><span>$0.00</span></div>
            </div>
            <button className="w-full bg-brand-950 text-white py-3 rounded-lg text-sm font-semibold hover:bg-brand-800 transition-colors">
              Place Order
            </button>
            <p className="text-xs text-brand-500 text-center">
              By placing this order, you agree to our terms and conditions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AccountPage() {
  return (
    <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-brand-950 mb-8">My Account</h1>
      <div className="grid md:grid-cols-4 gap-8">
        <div className="space-y-1">
          {['Profile', 'Orders', 'Addresses', 'Wishlist', 'Settings'].map((tab, i) => (
            <button
              key={tab}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${
                i === 0 ? 'bg-brand-100 text-brand-900' : 'text-brand-600 hover:bg-brand-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="md:col-span-3 bg-white rounded-xl border border-brand-200 p-6">
          <h2 className="text-lg font-semibold text-brand-900 mb-4">Profile Information</h2>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center text-xl font-semibold text-brand-700">
              JD
            </div>
            <div>
              <p className="font-medium text-brand-900">John Doe</p>
              <p className="text-sm text-brand-500">john.doe@email.com</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-brand-700">First Name</label>
              <input defaultValue="John" className="w-full border border-brand-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-brand-700">Last Name</label>
              <input defaultValue="Doe" className="w-full border border-brand-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-brand-700">Email</label>
              <input type="email" defaultValue="john.doe@email.com" className="w-full border border-brand-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-brand-700">Phone</label>
              <input defaultValue="+1 555-0100" className="w-full border border-brand-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
            </div>
          </div>
          <div className="mt-6">
            <button className="bg-brand-950 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-brand-800 transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
