import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { PriceNote } from "@/components/PriceNote";
import { Pouch } from "@/components/Pouch";
import { MarexMark } from "@/components/MarexMark";
import { comingSoon, formatLKR, fromPrice, photos, signature } from "@/data/products";
import { asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop Maldive fish chips",
  description: "Buy MAREX Maldive fish chips online in 100g, 500g and 1kg packs. Island-wide delivery in Sri Lanka.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader eyebrow="Shop" title="The MAREX pantry" intro="Our signature Maldive fish chips, with more MAREX products on the way." />
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <Link
          href={`/shop/${signature.slug}`}
          className="group grid overflow-hidden rounded-[30px] border border-cream-300 bg-white transition-shadow hover:shadow-2xl hover:shadow-navy-900/10 md:grid-cols-[1fr_1.1fr]"
        >
          <div className="relative min-h-[320px]">
            <Image src={asset(photos.scoop.src)} alt={photos.scoop.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 768px) 45vw, 100vw" />
          </div>
          <div className="flex flex-col p-8 sm:p-12">
            <p className="eyebrow text-gold-700">Signature · Available now</p>
            <h2 className="mt-3 font-display text-5xl font-medium text-navy-900">{signature.name}</h2>
            <p className="mt-1 text-ink/55">{signature.sinhala} · {signature.tamil}</p>
            <p className="mt-5 max-w-md leading-relaxed text-ink/75">{signature.short}</p>
            <div className="my-8 flex items-end gap-3">
              {signature.variants.map((v, i) => (
                <Pouch key={v.size} weight={v.size} size="sm" tone={i === 1 ? "green" : "navy"} />
              ))}
            </div>
            <div className="mt-auto flex items-center justify-between border-t border-cream-200 pt-6">
              <p className="text-ink/60">From <span className="font-display text-3xl font-semibold text-navy-900">{formatLKR(fromPrice(signature))}</span></p>
              <span className="rounded-full bg-navy-900 px-6 py-3 text-sm text-gold-200">Choose size →</span>
            </div>
          </div>
        </Link>
        <PriceNote className="mt-6 inline-block" />

        <h2 id="coming-soon" className="mt-20 scroll-mt-24 font-display text-4xl font-medium text-navy-900">Coming soon</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {comingSoon.map((c) => (
            <div key={c.id} className="flex min-h-[260px] flex-col justify-between rounded-[30px] border border-dashed border-cream-300 bg-cream-200/70 p-6">
              <MarexMark className="w-12 text-gold-500/60" />
              <div>
                <p className="eyebrow text-gold-700">Coming soon</p>
                <p className="mt-1 font-display text-3xl font-semibold text-navy-900">{c.name}</p>
                <p className="text-sm text-ink/55">{c.note}</p>
              </div>
            </div>
          ))}
          <div className="navy-stage flex min-h-[260px] flex-col justify-between rounded-[30px] p-6 text-cream-100">
            <p className="font-display text-3xl font-medium">Want to hear first?</p>
            <p className="text-sm font-light text-mist">Message us on WhatsApp and we will tell you when new MAREX products launch.</p>
          </div>
        </div>
      </div>
    </>
  );
}
