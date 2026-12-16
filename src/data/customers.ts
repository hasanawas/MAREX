// Shops and businesses that stock MAREX, shown on the home page.
//
// To add a customer:
//   1. Put their logo in public/images/customers/ (PNG or SVG, ideally with a
//      transparent or white background, at least 300px wide).
//   2. Add one line below with their name and the logo file name.
// The order here is the order on the site.
export type Customer = { name: string; logo: string };

export const customers: Customer[] = [
  { name: "Odera Hyper Market", logo: "odera.png" },
];
