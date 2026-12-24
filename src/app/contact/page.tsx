import type { Metadata } from "next";
import { Footer } from "@/components/layout/FooterSection";
import { Navbar } from "@/components/layout/Navbar";
import { PageBanner } from "@/components/ui/PageBanner";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { CONTACT_INFO } from "@/data/landing";

export const metadata: Metadata = {
  title: "Contact Us | INDUSTRAK",
  description: "Contact INDUSTRAK for quotes, project questions, and plant visits.",
};

const channels = [
  { label: "Phone", value: CONTACT_INFO.phone, href: CONTACT_INFO.phoneHref, note: "For quick questions on running orders." },
  { label: "Email", value: CONTACT_INFO.email, href: CONTACT_INFO.emailHref, note: "For drawings and quote requests." },
  { label: "Office", value: CONTACT_INFO.location, href: "#location", note: "Plant visits by appointment." },
];

// Data contoh (fiktif) untuk kebutuhan demo.
const hours = [
  ["Monday to Friday", "08.00 – 17.00 WIB"],
  ["Saturday", "08.00 – 12.00 WIB"],
  ["Sunday and public holidays", "Closed"],
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full">
        <PageBanner
          current="Contact Us"
          title="Talk to Our Engineering Team"
          image="/images/contact-banner.png"
        />

        <section className="py-14 md:py-20">
          <ul className="site-container grid gap-6 md:grid-cols-3">
            {channels.map((channel) => (
              <li key={channel.label} className="border border-navy/10 border-b-4 border-b-orange p-6">
                <h2 className="section-eyebrow">{channel.label}</h2>
                <a
                  href={channel.href}
                  className="mt-2 block break-words text-card-title font-semibold text-heading hover:text-orange"
                >
                  {channel.value}
                </a>
                <p className="mt-2 text-body-sm">{channel.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <QuoteSection />

        <section id="location" className="py-14 md:py-20">
          <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <h2 className="section-heading">Working Hours</h2>
              <dl className="mt-6 border-t-2 border-navy">
                {hours.map(([day, time]) => (
                  <div key={day} className="flex justify-between gap-4 border-b border-navy/15 py-4">
                    <dt>{day}</dt>
                    <dd className="text-right font-semibold text-heading">{time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <iframe
              title={`Map of ${CONTACT_INFO.location}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT_INFO.location)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-96 w-full border-0 bg-surface-muted"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
