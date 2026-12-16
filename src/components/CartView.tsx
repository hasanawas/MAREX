"use client";

import Image from "next/image";
import Link from "next/link";
import { cart, MAX_QTY, useCart } from "@/lib/cart";
import { formatLKR } from "@/data/products";
import { delivery, deliveryFee } from "@/lib/delivery";
import { PriceNote } from "./PriceNote";
import { asset } from "@/lib/site";

export function CartView() {
  const { lines, subtotal } = useCart();
  const fee = deliveryFee(subtotal);

  if (lines.length === 0) {
    return (
      <div className="rounded-sm border border-cream-200 bg-white p-12 text-center">
        <p className="font-serif text-2xl text-forest-800">Your cart is empty.</p>
        <Link href="/shop" className="mt-6 inline-block rounded-sm bg-gold-500 px-7 py-3 text-sm font-semibold text-forest-950 hover:bg-gold-400">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
      <ul className="divide-y divide-cream-200 rounded-sm border border-cream-200 bg-white">
        {lines.map((l) => (
          <li key={`${l.slug}-${l.size}`} className="flex gap-4 p-5">
            <Link href={`/shop/${l.slug}`} className="w-28 shrink-0 bg-forest-900 p-2 sm:w-36">
              <Image src={asset(l.product.image[l.size])} alt="" width={400} height={220} className="w-full" />
            </Link>
            <div className="flex flex-1 flex-col">
              <div className="flex justify-between gap-3">
                <div>
                  <Link href={`/shop/${l.slug}`} className="font-serif text-xl font-semibold text-forest-800 hover:underline">
                    {l.product.name}
                  </Link>
                  <p className="text-sm text-ink/60">{l.size} · {formatLKR(l.variant.price)} each</p>
                </div>
                <p className="font-semibold text-forest-800">{formatLKR(l.lineTotal)}</p>
              </div>
              <div className="mt-auto flex items-center justify-between pt-3">
                <div className="flex items-center rounded-sm border border-cream-200">
                  <button type="button" className="px-3 py-1.5" aria-label={`Decrease ${l.product.name} ${l.size}`} onClick={() => cart.setQty(l.slug, l.size, l.qty - 1)}>−</button>
                  <span className="w-8 text-center text-sm">{l.qty}</span>
                  <button type="button" className="px-3 py-1.5 disabled:opacity-30" disabled={l.qty >= MAX_QTY} aria-label={`Increase ${l.product.name} ${l.size}`} onClick={() => cart.setQty(l.slug, l.size, l.qty + 1)}>+</button>
                </div>
                <button type="button" className="text-sm text-ink/55 underline-offset-4 hover:text-red-700 hover:underline" onClick={() => cart.remove(l.slug, l.size)}>
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="self-start rounded-sm border border-cream-200 bg-white p-6">
        <h2 className="font-serif text-2xl font-semibold text-forest-800">Order summary</h2>
        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatLKR(subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Delivery</dt><dd>{fee === 0 ? "Free" : formatLKR(fee)}</dd></div>
          <div className="flex justify-between border-t border-cream-200 pt-3 text-base font-semibold text-forest-800">
            <dt>Total</dt><dd>{formatLKR(subtotal + fee)}</dd>
          </div>
        </dl>
        {fee > 0 && (
          <p className="mt-3 text-xs text-ink/60">
            Add {formatLKR(delivery.freeOver - subtotal)} more for free delivery.
          </p>
        )}
        <Link href="/checkout" className="mt-6 block rounded-sm bg-gold-500 px-6 py-3.5 text-center text-sm font-semibold text-forest-950 hover:bg-gold-400">
          Continue to checkout
        </Link>
        <PriceNote className="mt-4" />
      </aside>
    </div>
  );
}
