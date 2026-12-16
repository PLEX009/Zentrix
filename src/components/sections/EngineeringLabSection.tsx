"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/src/context/LanguageContext";
import { getSiteData } from "@/src/data/i18n";
import type { EngineStage } from "@/src/types/zentrix";
import { useReducedMotion } from "@/src/hooks/useReducedMotion";
import { SectionHeader } from "@/src/components/ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

interface EngineVisualProps {
  stages: readonly EngineStage[];
  activeIndex: number;
  reducedMotion: boolean;
  isEn: boolean;
}

function EngineSchematic({
  stages,
  activeIndex,
  reducedMotion,
  isEn,
}: EngineVisualProps) {
  const stage = stages[activeIndex] ?? stages[0];
  const progressPct = ((activeIndex + 1) / stages.length) * 100;

  return (
    <div className="relative border border-white/14 bg-zentrix-navy-deep p-5 sm:p-7">
      {/* Top telemetry strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rotate-45 bg-zentrix-gold" aria-hidden="true" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white">
            ZENTRIX ENGINE // {stage.code}
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.18em] text-zentrix-electric uppercase">
          {Math.round(progressPct)}% PIPELINE
        </span>
      </div>

      {/* Main Engine Architecture SVG */}
      <div className="relative my-5 overflow-hidden border border-white/10 bg-[#071524] p-3 sm:p-4">
        <svg
          viewBox="0 0 960 360"
          className="h-auto w-full"
          role="img"
          aria-label={`Visualización del motor ZENTRIX en etapa ${stage.title}: ${stage.subtitle}`}
        >
          <defs>
            <linearGradient id="engine-line-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1769AA" />
              <stop offset="65%" stopColor="#318CE7" />
              <stop offset="100%" stopColor="#C6A45C" />
            </linearGradient>
          </defs>

          {/* Subtle architectural blueprint grid */}
          {[60, 120, 180, 240, 300].map((y) => (
            <line
              key={`h-${y}`}
              x1="20"
              y1={y}
              x2="940"
              y2={y}
              stroke="#FFFFFF"
              strokeOpacity="0.05"
            />
          ))}
          {[140, 310, 480, 650, 820].map((x) => (
            <line
              key={`v-${x}`}
              x1={x}
              y1="24"
              x2={x}
              y2="336"
              stroke="#FFFFFF"
              strokeOpacity="0.05"
              strokeDasharray="3 5"
            />
          ))}

          {/* Base inactive bus track */}
          <path
            d="M 92 180 L 258 180 L 424 180 L 590 180 L 756 180 L 892 180"
            stroke="#FFFFFF"
            strokeOpacity="0.14"
            strokeWidth="2"
            fill="none"
          />

          {/* Secondary architectural upper/lower parallel buses */}
          <path
            d="M 258 180 C 310 180, 320 96, 424 96 C 520 96, 535 180, 590 180"
            stroke={activeIndex >= 1 ? "#318CE7" : "#FFFFFF"}
            strokeOpacity={activeIndex >= 1 ? 0.55 : 0.08}
            strokeWidth="1.4"
            fill="none"
          />
          <path
            d="M 258 180 C 310 180, 320 264, 424 264 C 520 264, 535 180, 590 180"
            stroke={activeIndex >= 2 ? "#318CE7" : "#FFFFFF"}
            strokeOpacity={activeIndex >= 2 ? 0.55 : 0.08}
            strokeWidth="1.4"
            fill="none"
          />

          {/* Active progressive illuminated data spine */}
          <line
            x1="92"
            y1="180"
            x2={92 + (activeIndex + 1) * 160}
            y2="180"
            stroke="url(#engine-line-grad)"
            strokeWidth="3"
            className="transition-all duration-500"
          />

          {/* Animated data signal overlay */}
          {!reducedMotion ? (
            <line
              x1="92"
              y1="180"
              x2={92 + (activeIndex + 1) * 160}
              y2="180"
              stroke="#C6A45C"
              strokeWidth="2"
              className="animate-dash-flow"
            />
          ) : null}

          {/* Input Idea Node */}
          <g transform="translate(58, 180)">
            <circle r="24" fill="#102B46" stroke="#318CE7" strokeWidth="1.5" />
            <circle r="8" fill="#C6A45C" />
            <text
              y="44"
              textAnchor="middle"
              fill="#FFFFFF"
              fillOpacity="0.6"
              fontSize="10"
              fontFamily="monospace"
            >
              IDEA
            </text>
          </g>

          {/* 5 Engine Modules */}
          {[
            { x: 215, code: "01", label: "DISCOVERY", sub: "DOMINIO" },
            { x: 375, code: "02", label: "ARCHITECTURE", sub: "BLUEPRINT" },
            { x: 535, code: "03", label: "ENGINEERING", sub: "BUILD MESH" },
            { x: 695, code: "04", label: "VALIDATION", sub: "QA SHIELD" },
            { x: 855, code: "05", label: "DEPLOYMENT", sub: "EVOLUCIÓN" },
          ].map((mod, idx) => {
            const isCompleted = idx < activeIndex;
            const isCurrent = idx === activeIndex;
            const isActive = idx <= activeIndex;

            return (
              <g key={mod.code} transform={`translate(${mod.x}, 180)`}>
                {/* Outer focus halo for current stage */}
                {isCurrent ? (
                  <rect
                    x="-54"
                    y="-54"
                    width="108"
                    height="108"
                    fill="none"
                    stroke="#C6A45C"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                    strokeDasharray="6 4"
                  />
                ) : null}

                {/* Core hexagonal/architectural module container */}
                <rect
                  x="-44"
                  y="-44"
                  width="88"
                  height="88"
                  fill={
                    isCurrent
                      ? "#1769AA"
                      : isCompleted
                        ? "#133556"
                        : "#0B1E32"
                  }
                  stroke={
                    isCurrent
                      ? "#C6A45C"
                      : isCompleted
                        ? "#318CE7"
                        : "rgba(255,255,255,0.18)"
                  }
                  strokeWidth={isCurrent ? 1.8 : 1.2}
                />

                {/* Stage-specific internal micro-geometry */}
                {idx === 0 ? (
                  <g opacity={isActive ? 1 : 0.35}>
                    <circle cx="0" cy="-4" r="14" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
                    <circle cx="0" cy="-4" r="4" fill="#C6A45C" />
                  </g>
                ) : null}
                {idx === 1 ? (
                  <g opacity={isActive ? 1 : 0.35}>
                    <rect x="-15" y="-18" width="30" height="28" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
                    <line x1="-15" y1="-4" x2="15" y2="-4" stroke="#C6A45C" strokeWidth="1.2" />
                    <line x1="0" y1="-18" x2="0" y2="10" stroke="#318CE7" strokeWidth="1.2" />
                  </g>
                ) : null}
                {idx === 2 ? (
                  <g opacity={isActive ? 1 : 0.35}>
                    <polygon points="0,-20 18,-10 18,6 0,16 -18,6 -18,-10" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
                    <rect x="-4" y="-6" width="8" height="8" transform="rotate(45 0 -2)" fill="#C6A45C" />
                  </g>
                ) : null}
                {idx === 3 ? (
                  <g opacity={isActive ? 1 : 0.35}>
                    <path d="M0 -20 L16 -12 V2 C16 11 8 17 0 20 C-8 17 -16 11 -16 2 V-12 Z" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
                    <path d="M-6 -1 L-1 4 L8 -6" stroke="#C6A45C" strokeWidth="1.8" fill="none" />
                  </g>
                ) : null}
                {idx === 4 ? (
                  <g opacity={isActive ? 1 : 0.35}>
                    <circle cx="0" cy="-2" r="16" stroke="#318CE7" strokeWidth="1.2" strokeDasharray="4 3" fill="none" />
                    <circle cx="0" cy="-2" r="7" fill="#C6A45C" />
                  </g>
                ) : null}

                {/* Module Index */}
                <text
                  x="-34"
                  y="-28"
                  fill={isCurrent ? "#C6A45C" : "#FFFFFF"}
                  fillOpacity={isActive ? 0.95 : 0.45}
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {mod.code}
                </text>

                {/* Labels */}
                <text
                  y="68"
                  textAnchor="middle"
                  fill={isCurrent ? "#FFFFFF" : "rgba(255,255,255,0.68)"}
                  fontSize="11"
                  fontWeight={isCurrent ? "700" : "500"}
                  fontFamily="var(--font-space-grotesk), sans-serif"
                  letterSpacing="0.8"
                >
                  {mod.label}
                </text>
                <text
                  y="85"
                  textAnchor="middle"
                  fill={isCurrent ? "#C6A45C" : "rgba(255,255,255,0.38)"}
                  fontSize="9"
                  fontFamily="monospace"
                  letterSpacing="1.1"
                >
                  {mod.sub}
                </text>
              </g>
            );
          })}

          {/* Upper & Lower Architectural Sub-nodes */}
          <g opacity={activeIndex >= 1 ? 1 : 0.3}>
            <rect x="378" y="80" width="92" height="30" fill="#102B46" stroke="#318CE7" strokeWidth="1" />
            <text x="424" y="99" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">
              DATA SCHEMA
            </text>
          </g>
          <g opacity={activeIndex >= 2 ? 1 : 0.3}>
            <rect x="378" y="249" width="92" height="30" fill="#102B46" stroke="#C6A45C" strokeWidth="1" />
            <text x="424" y="268" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">
              API & SECURITY
            </text>
          </g>
        </svg>
      </div>

      {/* Live Stage Specification Readout */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
        <div className="sm:col-span-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-gold">
            {stage.telemetryLabel}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-white">
            {stage.title} —{" "}
            <span className="text-white/75 font-normal">{stage.subtitle}</span>
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-white/75">
            {stage.description}
          </p>
        </div>

        <div className="border-t border-white/10 pt-4 sm:col-span-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
            {isEn ? "Key artifacts" : "Artefactos clave"}
          </p>
          <ul className="mt-3 space-y-2">
            {stage.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-white/85"
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-zentrix-gold"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Progress rail */}
      <div className="mt-6 h-[2px] w-full bg-white/10" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-zentrix-blue via-zentrix-electric to-zentrix-gold transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </div>
  );
}

export function EngineeringLabSection() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const { engineStages } = getSiteData(locale);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-engine-stage]",
        section
      );

      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="engineering-lab"
      ref={sectionRef}
      className="relative bg-zentrix-navy-deep py-24 text-white sm:py-28 lg:py-36"
    >
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zentrix-gold/60 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="04"
          eyebrow="Engineering Lab"
          title="Inside the ZENTRIX Engine"
          description={
            isEn
              ? "How we transform a complex business need into a technology product engineered to operate, scale, and evolve under full control."
              : "Así es como transformamos una necesidad de negocio compleja en un producto tecnológico listo para operar, escalar y evolucionar con control absoluto."
          }
          theme="dark"
          align="split"
        />

        {/* MOBILE & TABLET: Interactive Tabbed Engine Experience */}
        <div className="mt-10 lg:hidden">
          <div
            className="mb-5 grid grid-cols-5 gap-1.5"
            role="tablist"
            aria-label="Etapas del ZENTRIX Engine"
          >
            {engineStages.map((stage, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex flex-col items-center border px-2 py-2.5 text-center transition-colors ${
                    isCurrent
                      ? "border-zentrix-gold bg-zentrix-navy text-white"
                      : "border-white/12 bg-white/[0.02] text-white/55"
                  }`}
                >
                  <span className="font-mono text-[10px] text-zentrix-gold">
                    {stage.index}
                  </span>
                  <span className="mt-1 truncate text-[10px] font-medium">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          <EngineSchematic
            stages={engineStages}
            activeIndex={activeIndex}
            reducedMotion={reducedMotion}
            isEn={isEn}
          />
        </div>

        {/* DESKTOP: Scroll-Synchronized Narrative + Sticky Engine Visualizer */}
        <div className="mt-16 hidden lg:grid lg:grid-cols-12 lg:gap-10">
          {/* Left scroll-triggered stage sequence */}
          <div className="space-y-6 lg:col-span-5">
            {engineStages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx < activeIndex;

              return (
                <article
                  key={stage.id}
                  data-engine-stage
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer border p-7 transition-all duration-400 ${
                    isActive
                      ? "border-zentrix-gold bg-zentrix-navy shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
                      : isPassed
                        ? "border-zentrix-electric/30 bg-zentrix-navy/45 opacity-80 hover:opacity-100"
                        : "border-white/10 bg-white/[0.02] opacity-55 hover:opacity-85"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.2em] text-zentrix-gold">
                      {stage.index} {"//"} {stage.title.toUpperCase()}
                    </span>
                    <span
                      className={`h-2 w-2 rotate-45 border transition-colors ${
                        isActive
                          ? "border-zentrix-gold bg-zentrix-gold"
                          : isPassed
                            ? "border-zentrix-electric bg-zentrix-electric"
                            : "border-white/30"
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    {stage.subtitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {stage.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Right sticky visualizer */}
          <div className="lg:col-span-7">
            <div className="sticky top-28">
              <EngineSchematic
                stages={engineStages}
                activeIndex={activeIndex}
                reducedMotion={reducedMotion}
                isEn={isEn}
              />

              {/* Quick manual stage selector below schematic */}
              <div className="mt-4 flex items-center justify-between border border-white/10 bg-zentrix-navy/40 px-4 py-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                  {isEn
                    ? "Scroll or select a stage"
                    : "Desplázate o selecciona una fase"}
                </span>
                <div className="flex items-center gap-2">
                  {engineStages.map((stage, idx) => (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Ver fase ${stage.index}: ${stage.title}`}
                      className={`h-2 transition-all duration-300 ${
                        idx === activeIndex
                          ? "w-8 bg-zentrix-gold"
                          : idx < activeIndex
                            ? "w-4 bg-zentrix-electric/70"
                            : "w-3 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
