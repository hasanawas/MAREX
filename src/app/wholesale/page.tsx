import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { WholesaleForm } from "@/components/WholesaleForm";

export const metadata: Metadata = {
  title: "Wholesale Maldive fish",
  description: "Buy MAREX Maldive fish in bulk for shops, supermarkets, hotels and caterers in Sri Lanka.",
};

export default function WholesalePage() {
  return (
    <>
      <PageHeader
        eyebrow="Wholesale"
        title="Maldive fish for your business"
        intro="Shops, supermarkets, hotels and caterers can buy MAREX at trade prices, with regular deliveries."
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          {[
            ["Consistent quality", "The same cure, cut and flavour in every batch, with batch numbers on every pack."],
            ["Retail-ready packs", "Barcoded 100g, 500g and 1kg packs, ready for your shelves."],
            ["Regular supply", "Weekly or monthly deliveries, planned around your orders."],
          ].map(([t, d]) => (
            <div key={t} className="border-l-2 border-gold-500 pl-5">
              <h2 className="font-display text-2xl font-semibold text-navy-900">{t}</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">{d}</p>
            </div>
          ))}
        </div>
        <WholesaleForm />
      </div>
    </>
  );
}
