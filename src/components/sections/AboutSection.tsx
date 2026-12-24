import Image from "next/image";
import Link from "next/link";
import { ABOUT_FEATURES, CONTACT_INFO } from "@/data/landing";
import {
  EyebrowBadgeIcon,
  RightArrowIcon,
  RobotArmIcon,
  VerifiedSealIcon,
} from "@/components/ui/Icons";

export function AboutSection() {
  return (
    <section id="about" className="w-full bg-surface py-[var(--section-py-mobile)] lg:py-[var(--section-py)]">
      <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Collage matching Figma Group 8 proportions */}
        <div className="lg:col-span-6 w-full max-w-[35.6875rem] mx-auto lg:mx-0">
          <div className="relative w-full aspect-[571/482]">
            {/* Decorative Orange Rectangular Frame */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-[67.8%] w-[68.7%] h-[27.6%] border-[10px] sm:border-[14px] border-orange bg-transparent z-0"
            />

            {/* Main Engineer Photo (cutout matches top-left factory photo and orange frame) */}
            <div className="absolute left-[11.6%] top-[30.6%] w-[88.4%] h-[69.4%] z-10">
              <Image
                src="/images/about-engineer.png"
                alt="Manufacturing engineer operating a CNC machine"
                fill
                sizes="(max-width: 1024px) 90vw, 505px"
                className="object-cover"
              />
            </div>

            {/* Secondary Top-Left Factory Floor Photo */}
            <div className="absolute left-0 top-0 w-[46.2%] h-[50.6%] z-20 overflow-hidden shadow-sm">
              <Image
                src="/images/about-factory.png"
                alt="Two technicians inspecting industrial machinery on the factory floor"
                fill
                sizes="(max-width: 1024px) 45vw, 264px"
                className="object-cover"
              />
            </div>

            {/* Quote Services Floating Navy Card */}
            <a
              href={CONTACT_INFO.quotePhoneHref}
              className="absolute left-[46.2%] top-[9.1%] w-[53.8%] h-[18.5%] z-30 bg-navy shadow-quote flex items-center gap-2.5 sm:gap-3.5 px-3 sm:px-6 hover:bg-navy-deep transition-colors"
            >
              <Image
                src="/images/industrak-mark.png"
                alt=""
                width={44}
                height={56}
                className="h-[58%] w-auto shrink-0 object-contain"
              />
              <div className="min-w-0">
                <p className="text-[0.6875rem] sm:text-body-sm text-inverse/90 leading-tight">
                  Quote Services
                </p>
                <p className="mt-0.5 text-[0.8125rem] sm:text-[1.125rem] xl:text-[1.25rem] font-semibold text-orange leading-tight whitespace-nowrap">
                  {CONTACT_INFO.quotePhone}
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Right Content Column */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <div className="inline-flex items-center gap-2.5 section-eyebrow">
            <EyebrowBadgeIcon className="text-orange shrink-0" />
            <span>About Us</span>
          </div>

          <h2 className="mt-3 section-heading">
            Engineering Precision in Manufacturing
          </h2>

          <p className="mt-4 text-body-base text-body leading-[var(--leading-relaxed)]">
            INDUSTRAK delivers reliable manufacturing solutions through
            precision engineering, controlled production processes, and
            industrial-grade quality standards.
          </p>

          <div className="mt-8 w-full space-y-6">
            {ABOUT_FEATURES.map((feature) => (
              <div key={feature.title}>
                <h3 className="text-card-title font-semibold text-heading">
                  {feature.title}
                </h3>
                <div className="mt-3 flex items-center gap-5">
                  <div className="h-12 w-12 shrink-0 bg-navy text-inverse rounded-icon-box flex items-center justify-center">
                    {feature.icon === "robot" ? (
                      <RobotArmIcon />
                    ) : (
                      <VerifiedSealIcon />
                    )}
                  </div>
                  <p className="text-body-sm sm:text-body-base text-muted leading-[var(--leading-relaxed)]">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="mt-9 inline-flex items-center gap-2.5 rounded-btn bg-orange hover:bg-orange-hover text-inverse text-body-sm font-medium px-5 py-2.5 transition-colors"
          >
            <span>Read More</span>
            <RightArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
