import { MarexMark } from "./MarexMark";
import { comingSoon } from "@/data/products";

/** Empty store: one card per product that is not on sale yet. */
export function SoonGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
      {comingSoon.map((c) => (
        <div
          key={c.id}
          className="flex h-44 flex-col items-center justify-center border border-gold-600/35 bg-ivory text-center transition-colors duration-300 hover:border-gold-600/70 sm:h-72"
        >
          <MarexMark className="w-12 text-gold-600/55 sm:w-14" />
          <p className="mt-5 font-display text-2xl text-navy-900">{c.name}</p>
          <p className="eyebrow mt-2 text-gold-600">{c.note}</p>
        </div>
      ))}
    </div>
  );
}
