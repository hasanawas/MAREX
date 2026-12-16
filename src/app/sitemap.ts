import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/shop/", "/about/", "/wholesale/", "/contact/"];
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p) })),
    ...products.map((p) => ({ url: absoluteUrl(`/shop/${p.slug}/`) })),
  ];
}
