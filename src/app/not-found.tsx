import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-28 text-center">
      <h1 className="font-display text-4xl font-semibold text-navy-900">Page not found</h1>
      <p className="mt-3 text-ink/70">The page you are looking for doesn&apos;t exist.</p>
      <Link href="/shop" className="mt-8 inline-block rounded-2xl bg-gold-500 px-7 py-3 text-sm font-semibold text-navy-950">
        Go to the shop
      </Link>
    </div>
  );
}
