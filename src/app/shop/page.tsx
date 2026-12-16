import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SoonGrid } from "@/components/SoonGrid";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Store",
  description: "The MAREX online store is opening soon. Maldive fish chips and more, delivered island-wide in Sri Lanka.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader eyebrow="The store" title="Products available soon" intro="Our online store is being stocked. Message us on WhatsApp and we will tell you the moment it opens." />
      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <SoonGrid />
        <a
          href={whatsappLink("Hi MAREX, please tell me when your store opens.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-block bg-navy-900 px-7 py-4 text-xs uppercase tracking-[0.22em] text-gold-200 hover:bg-navy-700"
        >
          Notify me on WhatsApp
        </a>
      </div>
    </>
  );
}
