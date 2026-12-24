import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { Footer } from "@/components/layout/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { Navbar } from "@/components/layout/Navbar";
import { NewsSection } from "@/components/sections/NewsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { QualitySection } from "@/components/sections/QualitySection";
import { QuoteSection } from "@/components/sections/QuoteSection";

export const metadata: Metadata = {
  title: "INDUSTRAK | Precision Manufacturing",
  description:
    "Precision machining, custom manufacturing, production assembly, and quality inspection.",
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full">
        <HeroSection />
        <AboutSection />
        <CapabilitiesSection />
        <ProcessSection />
        <IndustriesSection />
        <ProductsSection />
        <QualitySection />
        <NewsSection />
        <QuoteSection />
      </main>
      <Footer />
    </>
  );
}
