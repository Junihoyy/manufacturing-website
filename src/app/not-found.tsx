import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/FooterSection";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Page Not Found | INDUSTRAK",
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full bg-navy text-inverse">
        <div className="site-container py-24 md:py-32">
          <p className="section-eyebrow">Error 404</p>
          <h1 className="mt-3 max-w-xl text-section font-semibold leading-tight">
            This page is not on our production line
          </h1>
          <p className="mt-4 max-w-md leading-relaxed text-inverse-muted">
            The address may be mistyped, or the page has been moved.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-btn bg-orange px-6 py-3 font-semibold transition-colors hover:bg-orange-hover"
            >
              Back to Home
            </Link>
            <Link
              href="/contact"
              className="rounded-btn border border-white/40 px-6 py-3 font-semibold transition-colors hover:border-orange hover:text-orange"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
