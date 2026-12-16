"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import { getSiteData } from "@/src/data/i18n";
import { TECH_NODES } from "@/src/data/zentrix";
import type { TechCategoryId, TechNode } from "@/src/types/zentrix";
import { SectionHeader } from "@/src/components/ui/SectionHeader";

interface TechEdge {
  readonly id: string;
  readonly from: TechNode;
  readonly to: TechNode;
}

const NODE_MAP = new Map<string, TechNode>(
  TECH_NODES.map((node) => [node.id, node])
);

const UNIQUE_EDGES: readonly TechEdge[] = (() => {
  const seen = new Set<string>();
  const edges: TechEdge[] = [];

  for (const node of TECH_NODES) {
    for (const targetId of node.connectsTo) {
      const target = NODE_MAP.get(targetId);
      if (!target) continue;
      const pairKey = [node.id, target.id].sort().join("--");
      if (seen.has(pairKey)) continue;
      seen.add(pairKey);
      edges.push({ id: pairKey, from: node, to: target });
    }
  }
  return edges;
})();

function buildCurvePath(from: TechNode, to: TechNode): string {
  const dx = Math.abs(to.x - from.x);
  const controlOffset = Math.max(48, dx * 0.42);
  const cx1 = from.x < to.x ? from.x + controlOffset : from.x - controlOffset;
  const cx2 = from.x < to.x ? to.x - controlOffset : to.x + controlOffset;
  return `M ${from.x} ${from.y} C ${cx1} ${from.y}, ${cx2} ${to.y}, ${to.x} ${to.y}`;
}

export function TechEcosystemSection() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const { techCategories, techNodes } = getSiteData(locale);
  const [selectedCategory, setSelectedCategory] = useState<TechCategoryId | "all">("all");
  const [activeNodeId, setActiveNodeId] = useState<string>("nextjs");

  const localizedNodeMap = useMemo(
    () => new Map<string, TechNode>(techNodes.map((node) => [node.id, node])),
    [techNodes]
  );

  const activeNode = useMemo(
    () => localizedNodeMap.get(activeNodeId) ?? techNodes[0],
    [activeNodeId, localizedNodeMap, techNodes]
  );

  const connectedIds = useMemo(() => {
    const set = new Set<string>([activeNode.id, ...activeNode.connectsTo]);
    return set;
  }, [activeNode]);

  const activeCategoryMeta = useMemo(
    () => techCategories.find((c) => c.id === activeNode.category),
    [activeNode, techCategories]
  );

  const mobileCategory: TechCategoryId =
    selectedCategory === "all" ? activeNode.category : selectedCategory;

  return (
    <section
      id="capacidad-tecnica"
      className="relative overflow-hidden bg-zentrix-navy py-24 text-white sm:py-28 lg:py-36"
    >
      <div className="zentrix-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_55%,rgba(49,140,231,0.14),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="03"
          eyebrow={
            isEn
              ? "Experience & Technical Capability"
              : "Experiencia & Capacidad Técnica"
          }
          title={
            isEn
              ? "An interconnected technology ecosystem chosen by architectural criteria."
              : "Un ecosistema tecnológico interconectado, elegido por criterio arquitectónico."
          }
          description={
            isEn
              ? "We command modern frontend, backend, database, and cloud technologies, combining them coherently to fit each system's real requirements."
              : "Dominamos tecnologías modernas de frontend, backend, persistencia e infraestructura cloud, integrándolas de forma coherente según las exigencias reales de cada sistema."
          }
          theme="dark"
          align="split"
        />

        {/* Category filter bar */}
        <div
          className="mt-12 flex flex-wrap items-center gap-2 border-b border-white/12 pb-6"
          role="tablist"
          aria-label="Categorías del ecosistema tecnológico"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
              selectedCategory === "all"
                ? "border border-zentrix-gold bg-zentrix-gold/15 text-zentrix-gold"
                : "border border-white/15 text-white/65 hover:border-white/35 hover:text-white"
            }`}
          >
            {isEn ? "Full ecosystem" : "Ecosistema completo"}
          </button>

          {techCategories.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedCategory(category.id);
                  const firstInCategory = techNodes.find(
                    (n) => n.category === category.id
                  );
                  if (firstInCategory) {
                    setActiveNodeId(firstInCategory.id);
                  }
                }}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                  isSelected
                    ? "border border-zentrix-electric bg-zentrix-electric/20 text-white"
                    : "border border-white/15 text-white/65 hover:border-white/35 hover:text-white"
                }`}
              >
                <span className="mr-2 text-zentrix-gold/80">{category.index}</span>
                {category.label}
              </button>
            );
          })}
        </div>

        {/* DESKTOP & TABLET: Interactive Connected Topology Canvas */}
        <div className="mt-10 hidden md:block">
          <div className="relative border border-white/12 bg-zentrix-navy-deep/75 p-4 lg:p-6">
            {/* Layer column headers */}
            <div className="mb-3 grid grid-cols-4 gap-4 border-b border-white/10 pb-3 text-center">
              {techCategories.map((cat) => (
                <div key={cat.id} className="flex flex-col items-center">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-zentrix-gold">
                    {isEn ? "LAYER" : "CAPA"} {cat.index}
                  </span>
                  <span className="mt-0.5 font-display text-sm font-semibold text-white">
                    {cat.label}
                  </span>
                </div>
              ))}
            </div>

            <svg
              viewBox="0 0 1080 500"
              className="h-auto w-full select-none"
              role="group"
              aria-label="Diagrama interactivo de conexiones tecnológicas ZENTRIX"
            >
              {/* Subtle vertical layer dividers */}
              {[290, 560, 830].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="16"
                  x2={x}
                  y2="484"
                  stroke="#FFFFFF"
                  strokeOpacity="0.08"
                  strokeDasharray="4 6"
                />
              ))}

              {/* Architectural connections between technologies */}
              {UNIQUE_EDGES.map((edge) => {
                const touchesActive =
                  edge.from.id === activeNode.id || edge.to.id === activeNode.id;
                const matchesCategory =
                  selectedCategory === "all" ||
                  edge.from.category === selectedCategory ||
                  edge.to.category === selectedCategory;

                const d = buildCurvePath(edge.from, edge.to);

                return (
                  <g key={edge.id}>
                    <path
                      d={d}
                      fill="none"
                      stroke={touchesActive ? "#318CE7" : "#FFFFFF"}
                      strokeWidth={touchesActive ? 1.9 : 1}
                      strokeOpacity={
                        touchesActive ? 0.85 : matchesCategory ? 0.14 : 0.05
                      }
                    />
                    {touchesActive ? (
                      <path
                        d={d}
                        fill="none"
                        stroke="#C6A45C"
                        strokeWidth="1.6"
                        strokeOpacity="0.9"
                        className="animate-dash-flow"
                      />
                    ) : null}
                  </g>
                );
              })}

              {/* Interactive Technology Nodes */}
              {techNodes.map((node) => {
                const isActive = node.id === activeNode.id;
                const isConnected = connectedIds.has(node.id);
                const isInFilter =
                  selectedCategory === "all" || node.category === selectedCategory;

                const opacity = isActive
                  ? 1
                  : isConnected
                    ? 0.96
                    : isInFilter
                      ? 0.62
                      : 0.25;

                const pillWidth = Math.max(96, node.name.length * 9.5 + 34);

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    opacity={opacity}
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    onClick={() => setActiveNodeId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveNodeId(node.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isActive}
                    aria-label={`${node.name}: ${node.role}`}
                    className="cursor-pointer outline-none"
                  >
                    {isActive ? (
                      <rect
                        x={-pillWidth / 2 - 5}
                        y={-24}
                        width={pillWidth + 10}
                        height={48}
                        rx="2"
                        fill="none"
                        stroke="#C6A45C"
                        strokeOpacity="0.65"
                        strokeWidth="1"
                      />
                    ) : null}

                    <rect
                      x={-pillWidth / 2}
                      y={-19}
                      width={pillWidth}
                      height={38}
                      rx="2"
                      fill={
                        isActive
                          ? "#1769AA"
                          : isConnected
                            ? "#153657"
                            : "#0F2740"
                      }
                      stroke={
                        isActive
                          ? "#C6A45C"
                          : isConnected
                            ? "#318CE7"
                            : "rgba(255,255,255,0.22)"
                      }
                      strokeWidth={isActive ? 1.6 : 1.1}
                    />

                    <circle
                      cx={-pillWidth / 2 + 12}
                      cy={0}
                      r={isActive ? 3.5 : 2.5}
                      fill={
                        isActive
                          ? "#C6A45C"
                          : isConnected
                            ? "#318CE7"
                            : "rgba(255,255,255,0.45)"
                      }
                    />

                    <text
                      x={6}
                      y={4}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="12.5"
                      fontWeight={isActive ? "600" : "500"}
                      fontFamily="var(--font-space-grotesk), sans-serif"
                    >
                      {node.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* MOBILE: Dedicated Touch-First Architecture Explorer */}
        <div className="mt-8 md:hidden">
          <div className="space-y-4">
            {techCategories.filter(
              (cat) => selectedCategory === "all" || cat.id === mobileCategory
            ).map((cat) => {
              const items = techNodes.filter((n) => n.category === cat.id);
              return (
                <div
                  key={cat.id}
                  className="border border-white/12 bg-zentrix-navy-deep/80 p-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {cat.label}
                    </h3>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-zentrix-gold">
                      {isEn ? "LAYER" : "CAPA"} {cat.index}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                    {cat.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {items.map((node) => {
                      const isActive = node.id === activeNode.id;
                      const isConnected = connectedIds.has(node.id);
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setActiveNodeId(node.id)}
                          className={`border px-3 py-2 font-mono text-xs transition-colors ${
                            isActive
                              ? "border-zentrix-gold bg-zentrix-blue text-white"
                              : isConnected
                                ? "border-zentrix-electric/70 bg-zentrix-electric/15 text-white"
                                : "border-white/15 bg-white/[0.03] text-white/75"
                          }`}
                        >
                          {node.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Technology Architectural Inspector */}
        <div className="mt-6 grid grid-cols-1 gap-6 border border-white/12 bg-zentrix-navy-elevated/55 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rotate-45 bg-zentrix-gold" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zentrix-gold">
                {isEn ? "Active Node" : "Nodo Activo"} {"//"} {activeCategoryMeta?.label}
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
              {activeNode.name}
            </h3>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-white/80">
              {activeNode.role}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
              {isEn ? "Direct integration with" : "Integración directa con"}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {activeNode.connectsTo.map((targetId) => {
                const target = localizedNodeMap.get(targetId);
                if (!target) return null;
                return (
                  <button
                    key={target.id}
                    type="button"
                    onClick={() => setActiveNodeId(target.id)}
                    className="border border-zentrix-electric/40 bg-zentrix-electric/10 px-2.5 py-1 font-mono text-[11px] text-white/90 transition-colors hover:border-zentrix-gold hover:text-zentrix-gold"
                  >
                    {target.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
