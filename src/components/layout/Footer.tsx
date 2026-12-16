"use client";

import Link from "next/link";
import { getSiteData } from "@/src/data/i18n";
import { useLanguage } from "@/src/context/LanguageContext";
import { BrandMark } from "@/src/components/ui/BrandMark";

export function Footer() {
  const { locale } = useLanguage();
  const { brand, navItems } = getSiteData(locale);

  return (
    <footer className="border-t border-white/10 bg-zentrix-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandMark variant="light" showTagline />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/65">
              {locale === "en"
                ? "Software engineering driven by clean architecture, robust enterprise systems, and digital solutions designed to evolve with your business."
                : "Ingeniería de software orientada a arquitectura limpia, sistemas empresariales robustos y soluciones digitales diseñadas para evolucionar con el negocio."}
            </p>
            <div className="mt-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zentrix-gold">
              <span className="h-px w-8 bg-zentrix-gold/70" aria-hidden="true" />
              <span>{brand.tagline}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-5">
            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-white/50">
                {locale === "en" ? "Navigation" : "Navegación"}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {navItems.slice(0, 4).map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/#${item.id}`}
                      className="transition-colors hover:text-zentrix-gold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-white/50">
                {locale === "en" ? "Engineering" : "Ingeniería"}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {navItems.slice(4).map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`/#${item.id}`}
                      className="transition-colors hover:text-zentrix-gold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between lg:col-span-2 lg:items-end">
            <Link
              href="/#inicio"
              className="group inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80 transition-colors hover:border-zentrix-gold hover:text-zentrix-gold"
            >
              <span>{locale === "en" ? "Top" : "Subir"}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              >
                <path
                  d="M6 10V2M6 2L2.5 5.5M6 2L9.5 5.5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="square"
                />
              </svg>
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {brand.name}.{" "}
            {locale === "en"
              ? "Software Engineering & Digital Solutions."
              : "Ingeniería de Software y Soluciones Digitales."}
          </p>
          <p className="font-mono text-[11px] tracking-[0.14em] text-white/45">
            {locale === "en"
              ? "ARCHITECTURE · PRECISION · SCALABILITY"
              : "ARQUITECTURA · PRECISIÓN · ESCALABILIDAD"}
          </p>
        </div>
      </div>
    </footer>
  );
}
