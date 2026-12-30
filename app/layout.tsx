import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { LanguageProvider } from "@/src/context/LanguageContext";
import { OctopusTaskbar } from "@/src/components/layout/OctopusTaskbar";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZENTRIX — Engineering Beyond Limits | Ingeniería de Software a Medida",
  description:
    "ZENTRIX diseña y construye software a medida, plataformas empresariales, aplicaciones web y móviles, automatización y arquitectura escalable orientada a resultados.",
  keywords: [
    "ZENTRIX",
    "ingeniería de software",
    "desarrollo de software a medida",
    "arquitectura de software",
    "plataformas empresariales",
    "aplicaciones web",
    "aplicaciones móviles",
    "integración de APIs",
    "consultoría tecnológica",
  ],
  authors: [{ name: "ZENTRIX" }],
  openGraph: {
    title: "ZENTRIX — Engineering Beyond Limits.",
    description:
      "Construimos el software que impulsa el futuro de tu negocio. Ingeniería de software, arquitectura y plataformas empresariales a medida.",
    type: "website",
    locale: "es_ES",
    siteName: "ZENTRIX",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZENTRIX — Engineering Beyond Limits.",
    description:
      "Transformamos desafíos complejos en soluciones digitales inteligentes, escalables y diseñadas para generar resultados.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#102B46",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zentrix-white text-zentrix-slate">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-zentrix-navy focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:border focus:border-zentrix-gold"
        >
          Saltar al contenido principal
        </a>
        <LanguageProvider>
          {children}
          <OctopusTaskbar />
        </LanguageProvider>
      </body>
    </html>
  );
}
