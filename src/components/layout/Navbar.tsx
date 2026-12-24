"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/data/landing";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50 bg-surface shadow-sm">
      {/* Top Utility Bar */}
      <div className="hidden sm:block bg-topbar-bg text-inverse">
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-9 h-9 flex items-center justify-between gap-4 text-topbar-sm text-inverse font-medium">
          <div className="flex items-center gap-4 sm:gap-8 min-w-0">
            <a
              href={CONTACT_INFO.phoneHref}
              className="flex items-center gap-2 hover:opacity-85 transition-opacity whitespace-nowrap"
            >
              <Image
                src="/images/icons/icon-phone.svg"
                alt=""
                width={12}
                height={12}
                className="shrink-0"
              />
              <span>{CONTACT_INFO.phone}</span>
            </a>
            <a
              href={CONTACT_INFO.emailHref}
              className="hidden sm:flex items-center gap-2 hover:opacity-85 transition-opacity truncate"
            >
              <Image
                src="/images/icons/icon-email.svg"
                alt=""
                width={14}
                height={12}
                className="shrink-0"
              />
              <span>{CONTACT_INFO.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <div className="hidden md:flex items-center gap-2 whitespace-nowrap">
              <Image
                src="/images/icons/icon-location.svg"
                alt=""
                width={8}
                height={11}
                className="shrink-0"
              />
              <span>{CONTACT_INFO.location}</span>
            </div>

            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  aria-label={item.name}
                  target={item.href.startsWith("https") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("https")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full hover:scale-105 transition-transform"
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Diagonal Navigation Bar */}
      <div className="relative bg-surface h-20 lg:h-[6.25rem]">
        <div className="mx-auto max-w-[90rem] h-full flex items-center justify-between">
          {/* Left Logo Wing */}
          <Link
            href="/"
            className="relative z-10 flex items-center pl-4 sm:pl-6 lg:pl-6 pr-6 lg:w-[19rem] shrink-0 h-full"
            aria-label="INDUSTRAK Home"
          >
            <Image
              src="/images/industrak-logo.png"
              alt="INDUSTRAK Precision Manufacturing"
              width={184}
              height={56}
              priority
              className="h-11 sm:h-12 lg:h-[3.35rem] w-auto object-contain"
            />
          </Link>

          {/* Right Angled Navy Wing (Desktop) */}
          <div className="hidden lg:flex relative flex-1 h-full items-center bg-navy navbar-navy-wing pl-16 xl:pl-24 pr-9">
            <nav
              aria-label="Primary Navigation"
              className="flex flex-1 items-center justify-center gap-8 xl:gap-11"
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={item.href === pathname ? "page" : undefined}
                  className="relative inline-flex flex-col items-center justify-center text-nav font-medium text-inverse hover:text-gold transition-colors whitespace-nowrap py-2"
                >
                  <span>{item.href === pathname ? `[ ${item.label} ]` : item.label}</span>
                  {item.href === pathname && (
                    <Image
                      src="/images/icons/nav-caret.svg"
                      alt=""
                      width={10}
                      height={6}
                      className="mt-1 h-[5px] w-auto"
                    />
                  )}
                </Link>
              ))}
            </nav>

            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-btn bg-orange hover:bg-orange-hover text-inverse font-medium px-5 py-2.5 text-body-sm transition-colors whitespace-nowrap shrink-0 ml-6"
            >
              Request a Quote
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden mr-4 inline-flex items-center justify-center rounded-btn bg-navy text-inverse p-2.5 hover:bg-navy-deep transition-colors"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Full-bleed Navy extension on wide viewports (>1440px) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 bottom-0 right-0 left-1/2 bg-navy -z-10"
        />
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-navy text-inverse border-t border-white/10 px-6 py-5"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`py-2 text-body-base font-medium transition-colors border-b border-white/10 ${
                  item.href === pathname ? "text-gold" : "text-inverse hover:text-gold"
                }`}
              >
                {item.href === pathname ? `[ ${item.label} ]` : item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-btn bg-orange hover:bg-orange-hover text-inverse font-medium px-5 py-3 text-body-sm transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
