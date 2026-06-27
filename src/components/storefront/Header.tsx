import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/wishlist';
import { defaultStoreConfig } from '@/config/store';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';

const navLinks = [
  { name: 'New In', href: '/products?filter=new' },
  { name: 'Women', href: '/products?gender=women' },
  { name: 'Men', href: '/products?gender=men' },
  { name: 'Collections', href: '/collections' },
  { name: 'Sale', href: '/products?filter=sale' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const cartItemCount = useCartStore((s) => s.itemCount());
  const toggleCart = useCartStore((s) => s.toggleCart);
  const wishlistCount = useWishlistStore((s) => s.count());

  const isTransparent = location.pathname === '/';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent && !mobileMenuOpen && !searchOpen
            ? 'bg-transparent text-white'
            : 'bg-white text-brand-900 border-b border-brand-100 shadow-sm'
        }`}
      >
        {/* Promo bar */}
        <div className="bg-brand-950 text-white text-center py-1.5 text-xs tracking-wide">
          Free shipping on orders over $100 · Use code <span className="font-semibold">WELCOME10</span> for 10% off
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 -ml-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Left nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-xs tracking-widest uppercase font-medium hover:opacity-70 transition-opacity"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Logo */}
            <Link to="/" className="absolute left-1/2 -translate-x-1/2 lg:relative lg:left-auto lg:translate-x-0">
              <h1 className="font-display text-2xl lg:text-3xl font-semibold tracking-wider">
                {defaultStoreConfig.name}
              </h1>
            </Link>

            {/* Right actions */}
            <div className="flex items-center gap-1 sm:gap-3">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 hover:opacity-70 transition-opacity"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <Link to="/account" className="hidden sm:block p-2 hover:opacity-70 transition-opacity" aria-label="Account">
                <User size={20} />
              </Link>
              <Link to="/wishlist" className="p-2 hover:opacity-70 transition-opacity relative" aria-label="Wishlist">
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-brand-950 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <button
                onClick={toggleCart}
                className="p-2 hover:opacity-70 transition-opacity relative"
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-brand-950 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search overlay */}
        {searchOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-brand-200 p-4 shadow-lg animate-fade-in">
            <div className="max-w-2xl mx-auto relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-400" />
              <input
                autoFocus
                type="text"
                placeholder="Search products, collections, brands..."
                className="w-full pl-10 pr-4 py-3 text-sm bg-brand-50 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-brand-200 text-brand-900"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-400 hover:text-brand-600"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed top-0 left-0 bottom-0 w-80 bg-white shadow-xl animate-slide-in">
            <div className="p-6 pt-20">
              <nav className="space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="block py-3 text-lg font-medium text-brand-900 hover:text-brand-600 border-b border-brand-100"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 space-y-3">
                <Link
                  to="/account"
                  className="flex items-center gap-3 py-2 text-brand-700"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <User size={18} /> My Account
                </Link>
                <Link
                  to="/admin"
                  className="flex items-center gap-3 py-2 text-brand-700"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <User size={18} /> Admin Panel
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
