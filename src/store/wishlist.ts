import { create } from 'zustand';

interface WishlistState {
  items: string[];
  toggle: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  count: () => number;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],
  toggle: (productId) => {
    const items = get().items;
    if (items.includes(productId)) {
      set({ items: items.filter((id) => id !== productId) });
    } else {
      set({ items: [...items, productId] });
    }
  },
  isInWishlist: (productId) => get().items.includes(productId),
  count: () => get().items.length,
}));
