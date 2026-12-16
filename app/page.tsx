import { ScrollProgressBar } from "@/src/components/animations/ScrollProgressBar";
import { Header } from "@/src/components/layout/Header";
import { Footer } from "@/src/components/layout/Footer";
import { HeroSection } from "@/src/components/sections/HeroSection";
import { PhilosophySection } from "@/src/components/sections/PhilosophySection";
import { ServicesSection } from "@/src/components/sections/ServicesSection";
import { TechEcosystemSection } from "@/src/components/sections/TechEcosystemSection";
import { EngineeringLabSection } from "@/src/components/sections/EngineeringLabSection";
import { MethodologySection } from "@/src/components/sections/MethodologySection";
import { PortfolioSection } from "@/src/components/sections/PortfolioSection";
import { ContactSection } from "@/src/components/sections/ContactSection";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ZENTRIX",
  slogan: "Engineering Beyond Limits.",
  description:
    "Empresa especializada en ingeniería de software, desarrollo de soluciones digitales, plataformas empresariales y sistemas a medida.",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ORGANIZATION_SCHEMA),
        }}
      />
      <ScrollProgressBar />
      <Header />
      <main id="contenido-principal" className="flex-1">
        <HeroSection />
        <PhilosophySection />
        <ServicesSection />
        <TechEcosystemSection />
        <EngineeringLabSection />
        <MethodologySection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
