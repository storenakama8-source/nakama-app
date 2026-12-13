"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { isRetired } from "@/lib/price-override";

export interface CartItem {
  slug: string;
  name: string;
  nameAr: string;
  nameJa: string;
  price: number;
  qty: number;
  image: string | null;
  /** Pack choice (katana slugs), e.g. the 3 katanas picked for "Pack 3 Zoro" */
  options?: string[];
}

/** One cart line per product + pack choice. */
export const lineKey = (i: Pick<CartItem, "slug" | "options">) =>
  i.options?.length ? `${i.slug}:${i.options.join(",")}` : i.slug;

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  /** True once the saved cart has been loaded from localStorage */
  hydrated: boolean;
  addToCart: (item: Omit<CartItem, "qty"> & { qty?: number }) => void;
  /** key = lineKey(item) */
  removeFromCart: (key: string) => void;
  updateQty: (key: string, qty: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "nakama-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems]       = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // Carts saved on the first website can still hold the retired Dragon products
      if (saved) setItems((JSON.parse(saved) as CartItem[]).filter((i) => i && !isRetired(i.slug)));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch {}
  }, [items, hydrated]);

  const addToCart = useCallback((item: Omit<CartItem, "qty"> & { qty?: number }) => {
    setItems((prev) => {
      const key = lineKey(item);
      const existing = prev.find((i) => lineKey(i) === key);
      if (existing) {
        return prev.map((i) =>
          lineKey(i) === key ? { ...i, qty: i.qty + (item.qty ?? 1) } : i
        );
      }
      return [...prev, { ...item, qty: item.qty ?? 1 }];
    });
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => lineKey(i) !== key));
  }, []);

  const updateQty = useCallback((key: string, qty: number) => {
    if (qty < 1) {
      setItems((prev) => prev.filter((i) => lineKey(i) !== key));
      return;
    }
    setItems((prev) => prev.map((i) => lineKey(i) === key ? { ...i, qty } : i));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, totalCount, hydrated, addToCart, removeFromCart, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
