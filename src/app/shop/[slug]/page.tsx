import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductBuyBox } from "@/components/AddToCart";
import { PriceNote } from "@/components/PriceNote";
import { getProduct, nutrition, products } from "@/data/products";
import { absoluteUrl, site } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: p.name, description: p.short, openGraph: { images: [absoluteUrl(p.images[0].src)] } };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `MAREX ${product.name}`,
    brand: { "@type": "Brand", name: "MAREX" },
    description: product.short,
    image: product.images.map((i) => absoluteUrl(i.src)),
    offers: product.variants.map((v) => ({
      "@type": "Offer",
      sku: v.sku,
      ...(v.ean ? { gtin13: v.ean } : {}),
      name: `${product.name} ${v.size}`,
      price: v.price,
      priceCurrency: "LKR",
      availability: v.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    })),
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="mb-8 text-sm text-ink/55" aria-label="Breadcrumb">
        <Link href="/shop" className="hover:text-navy-900">Shop</Link> <span aria-hidden>/</span>{" "}
        <span className="text-navy-900">{product.name}</span>
      </nav>

      <ProductBuyBox product={product} />
      <PriceNote className="mt-6 inline-block" />

      <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <section>
          <h2 className="font-display text-4xl font-medium text-navy-900">About this product</h2>
          {product.description.map((d) => (
            <p key={d} className="mt-4 leading-relaxed text-ink/75">{d}</p>
          ))}
          <h3 className="eyebrow mt-8 text-gold-700">Best for</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {product.bestFor.map((b) => (
              <li key={b} className="rounded-full border border-cream-300 bg-white px-4 py-1.5 text-sm text-navy-900">{b}</li>
            ))}
          </ul>
          <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div><dt className="text-ink/55">Ingredient</dt><dd className="font-medium">Maldive Fish (Linno)</dd></div>
            <div><dt className="text-ink/55">Storage</dt><dd className="font-medium">Refrigerate after opening</dd></div>
            <div><dt className="text-ink/55">Origin</dt><dd className="font-medium">Product of Sri Lanka</dd></div>
            <div><dt className="text-ink/55">Reg No</dt><dd className="font-medium">{site.regNo}</dd></div>
          </dl>
        </section>

        <section className="navy-stage self-start rounded-[30px] p-8 text-cream-100">
          <h2 className="eyebrow text-gold-500">Nutrition facts</h2>
          <p className="mt-1 text-xs text-mist">Per 100g</p>
          <table className="mt-4 w-full text-sm">
            <tbody>
              {nutrition.map((n) => (
                <tr key={n.label} className="border-b border-gold-500/20 last:border-0">
                  <th scope="row" className="py-3 text-left font-light text-mist">{n.label} ({n.unit})</th>
                  <td className="py-3 text-right font-display text-xl text-gold-200">{n.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
