"use client";

import { useState } from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import { products } from "@/data/products";

const categories = ["All", ...new Set(products.map((product) => product.category))];

export function ProductCatalog() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <section className="py-14 md:py-20">
      <div className="site-container">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy/15 pb-6">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={active === category}
                onClick={() => setActive(category)}
                className={`rounded-btn border px-4 py-2 text-body-sm font-medium transition-colors ${
                  active === category
                    ? "border-navy bg-navy text-inverse"
                    : "border-navy/20 text-heading hover:border-orange hover:text-orange"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="text-body-sm text-muted">
            {visible.length} products
          </p>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </ul>
      </div>
    </section>
  );
}
