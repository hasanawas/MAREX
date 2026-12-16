"use client";

import { useState } from "react";
import { normaliseLkPhone } from "@/lib/order";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const inputCls =
  "mt-1.5 w-full rounded-2xl border border-cream-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-navy-700 focus:ring-2 focus:ring-navy-700/15";

export function WholesaleForm() {
  const [error, setError] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const phone = normaliseLkPhone(get("phone"));
    if (!get("business") || !phone || !get("quantity")) {
      setError("Please fill in your business name, a valid phone number and the quantity you need.");
      return;
    }
    setError("");
    const msg = [
      "Wholesale enquiry for MAREX",
      `Business: ${get("business")} (${get("type")})`,
      `Contact: ${get("name")} · ${phone}`,
      `Town: ${get("city")}`,
      `Monthly quantity: ${get("quantity")}`,
      get("notes") ? `Notes: ${get("notes")}` : "",
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-2xl border border-cream-300 bg-white p-8 sm:grid-cols-2">
      <label className="text-sm font-medium">Business name<input name="business" className={inputCls} /></label>
      <label className="text-sm font-medium">
        Business type
        <select name="type" className={inputCls} defaultValue="Retail shop">
          <option>Retail shop</option>
          <option>Supermarket</option>
          <option>Hotel / restaurant</option>
          <option>Caterer</option>
          <option>Distributor</option>
          <option>Other</option>
        </select>
      </label>
      <label className="text-sm font-medium">Your name<input name="name" autoComplete="name" className={inputCls} /></label>
      <label className="text-sm font-medium">Phone<input name="phone" type="tel" autoComplete="tel" placeholder="077 123 4567" className={inputCls} /></label>
      <label className="text-sm font-medium">Town / city<input name="city" className={inputCls} /></label>
      <label className="text-sm font-medium">Quantity per month<input name="quantity" placeholder="e.g. 20 kg" className={inputCls} /></label>
      <label className="text-sm font-medium sm:col-span-2">Anything else?<textarea name="notes" rows={3} className={inputCls} /></label>
      {error && <p className="text-sm text-red-700 sm:col-span-2" role="alert">{error}</p>}
      <button type="submit" className="flex items-center justify-center gap-2 rounded-2xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-gold-200 hover:bg-navy-700 sm:col-span-2">
        <WhatsAppIcon /> Send enquiry on WhatsApp
      </button>
    </form>
  );
}
