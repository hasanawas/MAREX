"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { Logo } from "./MarexMark";
import { BagIcon, CloseIcon, MenuIcon } from "./icons";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "Story" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const { count } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gold-500/20 bg-navy-900/95 text-cream-100 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" onClick={() => setOpen(false)} aria-label="MAREX home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          {nav.map((n) => {
            const active = pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`border-b pb-0.5 text-sm tracking-wide transition-colors hover:text-gold-200 ${
                  active ? "border-gold-500 text-gold-200" : "border-transparent text-mist"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/cart"
            onClick={() => setOpen(false)}
            className="relative flex items-center gap-2 rounded-full border border-gold-500/40 px-4 py-2 text-sm text-gold-200 hover:bg-white/5"
            aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
          >
            <BagIcon />
            <span className="hidden sm:inline">Cart</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-500 px-1 text-[11px] font-semibold text-navy-900">
              {count}
            </span>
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
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-white/5 py-3.5 text-base text-cream-100/90">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
