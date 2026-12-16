export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-8 sm:pt-20">
      <p className="eyebrow text-gold-600">{eyebrow}</p>
      <h1 className="mt-4 font-display text-5xl font-light tracking-[-0.02em] text-navy-900 sm:text-7xl">{title}</h1>
      {intro && <p className="mt-5 max-w-2xl text-[17px] font-light leading-relaxed text-ink/70">{intro}</p>}
    </section>
  );
}
