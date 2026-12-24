import Image from "next/image";
import Link from "next/link";
import { CAPABILITIES } from "@/data/landing";
import { EyebrowBadgeIcon, RightArrowIcon } from "@/components/ui/Icons";

export function CapabilitiesSection() {
  return (
    <section
      id="services"
      className="w-full bg-surface py-[var(--section-py-mobile)] lg:py-[var(--section-py)]"
    >
      <div className="site-container">
        <div className="max-w-[53rem] mx-auto text-center">
          <div className="inline-flex items-center gap-2.5 section-eyebrow">
            <EyebrowBadgeIcon className="text-orange shrink-0" />
            <span>Capabilities</span>
          </div>
          <h2 className="mt-3 section-heading">
            Precision Manufacturing Capabilities for Scalable Production
          </h2>
        </div>

        <div className="mt-12 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CAPABILITIES.map((cap) => (
            <article
              key={cap.title}
              className="group flex flex-col bg-surface transition-shadow duration-200 hover:shadow-card-hover"
            >
              <div className="relative w-full aspect-[276/223] overflow-hidden bg-surface-muted">
                <Image
                  src={cap.image}
                  alt={cap.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 276px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col px-3 pt-6 pb-4">
                <h3 className="text-card-title font-semibold text-heading leading-snug">
                  {cap.title}
                </h3>
                <p className="mt-3 text-body-sm text-muted leading-[var(--leading-relaxed)] flex-1">
                  {cap.description}
                </p>
                <Link
                  href={cap.href}
                  className="mt-6 inline-flex items-center gap-2 text-body-sm font-medium text-orange hover:text-orange-hover transition-colors w-fit"
                >
                  <span>Read More</span>
                  <RightArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
