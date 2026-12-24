import Image from "next/image";
import Link from "next/link";
import { PROCESS_STEPS } from "@/data/landing";
import { DoubleChevronIcon, RightArrowIcon } from "@/components/ui/Icons";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative w-full overflow-hidden bg-navy text-inverse py-[var(--section-py-mobile)] lg:py-24"
    >
      {/* Background Factory Image */}
      <Image
        src="/images/process-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
        aria-hidden="true"
      />
      <div aria-hidden="true" className="process-overlay absolute inset-0" />

      <div className="relative z-10 site-container">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-3 text-gold text-eyebrow font-medium">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span>How We Work</span>
            </div>
            <h2 className="mt-2.5 text-[length:var(--text-section-h2)] leading-[var(--leading-heading)] font-bold tracking-[-0.02em] text-inverse">
              How We Get It Done
            </h2>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-3 rounded-pill bg-surface/95 p-1 pr-1.5 w-fit hover:bg-surface transition-colors"
          >
            <span className="inline-flex items-center justify-center rounded-pill bg-gold group-hover:bg-gold-hover text-inverse text-body-sm font-medium px-6 py-2.5 transition-colors">
              View more
            </span>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy text-inverse">
              <RightArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>

        {/* 4-Step Timeline */}
        <div className="relative mt-14 lg:mt-20 grid grid-cols-1 md:grid-cols-2 md:gap-x-10 lg:grid-cols-4 lg:gap-x-0">
          {/* Horizontal timeline line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[1.0625rem] left-0 right-0 h-px bg-[var(--color-process-line)] z-0"
          />

          {PROCESS_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className={`relative border-l border-[var(--color-process-line)] pl-6 pt-2 pb-8 md:border-l-0 md:pl-0 lg:pb-12 ${
                idx === 0
                  ? "lg:pr-8"
                  : "lg:px-8 lg:border-l lg:border-[var(--color-process-line)]"
              } ${idx === PROCESS_STEPS.length - 1 ? "lg:pr-0" : ""}`}
            >
              {/* Orange Chevron Connector on Divider */}
              {idx > 0 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex absolute top-[0.2rem] -left-[0.9375rem] h-[1.875rem] w-[1.875rem] items-center justify-center bg-gold text-inverse rounded-step-arrow z-20"
                >
                  <DoubleChevronIcon className="h-4 w-4" />
                </div>
              )}

              {/* Step Pill */}
              <div className="relative z-10 inline-flex items-center justify-center">
                <span
                  className={`inline-flex items-center justify-center rounded-pill px-4 py-1 text-[0.8125rem] font-semibold tracking-wide ${
                    item.highlighted
                      ? "bg-gold border border-gold text-inverse"
                      : "bg-navy/90 border border-white/55 text-inverse"
                  }`}
                >
                  {item.step}
                </span>
              </div>

              <h3 className="mt-7 text-[length:var(--text-step-title)] font-semibold leading-snug text-inverse whitespace-pre-line">
                {item.title}
              </h3>

              <p className="mt-4 text-body-sm text-inverse-muted leading-[var(--leading-relaxed)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
