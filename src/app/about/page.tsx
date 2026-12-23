import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Us | INDUSTRAK",
  description: "Company profile, vision, values, milestones, and facilities of INDUSTRAK.",
};

// Semua data di halaman ini fiktif untuk kebutuhan demo.
const facts = [
  ["Established", "2016"],
  ["Head office", "Jakarta, Jawa Barat"],
  ["Core business", "Precision manufacturing"],
  ["Projects delivered", "120+"],
];

const missions = [
  "Produce components that match the drawing, batch after batch.",
  "Keep schedules and costs open and clear to every client.",
  "Grow the skills of our operators and engineers.",
  "Strengthen local supply for Indonesian industry.",
];

const values = [
  ["Accuracy", "We measure before we claim. Critical dimensions are recorded, not assumed."],
  ["Accountability", "Each job has one engineer who owns it from briefing to handover."],
  ["Safety", "No delivery target justifies skipping a machine guard or protective gear."],
  ["Improvement", "Every rejected part is reviewed so the cause does not repeat."],
];

const milestones = [
  ["2016", "Started as a small machining workshop."],
  ["2018", "Added custom fabrication and jig making."],
  ["2021", "Opened a dedicated assembly line."],
  ["2023", "Set up a separate inspection room with CMM."],
  ["2026", "Began operating 5-axis machining."],
];

const facilities = [
  ["CNC Machining", "3-axis and 5-axis milling, CNC turning"],
  ["Fabrication", "Cutting, bending, welding"],
  ["Assembly", "Sub-assembly and functional testing"],
  ["Inspection", "CMM, height gauge, surface roughness tester"],
];

const leaders = [
  { name: "Andi Pratama", role: "President Director", image: "/images/leader-director.png" },
  { name: "Sari Wulandari", role: "Operations Director", image: "/images/leader-operations.png" },
  { name: "Budi Santoso", role: "Quality Manager", image: "/images/leader-quality.png" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full">
        {/* Page banner */}
        <section className="relative isolate bg-navy text-inverse">
          <Image
            src="/images/about-banner.png"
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
                About
              </span>
            </nav>
            <h1 className="mt-4 max-w-2xl text-section font-semibold leading-tight">
              A Manufacturing Partner That Works From Your Drawing
            </h1>
          </div>
        </section>

        {/* Overview */}
        <section className="py-14 md:py-20">
          <div className="site-container grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Company Profile" title="Who We Are" />
              <div className="mt-6 space-y-4 leading-relaxed">
                <p>
                  INDUSTRAK is a precision manufacturing company serving automotive, heavy
                  industry, energy, construction, and equipment makers.
                </p>
                <p>
                  We handle machining, custom manufacturing, assembly, and inspection under one
                  roof, so clients deal with one team from the first drawing to final delivery.
                </p>
              </div>
              <dl className="mt-8 border-t border-navy/15">
                {facts.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 border-b border-navy/15 py-3">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-semibold text-heading">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative ml-3 mb-3 min-h-80">
              <div aria-hidden="true" className="absolute -bottom-3 -left-3 h-2/3 w-2/3 bg-orange" />
              <div className="relative h-full min-h-80 bg-surface-muted">
                <Image
                  src="/images/about-workshop.png"
                  alt="Engineers reviewing a drawing on the workshop floor"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Vision and mission */}
        <section className="bg-surface-muted py-14 md:py-20">
          <div className="site-container grid gap-6 lg:grid-cols-2">
            <div className="rounded-icon-box border-r-4 border-orange bg-navy p-8 text-inverse md:p-10">
              <h2 className="section-eyebrow">Vision</h2>
              <p className="mt-4 text-step font-semibold leading-relaxed">
                To be a trusted Indonesian manufacturing partner known for accurate parts and
                dependable delivery.
              </p>
            </div>
            <div className="rounded-icon-box bg-surface p-8 md:p-10">
              <h2 className="section-eyebrow">Mission</h2>
              <ul className="mt-4 divide-y divide-navy/10">
                {missions.map((mission) => (
                  <li key={mission} className="flex gap-3 py-3 first:pt-0">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-orange" />
                    {mission}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-14 md:py-20">
          <div className="site-container">
            <SectionHeading eyebrow="Our Values" title="How We Decide on the Floor" />
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(([title, text]) => (
                <div key={title} className="border-t-4 border-navy pt-5">
                  <h3 className="text-card-title font-semibold text-heading">{title}</h3>
                  <p className="mt-3 text-body-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Milestones */}
        <section className="bg-navy py-14 text-inverse md:py-20">
          <div className="site-container">
            <p className="section-eyebrow">Milestones</p>
            <h2 className="mt-2 text-section font-semibold leading-tight">Ten Years of Building Capability</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-5 md:gap-0">
              {milestones.map(([year, text]) => (
                <li
                  key={year}
                  className="relative border-l border-white/30 pl-6 md:border-l-0 md:border-t md:pl-0 md:pr-6 md:pt-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-1.5 top-2 h-3 w-3 bg-orange md:-top-1.5 md:left-0"
                  />
                  <p className="text-step font-semibold">{year}</p>
                  <p className="mt-2 text-body-sm leading-relaxed text-inverse-muted">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Facilities */}
        <section className="py-14 md:py-20">
          <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <SectionHeading
              eyebrow="Facilities"
              title="What Is Inside Our Plant"
              description="The main equipment available for production and inspection."
            />
            <dl className="border-t-2 border-navy">
              {facilities.map(([area, equipment]) => (
                <div key={area} className="grid gap-1 border-b border-navy/15 py-5 sm:grid-cols-[12rem_1fr]">
                  <dt className="font-semibold text-heading">{area}</dt>
                  <dd>{equipment}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Leadership */}
        <section className="bg-surface-muted py-14 md:py-20">
          <div className="site-container">
            <SectionHeading eyebrow="Leadership" title="The People Accountable" />
            <ul className="mt-10 grid gap-6 sm:grid-cols-3">
              {leaders.map((leader) => (
                <li key={leader.name} className="bg-surface">
                  <div className="relative aspect-[4/5] bg-navy/10">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="border-b-4 border-orange p-5">
                    <h3 className="text-card-title font-semibold text-heading">{leader.name}</h3>
                    <p className="mt-1 text-body-sm text-muted">{leader.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-orange py-12 text-inverse">
          <div className="site-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <h2 className="text-step font-semibold">Have a part that needs to be made?</h2>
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
