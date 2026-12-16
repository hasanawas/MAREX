import Link from "next/link";
import type { ReactNode } from "react";
import { site, whatsappLink } from "@/lib/site";
import { Logo } from "./MarexMark";
import { FacebookIcon, InstagramIcon, PhoneIcon, WhatsAppIcon } from "./icons";

const handle = (url: string) => (url ? "@" + url.replace(/\/+$/, "").split("/").pop() : "Link coming soon");

export function Footer() {
  const contacts: { label: string; detail: string; href: string; icon: ReactNode }[] = [
    { label: "WhatsApp", detail: site.phoneDisplay, href: whatsappLink(), icon: <WhatsAppIcon /> },
    { label: "Facebook", detail: handle(site.facebook), href: site.facebook, icon: <FacebookIcon /> },
    { label: "Instagram", detail: handle(site.instagram), href: site.instagram, icon: <InstagramIcon /> },
    { label: "Phone", detail: site.phoneDisplay, href: `tel:${site.phoneTel}`, icon: <PhoneIcon /> },
  ];

  return (
    <footer className="bg-navy-900 text-[#f4e8c8]">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-display text-5xl font-light tracking-[-0.02em] sm:text-6xl">
              Let&rsquo;s <em className="text-gold-200">talk.</em>
            </p>
            <p className="mt-4 font-light text-mist">{site.location}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3.5">
            {contacts.map((c) => {
              const inner: ReactNode = (
                <>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gold-200/10 text-gold-200">{c.icon}</span>
                  <span className="mt-4 block text-[15px]">{c.label}</span>
                  <span className="text-[12.5px] text-mist">{c.detail}</span>
                </>
              );
              const box = "block h-full rounded-[18px] border border-gold-200/30 p-5 transition-colors";
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`${box} hover:border-gold-200/70 hover:bg-white/[0.03]`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={`${box} opacity-70`}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-14 flex flex-col gap-5 border-t border-gold-200/15 pt-6 text-[12.5px] text-mist sm:mt-16 md:flex-row md:items-center md:justify-between">
          <Logo markClass="h-7 w-8" wordClass="text-xl text-[#f4e8c8]!" />
          <nav className="flex gap-5" aria-label="Footer">
            <Link href="/shop" className="hover:text-gold-200">Store</Link>
            <Link href="/about" className="hover:text-gold-200">Story</Link>
            <Link href="/wholesale" className="hover:text-gold-200">Wholesale</Link>
            <Link href="/contact" className="hover:text-gold-200">Contact</Link>
          </nav>
          <p>© {new Date().getFullYear()} MAREX · Reg. {site.regNo}</p>
        </div>
      </div>
    </footer>
  );
}
