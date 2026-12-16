"use client";

import { useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import { getSiteData } from "@/src/data/i18n";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { PortfolioMockup } from "@/src/components/ui/PortfolioMockup";

export function PortfolioSection() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const { portfolioProjects } = getSiteData(locale);
  const [selectedId, setSelectedId] = useState<string>(portfolioProjects[0].id);

  const activeProject =
    portfolioProjects.find((p) => p.id === selectedId) ?? portfolioProjects[0];

  return (
    <section
      id="portafolio"
      className="relative bg-zentrix-light py-24 text-zentrix-slate sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="06"
          eyebrow={
            isEn
              ? "Portfolio & Architectural References"
              : "Portafolio & Referencias Arquitectónicas"
          }
          title={
            isEn
              ? "Architectures engineered to solve real operational challenges."
              : "Arquitecturas concebidas para resolver problemas operativos reales."
          }
          description={
            isEn
              ? "We showcase conceptual reference demonstrations illustrating our engineering judgment, solution modeling, and verifiable architectural outcomes."
              : "Presentamos demostraciones conceptuales de referencia que ilustran nuestro criterio de ingeniería, modelado de soluciones y rigor en resultados verificables."
          }
          theme="light"
          align="split"
        />

        {/* Explicit Transparency Banner */}
        <div className="mt-8 flex flex-col gap-2 border-l-2 border-zentrix-gold bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-zentrix-slate/85 sm:text-sm">
            <strong className="font-semibold text-zentrix-navy">
              {isEn ? "Technical transparency:" : "Transparencia técnica:"}
            </strong>{" "}
            {isEn ? (
              <>
                The cases below are{" "}
                <span className="font-medium text-zentrix-blue">
                  conceptual architectural demonstrations
                </span>{" "}
                representing real patterns ZENTRIX designs and implements. No fabricated clients or metrics are shown.
              </>
            ) : (
              <>
                Los casos presentados a continuación son{" "}
                <span className="font-medium text-zentrix-blue">
                  demostraciones conceptuales de arquitectura
                </span>{" "}
                que representan patrones reales que ZENTRIX diseña e implementa. No muestran clientes ni métricas inventadas.
              </>
            )}
          </p>
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-gold">
            {isEn ? "CONCEPTUAL REFERENCES" : "REFERENCIAS CONCEPTUALES"}
          </span>
        </div>

        {/* Project Selector Strip */}
        <div
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3"
          role="tablist"
          aria-label="Demostraciones conceptuales de portafolio"
        >
          {portfolioProjects.map((project) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(project.id)}
                className={`group flex flex-col items-start border p-5 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-zentrix-navy bg-zentrix-navy text-white shadow-[0_14px_34px_rgba(16,43,70,0.16)]"
                    : "border-zentrix-navy/12 bg-white text-zentrix-navy hover:border-zentrix-blue/50"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-mono text-xs text-zentrix-gold">
                    {project.index}
                  </span>
                  <span
                    className={`font-mono text-[9px] uppercase tracking-[0.16em] ${
                      isSelected ? "text-white/60" : "text-zentrix-slate/60"
                    }`}
                  >
                    {project.classification}
                  </span>
                </div>
                <span className="mt-2.5 font-display text-lg font-semibold">
                  {project.name}
                </span>
                <span
                  className={`mt-1 text-xs ${
                    isSelected ? "text-white/70" : "text-zentrix-slate/75"
                  }`}
                >
                  {project.domain}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Project Architectural Case Showcase */}
        <article className="mt-6 border border-zentrix-navy/12 bg-white p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Visual Mockup + Stack */}
            <div className="lg:col-span-6">
              <PortfolioMockup
                type={activeProject.mockupType}
                title={activeProject.name}
              />

              {/* Tech Stack Used */}
              <div className="mt-6 border-t border-zentrix-navy/10 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-slate/65">
                  {isEn
                    ? "Technologies used in the architecture"
                    : "Tecnologías utilizadas en la arquitectura"}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="border border-zentrix-navy/15 bg-zentrix-light px-3 py-1 font-mono text-xs font-medium text-zentrix-navy"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Structured Case Details */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="border border-zentrix-gold/70 bg-zentrix-gold/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zentrix-navy">
                  {activeProject.classification}
                </span>
                <span className="font-mono text-xs text-zentrix-blue">
                  {activeProject.domain}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-zentrix-navy sm:text-3xl">
                {activeProject.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zentrix-slate/85 sm:text-base">
                {activeProject.description}
              </p>

              <div className="mt-7 space-y-5 border-t border-zentrix-navy/10 pt-6">
                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zentrix-navy">
                    {isEn ? "Problem solved" : "Problema resuelto"}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zentrix-slate/85">
                    {activeProject.problemSolved}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zentrix-blue">
                    {isEn ? "Implemented solution" : "Solución implementada"}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zentrix-slate/85">
                    {activeProject.solutionImplemented}
                  </p>
                </div>

                <div className="border border-zentrix-navy/10 bg-zentrix-light/65 p-5">
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zentrix-navy">
                    {isEn
                      ? "Verifiable architectural outcomes"
                      : "Resultados verificables de la arquitectura"}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.verifiableOutcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zentrix-slate"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-zentrix-gold"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
