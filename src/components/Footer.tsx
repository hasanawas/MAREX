import { site, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-navy-900/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-8 text-[13px] text-ink/60 sm:px-8 md:flex-row md:justify-between">
        <p>© MAREX · Reg. {site.regNo}</p>
        <p>
          {site.address.line1}, {site.address.line2}, {site.address.city} ·{" "}
          <a className="hover:text-navy-900" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> ·{" "}
          <a className="hover:text-navy-900" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </p>
      </div>
    </footer>
  );
}
