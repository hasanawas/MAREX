import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons";
import { SoonGrid } from "@/components/SoonGrid";
import { asset, whatsappLink } from "@/lib/site";

const facts = [
  { t: "Sun-cured", d: "The island way" },
  { t: "Hand-chopped", d: "Ready to cook" },
  { t: "Island-wide", d: "Delivery" },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden lg:min-h-[calc(100svh-88px)]">
        <div className="hero-photo fade-in pointer-events-none relative mx-auto -mt-6 aspect-square w-[115%] max-w-none -translate-x-[6%] lg:absolute lg:-right-[8%] lg:top-0 lg:mt-0 lg:w-[68%] lg:max-w-[1000px] lg:translate-x-0">
          <Image
            src={asset("/images/photos/maldive-fish-chips-hero.webp")}
            alt="MAREX Maldive fish chips scattered on a white surface"
            fill
            priority
            sizes="(min-width: 1024px) 68vw, 115vw"
            className="object-contain"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:pb-24 lg:pt-28">
          <div className="max-w-[660px]">
            <p className="eyebrow rise text-gold-600">Original Maldive Fish · Mawanella</p>
            <h1 className="rise rise-2 mt-5 font-display text-[3.4rem] font-light leading-[0.95] tracking-[-0.03em] text-navy-900 sm:text-7xl lg:text-[5.6rem]">
              The real taste of <em className="text-gold-600">Maldive</em> fish.
            </h1>
            <p className="rise rise-3 mt-7 max-w-md text-[17px] font-light leading-relaxed text-ink/70">
              Sun-cured skipjack tuna, finely chopped and ready for your kitchen. Our online store opens soon.
            </p>
            <div className="rise rise-3 mt-10 flex flex-wrap gap-3">
              <Link href="/shop" className="bg-navy-900 px-7 py-4 text-xs uppercase tracking-[0.22em] text-gold-200 transition-colors hover:bg-navy-700">
                Visit the store
              </Link>
              <a
                href={whatsappLink("Hi MAREX, I'd like to know when your Maldive fish chips are available.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-navy-900 px-7 py-4 text-xs uppercase tracking-[0.22em] text-navy-900 transition-colors hover:bg-navy-900/5"
              >
                <WhatsAppIcon /> WhatsApp us
              </a>
            </div>
            <dl className="rise rise-3 mt-14 flex max-w-lg gap-6 border-t border-navy-900/15 pt-6 sm:gap-11">
              {facts.map((f) => (
                <div key={f.t}>
                  <dt className="whitespace-nowrap font-display text-base text-navy-900 sm:text-[22px]">{f.t}</dt>
                  <dd className="mt-0.5 text-xs text-ink/60 sm:text-[13px]">{f.d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-ivory-200">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3 sm:mb-10">
            <h2 className="font-display text-5xl font-light tracking-[-0.02em] text-navy-900 sm:text-6xl">The store</h2>
            <p className="eyebrow text-gold-600">Products available soon</p>
          </div>
          <SoonGrid />
        </div>
      </section>
    </>
  );
}
