"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/src/context/LanguageContext";
import { getSiteData } from "@/src/data/i18n";
import { useReducedMotion } from "@/src/hooks/useReducedMotion";
import { SectionHeader } from "@/src/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const { brand, philosophyPillars } = getSiteData(locale);
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-philosophy-card]", {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="filosofia"
      ref={sectionRef}
      className="relative overflow-hidden bg-zentrix-white py-24 text-zentrix-slate sm:py-28 lg:py-36"
    >
      {/* Subtle light architectural grid on right margin */}
      <div
        className="zentrix-grid-light pointer-events-none absolute top-0 right-0 bottom-0 w-1/2 opacity-70"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="01"
          eyebrow={isEn ? "Our Philosophy" : "Nuestra Filosofía"}
          title={brand.philosophyTitle}
          description={
            isEn
              ? "At ZENTRIX we combine architectural judgment, technical mastery, and deep business understanding to build platforms that remain solid years after launch."
              : "En ZENTRIX combinamos criterio de arquitectura, dominio técnico y entendimiento profundo del negocio para construir plataformas que siguen siendo sólidas años después de su lanzamiento."
          }
          theme="light"
          align="split"
        />

        {/* Editorial Architectural Split Composition */}
        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-zentrix-navy/12 pt-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* Left Manifesto + Technical Blueprint Diagram */}
          <div className="lg:col-span-5">
            <div className="border border-zentrix-navy/12 bg-zentrix-light/70 p-7 sm:p-9">
              <div className="flex items-center justify-between border-b border-zentrix-navy/10 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zentrix-blue">
                  Blueprint // Criterio ZENTRIX
                </span>
                <span className="font-mono text-[11px] text-zentrix-gold">
                  REF-01
                </span>
              </div>

              <blockquote className="mt-7 font-display text-xl font-medium leading-snug text-zentrix-navy sm:text-2xl">
                {isEn
                  ? "“The difference between software that patches a symptom and a platform that scales a company lies in the architecture no one sees—yet everything depends on.”"
                  : "“La diferencia entre un software que resuelve un síntoma y una plataforma que impulsa una empresa está en la arquitectura que nadie ve, pero que sostiene todo.”"}
              </blockquote>

              <p className="mt-5 text-sm leading-relaxed text-zentrix-slate/80">
                {isEn
                  ? "Before picking a framework or writing an endpoint, we understand critical workflows, security constraints, expected data evolution, and real long-term maintenance cost."
                  : "Antes de elegir un framework o escribir un endpoint, entendemos los flujos críticos, las restricciones de seguridad, la evolución esperada de los datos y el costo real de mantenimiento a largo plazo."}
              </p>

              {/* Architectural Layered Diagram SVG */}
              <div className="mt-8 border-t border-zentrix-navy/10 pt-6">
                <svg
                  viewBox="0 0 360 128"
                  fill="none"
                  className="w-full"
                  aria-label="Esquema de capas de ingeniería ZENTRIX: Estrategia, Arquitectura y Ejecución"
                >
                  <line x1="16" y1="22" x2="344" y2="22" stroke="#102B46" strokeOpacity="0.12" />
                  <line x1="16" y1="64" x2="344" y2="64" stroke="#102B46" strokeOpacity="0.12" />
                  <line x1="16" y1="106" x2="344" y2="106" stroke="#102B46" strokeOpacity="0.12" />

                  {/* Vertical architectural axes */}
                  <line x1="80" y1="10" x2="80" y2="118" stroke="#1769AA" strokeOpacity="0.3" strokeDasharray="3 3" />
                  <line x1="200" y1="10" x2="200" y2="118" stroke="#1769AA" strokeOpacity="0.3" strokeDasharray="3 3" />
                  <line x1="312" y1="10" x2="312" y2="118" stroke="#C6A45C" strokeOpacity="0.5" strokeDasharray="3 3" />

                  {/* Data flow path */}
                  <path
                    d="M28 22H80L138 64H200L256 106H312"
                    stroke="#1769AA"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M28 22H80L138 64H200L256 106H312"
                    stroke="#C6A45C"
                    strokeWidth="1.6"
                    className="animate-pulse-line"
                  />

                  <circle cx="80" cy="22" r="4.5" fill="#102B46" />
                  <circle cx="200" cy="64" r="4.5" fill="#1769AA" />
                  <rect x="307.5" y="101.5" width="9" height="9" transform="rotate(45 312 106)" fill="#C6A45C" />

                  <text x="92" y="16" fill="#102B46" fontSize="9.5" fontFamily="monospace" letterSpacing="1.2">
                    01 ESTRATEGIA
                  </text>
                  <text x="212" y="58" fill="#1769AA" fontSize="9.5" fontFamily="monospace" letterSpacing="1.2">
                    02 ARQUITECTURA
                  </text>
                  <text x="195" y="121" fill="#343F4B" fontSize="9.5" fontFamily="monospace" letterSpacing="1.2">
                    03 PRODUCCIÓN SOSTENIBLE
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Right Editorial Pillars */}
          <div className="divide-y divide-zentrix-navy/12 border-y border-zentrix-navy/12 lg:col-span-7">
            {philosophyPillars.map((pillar) => (
              <article
                key={pillar.index}
                data-philosophy-card
                className="group grid grid-cols-1 gap-4 py-8 transition-colors duration-300 hover:bg-zentrix-light/45 sm:grid-cols-12 sm:px-6"
              >
                <div className="flex items-start justify-between sm:col-span-3 sm:flex-col sm:justify-start">
                  <span className="font-mono text-2xl font-semibold tracking-tight text-zentrix-navy/25 transition-colors duration-300 group-hover:text-zentrix-gold">
                    {pillar.index}
                  </span>
                  <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-blue sm:mt-3">
                    {pillar.principle}
                  </span>
                </div>

                <div className="sm:col-span-9">
                  <h3 className="font-display text-xl font-semibold text-zentrix-navy sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-zentrix-slate/65">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zentrix-slate/85 sm:text-[0.95rem]">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
