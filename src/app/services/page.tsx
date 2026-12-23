import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Services | INDUSTRAK",
  description:
    "Precision machining, custom manufacturing, production assembly, and quality inspection.",
};

// Semua spesifikasi di halaman ini fiktif untuk kebutuhan demo.
const services = [
  {
    id: "precision-machining",
    title: "Precision Machining",
    image: "/images/service-machining.jpg",
    summary:
      "CNC milling and turning for parts with tight tolerances, from a single prototype to repeat batches.",
    scope: ["3-axis and 5-axis milling", "CNC turning", "Drilling, tapping, and boring", "Surface finishing"],
    specs: [
      ["Materials", "Carbon steel, stainless, aluminium, brass"],
      ["Tolerance", "Down to ±0.01 mm"],
      ["Output", "Shafts, housings, flanges, brackets"],
    ],
  },
  {
    id: "custom-manufacturing",
    title: "Custom Manufacturing",
    image: "/images/service-custom.jpg",
    summary:
      "Parts and tooling built around your drawing or sample, including design review before production starts.",
    scope: ["Manufacturability review", "Reverse engineering from samples", "Jig and fixture making", "Cutting, bending, and welding"],
    specs: [
      ["Input", "2D drawing, 3D model, or physical sample"],
      ["Order size", "Prototype to medium volume"],
      ["Output", "Jigs, fixtures, frames, replacement parts"],
    ],
  },
  {
    id: "production-assembly",
    title: "Production Assembly",
    image: "/images/service-assembly.jpg",
    summary:
      "Components are assembled, fastened, and tested so they arrive ready to install on your line.",
    scope: ["Mechanical sub-assembly", "Torque-controlled fastening", "Functional testing", "Labelling and packing"],
    specs: [
      ["Input", "Own parts or client-supplied parts"],
      ["Record", "Work instruction and checklist per batch"],
      ["Output", "Tested sub-assemblies and units"],
    ],
  },
  {
    id: "quality-inspection",
    title: "Quality Inspection",
    image: "/images/service-inspection.jpg",
    summary:
      "Dimensional and visual checks, available for our own production or as a separate service.",
    scope: ["CMM measurement", "Surface roughness test", "Visual inspection", "Inspection reporting"],
    specs: [
      ["Reference", "Client drawing and acceptance criteria"],
      ["Sampling", "Full or sampled, agreed per project"],
      ["Output", "Measurement report per batch"],
    ],
  },
];

const requirements = [
  ["Drawing or model", "PDF, DWG, STEP, or a physical sample."],
  ["Material", "Grade you need, or the working conditions so we can suggest one."],
  ["Quantity", "First order size and expected repeat volume."],
  ["Target date", "When the parts must arrive on site."],
];

const faqs = [
  ["Can you work without a drawing?", "Yes. Send a sample and we measure it, then you approve the drawing before production."],
  ["Is there a minimum order?", "No fixed minimum. A single prototype is accepted, with setup cost included in the quote."],
  ["Who owns the drawings?", "Client drawings stay with the client and are used only for that client's orders."],
  ["Can we supply our own material?", "Yes, as long as the material certificate is included for traceability."],
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full">
        <section className="relative isolate bg-navy text-inverse">
          <Image
            src="/images/services-banner.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div aria-hidden="true" className="process-overlay absolute inset-0 -z-10" />
          <div className="site-container py-16 md:py-24">
            <nav aria-label="Breadcrumb" className="text-body-sm text-inverse-muted">
              <Link href="/" className="hover:text-orange">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span aria-current="page" className="text-orange">
                Services
              </span>
            </nav>
            <h1 className="mt-4 max-w-2xl text-section font-semibold leading-tight">
              From Raw Material to Inspected Parts
            </h1>
          </div>
        </section>

        {/* Quick index */}
        <nav aria-label="Service list" className="border-b border-navy/10">
          <ul className="site-container grid sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
                  className="block border-b-4 border-transparent py-5 font-semibold text-heading transition-colors hover:border-orange hover:text-orange"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {services.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className={`py-14 md:py-20 ${index % 2 ? "bg-surface-muted" : ""}`}
          >
            <div className="site-container grid items-start gap-12 lg:grid-cols-2">
              <div className={`relative aspect-[4/3] bg-navy/10 ${index % 2 ? "lg:order-2" : ""}`}>
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div aria-hidden="true" className="absolute bottom-0 left-0 h-2 w-1/3 bg-orange" />
              </div>

              <div>
                <h2 className="section-heading">{service.title}</h2>
                <p className="mt-4 leading-relaxed">{service.summary}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.scope.map((item) => (
                    <li key={item} className="flex gap-3 text-body-sm">
                      <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 bg-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
                <dl className="mt-8 border-t-2 border-navy text-body-sm">
                  {service.specs.map(([label, value]) => (
                    <div key={label} className="grid gap-1 border-b border-navy/15 py-3 sm:grid-cols-[8rem_1fr]">
                      <dt className="text-muted">{label}</dt>
                      <dd className="font-medium text-heading">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>
        ))}

        <section className="bg-navy py-14 text-inverse md:py-20">
          <div className="site-container">
            <p className="section-eyebrow">Before You Order</p>
            <h2 className="mt-2 text-section font-semibold leading-tight">What We Need for a Quote</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {requirements.map(([title, text]) => (
                <div key={title} className="border-t border-white/30 pt-5">
                  <h3 className="text-card-title font-semibold">{title}</h3>
                  <p className="mt-2 text-body-sm leading-relaxed text-inverse-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <SectionHeading eyebrow="FAQ" title="Common Questions" />
            <div className="border-t border-navy/15">
              {faqs.map(([question, answer]) => (
                <details key={question} className="group border-b border-navy/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-heading">
                    {question}
                    <span aria-hidden="true" className="text-orange transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-5 leading-relaxed">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-orange py-12 text-inverse">
          <div className="site-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <h2 className="text-step font-semibold">Send your drawing and we will review it.</h2>
            <Link
              href="/#contact"
              className="self-start rounded-btn bg-navy px-6 py-3 font-semibold transition-colors hover:bg-navy-deep"
            >
              Request a Quote
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
