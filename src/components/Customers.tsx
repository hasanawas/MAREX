import Image from "next/image";
import { customers } from "@/data/customers";
import { asset } from "@/lib/site";

/** Customer logos gliding slowly across the screen. */
export function Customers() {
  if (customers.length === 0) return null;
  // Repeat the list so the row is always wider than the screen, then double it for a seamless loop.
  const row = Array.from({ length: Math.max(1, Math.ceil(8 / customers.length)) }, () => customers).flat();
  const loop = [...row, ...row];
  return (
    <section className="overflow-hidden bg-ivory-200 py-16 sm:py-20" aria-labelledby="customers-title">
      <div className="px-5 text-center">
        <p className="eyebrow text-gold-600">Stocked by</p>
        <h2 id="customers-title" className="mt-3 font-display text-4xl font-light tracking-[-0.02em] text-navy-900 sm:text-5xl">
          Our customers
        </h2>
      </div>
      <ul className="sr-only">
        {customers.map((c) => (
          <li key={c.name}>{c.name}</li>
        ))}
      </ul>
      <div className="marquee mt-10 flex w-max gap-5 sm:gap-7" aria-hidden>
        {loop.map((c, i) => (
          <div key={i} className="grid h-24 w-44 shrink-0 place-items-center rounded-2xl bg-ivory px-6 sm:h-28 sm:w-56">
            <Image src={asset(`/images/customers/${c.logo}`)} alt="" width={180} height={90} className="max-h-16 w-auto object-contain sm:max-h-20" />
          </div>
        ))}
      </div>
    </section>
  );
}
