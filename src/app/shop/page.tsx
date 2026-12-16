import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { PriceNote } from "@/components/PriceNote";
import { ShopGrid } from "@/components/ShopGrid";

export const metadata: Metadata = {
  title: "Shop Maldive fish",
  description: "Buy MAREX whole and chopped Maldive fish online in 100g, 500g and 1kg packs. Island-wide delivery in Sri Lanka.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="Shop"
        title="Maldive fish, your way"
        intro="Whole pieces for grating fresh, or ready-chopped for everyday cooking. Every product comes in 100g, 500g and 1kg packs."
      />
      <div className="mx-auto max-w-6xl px-5 py-12">
        <PriceNote className="mb-8 inline-block" />
        <ShopGrid />
      </div>
    </>
  );
}
