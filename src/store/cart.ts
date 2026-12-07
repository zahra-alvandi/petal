import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BouquetConfig, CartLine, Product } from "../types";

interface CartState {
  lines: CartLine[];
  addProduct: (
    p: Product,
    qty: number,
    color?: { name: string; hex: string },
  ) => void;
  addCustom: (b: {
    name: string;
    unitPrice: number;
    details: string;
    bouquet: BouquetConfig;
  }) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      addProduct: (p, qty, color) =>
        set((s) => {
          const id = `${p.slug}:${color?.hex ?? "default"}`;
          const found = s.lines.find((l) => l.id === id);
          if (found)
            return {
              lines: s.lines.map((l) =>
                l.id === id ? { ...l, qty: l.qty + qty } : l,
              ),
            };
          const line: CartLine = {
            id,
            name: p.name,
            unitPrice: p.price,
            qty,
            details: color?.name,
            product: {
              slug: p.slug,
              flower: p.flower,
              color: color?.hex ?? p.color,
              tone: p.tone,
              image: p.image,
            },
          };
          return { lines: [...s.lines, line] };
        }),
      addCustom: (b) =>
        set((s) => ({
          lines: [
            ...s.lines,
            {
              id: `custom:${Date.now()}`,
              name: b.name,
              unitPrice: b.unitPrice,
              qty: 1,
              details: b.details,
              bouquet: b.bouquet,
            },
          ],
        })),
      setQty: (id, qty) =>
        set((s) => ({
          lines: s.lines.map((l) =>
            l.id === id ? { ...l, qty: Math.max(1, qty) } : l,
          ),
        })),
      remove: (id) =>
        set((s) => ({ lines: s.lines.filter((l) => l.id !== id) })),
    }),
    { name: "petale-cart" },
  ),
);

export const cartCount = (lines: CartLine[]) =>
  lines.reduce((n, l) => n + l.qty, 0);
export const cartTotal = (lines: CartLine[]) =>
  lines.reduce((n, l) => n + l.qty * l.unitPrice, 0);
