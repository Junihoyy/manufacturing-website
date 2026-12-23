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
          <h1 className="max-w-[62rem] text-inverse font-bold tracking-[-0.02em] leading-[var(--leading-hero)] text-[length:var(--text-hero-h1)]">
            Precision Manufacturing
            <br />
            for Industrial Excellence
          </h1>

          <p className="mt-6 max-w-[49rem] text-inverse/95 text-[length:var(--text-body)] sm:text-[1.0625rem] leading-[var(--leading-relaxed)] font-normal">
            Providing complete design, build, and supply services for hotels,
            restaurants, and cafés with premium quality and trusted reliability.
          </p>

          {/* Notched Orange CTA with Floating Cursor Badge */}
          <div className="mt-8 relative inline-block group">
            <Link
              href="#contact"
              className="relative inline-flex items-center justify-start w-[215px] h-[46px] pl-5 pr-12 text-inverse font-medium text-body-sm transition-transform group-hover:-translate-y-0.5"
            >
              <Image
                src="/images/icons/cta-button-shape.svg"
                alt=""
                width={215}
                height={46}
                className="absolute inset-0 w-full h-full pointer-events-none select-none"
              />
              <span className="relative z-10">Contact Us Now</span>
            </Link>
            <Image
              src="/images/icons/cta-cursor-badge.svg"
              alt=""
              width={36}
              height={33}
              className="absolute -bottom-[14px] -right-[9px] w-9 h-[33px] pointer-events-none select-none transition-transform group-hover:scale-110"
            />
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="w-full bg-navy text-inverse">
        <div className="site-container py-8 lg:py-9">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 text-center">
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
