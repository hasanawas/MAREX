export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="bg-scales bg-forest-900 text-cream-100">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
        <p className="eyebrow text-gold-500">{eyebrow}</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-cream-50 sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-cream-100/75">{intro}</p>}
      </div>
    </section>
  );
}
