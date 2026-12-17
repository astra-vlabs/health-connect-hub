import { create } from "zustand";
import type { Product } from "@/data/products";

export type CartItem = { product: Product; quantity: number };

type CartStore = {
  items: CartItem[];
  favourites: string[];
  add: (product: Product, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  toggleFavourite: (providerId: string) => void;
};

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  favourites: [],
  add: (product, qty = 1) => {
    const existing = get().items.find((i) => i.product.id === product.id);
    if (existing) {
      set({
        items: get().items.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i,
        ),
      });
    } else {
      set({ items: [...get().items, { product, quantity: qty }] });
    }
  },
  remove: (id) => set({ items: get().items.filter((i) => i.product.id !== id) }),
  setQty: (id, qty) =>
    set({
      items: get()
        .items.map((i) => (i.product.id === id ? { ...i, quantity: qty } : i))
        .filter((i) => i.quantity > 0),
    }),
  clear: () => set({ items: [] }),
  toggleFavourite: (providerId) => {
    const favs = get().favourites;
    set({
      favourites: favs.includes(providerId)
        ? favs.filter((f) => f !== providerId)
        : [...favs, providerId],
    });
  },
}));
