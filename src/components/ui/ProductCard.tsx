import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const specs = [
    ["Material", product.material],
    ["Tolerance", product.tolerance],
    ["Application", product.use],
  ];

  return (
    <li className="group flex flex-col rounded-icon-box border border-navy/10 bg-surface transition-shadow hover:shadow-card-hover">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col border-b-4 border-orange p-5">
        <p className="text-body-sm text-muted">{product.category}</p>
        <h3 className="text-card-title font-semibold text-heading">{product.name}</h3>
        <dl className="mt-4 flex-1 divide-y divide-navy/10 text-body-sm">
          {specs.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3 py-2">
              <dt className="text-muted">{label}</dt>
              <dd className="text-right font-medium text-heading">{value}</dd>
            </div>
          ))}
        </dl>
        <Link href="/#contact" className="mt-4 text-body-sm font-semibold text-orange hover:text-orange-hover">
          Ask for a quote →
        </Link>
      </div>
    </li>
  );
}
