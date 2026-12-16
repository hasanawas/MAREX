import Image from "next/image";
import Link from "next/link";
import { Customers } from "@/components/Customers";
import { MarexMark } from "@/components/MarexMark";
import { WhatsAppIcon } from "@/components/icons";
import { SoonGrid } from "@/components/SoonGrid";
import { asset, site, whatsappLink } from "@/lib/site";

const facts = [
  { t: "Sun-cured", d: "The island way" },
  { t: "Hand-chopped", d: "Ready to cook" },
  { t: "Island-wide", d: "Delivery" },
];

export default function Home() {
  return (
    <>
      {/* Landing screen: photo and wording fit in one view */}
      <section className="relative flex h-[calc(100svh-88px)] min-h-[600px] flex-col overflow-hidden lg:flex-row lg:items-center">
        <div className="hero-photo fade-in pointer-events-none relative -mb-6 h-[calc(100%-370px)] max-h-[58%] w-full shrink-0 lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:h-auto lg:w-[62%]">
          <Image
            src={asset("/images/photos/maldive-fish-chips-hero.webp")}
            alt="MAREX Maldive fish chips scattered on a white surface"
            fill
            priority
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover object-[65%_50%] lg:object-[0%_50%]"
          />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-[640px]">
            <p className="eyebrow rise text-gold-600">Original Maldive Fish<span className="hidden sm:inline"> · Mawanella</span></p>
            <h1 className="rise rise-2 mt-5 font-display text-[clamp(2.5rem,5.6vh,3.2rem)] sm:text-6xl lg:text-[clamp(3rem,7.5vh,5.6rem)] font-light leading-[0.95] tracking-[-0.03em] text-navy-900">
              The real taste of <em className="text-gold-600">Maldive</em> fish.
            </h1>
            <p className="rise rise-3 mt-3 max-w-md text-[15px] sm:text-[17px] lg:mt-[3vh] font-light leading-relaxed text-ink/75">
              Sun-cured skipjack tuna, finely chopped and ready for your kitchen. Our online store opens soon.
            </p>
            <div className="rise rise-3 mt-5 grid gap-2.5 sm:flex sm:flex-wrap sm:gap-3 lg:mt-[4vh]">
              <a
                href={whatsappLink("Hi MAREX, please let me know when your Maldive fish chips are available.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-navy-900 px-7 py-4 text-xs uppercase tracking-[0.22em] text-gold-200 transition-colors hover:bg-navy-700"
              >
                <WhatsAppIcon /> Notify me on WhatsApp
              </a>
              <Link href="/shop" className="border border-navy-900 px-7 py-4 text-center text-xs uppercase tracking-[0.22em] text-navy-900 transition-colors hover:bg-navy-900/5">
                Visit the store
              </Link>
            </div>
            <dl className="rise rise-3 mt-[5vh] hidden max-w-lg gap-6 border-t border-navy-900/15 pt-5 sm:gap-11 lg:flex">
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

      {/* Store */}
      <section className="bg-ivory-200">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3 sm:mb-10">
            <h2 className="font-display text-5xl font-light tracking-[-0.02em] text-navy-900 sm:text-6xl">The store</h2>
            <p className="eyebrow text-gold-600">Products available soon</p>
          </div>
          <SoonGrid />
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_1.2fr] md:gap-20">
        <div>
          <p className="eyebrow text-gold-600">Our story</p>
          <h2 className="mt-4 font-display text-5xl font-light leading-[1.02] tracking-[-0.02em] text-navy-900 sm:text-6xl">
            A family craft from <em className="text-gold-600">Mawanella.</em>
          </h2>
          <MarexMark className="mt-10 hidden w-16 text-gold-600/50 md:block" />
        </div>
        <div className="space-y-5 text-[17px] font-light leading-relaxed text-ink/75 md:pt-10">
          <p>
            Maldive fish, umbalakada, has flavoured Sri Lankan kitchens for generations. We are a family business in
            Athallapitiya, Hingula, and we keep that tradition honest.
          </p>
          <p>
            We select skipjack tuna, cure it the traditional way, then chop and pack it ourselves, so every pack carries the
            deep, smoky flavour our customers expect. Registered under {site.regNo}.
          </p>
          <Link href="/about" className="inline-block border-b border-gold-600 pb-1 text-xs uppercase tracking-[0.22em] text-navy-900">
            Read our story
          </Link>
        </div>
      </section>

      <Customers />
    </>
  );
}
