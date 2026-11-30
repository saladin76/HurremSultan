"use client";

import { useState } from "react";
import { useCart, type CartItem } from "@/lib/store/cart";
import { cn } from "@/lib/utils";
import { BagIcon, CheckIcon } from "./icons";

export function AddToCartIcon({ item, className }: { item: Omit<CartItem, "id">; className?: string }) {
  const add = useCart((s) => s.add);
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      aria-label="أضف للسلة"
      onClick={() => { add(item); setDone(true); setTimeout(() => setDone(false), 1600); }}
      className={cn("grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full border border-field bg-white text-green hover:border-green", className)}
    >
      {done ? <CheckIcon size={18} /> : <BagIcon />}
    </button>
  );
}
