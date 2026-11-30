"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  id: string;
  slug: string;
  title: string;
  img: string;
  amount: number;
  monthly?: boolean;
  /** زكاة / صدقة / وقف / كفالة … */
  kind?: string;
  giftTo?: string;
};

type CartState = {
  items: CartItem[];
  add: (item: Omit<CartItem, "id">) => void;
  remove: (id: string) => void;
  setAmount: (id: string, amount: number) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (item) =>
        set((s) => {
          const same = s.items.find((i) => i.slug === item.slug && !!i.monthly === !!item.monthly && i.giftTo === item.giftTo);
          if (same) return { items: s.items.map((i) => (i === same ? { ...i, amount: i.amount + item.amount } : i)) };
          return { items: [...s.items, { ...item, id: `${item.slug}-${Date.now().toString(36)}` }] };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      setAmount: (id, amount) => set((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, amount: Math.max(1, amount) } : i)) })),
      clear: () => set({ items: [] }),
    }),
    { name: "hsv-cart" },
  ),
);

export const cartTotal = (items: CartItem[]) => items.reduce((n, i) => n + i.amount, 0);
