import Image from "next/image";
import Link from "next/link";
import { STATS } from "@/data/landing";

export function HeroSection() {
  return (
    <section id="home" className="w-full">
      {/* Hero Banner */}
      <div className="relative w-full min-h-[34rem] sm:min-h-[38rem] lg:min-h-[42.125rem] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero-team.png"
          alt="Industrial engineers reviewing blueprints inside a manufacturing facility"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div aria-hidden="true" className="hero-overlay absolute inset-0" />

        <div className="relative z-10 site-container py-20 lg:py-28 text-center flex flex-col items-center">
          <h1 className="max-w-[62rem] text-inverse font-bold tracking-[-0.02em] leading-[var(--leading-hero)] text-[1.875rem] sm:text-[length:var(--text-hero-h1)] text-balance">
            Precision Manufacturing
            <br className="hidden sm:block" />{" "}
            for Industrial Excellence
          </h1>

          <p className="mt-6 max-w-[49rem] text-inverse/95 text-[length:var(--text-body)] sm:text-[1.0625rem] leading-[var(--leading-relaxed)] font-normal">
            Precision machining, custom manufacturing, assembly, and inspection
            for automotive, energy, and heavy industry.
          </p>

          {/* Orange CTA with cursor badge inside */}
          <Link
            href="/#contact"
            className="group mt-9 inline-flex h-14 items-center gap-5 rounded-btn bg-orange pl-7 pr-2.5 text-base font-semibold text-inverse transition-colors hover:bg-orange-hover"
          >
            <span>Contact Us Now</span>
            <Image
              src="/images/icons/cta-cursor-badge.svg"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 object-contain transition-transform group-hover:scale-110"
            />
          </Link>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="w-full bg-navy text-inverse">
        <div className="site-container py-8 lg:py-9">
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 text-center">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <dt className="order-2 mt-2 text-body-sm text-inverse/90 font-normal">
                  {stat.label}
                </dt>
                <dd className="order-1 font-semibold leading-none tracking-[-0.02em] text-[length:var(--text-stat-value)]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
