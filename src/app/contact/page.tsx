import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { fullAddress, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact MAREX in Mawanella. Call or WhatsApp ${site.phoneDisplay}.`,
};

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

export default function ContactPage() {
  const cards = [
    { icon: PhoneIcon, title: "Call us", value: site.phoneDisplay, href: `tel:${site.phoneTel}`, external: false },
    { icon: WhatsAppIcon, title: "WhatsApp", value: "Chat with us", href: whatsappLink("Hi MAREX,"), external: true },
    { icon: PinIcon, title: "Visit", value: site.location, href: mapsUrl, external: true },
  ];
  return (
    <>
      <PageHeader eyebrow="Contact" title="We'd love to hear from you" intro="Questions about an order, a product or delivery? Call or message us." />
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-3">
        {cards.map(({ icon: Icon, title, value, href, external }) => (
          <a
            key={title}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="rounded-2xl border border-cream-300 bg-white p-8 transition-shadow hover:shadow-lg hover:shadow-navy-900/10"
          >
            <Icon className="h-6 w-6 text-gold-700" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-navy-900">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{value}</p>
          </a>
        ))}
      </div>
      <p className="mx-auto max-w-6xl px-5 text-sm text-ink/60">Reg No {site.regNo}</p>
    </>
  );
}
