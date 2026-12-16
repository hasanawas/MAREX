"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { MarexMark } from "./MarexMark";
import { BagIcon, CloseIcon, MenuIcon } from "./icons";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "Our story" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const { count } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gold-500/25 bg-forest-900/95 text-cream-100 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <MarexMark className="h-7 w-8 text-gold-500" />
          <span className="font-display text-xl tracking-[0.3em] text-gold-400">MAREX</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm tracking-wide transition-colors hover:text-gold-400 ${
                pathname.startsWith(n.href) ? "text-gold-400" : "text-cream-100/85"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full px-3 py-2 text-sm hover:bg-white/5"
            aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
            onClick={() => setOpen(false)}
          >
            <BagIcon />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span className="absolute -top-0.5 right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-500 px-1 text-[11px] font-semibold text-forest-950 sm:static">
                {count}
              </span>
            )}
          </Link>
          <button
            className="rounded-full p-2 hover:bg-white/5 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-gold-500/20 px-5 pb-4 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3 text-base text-cream-100/90"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
