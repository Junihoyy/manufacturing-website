import { AboutSection } from "@/components/AboutSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { Footer } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { Navbar } from "@/components/Navbar";
import { NewsSection } from "@/components/NewsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ProductsSection } from "@/components/ProductsSection";
import { QualitySection } from "@/components/QualitySection";
import { QuoteSection } from "@/components/QuoteSection";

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
