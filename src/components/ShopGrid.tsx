"use client";

import { useState } from "react";
import { products, type Cut } from "@/data/products";
import { ProductCard } from "./ProductCard";

const filters: { id: Cut | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "whole", label: "Whole" },
  { id: "chopped", label: "Chopped" },
];

export function ShopGrid() {
  const [filter, setFilter] = useState<Cut | "all">("all");
  const shown = filter === "all" ? products : products.filter((p) => p.cut === filter);

  return (
    <>
      <div className="flex gap-2" role="group" aria-label="Filter by cut">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`rounded-full border px-5 py-2 text-sm transition-colors ${
              filter === f.id
                ? "border-forest-800 bg-forest-800 text-cream-50"
                : "border-cream-200 bg-white text-forest-800 hover:border-forest-700"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
