import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/site";
import { formatLKR, fromPrice, type Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-sm border border-cream-200 bg-white transition-shadow hover:shadow-xl hover:shadow-forest-900/10"
    >
      <div className="bg-scales relative flex aspect-[4/3] items-center justify-center bg-forest-900 p-6">
        <Image
          src={asset(product.image["500g"])}
          alt={`${product.name} pack label`}
          width={1482}
          height={910}
          className="w-full shadow-2xl shadow-black/40 transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
        />
        <span className="eyebrow absolute left-4 top-4 rounded-full bg-cream-50/95 px-3 py-1 text-[0.6rem] text-forest-800">
          {product.cutLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl font-semibold text-forest-800">{product.name}</h3>
        <p className="mt-0.5 text-sm text-forest-700/70">
          {product.sinhala} · {product.tamil}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75">{product.short}</p>
        <div className="mt-5 flex items-end justify-between border-t border-cream-200 pt-4">
          <div>
            <p className="text-xs text-ink/55">From</p>
            <p className="text-lg font-semibold text-forest-800">{formatLKR(fromPrice(product))}</p>
          </div>
          <p className="text-xs tracking-wide text-ink/55">
            {product.variants.map((v) => v.size).join(" · ")}
          </p>
        </div>
      </div>
    </Link>
  );
}
