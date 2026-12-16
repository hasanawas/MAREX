"use client";

import Link from "next/link";
import { useState } from "react";
import { cart, useCart } from "@/lib/cart";
import { formatLKR } from "@/data/products";
import { deliveryFee } from "@/lib/delivery";
import {
  makeOrderRef,
  normaliseLkPhone,
  orderMessage,
  paymentLabels,
  type OrderDetails,
  type PaymentMethod,
} from "@/lib/order";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";
import { PriceNote } from "./PriceNote";

const inputCls =
  "mt-1.5 w-full rounded-2xl border border-cream-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-navy-700 focus:ring-2 focus:ring-navy-700/15";

export function CheckoutForm() {
  const { lines, subtotal } = useCart();
  const fee = deliveryFee(subtotal);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placed, setPlaced] = useState<{ ref: string; link: string } | null>(null);

  if (placed) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-cream-300 bg-white p-10 text-center">
        <p className="eyebrow text-gold-700">Order {placed.ref}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-navy-900">Thank you!</h2>
        <p className="mt-4 text-sm leading-relaxed text-ink/70">
          Your order details have opened in WhatsApp. Please press <strong>send</strong> there so we receive
          it. We will confirm your order and delivery date shortly.
        </p>
        <a
          href={placed.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#1f8f4e] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1a7a43]"
        >
          <WhatsAppIcon /> Open WhatsApp again
        </a>
        <p className="mt-6">
          <Link href="/shop" className="text-sm text-navy-900 underline underline-offset-4">Back to shop</Link>
        </p>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="border border-gold-600/35 bg-ivory p-12 text-center">
        <p className="font-display text-2xl text-navy-900">Your basket is empty.</p>
        <Link href="/shop" className="mt-6 inline-block bg-navy-900 px-7 py-4 text-xs uppercase tracking-[0.22em] text-gold-200 hover:bg-navy-700">
          Visit the store
        </Link>
      </div>
    );
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const errs: Record<string, string> = {};
    const phone = normaliseLkPhone(get("phone"));
    if (get("name").length < 2) errs.name = "Please enter your name.";
    if (!phone) errs.phone = "Please enter a valid Sri Lankan phone number, e.g. 077 123 4567.";
    if (get("address").length < 5) errs.address = "Please enter your delivery address.";
    if (get("city").length < 2) errs.city = "Please enter your town or city.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const order: OrderDetails = {
      ref: makeOrderRef(),
      name: get("name"),
      phone: phone!,
      address: get("address"),
      city: get("city"),
      notes: get("notes"),
      payment: (get("payment") as PaymentMethod) || "cod",
      lines: lines.map((l) => ({ name: l.product.name, size: l.size, qty: l.qty, lineTotal: l.lineTotal })),
      subtotal,
      delivery: fee,
    };
    const link = whatsappLink(orderMessage(order));
    window.open(link, "_blank", "noopener,noreferrer");
    cart.clear();
    setPlaced({ ref: order.ref, link });
  }

  const field = (name: string) =>
    errors[name] ? <p id={`${name}-err`} className="mt-1 text-xs text-red-700">{errors[name]}</p> : null;
  const aria = (name: string) =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-err` } : {};

  return (
    <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
      <div className="space-y-8">
        <fieldset className="rounded-2xl border border-cream-300 bg-white p-6">
          <legend className="px-1 font-display text-2xl font-semibold text-navy-900">Delivery details</legend>
          <div className="mt-2 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Full name
              <input name="name" autoComplete="name" className={inputCls} {...aria("name")} />
              {field("name")}
            </label>
            <label className="text-sm font-medium">
              Phone (WhatsApp if possible)
              <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="077 123 4567" className={inputCls} {...aria("phone")} />
              {field("phone")}
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              Address
              <input name="address" autoComplete="street-address" className={inputCls} {...aria("address")} />
              {field("address")}
            </label>
            <label className="text-sm font-medium">
              Town / city
              <input name="city" autoComplete="address-level2" className={inputCls} {...aria("city")} />
              {field("city")}
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              Notes <span className="font-normal text-ink/50">(optional)</span>
              <textarea name="notes" rows={3} className={inputCls} placeholder="Landmark, best time to deliver…" />
            </label>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border border-cream-300 bg-white p-6">
          <legend className="px-1 font-display text-2xl font-semibold text-navy-900">Payment</legend>
          <div className="mt-2 space-y-3">
            {(Object.keys(paymentLabels) as PaymentMethod[]).map((m, i) => (
              <label key={m} className="flex cursor-pointer items-start gap-3 rounded-2xl border border-cream-300 p-4 has-[:checked]:border-navy-700 has-[:checked]:bg-navy-700/5">
                <input type="radio" name="payment" value={m} defaultChecked={i === 0} className="mt-1 accent-navy-900" />
                <span>
                  <span className="block text-sm font-semibold">{paymentLabels[m]}</span>
                  <span className="block text-xs text-ink/60">
                    {m === "cod" ? "Pay the courier in cash when your order arrives." : "We will send our bank details when we confirm your order."}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className="self-start rounded-2xl border border-cream-300 bg-white p-6">
        <h2 className="font-display text-2xl font-semibold text-navy-900">Your order</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {lines.map((l) => (
            <li key={`${l.slug}-${l.size}`} className="flex justify-between gap-3">
              <span>{l.qty} × {l.product.name} {l.size}</span>
              <span className="shrink-0">{formatLKR(l.lineTotal)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-2 border-t border-cream-300 pt-4 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatLKR(subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Delivery</dt><dd>{fee === 0 ? "Free" : formatLKR(fee)}</dd></div>
          <div className="flex justify-between border-t border-cream-300 pt-2 text-base font-semibold text-navy-900">
            <dt>Total</dt><dd>{formatLKR(subtotal + fee)}</dd>
          </div>
        </dl>
        <button type="submit" className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gold-500 px-6 py-3.5 text-sm font-semibold text-navy-950 hover:bg-gold-400">
          <WhatsAppIcon /> Place order via WhatsApp
        </button>
        <p className="mt-3 text-xs leading-relaxed text-ink/60">
          Your order is sent to MAREX on WhatsApp. Nothing is charged online.
        </p>
        <PriceNote className="mt-4" />
      </aside>
    </form>
  );
}
