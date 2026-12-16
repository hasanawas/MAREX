// Business details shown across the site. Edit here to update everywhere.
export const site = {
  name: "MAREX",
  tagline: "Original Maldive Fish",
  description:
    "MAREX Maldive fish chips from Mawanella, Sri Lanka. Sun-cured skipjack tuna, finely chopped, in 100g, 500g and 1kg packs, delivered island-wide.",
  phoneDisplay: "077 736 9445",
  phoneTel: "+94777369445",
  // WhatsApp number in international format, digits only (used for wa.me links)
  whatsapp: "94777369445",
  email: "", // TODO: add a business email when available
  // Social pages. Leave empty until the link is known; the footer shows "Link coming soon".
  facebook: "", // e.g. "https://www.facebook.com/marex"
  instagram: "", // e.g. "https://www.instagram.com/marex"
  address: {
    line1: "75, Aluthnuwara Road",
    line2: "Athallapitiya, Hingula",
    city: "Mawanella",
    country: "Sri Lanka",
  },
  regNo: "KG/MW/06354",
  location: "Mawanella, Sri Lanka",
  // Origin of the deployed site, without the base path (used for SEO metadata)
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  currency: "LKR",
} as const;

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.country}`;

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

// Prefix a file in /public with the base path (needed when hosted under a sub-path,
// e.g. GitHub Pages at /MAREX). next/link adds it automatically; plain src strings don't.
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

// Absolute URL for a page or file, including the base path.
export function absoluteUrl(path: string) {
  return `${site.url}${asset(path)}`;
}
