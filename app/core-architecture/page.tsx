import type { Metadata } from "next";
import { Header } from "@/src/components/layout/Header";
import { Footer } from "@/src/components/layout/Footer";
import { ScrollProgressBar } from "@/src/components/animations/ScrollProgressBar";
import { CoreOctopusSection } from "@/src/components/sections/CoreOctopusSection";

export const metadata: Metadata = {
  title: "ZENTRIX Core Architecture — The Octopus Concept",
  description:
    "Explora de forma interactiva ZENTRIX Core Architecture: el ecosistema átomo-pulpo donde la Z y siete dimensiones de ingeniería se conectan a través de un núcleo común.",
};

export default function CoreArchitecturePage() {
  return (
    <>
      <ScrollProgressBar />
      <Header />
      <main id="contenido-principal" className="flex-1 bg-zentrix-navy-deep">
        <CoreOctopusSection standalone />
      </main>
      <Footer />
    </>
  );
}
