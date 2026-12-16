import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = { title: "Your cart", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="mb-8 font-display text-4xl font-semibold text-navy-900">Your cart</h1>
      <CartView />
    </div>
  );
}
