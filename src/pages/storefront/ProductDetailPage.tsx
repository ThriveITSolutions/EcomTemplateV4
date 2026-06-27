import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '@/data/products';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/wishlist';
import { defaultStoreConfig } from '@/config/store';
import { ProductCard } from '@/components/storefront/ProductCard';
import { Button } from '@/components/ui/Button';
import { ChevronRight, Heart, Minus, Plus, Ruler, Shield, Truck, RotateCcw, Star, Check } from 'lucide-react';

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isInWishlist = useWishlistStore((s) => product ? s.isInWishlist(product.id) : false);
  const { currency } = defaultStoreConfig;

  const formatPrice = (amount: number) =>
    currency.position === 'before' ? `${currency.symbol}${amount.toFixed(2)}` : `${amount.toFixed(2)}${currency.symbol}`;

  // Get unique colors
  const uniqueColors = useMemo(() => {
    if (!product) return [];
    return [...new Map(product.variants.map((v) => [v.color, v])).values()];
  }, [product]);

  const [selectedColor, setSelectedColor] = useState(uniqueColors[0]?.color || '');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<'description' | 'details' | 'size-chart' | 'reviews'>('description');
  const [added, setAdded] = useState(false);

  // Available sizes for selected color
  const availableSizes = useMemo(() => {
    if (!product) return [];
    return product.variants.filter((v) => v.color === selectedColor);
  }, [product, selectedColor]);

  const selectedVariant = useMemo(() => {
    if (!product) return null;
    return product.variants.find((v) => v.color === selectedColor && v.size === selectedSize) || null;
  }, [product, selectedColor, selectedSize]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && (p.categoryId === product.categoryId || p.brand === product.brand))
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="pt-28 pb-16 text-center">
        <h1 className="text-2xl font-semibold text-brand-900">Product not found</h1>
        <Link to="/products" className="mt-4 text-brand-600 hover:text-brand-900 underline">
          Browse all products
        </Link>
      </div>
    );
  }

  const hasDiscount = product.salePrice != null && product.salePrice < product.basePrice;
  const displayPrice = selectedVariant?.salePrice ?? selectedVariant?.price ?? product.salePrice ?? product.basePrice;
  const originalPrice = selectedVariant?.price ?? product.basePrice;

  const handleAddToCart = () => {
    if (!selectedVariant) return;
    addItem(product, selectedVariant, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-brand-500 mb-8">
          <Link to="/" className="hover:text-brand-900">Home</Link>
          <ChevronRight size={14} />
          <Link to="/products" className="hover:text-brand-900">Products</Link>
          <ChevronRight size={14} />
          <Link to={`/products?category=${product.categoryName.toLowerCase()}`} className="hover:text-brand-900">
            {product.categoryName}
          </Link>
          <ChevronRight size={14} />
          <span className="text-brand-900 font-medium truncate">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] bg-brand-50 rounded-xl overflow-hidden">
              <img
                src={product.images[activeImage]?.url || product.images[0]?.url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {hasDiscount && (
                <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  -{Math.round(((originalPrice - displayPrice) / originalPrice) * 100)}% OFF
                </span>
              )}
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-24 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${
                    i === activeImage ? 'border-brand-950' : 'border-transparent hover:border-brand-300'
                  }`}
                >
                  <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:py-4">
            <div className="space-y-4">
              <div>
                <p className="text-xs tracking-[0.2em] text-brand-500 uppercase mb-1">{product.brand}</p>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-brand-950">{product.name}</h1>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-brand-300'}
                    />
                  ))}
                </div>
                <span className="text-sm text-brand-600">{product.rating} ({product.reviewCount} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className={`text-2xl font-semibold ${hasDiscount ? 'text-red-600' : 'text-brand-950'}`}>
                  {formatPrice(displayPrice)}
                </span>
                {hasDiscount && (
                  <span className="text-lg text-brand-400 line-through">{formatPrice(originalPrice)}</span>
                )}
              </div>

              <p className="text-brand-600 leading-relaxed">{product.shortDescription}</p>

              {/* Color Selection */}
              <div>
                <p className="text-sm font-medium text-brand-900 mb-3">
                  Color: <span className="font-normal text-brand-600">{selectedColor}</span>
                </p>
                <div className="flex gap-2">
                  {uniqueColors.map((v) => (
                    <button
                      key={v.color}
                      onClick={() => { setSelectedColor(v.color); setSelectedSize(''); }}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor === v.color ? 'border-brand-950 ring-2 ring-brand-200' : 'border-brand-200 hover:border-brand-400'
                      }`}
                      style={{ backgroundColor: v.colorHex }}
                      title={v.color}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-medium text-brand-900">
                    Size: {selectedSize && <span className="font-normal text-brand-600">{selectedSize}</span>}
                  </p>
                  {product.sizeChart && (
                    <button
                      onClick={() => setActiveTab('size-chart')}
                      className="flex items-center gap-1 text-xs text-brand-600 hover:text-brand-900"
                    >
                      <Ruler size={12} /> Size Guide
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {availableSizes.map((v) => (
                    <button
                      key={v.size}
                      onClick={() => setSelectedSize(v.size)}
                      disabled={v.stock === 0}
                      className={`px-4 py-2.5 text-sm font-medium rounded-lg border transition-all ${
                        selectedSize === v.size
                          ? 'bg-brand-950 text-white border-brand-950'
                          : v.stock === 0
                          ? 'bg-brand-50 text-brand-300 border-brand-100 cursor-not-allowed line-through'
                          : 'bg-white text-brand-700 border-brand-200 hover:border-brand-400'
                      }`}
                    >
                      {v.size}
                    </button>
                  ))}
                </div>
                {selectedVariant && selectedVariant.stock <= 5 && selectedVariant.stock > 0 && (
                  <p className="text-xs text-amber-600 mt-2 font-medium">
                    Only {selectedVariant.stock} left in stock
                  </p>
                )}
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex gap-3 pt-2">
                <div className="flex items-center border border-brand-200 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-brand-50"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-4 text-sm font-semibold min-w-[3rem] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-brand-50"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  disabled={!selectedVariant}
                  onClick={handleAddToCart}
                >
                  {added ? (
                    <><Check size={18} /> Added to Bag</>
                  ) : !selectedSize ? (
                    'Select a Size'
                  ) : (
                    `Add to Bag — ${formatPrice(displayPrice * quantity)}`
                  )}
                </Button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3 border rounded-lg transition-colors ${
                    isInWishlist ? 'bg-red-50 border-red-200 text-red-500' : 'border-brand-200 text-brand-600 hover:border-brand-400'
                  }`}
                  aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <Heart size={20} className={isInWishlist ? 'fill-current' : ''} />
                </button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-brand-100">
                {[
                  { icon: Truck, label: 'Free Shipping', desc: 'Over $100' },
                  { icon: RotateCcw, label: 'Free Returns', desc: '30 days' },
                  { icon: Shield, label: 'Secure', desc: 'SSL checkout' },
                ].map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="text-center">
                    <Icon size={18} className="mx-auto text-brand-600 mb-1" />
                    <p className="text-xs font-medium text-brand-900">{label}</p>
                    <p className="text-[10px] text-brand-500">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex gap-8 border-b border-brand-200 overflow-x-auto">
            {[
              { key: 'description', label: 'Description' },
              { key: 'details', label: 'Details & Care' },
              ...(product.sizeChart ? [{ key: 'size-chart', label: 'Size Chart' }] : []),
              { key: 'reviews', label: `Reviews (${product.reviewCount})` },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`pb-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? 'border-brand-950 text-brand-950'
                    : 'border-transparent text-brand-500 hover:text-brand-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-8 max-w-3xl">
            {activeTab === 'description' && (
              <div className="prose prose-sm text-brand-700 leading-relaxed">
                <p>{product.description}</p>
              </div>
            )}
            {activeTab === 'details' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="font-medium text-brand-900">Material:</span> <span className="text-brand-600">{product.material}</span></div>
                  <div><span className="font-medium text-brand-900">Season:</span> <span className="text-brand-600">{product.season}</span></div>
                  <div><span className="font-medium text-brand-900">Brand:</span> <span className="text-brand-600">{product.brand}</span></div>
                  <div><span className="font-medium text-brand-900">SKU:</span> <span className="text-brand-600">{product.sku}</span></div>
                  <div><span className="font-medium text-brand-900">Gender:</span> <span className="text-brand-600 capitalize">{product.gender}</span></div>
                  <div><span className="font-medium text-brand-900">Category:</span> <span className="text-brand-600">{product.categoryName}</span></div>
                </div>
              </div>
            )}
            {activeTab === 'size-chart' && product.sizeChart && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-brand-200">
                      {product.sizeChart.headers.map((h) => (
                        <th key={h} className="py-3 px-4 text-left font-semibold text-brand-900">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {product.sizeChart.rows.map((row) => (
                      <tr key={row.size} className="border-b border-brand-100">
                        <td className="py-3 px-4 font-medium text-brand-900">{row.size}</td>
                        {row.measurements.map((m, i) => (
                          <td key={i} className="py-3 px-4 text-brand-600">{m}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-4xl font-semibold text-brand-950">{product.rating}</p>
                    <div className="flex gap-0.5 mt-1">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} size={14} className={i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-brand-300'} />
                      ))}
                    </div>
                    <p className="text-xs text-brand-500 mt-1">{product.reviewCount} reviews</p>
                  </div>
                </div>
                <p className="text-sm text-brand-500">Review content is loaded from the database in production.</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-16 border-t border-brand-100">
            <h2 className="font-display text-2xl font-semibold text-brand-950 mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
