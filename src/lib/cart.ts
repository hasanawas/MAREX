"use client";

import { useSyncExternalStore } from "react";
import { getProduct, getVariant, type PackSize } from "@/data/products";

export type CartLine = { slug: string; size: PackSize; qty: number };

const KEY = "marex-cart-v1";
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
let cache: CartLine[] | null = null;

function read(): CartLine[] {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as CartLine[]) : [];
    // Drop anything that no longer exists in the catalogue
    cache = parsed.filter((l) => getVariant(l.slug, l.size) && l.qty > 0);
  } catch {
    cache = [];
  }
  return cache;
}

function write(lines: CartLine[]) {
  cache = lines;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    /* storage unavailable: keep in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export const MAX_QTY = 50;

export const cart = {
  add(slug: string, size: PackSize, qty = 1) {
    const lines = [...read()];
    const i = lines.findIndex((l) => l.slug === slug && l.size === size);
    if (i >= 0) lines[i] = { ...lines[i], qty: Math.min(MAX_QTY, lines[i].qty + qty) };
    else lines.push({ slug, size, qty: Math.min(MAX_QTY, qty) });
    write(lines);
  },
  setQty(slug: string, size: PackSize, qty: number) {
    const lines = read()
      .map((l) => (l.slug === slug && l.size === size ? { ...l, qty: Math.min(MAX_QTY, qty) } : l))
      .filter((l) => l.qty > 0);
    write(lines);
  },
  remove(slug: string, size: PackSize) {
    write(read().filter((l) => !(l.slug === slug && l.size === size)));
  },
  clear() {
    write([]);
  },
};

export function useCart() {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY);
  const detailed = lines.flatMap((l) => {
    const product = getProduct(l.slug);
    const variant = getVariant(l.slug, l.size);
    if (!product || !variant) return [];
    return [{ ...l, product, variant, lineTotal: variant.price * l.qty }];
  });
  const subtotal = detailed.reduce((s, l) => s + l.lineTotal, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  return { lines: detailed, subtotal, count };
}
