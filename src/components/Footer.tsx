import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { MarexMark } from "./MarexMark";

export function Footer() {
  return (
    <footer className="bg-scales mt-24 bg-forest-950 text-cream-100/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <MarexMark className="h-9 w-10 text-gold-500" />
            <span className="font-display text-2xl tracking-[0.3em] text-gold-400">MAREX</span>
          </div>
          <p className="eyebrow mt-3 text-gold-500/90">Original Maldive Fish</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Traditionally cured Maldive fish, packed in Mawanella and delivered across Sri Lanka.
          </p>
        </div>

        <div>
          <p className="eyebrow text-gold-500">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-gold-400" href="/shop">All products</Link></li>
            <li><Link className="hover:text-gold-400" href="/wholesale">Wholesale &amp; shops</Link></li>
            <li><Link className="hover:text-gold-400" href="/about">Our story</Link></li>
            <li><Link className="hover:text-gold-400" href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-gold-500">Processed &amp; distributed by</p>
          <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed">
            <p className="font-semibold text-cream-100">MAREX</p>
            <p>{site.address.line1},</p>
            <p>{site.address.line2},</p>
            <p>{site.address.city}, {site.address.country}</p>
            <p className="pt-2">
              Tel: <a className="hover:text-gold-400" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </p>
            <p>
              <a className="hover:text-gold-400" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-gold-500/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-cream-100/55 sm:flex-row sm:justify-between">
          <p>© MAREX. Reg No {site.regNo}. Product of Sri Lanka.</p>
          <p>Refrigerate after opening.</p>
        </div>
      </div>
    </footer>
  );
}
