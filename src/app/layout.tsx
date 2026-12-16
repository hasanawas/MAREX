import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Fraunces, Jost } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { absoluteUrl, site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["600"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"], weight: ["300", "400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "MAREX · Maldive Fish Chips from Sri Lanka",
    template: "%s · MAREX",
  },
  description: site.description,
  openGraph: {
    title: "MAREX · Original Maldive Fish Chips",
    description: site.description,
    siteName: "MAREX",
    locale: "en_LK",
    type: "website",
    images: [absoluteUrl("/images/photos/maldive-fish-chips-flatlay.jpg")],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4efe6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${fraunces.variable} ${jost.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
