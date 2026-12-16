import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="mb-8 font-display text-4xl font-semibold text-navy-900">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
