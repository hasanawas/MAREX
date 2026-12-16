import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { asset, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our story",
  description: "MAREX is a family Maldive fish business in Mawanella, Sri Lanka, curing and packing umbalakada the traditional way.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Our story" title="A family craft from Mawanella" />
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-[1fr_1fr]">
        <div className="space-y-5 leading-relaxed text-ink/80">
          {/* TODO: replace with the family's own story, founding year and people */}
          <p className="font-serif text-2xl leading-snug text-forest-800">
            Maldive fish, umbalakada, has flavoured Sri Lankan kitchens for generations. At MAREX we keep
            that tradition honest.
          </p>
          <p>
            We are a family business in Athallapitiya, Hingula, near Mawanella. We select skipjack tuna,
            cure it the traditional way, then cut and pack it ourselves, so every pack carries the deep,
            smoky flavour our customers expect.
          </p>
          <p>
            Our Maldive fish is sold whole for those who like to grate it fresh, and ready-chopped for
            busy kitchens. Every pack is marked with its batch number, manufacture and expiry dates, and
            our registration number {site.regNo}.
          </p>
          <p>
            Today we deliver across Sri Lanka and supply shops, hotels and caterers.{" "}
            <Link href="/wholesale" className="font-semibold text-forest-800 underline underline-offset-4">
              Ask us about wholesale.
            </Link>
          </p>
        </div>
        <div className="gold-frame self-start overflow-hidden">
          <Image
            src={asset("/images/photos/maldive-fish-chips-bowl.jpg")}
            alt="Chopped Maldive fish chips"
            width={1376}
            height={1440}
            className="w-full"
            sizes="(min-width: 768px) 540px, 90vw"
          />
        </div>
      </div>
    </>
  );
}
