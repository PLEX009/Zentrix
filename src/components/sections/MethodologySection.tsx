"use client";

import { useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import { getSiteData } from "@/src/data/i18n";
import { SectionHeader } from "@/src/components/ui/SectionHeader";

export function MethodologySection() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const { methodologySteps } = getSiteData(locale);
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = methodologySteps[activeIndex] ?? methodologySteps[0];
  const progressPercent =
    ((activeIndex + 1) / methodologySteps.length) * 100;

  return (
    <section
      id="metodologia"
      className="relative bg-zentrix-white py-24 text-zentrix-slate sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="05"
          eyebrow={isEn ? "Work Methodology" : "Metodología de Trabajo"}
          title={
            isEn
              ? "A disciplined process that reduces uncertainty and guarantees predictable deliveries."
              : "Un proceso disciplinado que reduce incertidumbre y garantiza entregas predecibles."
          }
          description={
            isEn
              ? "Seven connected phases aligning strategy, architecture, iterative engineering, and continuous evolution with full milestone transparency."
              : "Siete fases conectadas que alinean estrategia, arquitectura, ingeniería iterativa y evolución continua con transparencia total en cada hito."
          }
          theme="light"
          align="split"
        />

        {/* Animated overall timeline progress bar */}
        <div className="mt-12 lg:mt-16">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-zentrix-slate/60">
            <span>
              {isEn ? "Active phase:" : "Fase activa:"}{" "}
              <strong className="text-zentrix-navy">{currentStep.index} / 07</strong>
            </span>
            <span className="text-zentrix-blue">{currentStep.focus}</span>
          </div>
          <div className="mt-3 h-[2px] w-full bg-zentrix-navy/10">
            <div
              className="h-full bg-gradient-to-r from-zentrix-navy via-zentrix-electric to-zentrix-gold transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Interactive Split Timeline */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Interactive vertical timeline list */}
          <ol className="relative space-y-2 lg:col-span-6" aria-label="Etapas de la metodología">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 bottom-4 left-[19px] w-px bg-zentrix-navy/15"
            />

            {methodologySteps.map((step, idx) => {
              const isCurrent = idx === activeIndex;
              const isCompleted = idx < activeIndex;

              return (
                <li key={step.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`group flex w-full items-start gap-5 border px-4 py-4 text-left transition-all duration-300 sm:px-5 ${
                      isCurrent
                        ? "border-zentrix-navy bg-zentrix-navy text-white shadow-[0_14px_34px_rgba(16,43,70,0.14)]"
                        : "border-transparent bg-transparent hover:border-zentrix-navy/12 hover:bg-zentrix-light/65"
                    }`}
                  >
                    {/* Node indicator */}
                    <span
                      aria-hidden="true"
                      className={`relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-[10px] transition-colors ${
                        isCurrent
                          ? "border-zentrix-gold bg-zentrix-gold font-bold text-zentrix-navy"
                          : isCompleted
                            ? "border-zentrix-blue bg-zentrix-blue text-white"
                            : "border-zentrix-navy/25 bg-white text-zentrix-navy/70"
                      }`}
                    >
                      {step.index}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-display text-base font-semibold sm:text-lg ${
                            isCurrent ? "text-white" : "text-zentrix-navy"
                          }`}
                        >
                          {step.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`font-mono text-xs transition-transform duration-300 ${
                            isCurrent
                              ? "translate-x-0 text-zentrix-gold"
                              : "-translate-x-1 text-zentrix-navy/35 group-hover:translate-x-0 group-hover:text-zentrix-blue"
                          }`}
                        >
                          →
                        </span>
                      </div>

                      <p
                        className={`mt-1 font-mono text-[11px] ${
                          isCurrent ? "text-white/65" : "text-zentrix-slate/65"
                        }`}
                      >
                        {step.focus}
                      </p>

                      {/* Inline mobile expansion so mobile users don't have to scroll down */}
                      {isCurrent ? (
                        <div className="mt-4 border-t border-white/15 pt-4 lg:hidden">
                          <p className="text-sm leading-relaxed text-white/85">
                            {step.summary}
                          </p>
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {step.outputs.map((out) => (
                              <li
                                key={out}
                                className="border border-zentrix-gold/45 bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] text-zentrix-gold"
                              >
                                {out}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Desktop sticky step detail specification card */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-28 border border-zentrix-navy/15 bg-zentrix-light/70 p-10">
              <div className="flex items-center justify-between border-b border-zentrix-navy/12 pb-5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-3xl font-semibold text-zentrix-navy">
                    {currentStep.index}
                  </span>
                  <span className="h-6 w-px bg-zentrix-gold" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zentrix-blue">
                    {currentStep.focus}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-slate/55">
                  {isEn ? "ZENTRIX PROCESS" : "PROCESO ZENTRIX"}
                </span>
              </div>

              <h3 className="mt-7 font-display text-3xl font-semibold tracking-[-0.02em] text-zentrix-navy">
                {currentStep.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-zentrix-slate/85">
                {currentStep.summary}
              </p>

              <div className="mt-8 border-t border-zentrix-navy/12 pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zentrix-navy/60">
                  {isEn ? "Phase deliverables" : "Entregables de esta fase"}
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {currentStep.outputs.map((output) => (
                    <li
                      key={output}
                      className="border border-zentrix-navy/12 bg-white p-3.5 text-xs font-medium text-zentrix-navy"
                    >
                      <span
                        className="mb-2 block h-1 w-5 bg-zentrix-gold"
                        aria-hidden="true"
                      />
                      {output}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Previous / Next stage controls */}
              <div className="mt-9 flex items-center justify-between border-t border-zentrix-navy/12 pt-6">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-2 border border-zentrix-navy/20 bg-white px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-zentrix-navy transition-colors hover:border-zentrix-navy disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <span aria-hidden="true">←</span>
                  <span>{isEn ? "Previous" : "Anterior"}</span>
                </button>

                <button
                  type="button"
                  disabled={activeIndex === methodologySteps.length - 1}
                  onClick={() =>
                    setActiveIndex((prev) =>
                      Math.min(methodologySteps.length - 1, prev + 1)
                    )
                  }
                  className="inline-flex items-center gap-2 border border-zentrix-navy bg-zentrix-navy px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-white transition-colors hover:border-zentrix-blue hover:bg-zentrix-blue disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <span>{isEn ? "Next" : "Siguiente"}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
