"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/src/context/LanguageContext";
import { getSiteData } from "@/src/data/i18n";
import type { ServiceItem } from "@/src/types/zentrix";
import { useReducedMotion } from "@/src/hooks/useReducedMotion";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { ServiceIcon } from "@/src/components/ui/ServiceIcons";

gsap.registerPlugin(ScrollTrigger);

function TechnicalTags({
  tags,
  dark = false,
}: {
  tags: readonly string[];
  dark?: boolean;
}) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Enfoque técnico">
      {tags.map((tag) => (
        <li
          key={tag}
          className={`border px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase ${
            dark
              ? "border-white/15 bg-white/[0.04] text-white/75"
              : "border-zentrix-navy/12 bg-zentrix-light/80 text-zentrix-navy/80"
          }`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function BenefitCallout({
  benefit,
  label,
  dark = false,
}: {
  benefit: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`mt-5 border-l-2 pl-4 ${
        dark ? "border-zentrix-gold/80" : "border-zentrix-gold"
      }`}
    >
      <p
        className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
          dark ? "text-zentrix-gold" : "text-zentrix-blue"
        }`}
      >
        {label}
      </p>
      <p
        className={`mt-1 text-sm leading-relaxed ${
          dark ? "text-white/85" : "text-zentrix-navy/90"
        }`}
      >
        {benefit}
      </p>
    </div>
  );
}

function getServiceById(services: readonly ServiceItem[], id: string): ServiceItem {
  const found = services.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing service definition: ${id}`);
  }
  return found;
}

export function ServicesSection() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const { services } = getSiteData(locale);
  const benefitLabel = isEn ? "Business benefit" : "Beneficio empresarial";
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-service-block]", {
        y: 30,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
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

  const customSoftware = getServiceById(services, "software-a-medida");
  const webApps = getServiceById(services, "aplicaciones-web");
  const mobileApps = getServiceById(services, "aplicaciones-moviles");
  const enterpriseSystems = getServiceById(services, "sistemas-empresariales");
  const modernization = getServiceById(services, "arquitectura-modernizacion");
  const automation = getServiceById(services, "automatizacion-procesos");
  const apiIntegration = getServiceById(services, "integracion-apis");
  const consulting = getServiceById(services, "consultoria-tecnologica");

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="relative bg-zentrix-light py-24 text-zentrix-slate sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="02"
          eyebrow={isEn ? "Capabilities & Solutions" : "Capacidades & Soluciones"}
          title={
            isEn
              ? "Structured engineering for every layer of your digital ecosystem."
              : "Ingeniería estructurada para cada capa de tu ecosistema digital."
          }
          description={
            isEn
              ? "Every service line addresses a concrete operational, scalability, or transformation goal with custom-designed architecture."
              : "Cada línea de servicio responde a una necesidad real de operación, escalabilidad o transformación técnica, con arquitectura diseñada a la medida."
          }
          theme="light"
          align="split"
        />

        {/* Asymmetric Architectural Composition — Deliberately non-uniform layouts */}
        <div className="mt-14 space-y-6 lg:mt-18">
          {/* ROW 1: Featured Navy Anchor (7 cols) + Editorial White Tower (5 cols) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 01 — Desarrollo de software a medida */}
            <article
              data-service-block
              className="group relative flex flex-col justify-between overflow-hidden bg-zentrix-navy p-8 text-white transition-transform duration-300 hover:-translate-y-1 sm:p-10 lg:col-span-7"
            >
              <div className="zentrix-grid-dark pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
              <span
                className="pointer-events-none absolute top-0 left-0 h-[2px] w-24 bg-zentrix-gold transition-all duration-500 group-hover:w-full"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-zentrix-gold">
                      {customSoftware.index}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.22em] text-white/55 uppercase">
                      {customSoftware.shortTag}
                    </span>
                  </div>
                  <ServiceIcon
                    name={customSoftware.icon}
                    inverted
                    className="h-11 w-11 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-7 font-display text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
                  {customSoftware.title}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                  {customSoftware.description}
                </p>

                <BenefitCallout
                  benefit={customSoftware.businessBenefit}
                  label={benefitLabel}
                  dark
                />
              </div>

              <div className="relative z-10 mt-6 flex flex-col justify-between gap-4 border-t border-white/12 pt-5 sm:flex-row sm:items-end">
                <TechnicalTags tags={customSoftware.technicalFocus} dark />
                <a
                  href="#contactanos"
                  className="inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-zentrix-gold transition-colors hover:text-white"
                >
                  <span>{isEn ? "Inquire" : "Consultar"}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>

            {/* 02 — Desarrollo de aplicaciones web */}
            <article
              data-service-block
              className="group relative flex flex-col justify-between border border-zentrix-navy/12 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-zentrix-blue/45 hover:shadow-[0_18px_40px_rgba(16,43,70,0.07)] sm:p-9 lg:col-span-5"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-xs text-zentrix-gold">
                      {webApps.index}
                    </span>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-blue">
                      {webApps.shortTag}
                    </p>
                  </div>
                  <ServiceIcon
                    name={webApps.icon}
                    className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-zentrix-navy">
                  {webApps.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zentrix-slate/85">
                  {webApps.description}
                </p>
                <BenefitCallout benefit={webApps.businessBenefit} label={benefitLabel} />
              </div>

              <TechnicalTags tags={webApps.technicalFocus} />
            </article>
          </div>

          {/* ROW 2: Mobile Compact Module (4 cols) + Wide Enterprise Systems Split (8 cols) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 03 — Desarrollo de aplicaciones móviles */}
            <article
              data-service-block
              className="group relative flex flex-col justify-between border border-zentrix-navy/12 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-zentrix-blue/45 hover:shadow-[0_18px_40px_rgba(16,43,70,0.07)] lg:col-span-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-zentrix-gold">
                    {mobileApps.index} {"//"} {mobileApps.shortTag}
                  </span>
                  <ServiceIcon
                    name={mobileApps.icon}
                    className="h-9 w-9 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-zentrix-navy sm:text-2xl">
                  {mobileApps.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zentrix-slate/85">
                  {mobileApps.description}
                </p>
                <BenefitCallout benefit={mobileApps.businessBenefit} label={benefitLabel} />
              </div>
              <TechnicalTags tags={mobileApps.technicalFocus} />
            </article>

            {/* 04 — Sistemas empresariales y plataformas administrativas */}
            <article
              data-service-block
              className="group grid grid-cols-1 overflow-hidden border border-zentrix-navy/12 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-zentrix-blue/45 hover:shadow-[0_18px_40px_rgba(16,43,70,0.07)] md:grid-cols-12 lg:col-span-8"
            >
              <div className="flex flex-col justify-between p-8 md:col-span-8">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-zentrix-gold">
                      {enterpriseSystems.index}
                    </span>
                    <span className="h-px w-5 bg-zentrix-gold/70" aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-blue">
                      {enterpriseSystems.shortTag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-zentrix-navy">
                    {enterpriseSystems.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zentrix-slate/85">
                    {enterpriseSystems.description}
                  </p>
                  <BenefitCallout benefit={enterpriseSystems.businessBenefit} label={benefitLabel} />
                </div>
                <TechnicalTags tags={enterpriseSystems.technicalFocus} />
              </div>

              {/* Architectural Schematic Side Panel */}
              <div className="flex flex-col justify-between border-t border-zentrix-navy/10 bg-zentrix-navy/[0.03] p-6 md:col-span-4 md:border-t-0 md:border-l">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zentrix-navy/60">
                    Módulos Base
                  </span>
                  <ServiceIcon name={enterpriseSystems.icon} className="h-9 w-9" />
                </div>

                <div className="my-6 space-y-2.5 font-mono text-[11px]">
                  {[
                    { code: "IAM", label: "Roles y permisos" },
                    { code: "LOG", label: "Auditoría inmutable" },
                    { code: "KPI", label: "Control operativo" },
                    { code: "API", label: "Integración ERP" },
                  ].map((mod) => (
                    <div
                      key={mod.code}
                      className="flex items-center justify-between border border-zentrix-navy/10 bg-white px-3 py-2 transition-colors group-hover:border-zentrix-electric/40"
                    >
                      <span className="text-zentrix-blue font-semibold">{mod.code}</span>
                      <span className="text-zentrix-slate/80">{mod.label}</span>
                    </div>
                  ))}
                </div>

                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zentrix-gold">
                  Gobierno & Trazabilidad
                </span>
              </div>
            </article>
          </div>

          {/* ROW 3: Modernization Split (6 cols) + Automation (3 cols) + APIs (3 cols) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 05 — Arquitectura y modernización de software */}
            <article
              data-service-block
              className="group relative flex flex-col justify-between border border-zentrix-navy/15 bg-gradient-to-br from-white to-zentrix-light/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-zentrix-blue/50 lg:col-span-6"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-xs text-zentrix-gold">
                      {modernization.index} {"//"} {modernization.shortTag}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-zentrix-navy">
                      {modernization.title}
                    </h3>
                  </div>
                  <ServiceIcon name={modernization.icon} className="h-10 w-10 shrink-0" />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zentrix-slate/85">
                  {modernization.description}
                </p>

                {/* Legacy -> Modular Visual Indicator */}
                <div className="mt-5 grid grid-cols-3 items-center gap-2 border border-zentrix-navy/10 bg-white px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em]">
                  <span className="text-zentrix-slate/60">Monolito rígido</span>
                  <span className="text-center text-zentrix-gold">━━▶</span>
                  <span className="text-right font-semibold text-zentrix-blue">
                    Núcleo modular
                  </span>
                </div>

                <BenefitCallout benefit={modernization.businessBenefit} label={benefitLabel} />
              </div>

              <TechnicalTags tags={modernization.technicalFocus} />
            </article>

            {/* 06 — Automatización de procesos */}
            <article
              data-service-block
              className="group flex flex-col justify-between border border-zentrix-navy/12 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-zentrix-blue/45 hover:shadow-[0_18px_40px_rgba(16,43,70,0.07)] lg:col-span-3"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-zentrix-gold">
                    {automation.index}
                  </span>
                  <ServiceIcon name={automation.icon} className="h-9 w-9" />
                </div>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zentrix-blue">
                  {automation.shortTag}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-zentrix-navy">
                  {automation.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zentrix-slate/85">
                  {automation.description}
                </p>
                <BenefitCallout benefit={automation.businessBenefit} label={benefitLabel} />
              </div>
              <TechnicalTags tags={automation.technicalFocus} />
            </article>

            {/* 07 — Integración de APIs y servicios */}
            <article
              data-service-block
              className="group flex flex-col justify-between border border-zentrix-navy/12 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-zentrix-blue/45 hover:shadow-[0_18px_40px_rgba(16,43,70,0.07)] lg:col-span-3"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-zentrix-gold">
                    {apiIntegration.index}
                  </span>
                  <ServiceIcon name={apiIntegration.icon} className="h-9 w-9" />
                </div>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zentrix-blue">
                  {apiIntegration.shortTag}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-zentrix-navy">
                  {apiIntegration.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zentrix-slate/85">
                  {apiIntegration.description}
                </p>
                <BenefitCallout benefit={apiIntegration.businessBenefit} label={benefitLabel} />
              </div>
              <TechnicalTags tags={apiIntegration.technicalFocus} />
            </article>
          </div>

          {/* ROW 4: 08 — Consultoría tecnológica (Full-width executive advisory strip) */}
          <article
            data-service-block
            className="group relative overflow-hidden border border-zentrix-navy/15 bg-white p-8 transition-all duration-300 hover:border-zentrix-gold/70 sm:p-10"
          >
            <span
              className="absolute top-0 bottom-0 left-0 w-1 bg-zentrix-gold"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-4">
                  <ServiceIcon name={consulting.icon} className="h-11 w-11 shrink-0" />
                  <div>
                    <span className="font-mono text-xs text-zentrix-gold">
                      {consulting.index} {"//"} {consulting.shortTag}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-zentrix-navy">
                      {consulting.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zentrix-slate/85">
                  {consulting.description}
                </p>
              </div>

              <div className="lg:col-span-5">
                <BenefitCallout benefit={consulting.businessBenefit} label={benefitLabel} />
                <TechnicalTags tags={consulting.technicalFocus} />
              </div>

              <div className="flex lg:col-span-2 lg:justify-end">
                <a
                  href="#contactanos"
                  className="inline-flex w-full items-center justify-center gap-2 border border-zentrix-navy bg-zentrix-navy px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-zentrix-blue hover:bg-zentrix-blue lg:w-auto"
                >
                  <span>{isEn ? "Connect" : "Agendar diálogo"}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
