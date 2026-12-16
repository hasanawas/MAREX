// Product catalogue. Prices are PLACEHOLDERS until the business confirms them.
// To change a price, edit the `price` value of the size (in LKR).

export const PRICES_ARE_PLACEHOLDERS = true;

export type PackSize = "100g" | "500g" | "1kg";

export type Variant = {
  size: PackSize;
  price: number; // LKR
  sku: string;
  ean?: string;
  inStock: boolean;
  note: string;
};

export type Product = {
  slug: string;
  name: string;
  sinhala: string;
  tamil: string;
  short: string;
  description: string[];
  bestFor: string[];
  variants: Variant[];
  images: { src: string; alt: string; width: number; height: number }[];
};

export const photos = {
  bowl: { src: "/images/photos/maldive-fish-chips-bowl.jpg", alt: "MAREX Maldive fish chips in a wooden bowl", width: 1376, height: 1440 },
  scoop: { src: "/images/photos/maldive-fish-chips-scoop.jpg", alt: "A steel scoop of MAREX Maldive fish chips", width: 1320, height: 1700 },
  flatlay: { src: "/images/photos/maldive-fish-chips-flatlay.jpg", alt: "MAREX Maldive fish chips scattered on a white board", width: 1440, height: 1440 },
};

export const products: Product[] = [
  {
    slug: "maldive-fish-chips",
    name: "Maldive Fish Chips",
    sinhala: "උම්බලකඩ කෑලි",
    tamil: "மாசி துண்டுகள்",
    short:
      "Sun-cured skipjack tuna, finely chopped and ready for the pan. No grating, no pounding.",
    description: [
      "Our Maldive fish is skipjack tuna that is boiled, smoked and dried under the Sri Lankan sun until it is firm as wood, then finely chopped in Mawanella.",
      "Add a spoonful to tempered onions, pol sambol, seeni sambol, mallum and curries. Refrigerate after opening to keep its smoky aroma at its best.",
    ],
    bestFor: ["Pol sambol", "Seeni sambol", "Mallum", "Fish curries"],
    variants: [
      { size: "100g", price: 800, sku: "MX-CH-100", ean: "4793004165009", inStock: true, note: "A week of sambols" },
      { size: "500g", price: 3650, sku: "MX-CH-500", ean: "4793004165061", inStock: true, note: "The family pack" },
      { size: "1kg", price: 6950, sku: "MX-CH-1000", ean: "4793004165030", inStock: true, note: "Large homes, shops and caterers" },
    ],
    images: [photos.scoop, photos.bowl, photos.flatlay],
  },
];

// Future products. Replace a slot with real details (and move it into `products`) at launch.
// The store is not open yet: these slots show on the home and shop pages.
export const comingSoon = [
  { id: "soon-1", name: "Maldive Fish Chips", note: "Available soon" },
  { id: "soon-2", name: "New product", note: "Available soon" },
  { id: "soon-3", name: "New product", note: "Available soon" },
];

// Nutrition per 100g, as printed on the MAREX pack.
export const nutrition = [
  { label: "Energy", unit: "kcal", value: "335" },
  { label: "Protein", unit: "g", value: "77.9" },
  { label: "Fat", unit: "g", value: "1.9" },
  { label: "Carbohydrates", unit: "g", value: "1.6" },
  { label: "Salt", unit: "g", value: "0.16" },
  { label: "Sugar", unit: "g", value: "0.00" },
];

export const signature = products[0];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getVariant(slug: string, size: PackSize) {
  return getProduct(slug)?.variants.find((v) => v.size === size);
}

export function fromPrice(p: Product) {
  return Math.min(...p.variants.map((v) => v.price));
}

export function formatLKR(amount: number) {
  return `Rs. ${amount.toLocaleString("en-LK")}`;
}
