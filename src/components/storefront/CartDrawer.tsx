import { Link } from 'react-router-dom';
import { useCartStore } from '@/store/cart';
import { defaultStoreConfig } from '@/config/store';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function CartDrawer() {
  const { items, isOpen, setCartOpen, removeItem, updateQuantity, subtotal } = useCartStore();
  const { currency } = defaultStoreConfig;

  const formatPrice = (amount: number) =>
    currency.position === 'before' ? `${currency.symbol}${amount.toFixed(2)}` : `${amount.toFixed(2)}${currency.symbol}`;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
      <div className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-brand-100">
          <h2 className="text-lg font-semibold text-brand-900">Shopping Bag ({items.length})</h2>
          <button onClick={() => setCartOpen(false)} className="p-1 hover:bg-brand-100 rounded-lg transition-colors">
            <X size={20} className="text-brand-600" />
          </button>
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-brand-500 p-8">
            <ShoppingBag size={48} strokeWidth={1} />
            <p className="text-lg font-medium">Your bag is empty</p>
            <p className="text-sm text-center">Explore our collections and find something you love.</p>
            <Button variant="primary" onClick={() => setCartOpen(false)}>
              <Link to="/products">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 py-4 border-b border-brand-100 last:border-0">
                  <div className="w-20 h-24 bg-brand-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.images[0]?.url}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-brand-900 truncate">{item.product.name}</h3>
                    <p className="text-xs text-brand-500 mt-0.5">
                      {item.variant.color} / {item.variant.size}
                    </p>
                    <p className="text-sm font-semibold text-brand-900 mt-1">
                      {formatPrice(item.variant.salePrice ?? item.variant.price)}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-brand-200 rounded-md">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-brand-50"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-brand-50"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1 text-brand-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-brand-100 px-6 py-4 space-y-4">
              {subtotal() >= defaultStoreConfig.shipping.freeShippingThreshold ? (
                <p className="text-xs text-emerald-600 text-center font-medium">
                  ✓ You've qualified for free shipping!
                </p>
              ) : (
                <p className="text-xs text-brand-500 text-center">
                  Add {formatPrice(defaultStoreConfig.shipping.freeShippingThreshold - subtotal())} more for free shipping
                </p>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-brand-600">Subtotal</span>
                <span className="font-semibold text-brand-900">{formatPrice(subtotal())}</span>
              </div>
              <Button variant="primary" size="lg" fullWidth onClick={() => setCartOpen(false)}>
                <Link to="/checkout" className="w-full text-center">Checkout</Link>
              </Button>
              <button
                onClick={() => setCartOpen(false)}
                className="w-full text-center text-sm text-brand-600 hover:text-brand-900 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
