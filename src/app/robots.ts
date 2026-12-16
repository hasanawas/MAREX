import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: [absoluteUrl("/cart/"), absoluteUrl("/checkout/")].map((u) => new URL(u).pathname) },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
