import { MarexMark } from "./MarexMark";

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="navy-stage relative overflow-hidden text-cream-100">
      <MarexMark className="absolute -right-10 top-1/2 w-72 -translate-y-1/2 text-gold-500/10" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <p className="eyebrow text-gold-500">{eyebrow}</p>
        <h1 className="mt-3 font-display text-5xl font-medium sm:text-6xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl font-light text-mist">{intro}</p>}
      </div>
    </section>
  );
}
