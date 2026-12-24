import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import { products } from "@/data/products";

export function ProductsSection() {
  return (
    <section id="products" className="py-14 md:py-20">
      <div className="site-container">
        <SectionHeading
          eyebrow="Products"
          title="Components Built to Your Drawing"
          description="Sample parts from our production line. Material and tolerance can be adjusted to project requirements."
        />

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </ul>
      </div>
    </section>
  );
}
