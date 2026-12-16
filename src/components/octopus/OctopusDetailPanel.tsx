"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/src/context/LanguageContext";
import { getOctopusData } from "@/src/data/i18n";
import type {
  DetailTabId,
  OctopusTentacle,
  TentacleId,
} from "@/src/types/octopus";
import { OctopusDiagram } from "@/src/components/octopus/OctopusDiagrams";

interface OctopusDetailPanelProps {
  tentacle: OctopusTentacle;
  onSelectTentacle: (id: TentacleId) => void;
  onClose?: () => void;
}

export function OctopusDetailPanel({
  tentacle,
  onSelectTentacle,
  onClose,
}: OctopusDetailPanelProps) {
  const { locale } = useLanguage();
  const { map: tentacleMap } = getOctopusData(locale);
  const [activeTab, setActiveTab] = useState<DetailTabId>("vision");
  const isEn = locale === "en";

  const tabs: readonly { id: DetailTabId; label: string }[] = isEn
    ? [
        { id: "vision", label: "Vision & Pillars" },
        { id: "diagram", label: "Diagram & Flow" },
        { id: "components", label: "Capabilities & Links" },
        { id: "resources", label: "Docs & Cases" },
      ]
    : [
        { id: "vision", label: "Visión & Pilares" },
        { id: "diagram", label: "Diagrama & Flujo" },
        { id: "components", label: "Capacidades & Conexiones" },
        { id: "resources", label: "Documentación & Casos" },
      ];

  return (
    <aside
      aria-label={`Panel de detalle: ${tentacle.name}`}
      className="relative flex flex-col border border-white/15 bg-zentrix-navy-deep/95 text-white shadow-[0_28px_70px_rgba(4,12,24,0.55)]"
    >
      {/* Distinctive dimension accent top hairline */}
      <span
        aria-hidden="true"
        className="block h-[3px] w-full"
        style={{ backgroundColor: tentacle.accentColor }}
      />

      {/* Panel Header */}
      <div className="border-b border-white/10 p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center font-mono text-sm font-bold text-zentrix-navy-deep"
              style={{ backgroundColor: tentacle.accentColor }}
            >
              {tentacle.badgeCode}
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/55">
                {tentacle.isZSpecial
                  ? isEn
                    ? "SPECIAL TENTACLE // IDENTITY"
                    : "TENTÁCULO ESPECIAL // IDENTIDAD"
                  : `${isEn ? "DIMENSION" : "DIMENSIÓN"} ${tentacle.index} // CORE ARCHITECTURE`}
              </p>
              <h3 className="mt-0.5 font-display text-xl font-semibold text-white sm:text-2xl">
                {tentacle.name}
              </h3>
            </div>
          </div>

          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex shrink-0 items-center gap-1.5 border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75 transition-colors hover:border-zentrix-gold hover:text-zentrix-gold"
            >
              <span>{isEn ? "Overview" : "Panorámica"}</span>
              <span aria-hidden="true">×</span>
            </button>
          ) : null}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-white/75">
          {tentacle.tagline}
        </p>

        {/* Sub-navigation Tabs */}
        <div
          className="mt-5 flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Subcategorías de la dimensión seleccionada"
        >
          {tabs.map((tab) => {
            const isCurrent = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => setActiveTab(tab.id)}
                className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  isCurrent
                    ? "border-zentrix-gold bg-zentrix-gold/15 text-zentrix-gold"
                    : "border-white/12 bg-white/[0.02] text-white/60 hover:border-white/30 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel Body */}
      <div className="flex-1 p-6 sm:p-7">
        {activeTab === "vision" ? (
          <div className="space-y-6">
            <p className="text-sm leading-relaxed text-white/85">
              {tentacle.description}
            </p>

            {/* Core Synergy Callout */}
            <div className="border-l-2 border-zentrix-gold bg-white/[0.03] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-gold">
                {isEn
                  ? "Connection to Central Core"
                  : "Conexión con el Núcleo Central"}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                {tentacle.coreConnectionSummary}
              </p>
            </div>

            {/* Structured Sub-cards */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {tentacle.pillars.map((pillar) => (
                <article
                  key={pillar.code}
                  className="border border-white/10 bg-zentrix-navy/55 p-4 transition-colors hover:border-white/25"
                >
                  <span className="font-mono text-[10px] tracking-[0.18em] text-zentrix-gold">
                    {pillar.code}
                  </span>
                  <h4 className="mt-1.5 font-display text-sm font-semibold text-white">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-white/70">
                    {pillar.summary}
                  </p>
                  {pillar.tags && pillar.tags.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-white/12 bg-black/25 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "diagram" ? (
          <div className="space-y-6">
            <OctopusDiagram
              diagramKey={tentacle.diagramKey}
              accentColor={tentacle.accentColor}
              caption={tentacle.diagramCaption}
            />

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                {isEn ? "Dimension Workflow" : "Flujo Operativo de la Dimensión"}
              </p>
              <ol className="mt-3 space-y-2.5">
                {tentacle.processFlow.map((item) => (
                  <li
                    key={item.step}
                    className="flex items-start gap-3.5 border border-white/10 bg-zentrix-navy/45 p-3.5"
                  >
                    <span
                      className="mt-0.5 shrink-0 font-mono text-xs font-semibold"
                      style={{ color: tentacle.accentColor }}
                    >
                      {item.step}
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-white/70">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ) : null}

        {activeTab === "components" ? (
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                {isEn ? "Key Capabilities & Components" : "Capacidades y Componentes Clave"}
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {tentacle.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 border border-white/10 bg-zentrix-navy/50 p-3.5 text-xs leading-relaxed text-white/85"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45"
                      style={{ backgroundColor: tentacle.accentColor }}
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-gold">
                {isEn
                  ? "Integrations with Other Dimensions (click to navigate)"
                  : "Integraciones con Otras Dimensiones (clic para navegar)"}
              </p>
              <div className="mt-3 space-y-2.5">
                {tentacle.relations.map((rel) => {
                  const target = tentacleMap.get(rel.targetId);
                  if (!target) return null;
                  return (
                    <button
                      key={rel.targetId}
                      type="button"
                      onClick={() => {
                        onSelectTentacle(target.id);
                        setActiveTab("vision");
                      }}
                      className="group flex w-full items-start justify-between gap-4 border border-white/12 bg-white/[0.02] p-3.5 text-left transition-all hover:border-zentrix-gold/70 hover:bg-zentrix-navy/70"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className="inline-flex h-5 w-5 items-center justify-center font-mono text-[10px] font-bold text-zentrix-navy-deep"
                            style={{ backgroundColor: target.accentColor }}
                          >
                            {target.badgeCode}
                          </span>
                          <span className="font-display text-sm font-semibold text-white group-hover:text-zentrix-gold">
                            {target.name}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                          {rel.reason}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="mt-1 font-mono text-xs text-white/45 transition-transform group-hover:translate-x-1 group-hover:text-zentrix-gold"
                      >
                        →
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}

        {activeTab === "resources" ? (
          <div className="space-y-4">
            <p className="text-xs leading-relaxed text-white/65">
              {isEn
                ? "Transparent inventory of live visual diagrams, technical specifications, and configurable slots for official ZENTRIX media."
                : "Inventario transparente de recursos visuales, especificaciones técnicas y espacios configurables para material oficial de ZENTRIX."}
            </p>

            {tentacle.resources.map((res) => (
              <div
                key={res.title}
                className="border border-white/12 bg-zentrix-navy/50 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zentrix-electric">
                    {res.kind.replace("-", " ")}
                  </span>
                  <span
                    className={`border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
                      res.status === "Disponible"
                        ? "border-zentrix-electric/60 text-zentrix-electric"
                        : res.status === "Demostración conceptual"
                          ? "border-zentrix-gold/60 text-zentrix-gold"
                          : "border-white/25 text-white/65"
                    }`}
                  >
                    {res.status}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-sm font-semibold text-white">
                  {res.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  {res.description}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {/* Panel Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#071524] px-6 py-4">
        {tentacle.targetSectionAnchor ? (
          <Link
            href={`/${tentacle.targetSectionAnchor}`}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zentrix-electric transition-colors hover:text-white"
          >
            <span>{isEn ? "Explore full section" : "Profundizar en sección"}</span>
            <span aria-hidden="true">↓</span>
          </Link>
        ) : (
          <span />
        )}

        <Link
          href="/#contactanos"
          className="inline-flex items-center gap-2 border border-zentrix-gold/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zentrix-gold transition-colors hover:bg-zentrix-gold hover:text-zentrix-navy"
        >
          <span>{isEn ? "Connect with US" : "Conversar sobre esta dimensión"}</span>
        </Link>
      </div>
    </aside>
  );
}
