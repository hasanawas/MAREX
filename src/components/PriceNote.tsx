import { PRICES_ARE_PLACEHOLDERS } from "@/data/products";

export function PriceNote({ className = "" }: { className?: string }) {
  if (!PRICES_ARE_PLACEHOLDERS) return null;
  return (
    <p className={`rounded-xl border border-gold-500/40 bg-gold-500/10 px-3 py-2 text-xs text-ink/75 ${className}`}>
      Sample prices for preview. Final prices will be confirmed by MAREX.
    </p>
  );
}
