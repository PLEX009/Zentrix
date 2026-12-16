"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useLanguage } from "@/src/context/LanguageContext";
import { getOctopusData, getSiteData } from "@/src/data/i18n";
import type { TentacleId } from "@/src/types/octopus";
import { useReducedMotion } from "@/src/hooks/useReducedMotion";
import { OctopusAtomVisual } from "@/src/components/octopus/OctopusAtomVisual";
import { OctopusDetailPanel } from "@/src/components/octopus/OctopusDetailPanel";

export function HeroSection() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const { brand } = getSiteData(locale);
  const { map: tentacleMap } = getOctopusData(locale);
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [selectedTentacleId, setSelectedTentacleId] = useState<TentacleId | null>(null);
  const [hoveredTentacleId, setHoveredTentacleId] = useState<TentacleId | null>(null);

  const selectedTentacle = selectedTentacleId
    ? tentacleMap.get(selectedTentacleId) ?? null
    : null;
  const previewTentacle = hoveredTentacleId
    ? tentacleMap.get(hoveredTentacleId) ?? null
    : selectedTentacle;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!selectedTentacleId) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedTentacleId(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedTentacleId]);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-zentrix-navy text-white"
    >
      {/* Architectural grid + subtle directional luminance */}
      <div className="zentrix-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_75%_45%,rgba(23,105,170,0.28),transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-zentrix-navy-deep/75 to-transparent"
        aria-hidden="true"
      />

      {/* Main asymmetric composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pt-28 pb-12 sm:px-8 lg:px-10 lg:pt-32">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Column (Exact preserved Hero composition) */}
          <div className="lg:col-span-6">
            <div
              data-hero-reveal
              className="mb-7 inline-flex items-center gap-3 border border-white/12 bg-white/[0.03] px-4 py-2"
            >
              <span className="h-1.5 w-1.5 rotate-45 bg-zentrix-gold" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-white/85">
                {brand.tagline}
              </span>
            </div>

            <h1
              data-hero-reveal
              className="font-display text-[2.2rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem]"
            >
              {brand.heroTitle}
            </h1>

            <p
              data-hero-reveal
              className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg lg:mt-7 lg:text-[1.1rem]"
            >
              {brand.heroSubtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              data-hero-reveal
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center lg:mt-10"
            >
              <a
                href="#servicios"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden bg-zentrix-electric px-7 py-4 text-sm font-semibold tracking-[0.02em] text-white transition-all duration-300 hover:bg-zentrix-blue sm:w-auto"
              >
                <span>{isEn ? "Explore solutions" : "Explorar soluciones"}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path
                    d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>
              </a>

              <a
                href="#contactanos"
                className="group inline-flex items-center justify-center gap-3 border border-white/25 bg-white/[0.03] px-7 py-4 text-sm font-semibold tracking-[0.02em] text-white transition-all duration-300 hover:border-zentrix-gold hover:bg-white/[0.07] sm:w-auto"
              >
                <span>
                  {isEn ? "Let's talk about your project" : "Hablemos de tu proyecto"}
                </span>
                <span
                  className="h-1.5 w-1.5 rotate-45 bg-zentrix-gold transition-transform duration-300 group-hover:scale-125"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Precision Engineering Pillars Strip */}
            <div
              data-hero-reveal
              className="mt-10 grid grid-cols-1 gap-4 border-t border-white/12 pt-7 sm:grid-cols-3 lg:mt-14"
            >
              {(isEn
                ? [
                    {
                      code: "01",
                      label: "Scalable Architecture",
                      detail: "Modular systems engineered to grow without friction",
                    },
                    {
                      code: "02",
                      label: "Custom Software",
                      detail: "Platforms built around your real business operations",
                    },
                    {
                      code: "03",
                      label: "Security & Rigor",
                      detail: "Auditable code, strict typing, and safe deployments",
                    },
                  ]
                : [
                    {
                      code: "01",
                      label: "Arquitectura Escalable",
                      detail: "Sistemas modulares diseñados para crecer sin fricción",
                    },
                    {
                      code: "02",
                      label: "Software a Medida",
                      detail: "Plataformas construidas en torno a tu operación real",
                    },
                    {
                      code: "03",
                      label: "Seguridad & Rigor",
                      detail: "Código auditable, tipado estricto y despliegues seguros",
                    },
                  ]
              ).map((item) => (
                <div key={item.code} className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-zentrix-gold">
                      {item.code}
                    </span>
                    <span className="text-xs font-semibold tracking-[0.03em] text-white">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-white/55">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Atom-Octopus Core Stage (Replaces previous 3D animation) */}
          <div className="lg:col-span-6">
            <div className="relative border border-white/[0.1] bg-zentrix-navy-deep/55 p-3 sm:p-5">
              {/* Precision blueprint corner brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t border-l border-zentrix-gold"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t border-r border-zentrix-gold"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b border-l border-zentrix-gold"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b border-r border-zentrix-gold"
              />

              {/* Top stage header */}
              <div className="mb-1 flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/65 uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-zentrix-gold" />
                  <span>CORE ARCHITECTURE // OCTOPUS</span>
                </div>

                <Link
                  href="/core-architecture"
                  className="font-mono text-[10px] tracking-[0.16em] text-zentrix-electric uppercase transition-colors hover:text-zentrix-gold"
                >
                  {isEn ? "Expanded view ↗" : "Vista expandida ↗"}
                </Link>
              </div>

              {/* Interactive Faceted Atom-Octopus Visual */}
              <OctopusAtomVisual
                selectedId={selectedTentacleId}
                onSelect={(id) => setSelectedTentacleId(id)}
                onHoverChange={(id) => setHoveredTentacleId(id)}
                onResetCore={() => setSelectedTentacleId("z-overview")}
                compact
              />

              {/* Live Interactive Status Bar */}
              <div className="mt-1 flex flex-col gap-2 border-t border-white/10 pt-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center font-mono text-[10px] font-bold text-zentrix-navy-deep"
                    style={{
                      backgroundColor: previewTentacle
                        ? previewTentacle.accentColor
                        : "#C6A45C",
                    }}
                  >
                    {previewTentacle ? previewTentacle.badgeCode : "Z"}
                  </span>
                  <p className="truncate font-mono text-[10px] tracking-[0.14em] text-white/80 uppercase">
                    {previewTentacle
                      ? `${previewTentacle.name} — ${isEn ? "click to explore" : "clic para explorar"}`
                      : isEn
                        ? "Click the Z or any tentacle to explore"
                        : "Haz clic en la Z o en cualquier tentáculo para explorar"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedTentacleId(previewTentacle?.id ?? "z-overview")
                  }
                  className="shrink-0 self-start border border-zentrix-gold/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-gold transition-colors hover:bg-zentrix-gold hover:text-zentrix-navy sm:self-auto"
                >
                  {isEn ? "Explore" : "Explorar"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Architectural Scroll Indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/10 px-5 py-4 sm:px-8 lg:px-10">
        <a
          href="#filosofia"
          className="group inline-flex items-center gap-3.5 text-white/70 transition-colors hover:text-white"
        >
          <span
            className="relative block h-8 w-[1.5px] overflow-hidden bg-white/20"
            aria-hidden="true"
          >
            <span className="animate-scroll-cue absolute top-0 left-0 h-3.5 w-full bg-zentrix-gold" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
            {isEn ? "Explore architecture" : "Explorar arquitectura"}
          </span>
        </a>

        <div className="hidden items-center gap-6 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 sm:flex">
          <span>{isEn ? "ENTERPRISE SYSTEMS" : "SISTEMAS EMPRESARIALES"}</span>
          <span className="h-1 w-1 rounded-full bg-zentrix-gold/70" aria-hidden="true" />
          <span>{isEn ? "SOFTWARE ENGINEERING" : "INGENIERÍA DE SOFTWARE"}</span>
          <span className="h-1 w-1 rounded-full bg-zentrix-gold/70" aria-hidden="true" />
          <span>CLOUD & APIS</span>
        </div>
      </div>

      {/* Interactive Tentacle Exploration Slide-Over Drawer */}
      {selectedTentacle ? (
        <div
          className="fixed inset-0 z-[70] flex justify-end bg-zentrix-navy-deep/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Exploración de ${selectedTentacle.name}`}
          onClick={() => setSelectedTentacleId(null)}
        >
          <div
            className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/15 bg-zentrix-navy-deep shadow-[0_0_80px_rgba(0,0,0,0.65)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Minimal top bar: exit only */}
            <div className="flex items-center justify-end px-4 pt-4 sm:px-6 sm:pt-5">
              <button
                type="button"
                onClick={() => setSelectedTentacleId(null)}
                aria-label="Cerrar panel y volver al pulpo"
                className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/80 transition-colors hover:border-zentrix-gold hover:text-zentrix-gold"
              >
                <span>{isEn ? "Exit" : "Salir"}</span>
                <span className="text-white/40">(ESC)</span>
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="p-4 sm:p-6">
              <OctopusDetailPanel
                key={selectedTentacle.id}
                tentacle={selectedTentacle}
                onSelectTentacle={(id) => setSelectedTentacleId(id)}
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
