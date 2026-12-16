"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { Logo } from "./MarexMark";
import { BagIcon, CloseIcon, MenuIcon } from "./icons";

const nav = [
  { href: "/shop", label: "Store" },
  { href: "/about", label: "Story" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const { count } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-ivory/90 text-navy-900 backdrop-blur">
      <div className="mx-auto flex h-[88px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" onClick={() => setOpen(false)} aria-label="MAREX home">
          <Logo markClass="h-8 w-9" wordClass="text-2xl" />
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          {nav.map((n) => {
            const active = pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`border-b pb-0.5 text-[13px] uppercase tracking-[0.14em] transition-colors hover:text-gold-600 ${
                  active ? "border-gold-600 text-navy-900" : "border-transparent text-ink/75"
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
            className="relative flex items-center gap-2 rounded-full border border-navy-900 px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-navy-900 hover:bg-navy-900/5"
            aria-label={`Basket, ${count} item${count === 1 ? "" : "s"}`}
          >
            <BagIcon />
            <span className="hidden sm:inline">Basket</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-navy-900 px-1 text-[11px] font-medium tracking-normal text-gold-200">
              {count}
            </span>
          </Link>
          <button
            className="rounded-full p-2 hover:bg-navy-900/5 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-navy-900/10 px-5 pb-4 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-navy-900/5 py-3.5 text-base text-navy-900">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
