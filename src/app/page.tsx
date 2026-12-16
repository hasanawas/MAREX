import Image from "next/image";
import Link from "next/link";
import { MarexMark } from "@/components/MarexMark";
import { ProductCard } from "@/components/ProductCard";
import { ShieldIcon, SunIcon, TruckIcon, WhatsAppIcon, ScaleIcon } from "@/components/icons";
import { products } from "@/data/products";
import { delivery } from "@/lib/delivery";
import { asset, site, whatsappLink } from "@/lib/site";

const promises = [
  {
    icon: SunIcon,
    title: "Cured the traditional way",
    text: "Skipjack tuna boiled, smoked and sun-dried until rock-hard, the way Maldive fish has always been made.",
  },
  {
    icon: ScaleIcon,
    title: "Whole or ready-chopped",
    text: "Choose whole pieces to grate fresh, or chopped chips that go straight into the pan.",
  },
  {
    icon: ShieldIcon,
    title: "Registered and hygienically packed",
    text: `Packed in Mawanella under Reg No ${site.regNo}, with batch, MFD and EXP on every pack.`,
  },
  {
    icon: TruckIcon,
    title: "Delivered island-wide",
    text: `Courier to your door anywhere in Sri Lanka. Free delivery on orders over Rs. ${delivery.freeOver.toLocaleString("en-LK")}.`,
  },
];

const sizes = [
  { size: "100g", for: "Try it, or a week of sambols" },
  { size: "500g", for: "The family kitchen pack" },
  { size: "1kg", for: "Big households, shops and caterers" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-scales relative overflow-hidden bg-forest-900 text-cream-100">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgb(207_165_78/0.16),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1fr_1.1fr] md:py-28">
          <div>
            <p className="eyebrow text-gold-500">Product of Sri Lanka · Mawanella</p>
            <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.05] text-cream-50 sm:text-6xl">
              The real taste of{" "}
              <em className="text-gold-400">Maldive fish</em>, delivered to your kitchen.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-cream-100/80">
              MAREX umbalakada is traditionally cured skipjack tuna, sold whole or ready-chopped in
              100g, 500g and 1kg packs.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="rounded-sm bg-gold-500 px-7 py-3.5 text-sm font-semibold tracking-wide text-forest-950 hover:bg-gold-400"
              >
                Shop Maldive fish
              </Link>
              <a
                href={whatsappLink("Hi MAREX, I'd like to place an order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-sm border border-gold-500/50 px-6 py-3.5 text-sm font-medium text-cream-50 hover:bg-white/5"
              >
                <WhatsAppIcon /> Order on WhatsApp
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md md:max-w-none">
            <div className="gold-frame relative overflow-hidden">
              <Image
                src={asset("/images/photos/maldive-fish-chips-bowl.jpg")}
                alt="MAREX chopped Maldive fish chips in a wooden bowl"
                width={1376}
                height={1440}
                priority
                className="aspect-[1376/1440] w-full object-cover"
                sizes="(min-width: 768px) 520px, 90vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/45 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-8 -left-6 hidden rotate-[-4deg] sm:block">
              <Image
                src={asset("/images/labels/green-opt1-100g.png")}
                alt="MAREX 100g pack label"
                width={1063}
                height={532}
                className="w-48 shadow-xl shadow-black/50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-6xl px-5 py-20" aria-labelledby="range">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-gold-600">The range</p>
            <h2 id="range" className="mt-2 font-serif text-4xl font-semibold text-forest-800">
              Whole, chopped and fine
            </h2>
          </div>
          <Link href="/shop" className="text-sm font-semibold text-forest-800 underline underline-offset-4">
            View all products
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Promise */}
      <section className="border-y border-cream-200 bg-cream-100">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex flex-col items-center text-center">
            <MarexMark className="h-10 w-12 text-gold-500" />
            <h2 className="mt-4 font-serif text-4xl font-semibold text-forest-800">The MAREX promise</h2>
          </div>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="h-7 w-7 text-gold-600" />
                <h3 className="mt-4 font-serif text-xl font-semibold text-forest-800">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sizes */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="eyebrow text-gold-600">Pack sizes</p>
        <h2 className="mt-2 font-serif text-4xl font-semibold text-forest-800">A pack for every kitchen</h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-sm border border-cream-200 bg-cream-200 sm:grid-cols-3">
          {sizes.map((s) => (
            <div key={s.size} className="bg-white p-8">
              <p className="font-serif text-5xl font-semibold text-forest-800">{s.size}</p>
              <p className="mt-2 text-sm text-ink/65">{s.for}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How to order */}
      <section className="bg-scales bg-forest-900 text-cream-100">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow text-gold-500">How to order</p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-cream-50">Three simple steps</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ["Choose", "Pick your cut and pack size, and add it to your cart."],
              ["Confirm", "Enter your delivery details. We confirm your order by phone or WhatsApp."],
              ["Enjoy", "Pay cash on delivery or by bank transfer, and get cooking."],
            ].map(([t, d], i) => (
              <li key={t} className="border-t border-gold-500/30 pt-6">
                <span className="font-display text-3xl text-gold-500">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-cream-50">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-100/75">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Wholesale CTA */}
      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-sm border border-gold-500/40 bg-white p-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-forest-800">Shops, hotels and caterers</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/70">
              Buy MAREX in bulk at trade prices. Tell us what you need and we will send a quote.
            </p>
          </div>
          <Link
            href="/wholesale"
            className="shrink-0 rounded-sm bg-forest-800 px-7 py-3.5 text-sm font-semibold text-cream-50 hover:bg-forest-700"
          >
            Wholesale enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
