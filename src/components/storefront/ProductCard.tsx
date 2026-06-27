import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlist';
import { useCartStore } from '@/store/cart';
import { defaultStoreConfig } from '@/config/store';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(product.id));
  const addItem = useCartStore((s) => s.addItem);
  const { currency } = defaultStoreConfig;

  const formatPrice = (amount: number) =>
    currency.position === 'before' ? `${currency.symbol}${amount.toFixed(2)}` : `${amount.toFixed(2)}${currency.symbol}`;

  const defaultVariant = product.variants.find((v) => v.isDefault) || product.variants[0];
  const hasDiscount = product.salePrice != null && product.salePrice < product.basePrice;
  const discountPercent = hasDiscount
    ? Math.round(((product.basePrice - product.salePrice!) / product.basePrice) * 100)
    : 0;

  const uniqueColors = [...new Map(product.variants.map((v) => [v.colorHex, v])).values()];

  return (
    <div
      className="group animate-fade-in"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <Link to={`/product/${product.slug}`} className="block relative overflow-hidden rounded-lg bg-brand-50 aspect-[3/4]">
        <img
          src={product.images[0]?.url}
          alt={product.name}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
        {!imageLoaded && (
          <div className="absolute inset-0 bg-brand-100 animate-pulse" />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.newArrival && (
            <span className="bg-brand-950 text-white text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full">
              New
            </span>
          )}
          {hasDiscount && (
            <span className="bg-red-600 text-white text-[10px] font-semibold px-2.5 py-1 rounded-full">
              -{discountPercent}%
            </span>
          )}
          {product.bestSeller && !product.newArrival && (
            <span className="bg-amber-500 text-white text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full">
              Best Seller
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-all opacity-0 group-hover:opacity-100"
          aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={16} className={isInWishlist ? 'fill-red-500 text-red-500' : 'text-brand-600'} />
        </button>

        {/* Quick Add */}
        {defaultVariant && (
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                addItem(product, defaultVariant);
              }}
              className="w-full bg-brand-950 text-white text-xs font-semibold tracking-wider uppercase py-3 rounded-lg hover:bg-brand-800 transition-colors"
            >
              Quick Add
            </button>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="mt-3 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs text-brand-500 uppercase tracking-wider">{product.brand}</p>
            <Link to={`/product/${product.slug}`}>
              <h3 className="text-sm font-medium text-brand-900 truncate hover:text-brand-600 transition-colors mt-0.5">
                {product.name}
              </h3>
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasDiscount ? (
            <>
              <span className="text-sm font-semibold text-red-600">{formatPrice(product.salePrice!)}</span>
              <span className="text-sm text-brand-400 line-through">{formatPrice(product.basePrice)}</span>
            </>
          ) : (
            <span className="text-sm font-semibold text-brand-900">{formatPrice(product.basePrice)}</span>
          )}
        </div>

        {/* Color swatches */}
        {uniqueColors.length > 1 && (
          <div className="flex items-center gap-1.5 pt-1">
            {uniqueColors.slice(0, 4).map((v) => (
              <div
                key={v.colorHex}
                className="w-3.5 h-3.5 rounded-full border border-brand-200"
                style={{ backgroundColor: v.colorHex }}
                title={v.color}
              />
            ))}
            {uniqueColors.length > 4 && (
              <span className="text-[10px] text-brand-400">+{uniqueColors.length - 4}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
