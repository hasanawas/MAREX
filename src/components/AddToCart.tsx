"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cart, MAX_QTY } from "@/lib/cart";
import { formatLKR, type PackSize, type Product } from "@/data/products";
import { asset, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";
import { Pouch } from "./Pouch";

export function ProductBuyBox({ product }: { product: Product }) {
  const [size, setSize] = useState<PackSize>("500g");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [img, setImg] = useState(0);
  const variant = product.variants.find((v) => v.size === size) ?? product.variants[0];

  // Allow links like /shop/maldive-fish-chips?size=1kg to preselect a size
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("size");
    const match = product.variants.find((v) => v.size === q);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (match) setSize(match.size);
  }, [product.variants]);

  const photo = product.images[img];
  const idx = product.variants.findIndex((v) => v.size === size);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <div className="grid grid-cols-[1fr_auto] gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] bg-cream-200">
            <Image key={photo.src} src={asset(photo.src)} alt={photo.alt} fill priority className="object-cover" sizes="(min-width: 1024px) 480px, 80vw" />
          </div>
          <div className="navy-stage flex w-[110px] items-end justify-center rounded-[30px] pb-6 sm:w-[190px]">
            <Pouch weight={size} size="sm" tone={idx === 1 ? "green" : "navy"} />
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          {product.images.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setImg(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-pressed={i === img}
              className={`relative h-20 w-20 overflow-hidden rounded-2xl border-2 ${i === img ? "border-gold-500" : "border-transparent opacity-70 hover:opacity-100"}`}
            >
              <Image src={asset(p.src)} alt="" fill className="object-cover" sizes="80px" />
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="eyebrow text-gold-700">Signature · Available now</p>
        <h1 className="mt-3 font-display text-5xl font-medium leading-none text-navy-900 sm:text-6xl">{product.name}</h1>
        <p className="mt-2 text-ink/60">
          {product.sinhala} · {product.tamil}
        </p>
        <p className="mt-5 leading-relaxed text-ink/75">{product.short}</p>
        <p className="mt-6 font-display text-4xl font-semibold text-navy-900">{formatLKR(variant.price)}</p>

        <fieldset className="mt-6">
          <legend className="eyebrow text-ink/55">Pack size</legend>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {product.variants.map((v) => (
              <button
                key={v.size}
                type="button"
                onClick={() => {
                  setSize(v.size);
                  setAdded(false);
                }}
                aria-pressed={v.size === size}
                disabled={!v.inStock}
                className={`rounded-2xl border px-3 py-3 text-left transition-colors ${
                  v.size === size ? "border-navy-900 bg-navy-900 text-gold-200" : "border-cream-300 bg-white text-navy-900 hover:border-navy-700"
                } disabled:opacity-40`}
              >
                <span className="block font-display text-2xl font-semibold">{v.size}</span>
                <span className="block text-xs opacity-75">{v.note}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-full border border-cream-300 bg-white">
            <button type="button" className="px-4 py-3 text-lg text-navy-900 disabled:opacity-30" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity">−</button>
            <span className="w-8 text-center font-medium" aria-live="polite">{qty}</span>
            <button type="button" className="px-4 py-3 text-lg text-navy-900 disabled:opacity-30" onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))} disabled={qty >= MAX_QTY} aria-label="Increase quantity">+</button>
          </div>
          <button
            type="button"
            onClick={() => {
              cart.add(product.slug, size, qty);
              setAdded(true);
            }}
            className="flex-1 rounded-full bg-gold-500 px-6 py-4 text-sm font-semibold tracking-wide text-navy-900 transition-colors hover:bg-gold-300"
          >
            Add to cart · {formatLKR(variant.price * qty)}
          </button>
        </div>

        {added && (
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-navy-700/20 bg-navy-700/5 px-4 py-3 text-sm" role="status">
            <span>Added to your cart.</span>
            <Link href="/cart" className="font-semibold text-navy-900 underline underline-offset-4">View cart</Link>
          </div>
        )}

        <a
          href={whatsappLink(`Hi MAREX, I'd like to order ${qty} x ${product.name} (${size}).`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-center gap-2 rounded-full border border-navy-900/20 px-6 py-3.5 text-sm text-navy-900 hover:bg-navy-900/5"
        >
          <WhatsAppIcon /> Ask or order on WhatsApp
        </a>
      </div>
    </div>
  );
}
