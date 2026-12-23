import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";

// Data contoh (fiktif) untuk kebutuhan demo.
const products = [
  {
    name: "Precision Shaft",
    image: "/images/product-shaft.png",
    material: "AISI 4140",
    tolerance: "±0.01 mm",
    use: "Power transmission",
  },
  {
    name: "Gear Housing",
    image: "/images/product-gear-housing.png",
    material: "Aluminium 6061",
    tolerance: "±0.02 mm",
    use: "Automotive drivetrain",
  },
  {
    name: "Flange Coupling",
    image: "/images/product-flange.png",
    material: "SS 304",
    tolerance: "±0.02 mm",
    use: "Piping and pumps",
  },
  {
    name: "Jig & Fixture",
    image: "/images/product-jig.png",
    material: "S45C",
    tolerance: "±0.015 mm",
    use: "Assembly lines",
  },
];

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
          {products.map((product) => (
            <li
              key={product.name}
              className="group flex flex-col rounded-icon-box border border-navy/10 bg-surface transition-shadow hover:shadow-card-hover"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 border-b-4 border-orange p-5">
                <h3 className="text-card-title font-semibold text-heading">{product.name}</h3>
                <dl className="mt-4 divide-y divide-navy/10 text-body-sm">
                  {[
                    ["Material", product.material],
                    ["Tolerance", product.tolerance],
                    ["Application", product.use],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-3 py-2">
                      <dt className="text-muted">{label}</dt>
                      <dd className="text-right font-medium text-heading">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
