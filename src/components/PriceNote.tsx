import { PRICES_ARE_PLACEHOLDERS } from "@/data/products";

export function PriceNote({ className = "" }: { className?: string }) {
  if (!PRICES_ARE_PLACEHOLDERS) return null;
  return (
    <p className={`rounded-sm border border-amber-brand/40 bg-amber-brand/10 px-3 py-2 text-xs text-ink/80 ${className}`}>
      Sample prices for preview. Final prices will be confirmed by MAREX.
    </p>
  );
}
