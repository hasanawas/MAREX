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
};

export type Cut = "whole" | "chopped";

export type Product = {
  slug: string;
  name: string;
  sinhala: string;
  tamil: string;
  cut: Cut;
  cutLabel: string;
  short: string;
  description: string[];
  bestFor: string[];
  variants: Variant[];
  // Placeholder imagery: the MAREX pack label for each size.
  image: Record<PackSize, string>;
  featured?: boolean;
};

const labelImages = (style: string): Record<PackSize, string> => ({
  "100g": `/images/labels/${style}-100g.png`,
  "500g": `/images/labels/${style}-500g.png`,
  "1kg": `/images/labels/${style}-1kg.png`,
});

export const products: Product[] = [
  {
    slug: "whole-maldive-fish",
    name: "Whole Maldive Fish",
    sinhala: "උම්බලකඩ කෑලි",
    tamil: "மாசி கருவாடு",
    cut: "whole",
    cutLabel: "Whole pieces",
    short:
      "Traditional sun-cured tuna loin pieces, rock-hard and full of flavour. Grate or pound fresh for the strongest taste.",
    description: [
      "Our whole Maldive fish is skipjack tuna that has been boiled, smoked and sun-dried in the traditional way until it is firm as wood. Kept whole, it holds its aroma for months.",
      "Grate or pound just what you need for sambols, curries and mallum. Whole pieces are the choice of cooks who want the deepest, freshest umami.",
    ],
    bestFor: ["Pol sambol", "Fish curries", "Long storage", "Bulk buyers"],
    variants: [
      { size: "100g", price: 750, sku: "MX-WH-100", inStock: true },
      { size: "500g", price: 3400, sku: "MX-WH-500", inStock: true },
      { size: "1kg", price: 6500, sku: "MX-WH-1000", inStock: true },
    ],
    image: labelImages("green-opt4"),
  },
  {
    slug: "maldive-fish-chips",
    name: "Maldive Fish Chips",
    sinhala: "උම්බලකඩ කෑලි",
    tamil: "மாசி துண்டுகள்",
    cut: "chopped",
    cutLabel: "Chopped chips",
    short:
      "Our signature cut. Ready-chopped Maldive fish chips, so you can add them straight to the pan. No grating, no pounding.",
    description: [
      "The same premium skipjack tuna, carefully chopped into small chips so it is ready to cook the moment you open the pack.",
      "Toss into tempered onions, sambols, mallum and curries. Refrigerate after opening to keep the aroma at its best.",
    ],
    bestFor: ["Everyday cooking", "Sambols", "Mallum", "Quick curries"],
    variants: [
      { size: "100g", price: 800, sku: "MX-CH-100", ean: "4793004165009", inStock: true },
      { size: "500g", price: 3650, sku: "MX-CH-500", ean: "4793004165061", inStock: true },
      { size: "1kg", price: 6950, sku: "MX-CH-1000", ean: "4793004165030", inStock: true },
    ],
    image: labelImages("green-opt1"),
    featured: true,
  },
  {
    slug: "fine-maldive-fish-flakes",
    name: "Fine Maldive Fish Flakes",
    sinhala: "සියුම් උම්බලකඩ",
    tamil: "மாசி தூள்",
    cut: "chopped",
    cutLabel: "Fine chopped",
    short:
      "Finely chopped for fast, even flavour. Ideal for kiri hodi, seeni sambol and anything that needs Maldive fish to melt in.",
    description: [
      "A finer cut of our Maldive fish, chopped small so it blends evenly through gravies and sambols.",
      "A favourite for kitchens and caterers who need consistent flavour in every spoon.",
    ],
    bestFor: ["Seeni sambol", "Kiri hodi", "Gravies", "Catering"],
    variants: [
      { size: "100g", price: 820, sku: "MX-FL-100", inStock: true },
      { size: "500g", price: 3750, sku: "MX-FL-500", inStock: true },
      { size: "1kg", price: 7150, sku: "MX-FL-1000", inStock: true },
    ],
    image: labelImages("blue-opt1"),
  },
];

// Nutrition per 100g, as printed on the MAREX label.
export const nutrition = [
  { label: "Energy", unit: "kcal", value: "335" },
  { label: "Protein", unit: "g", value: "77.9" },
  { label: "Fat", unit: "g", value: "1.9" },
  { label: "Carbohydrates", unit: "g", value: "1.6" },
  { label: "Salt", unit: "g", value: "0.16" },
  { label: "Sugar", unit: "g", value: "0.00" },
];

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
