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
  qty?: number;
};

type CartState = {
  items: CartItem[];
  add: (item: Omit<CartItem, "id">) => void;
  remove: (id: string) => void;
  setAmount: (id: string, amount: number) => void;
  setQty: (id: string, qty: number) => void;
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
      setQty: (id, qty) => set((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, qty } : i)) })),
      clear: () => set({ items: [] }),
    }),
    { name: "hsv-cart" },
  ),
);

export const lineTotal = (i: CartItem) => i.amount * (i.qty ?? 1);
export const cartTotal = (items: CartItem[]) => items.reduce((n, i) => n + lineTotal(i), 0);

export type LastDonation = { ref: string; name: string; total: number; items: CartItem[]; date: string; method: string };

export const useLastDonation = create<{ last?: LastDonation; set: (d: LastDonation) => void }>()(
  persist((set) => ({ last: undefined, set: (d) => set({ last: d }) }), { name: "hsv-last" }),
);
