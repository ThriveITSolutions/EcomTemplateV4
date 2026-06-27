import { Link } from 'react-router-dom';
import { defaultStoreConfig } from '@/config/store';
// Using inline SVGs for social media icons since lucide doesn't include brand icons

export function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold mb-3">Join Our World</h3>
            <p className="text-brand-400 text-sm mb-6">
              Subscribe for exclusive access to new collections, style guides, and member-only offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm placeholder:text-brand-500 focus:outline-none focus:border-white/40 text-white"
              />
              <button className="bg-white text-brand-950 px-6 py-3 rounded-lg text-sm font-semibold hover:bg-brand-100 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-4">Shop</h4>
            <ul className="space-y-3">
              {['New Arrivals', 'Best Sellers', 'Women', 'Men', 'Accessories', 'Sale'].map((item) => (
                <li key={item}>
                  <Link to="/products" className="text-sm text-brand-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-4">Help</h4>
            <ul className="space-y-3">
              {['Contact Us', 'Shipping & Returns', 'FAQ', 'Size Guide', 'Track Order'].map((item) => (
                <li key={item}>
                  <Link to="/" className="text-sm text-brand-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-4">About</h4>
            <ul className="space-y-3">
              {['Our Story', 'Sustainability', 'Careers', 'Press', 'Store Locator'].map((item) => (
                <li key={item}>
                  <Link to="/" className="text-sm text-brand-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-4">Follow Us</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="text-brand-400 hover:text-white transition-colors" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
              </a>
              <a href="#" className="text-brand-400 hover:text-white transition-colors" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </a>
              <a href="#" className="text-brand-400 hover:text-white transition-colors" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
            </div>
            <p className="text-sm text-brand-400">
              Customer Service<br />
              <a href="mailto:hello@atelier.com" className="hover:text-white transition-colors">hello@atelier.com</a>
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-500">
            © {new Date().getFullYear()} ThriveEtemplateV4. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-brand-500">
            <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
