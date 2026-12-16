import Image from "next/image";
import Link from "next/link";
import { LogoSeal } from "@/components/LogoSeal";
import { MarexMark } from "@/components/MarexMark";
import { Pouch } from "@/components/Pouch";
import { WhatsAppIcon } from "@/components/icons";
import { comingSoon, formatLKR, photos, signature } from "@/data/products";
import { asset, whatsappLink } from "@/lib/site";

const steps = [
  { n: "i.", t: "Sun-cured", d: "Skipjack tuna, boiled, smoked and dried the traditional way until firm as wood." },
  { n: "ii.", t: "Hand-chopped", d: "Cut into fine chips, ready for sambols, curries and mallum straight from the pack." },
  { n: "iii.", t: "Delivered", d: "Island-wide, with cash on delivery or a quick WhatsApp order." },
];

export default function Home() {
  return (
    <>
      {/* Split hero */}
      <section className="grid lg:min-h-[calc(100svh-72px)] lg:grid-cols-[46%_54%]">
        <div className="navy-stage relative flex flex-col overflow-hidden px-5 pb-14 pt-10 text-cream-100 sm:px-12 lg:pb-16">
          <LogoSeal className="mx-auto w-[78%] max-w-[460px]" />
          <div className="relative mt-8 lg:mt-auto">
            <p className="eyebrow text-gold-500">Original Maldive Fish · Mawanella</p>
            <h1 className="mt-4 font-display text-5xl font-medium leading-[0.95] sm:text-7xl">
              The mark of <em className="text-gold-200">real</em> Maldive fish.
            </h1>
            <p className="mt-5 max-w-md font-light leading-relaxed text-mist">
              Sun-cured skipjack tuna, finely chopped in Mawanella. A spoonful brings deep, smoky flavour to every Sri
              Lankan dish.
            </p>
          </div>
        </div>

        <div className="relative flex flex-col overflow-hidden bg-cream-100 px-5 pb-10 pt-10 sm:px-12">
          <div className="flex items-start justify-between gap-6">
            <div className="max-w-sm">
              <p className="eyebrow text-gold-700">{signature.name}</p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-none text-navy-900 sm:text-5xl">
                Three sizes, one signature taste.
              </h2>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/shop/${signature.slug}`} className="rounded-full bg-navy-900 px-6 py-3.5 text-sm tracking-wide text-gold-200 hover:bg-navy-700">
                  Shop now →
                </Link>
                <a
                  href={whatsappLink("Hi MAREX, I'd like to order Maldive Fish Chips.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-navy-900/20 px-5 py-3.5 text-sm text-navy-900 hover:bg-navy-900/5"
                >
                  <WhatsAppIcon /> WhatsApp
                </a>
              </div>
            </div>
            <div className="float relative hidden shrink-0 sm:block">
              <div className="h-48 w-48 overflow-hidden rounded-full border-[6px] border-white shadow-xl lg:h-56 lg:w-56">
                <Image src={asset(photos.scoop.src)} alt={photos.scoop.alt} width={photos.scoop.width} height={photos.scoop.height} priority className="h-full w-full object-cover" sizes="224px" />
              </div>
              <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-xs shadow-md">
                What’s inside ↓
              </span>
            </div>
          </div>

          <div className="relative mt-12 flex flex-1 items-end justify-center gap-1.5 pb-6 sm:gap-8 lg:mt-0">
            <span className="absolute inset-x-[4%] bottom-0 h-14 rounded-[50%] bg-[radial-gradient(ellipse,rgba(8,12,51,.25),transparent_70%)]" />
            {signature.variants.map((v, i) => (
              <Link key={v.size} href={`/shop/${signature.slug}?size=${v.size}`} className="group relative text-center">
                <Pouch weight={v.size} size={(["sm", "md", "lg"] as const)[i]} tone={i === 1 ? "green" : "navy"} className="transition-transform duration-300 group-hover:-translate-y-2" />
                <span className="mt-3 block text-xs text-ink/60 opacity-0 transition-opacity group-hover:opacity-100">
                  {formatLKR(v.price)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Craft band */}
      <section className="grid bg-navy-900 text-cream-100 md:grid-cols-3">
        {steps.map((s) => (
          <div key={s.t} className="border-b border-gold-500/20 px-5 py-14 sm:px-12 md:border-b-0 md:border-r md:last:border-r-0">
            <span className="font-display text-xl italic text-gold-500">{s.n}</span>
            <h3 className="mt-2 font-display text-4xl font-medium">{s.t}</h3>
            <p className="mt-3 font-light leading-relaxed text-mist">{s.d}</p>
          </div>
        ))}
      </section>

      {/* Gallery + coming soon */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-gold-700">The MAREX pantry</p>
            <h2 className="mt-3 font-display text-5xl font-medium text-navy-900">Chips first. More soon.</h2>
          </div>
          <Link href="/shop" className="border-b border-gold-500 pb-1 text-sm text-navy-900">View the shop</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr] md:grid-rows-2">
          <Link href={`/shop/${signature.slug}`} className="group relative min-h-[380px] overflow-hidden rounded-[30px] md:row-span-2 md:min-h-[620px]">
            <Image src={asset(photos.bowl.src)} alt={photos.bowl.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 768px) 50vw, 100vw" />
            <div className="absolute bottom-5 left-5 rounded-2xl bg-white/92 px-6 py-4 backdrop-blur">
              <p className="eyebrow text-gold-700">Available now</p>
              <p className="mt-1 font-display text-3xl font-semibold text-navy-900">{signature.name}</p>
            </div>
          </Link>
          <div className="relative min-h-[260px] overflow-hidden rounded-[30px]">
            <Image src={asset(photos.flatlay.src)} alt={photos.flatlay.alt} fill className="object-cover" sizes="(min-width: 768px) 25vw, 100vw" />
          </div>
          <div className="navy-stage grid min-h-[260px] place-items-center rounded-[30px]">
            <MarexMark className="w-28 text-gold-500" />
          </div>
          {comingSoon.map((c) => (
            <div key={c.id} id={c.id === "soon-1" ? "coming-soon" : undefined} className="flex min-h-[260px] flex-col justify-end rounded-[30px] border border-dashed border-cream-300 bg-cream-200/70 p-6">
              <p className="eyebrow text-gold-700">Coming soon</p>
              <p className="mt-1 font-display text-3xl font-semibold text-navy-900">{c.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="navy-stage flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[30px] px-8 py-12 text-cream-100 md:flex-row md:items-center md:px-14">
          <div>
            <h2 className="font-display text-4xl font-medium sm:text-5xl">Order in a minute.</h2>
            <p className="mt-3 max-w-lg font-light text-mist">
              Add to cart and send your order to us on WhatsApp. Cash on delivery, island-wide.
            </p>
          </div>
          <Link href={`/shop/${signature.slug}`} className="shrink-0 rounded-full bg-gold-500 px-8 py-4 text-sm font-semibold tracking-wide text-navy-900 hover:bg-gold-300">
            Start your order
          </Link>
        </div>
      </section>
    </>
  );
}
