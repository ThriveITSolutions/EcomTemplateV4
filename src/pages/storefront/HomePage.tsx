import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, RotateCcw, Leaf } from 'lucide-react';
import { ProductCard } from '@/components/storefront/ProductCard';
import { products, heroSlides, collections, categories } from '@/data/products';
// Store config available for theming
import { useState, useEffect } from 'react';

export function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const featured = products.filter((p) => p.featured);
  const newArrivals = products.filter((p) => p.newArrival);
  const bestSellers = products.filter((p) => p.bestSeller);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={slide.image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </div>
        ))}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-xl animate-slide-up">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight whitespace-pre-line">
                {heroSlides[currentSlide].title}
              </h2>
              <p className="mt-4 text-lg text-white/80">{heroSlides[currentSlide].subtitle}</p>
              <Link
                to="/products"
                className="mt-8 inline-flex items-center gap-2 bg-white text-brand-950 px-8 py-4 text-sm font-semibold tracking-wider uppercase hover:bg-brand-100 transition-colors rounded-lg"
              >
                {heroSlides[currentSlide].cta} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-0.5 rounded-full transition-all duration-500 ${
                i === currentSlide ? 'w-10 bg-white' : 'w-5 bg-white/40'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-brand-50 border-b border-brand-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, label: 'Free Shipping', desc: 'On orders over $100' },
              { icon: RotateCcw, label: 'Easy Returns', desc: '30-day return policy' },
              { icon: Shield, label: 'Secure Payment', desc: 'SSL encrypted checkout' },
              { icon: Leaf, label: 'Sustainable', desc: 'Eco-friendly materials' },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg shadow-sm">
                  <Icon size={20} className="text-brand-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-900">{label}</p>
                  <p className="text-xs text-brand-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-brand-950">Shop by Category</h2>
          <p className="text-brand-500 mt-2">Find exactly what you're looking for</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.slice(0, 6).map((cat, i) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] animate-fade-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white text-lg font-semibold">{cat.name}</h3>
                <p className="text-white/70 text-sm mt-0.5">{cat.productCount} products</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="bg-brand-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-brand-950">New Arrivals</h2>
              <p className="text-brand-500 mt-2">The latest additions to our collection</p>
            </div>
            <Link
              to="/products?filter=new"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-brand-700 hover:text-brand-950 transition-colors"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
            {newArrivals.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Collections Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-brand-950">Collections</h2>
          <p className="text-brand-500 mt-2">Curated edits for every style and season</p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {collections.filter((c) => c.featured).slice(0, 2).map((col, i) => (
            <Link
              key={col.id}
              to={`/products?collection=${col.slug}`}
              className="group relative overflow-hidden rounded-xl aspect-[16/9] animate-fade-in"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <img src={col.image} alt={col.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-white/70 text-xs tracking-wider uppercase mb-1">{col.season || 'Collection'}</p>
                <h3 className="text-white text-2xl sm:text-3xl font-display font-semibold">{col.name}</h3>
                <p className="text-white/80 text-sm mt-1">{col.description}</p>
                <span className="inline-flex items-center gap-1 mt-4 text-white text-sm font-medium group-hover:gap-2 transition-all">
                  Explore <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-brand-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold">Editor's Picks</h2>
              <p className="text-brand-400 mt-2">Hand-selected favorites from our team</p>
            </div>
            <Link
              to="/products"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-brand-400 hover:text-white transition-colors"
            >
              Shop All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
            {featured.slice(0, 4).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-brand-950">Best Sellers</h2>
            <p className="text-brand-500 mt-2">Our most loved pieces</p>
          </div>
          <Link
            to="/products?filter=best-sellers"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-brand-700 hover:text-brand-950 transition-colors"
          >
            View All <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
          {bestSellers.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-brand-950">What Our Customers Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah M.', text: 'The quality of the fabrics is exceptional. I\'ve been shopping here for a year and every piece has held up beautifully.', rating: 5 },
              { name: 'James C.', text: 'Finally found a brand that understands minimalist fashion without compromising on quality. The fit is always perfect.', rating: 5 },
              { name: 'Isabella R.', text: 'The cashmere sweater is everything. So soft and well-made. Customer service was also incredibly helpful.', rating: 5 },
            ].map((t, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }, (_, j) => (
                    <svg key={j} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-brand-700 leading-relaxed">"{t.text}"</p>
                <p className="text-sm font-semibold text-brand-900 mt-4">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-xs tracking-[0.2em] text-brand-500 uppercase">Our Philosophy</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-brand-950 leading-tight">
              Fashion That Respects<br />People & Planet
            </h2>
            <p className="text-brand-600 leading-relaxed">
              We believe in creating beautiful clothing that doesn't cost the earth. Every piece in our collection is crafted with care, using sustainable materials and ethical manufacturing practices. From organic cotton to recycled fibers, we're committed to a fashion industry that values quality over quantity.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-950 hover:text-brand-700 transition-colors"
            >
              Learn More About Us <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-xl overflow-hidden">
              <img src={products[2].images[0].url} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-[3/4] rounded-xl overflow-hidden mt-8">
              <img src={products[4].images[0].url} alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
