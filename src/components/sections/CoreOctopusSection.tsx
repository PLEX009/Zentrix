"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/src/context/LanguageContext";
import { getOctopusData } from "@/src/data/i18n";
import type { TentacleId } from "@/src/types/octopus";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { OctopusAtomVisual } from "@/src/components/octopus/OctopusAtomVisual";
import { OctopusDetailPanel } from "@/src/components/octopus/OctopusDetailPanel";

interface CoreOctopusSectionProps {
  standalone?: boolean;
}

export function CoreOctopusSection({ standalone = false }: CoreOctopusSectionProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const { meta, tentacles, map: tentacleMap } = getOctopusData(locale);
  const [selectedId, setSelectedId] = useState<TentacleId | null>("z-overview");

  const selectedTentacle = selectedId ? tentacleMap.get(selectedId) ?? null : null;

  return (
    <section
      id="core-architecture"
      className={`relative overflow-hidden bg-zentrix-navy-deep text-white ${
        standalone ? "min-h-screen pt-28 pb-20 sm:pt-32" : "py-24 sm:py-28 lg:py-36"
      }`}
    >
      {/* Subtle architectural dark grid + top gold divider */}
      <div className="zentrix-grid-dark pointer-events-none absolute inset-0 opacity-85" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zentrix-gold/65 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="00"
            eyebrow={`${meta.concept} // ${isEn ? "Interactive Ecosystem" : "Ecosistema Interactivo"}`}
            title={meta.title}
            description={meta.subtitle}
            theme="dark"
          />

          <div className="flex flex-wrap items-center gap-3">
            {selectedId ? (
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="border border-white/20 bg-white/[0.03] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/80 transition-colors hover:border-zentrix-gold hover:text-zentrix-gold"
              >
                {isEn ? "Core overview" : "Vista panorámica del núcleo"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSelectedId("z-overview")}
                className="border border-zentrix-gold/75 bg-zentrix-gold/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-zentrix-gold transition-colors hover:bg-zentrix-gold hover:text-zentrix-navy"
              >
                {isEn ? "Explore from Z" : "Explorar desde la Z"}
              </button>
            )}

            {!standalone ? (
              <Link
                href="/core-architecture"
                className="inline-flex items-center gap-2 border border-zentrix-electric/60 bg-zentrix-electric/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-zentrix-electric"
              >
                <span>{isEn ? "Full screen" : "Pantalla completa"}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/80 transition-colors hover:border-zentrix-gold hover:text-zentrix-gold"
              >
                <span aria-hidden="true">←</span>
                <span>{isEn ? "Back to main site" : "Volver al sitio principal"}</span>
              </Link>
            )}
          </div>
        </div>

        {/* 8-Tentacle Quick Selector Dock */}
        <div
          className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8"
          role="tablist"
          aria-label="Selector rápido de los ocho tentáculos de ZENTRIX Core Architecture"
        >
          {tentacles.map((tentacle) => {
            const isSelected = selectedId === tentacle.id;
            return (
              <button
                key={tentacle.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(tentacle.id)}
                className={`group flex items-center gap-2.5 border px-3 py-2.5 text-left transition-all duration-200 ${
                  isSelected
                    ? "border-zentrix-gold bg-zentrix-navy text-white shadow-[0_10px_28px_rgba(0,0,0,0.35)]"
                    : "border-white/12 bg-white/[0.02] text-white/70 hover:border-white/30 hover:text-white"
                }`}
              >
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center font-mono text-[10px] font-bold text-zentrix-navy-deep"
                  style={{
                    backgroundColor: isSelected
                      ? tentacle.accentColor
                      : tentacle.isZSpecial
                        ? "#C6A45C"
                        : "rgba(255,255,255,0.16)",
                    color:
                      isSelected || tentacle.isZSpecial ? "#091B2D" : "#FFFFFF",
                  }}
                >
                  {tentacle.badgeCode}
                </span>
                <span className="truncate font-display text-xs font-medium">
                  {tentacle.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* MAIN INTERACTIVE STAGE: Atom-Octopus + Dynamic Exploration Panel */}
        <div
          className={`mt-8 grid grid-cols-1 items-start gap-8 transition-all duration-500 ${
            selectedTentacle ? "lg:grid-cols-12" : "lg:grid-cols-1"
          }`}
        >
          {/* Atom-Octopus Interactive Canvas */}
          <div
            className={
              selectedTentacle
                ? "border border-white/12 bg-[#071626]/85 p-3 sm:p-5 lg:sticky lg:top-24 lg:col-span-6"
                : "mx-auto w-full max-w-5xl border border-white/12 bg-[#071626]/85 p-4 sm:p-8"
            }
          >
            <div className="mb-2 flex items-center justify-between border-b border-white/10 px-2 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-zentrix-electric" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/65">
                  {selectedTentacle
                    ? `ACTIVO: ${selectedTentacle.badgeCode} · ${selectedTentacle.shortLabel}`
                    : "SELECCIONA UN TENTÁCULO PARA EXPLORAR"}
                </span>
              </div>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-zentrix-gold sm:inline">
                8 DIMENSIONES CONECTADAS
              </span>
            </div>

            <OctopusAtomVisual
              selectedId={selectedId}
              onSelect={(id) => setSelectedId(id)}
              onResetCore={() => setSelectedId(null)}
              compact={Boolean(selectedTentacle)}
            />

            {/* Core Principles Strip in Panorama Mode */}
            {!selectedTentacle ? (
              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 md:grid-cols-3">
                {meta.corePrinciples.map((principle, idx) => (
                  <div
                    key={principle}
                    className="border border-white/10 bg-zentrix-navy/45 p-4"
                  >
                    <span className="font-mono text-[10px] tracking-[0.2em] text-zentrix-gold">
                      {isEn ? "CORE" : "NÚCLEO"} 0{idx + 1}
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                      {principle}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-center font-mono text-[10px] tracking-[0.14em] text-white/45">
                {isEn
                  ? "Click any tentacle to switch dimensions or click the central core for overview."
                  : "Haz clic en cualquier tentáculo para cambiar de dimensión o en el núcleo central para vista panorámica."}
              </p>
            )}
          </div>

          {/* Interactive Detail Panel */}
          {selectedTentacle ? (
            <div className="lg:col-span-6">
              <OctopusDetailPanel
                key={selectedTentacle.id}
                tentacle={selectedTentacle}
                onSelectTentacle={(id) => setSelectedId(id)}
                onClose={() => setSelectedId(null)}
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
