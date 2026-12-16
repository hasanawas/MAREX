import { formatLKR } from "@/data/products";
import { site } from "./site";

export type PaymentMethod = "cod" | "bank";

export const paymentLabels: Record<PaymentMethod, string> = {
  cod: "Cash on delivery",
  bank: "Bank transfer",
};

export type OrderDetails = {
  ref: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  notes: string;
  payment: PaymentMethod;
  lines: { name: string; size: string; qty: number; lineTotal: number }[];
  subtotal: number;
  delivery: number;
};

export function makeOrderRef(now = new Date()) {
  const d = now.toISOString().slice(2, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MX-${d}-${rand}`;
}

// Normalise a Sri Lankan phone number. Accepts 07XXXXXXXX, 7XXXXXXXX, +947XXXXXXXX, 947XXXXXXXX.
export function normaliseLkPhone(input: string): string | null {
  const digits = input.replace(/[^\d+]/g, "").replace(/^\+/, "");
  let local: string | null = null;
  if (/^94\d{9}$/.test(digits)) local = "0" + digits.slice(2);
  else if (/^0\d{9}$/.test(digits)) local = digits;
  else if (/^\d{9}$/.test(digits)) local = "0" + digits;
  return local;
}

export function orderMessage(o: OrderDetails) {
  const items = o.lines.map((l) => `• ${l.qty} x ${l.name} ${l.size} = ${formatLKR(l.lineTotal)}`).join("\n");
  return [
    `New ${site.name} order ${o.ref}`,
    "",
    items,
    "",
    `Subtotal: ${formatLKR(o.subtotal)}`,
    `Delivery: ${o.delivery === 0 ? "Free" : formatLKR(o.delivery)}`,
    `Total: ${formatLKR(o.subtotal + o.delivery)}`,
    `Payment: ${paymentLabels[o.payment]}`,
    "",
    `Name: ${o.name}`,
    `Phone: ${o.phone}`,
    `Address: ${o.address}, ${o.city}`,
    o.notes ? `Notes: ${o.notes}` : "",
  ]
    .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
    .join("\n")
    .trim();
}
