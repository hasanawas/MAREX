import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { Logo } from "./MarexMark";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-mist">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo markClass="h-9 w-10" wordClass="text-2xl" />
          <p className="eyebrow mt-4 text-gold-500">Original Maldive Fish</p>
          <p className="mt-4 max-w-sm text-sm font-light leading-relaxed">
            Sun-cured Maldive fish chips, chopped and packed in Mawanella, delivered across Sri Lanka.
          </p>
        </div>
        <div>
          <p className="eyebrow text-gold-500">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-gold-200" href="/shop">Maldive Fish Chips</Link></li>
            <li><Link className="hover:text-gold-200" href="/shop#coming-soon">Coming soon</Link></li>
            <li><Link className="hover:text-gold-200" href="/wholesale">Wholesale</Link></li>
            <li><Link className="hover:text-gold-200" href="/about">Our story</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-gold-500">Visit &amp; talk</p>
          <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed">
            <p>{site.address.line1},</p>
            <p>{site.address.line2},</p>
            <p>{site.address.city}, {site.address.country}</p>
            <p className="pt-2">
              <a className="hover:text-gold-200" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
              {" · "}
              <a className="hover:text-gold-200" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-gold-500/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-mist/70 sm:flex-row sm:justify-between sm:px-8">
          <p>© MAREX. Reg No {site.regNo}. Product of Sri Lanka.</p>
          <p>Refrigerate after opening.</p>
        </div>
      </div>
    </footer>
  );
}
