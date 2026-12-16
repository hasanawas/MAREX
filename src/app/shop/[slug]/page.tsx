import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductBuyBox } from "@/components/AddToCart";
import { PriceNote } from "@/components/PriceNote";
import { ProductCard } from "@/components/ProductCard";
import { getProduct, nutrition, products } from "@/data/products";
import { absoluteUrl, site } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.short,
    openGraph: { images: [absoluteUrl(p.image["1kg"])] },
  };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const others = products.filter((p) => p.slug !== product.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `MAREX ${product.name}`,
    brand: { "@type": "Brand", name: "MAREX" },
    description: product.short,
    image: absoluteUrl(product.image["1kg"]),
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
    <div className="mx-auto max-w-6xl px-5 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="mb-8 text-sm text-ink/60" aria-label="Breadcrumb">
        <Link href="/shop" className="hover:text-forest-800">Shop</Link> <span aria-hidden>/</span>{" "}
        <span className="text-forest-800">{product.name}</span>
      </nav>

      <ProductBuyBox product={product} />
      <PriceNote className="mt-6 inline-block" />

      <div className="mt-16 grid gap-12 lg:grid-cols-[1.15fr_1fr]">
        <section>
          <h2 className="font-serif text-3xl font-semibold text-forest-800">About this product</h2>
          {product.description.map((d) => (
            <p key={d} className="mt-4 leading-relaxed text-ink/75">{d}</p>
          ))}
          <h3 className="eyebrow mt-8 text-gold-600">Best for</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {product.bestFor.map((b) => (
              <li key={b} className="rounded-full border border-cream-200 bg-white px-4 py-1.5 text-sm text-forest-800">
                {b}
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div><dt className="text-ink/55">Ingredient</dt><dd className="font-medium">Maldive Fish (Linno)</dd></div>
            <div><dt className="text-ink/55">Storage</dt><dd className="font-medium">Refrigerate after opening</dd></div>
            <div><dt className="text-ink/55">Origin</dt><dd className="font-medium">Product of Sri Lanka</dd></div>
            <div><dt className="text-ink/55">Reg No</dt><dd className="font-medium">{site.regNo}</dd></div>
          </dl>
        </section>

        <section className="self-start rounded-sm border border-cream-200 bg-white p-6">
          <h2 className="eyebrow text-gold-600">Nutrition facts</h2>
          <p className="mt-1 text-xs text-ink/55">Per 100g</p>
          <table className="mt-4 w-full text-sm">
            <tbody>
              {nutrition.map((n) => (
                <tr key={n.label} className="border-b border-cream-200 last:border-0">
                  <th scope="row" className="py-2.5 text-left font-normal text-ink/75">
                    {n.label} ({n.unit})
                  </th>
                  <td className="py-2.5 text-right font-medium">{n.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <section className="mt-20">
        <h2 className="font-serif text-3xl font-semibold text-forest-800">You may also like</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {others.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
