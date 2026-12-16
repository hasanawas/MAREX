"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cart, MAX_QTY } from "@/lib/cart";
import { formatLKR, type PackSize, type Product } from "@/data/products";
import { asset, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const imgSize: Record<PackSize, [number, number]> = {
  "100g": [1063, 532],
  "500g": [1482, 910],
  "1kg": [2126, 1101],
};

export function ProductBuyBox({ product }: { product: Product }) {
  const [size, setSize] = useState<PackSize>(product.variants[1]?.size ?? product.variants[0].size);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const variant = product.variants.find((v) => v.size === size)!;
  const [w, h] = imgSize[size];

  function add() {
    cart.add(product.slug, size, qty);
    setAdded(true);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]">
      <div className="bg-scales gold-frame flex min-h-[320px] items-center justify-center bg-forest-900 p-10 sm:p-14">
        <Image
          key={size}
          src={asset(product.image[size])}
          alt={`${product.name} ${size} pack label`}
          width={w}
          height={h}
          priority
          className="w-full max-w-xl shadow-2xl shadow-black/50"
          sizes="(min-width: 1024px) 560px, 90vw"
        />
      </div>

      <div>
        <p className="eyebrow text-gold-600">{product.cutLabel}</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-forest-800 sm:text-5xl">{product.name}</h1>
        <p className="mt-1 text-forest-700/70">
          {product.sinhala} · {product.tamil}
        </p>
        <p className="mt-5 text-3xl font-semibold text-forest-800">{formatLKR(variant.price)}</p>

        <fieldset className="mt-6">
          <legend className="eyebrow text-ink/60">Pack size</legend>
          <div className="mt-3 flex gap-3">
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
                className={`min-w-20 rounded-sm border px-4 py-2.5 text-sm font-medium transition-colors ${
                  v.size === size
                    ? "border-forest-800 bg-forest-800 text-cream-50"
                    : "border-cream-200 bg-white text-forest-800 hover:border-forest-700"
                } disabled:opacity-40`}
              >
                {v.size}
                <span className="block text-xs font-normal opacity-75">{formatLKR(v.price)}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-sm border border-cream-200 bg-white">
            <button
              type="button"
              className="px-4 py-3 text-lg text-forest-800 disabled:opacity-30"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={qty <= 1}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center font-medium" aria-live="polite" aria-label="Quantity">
              {qty}
            </span>
            <button
              type="button"
              className="px-4 py-3 text-lg text-forest-800 disabled:opacity-30"
              onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
              disabled={qty >= MAX_QTY}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={add}
            className="flex-1 rounded-sm bg-gold-500 px-6 py-3.5 text-sm font-semibold tracking-wide text-forest-950 transition-colors hover:bg-gold-400"
          >
            Add to cart · {formatLKR(variant.price * qty)}
          </button>
        </div>

        {added && (
          <div className="mt-4 flex items-center justify-between rounded-sm border border-forest-600/30 bg-forest-600/10 px-4 py-3 text-sm" role="status">
            <span>Added to your cart.</span>
            <Link href="/cart" className="font-semibold text-forest-800 underline underline-offset-4">
              View cart
            </Link>
          </div>
        )}

        <a
          href={whatsappLink(`Hi MAREX, I'd like to order ${qty} x ${product.name} (${size}).`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-center gap-2 rounded-sm border border-forest-800/20 px-6 py-3 text-sm font-medium text-forest-800 hover:bg-forest-800/5"
        >
          <WhatsAppIcon /> Ask or order on WhatsApp
        </a>
      </div>
    </div>
  );
}
