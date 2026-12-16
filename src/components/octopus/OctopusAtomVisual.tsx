"use client";

import { useMemo, useRef, useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import { getOctopusData } from "@/src/data/i18n";
import type { TentacleId } from "@/src/types/octopus";
import { useReducedMotion } from "@/src/hooks/useReducedMotion";

interface OctopusAtomVisualProps {
  selectedId: TentacleId | null;
  onSelect: (id: TentacleId) => void;
  onHoverChange?: (id: TentacleId | null) => void;
  onResetCore?: () => void;
  compact?: boolean;
}

interface TentacleGeometry {
  readonly id: TentacleId;
  readonly mainPath: string;
  readonly innerConduitPath: string;
  readonly nodePoints: readonly [number, number][];
  readonly badgeX: number;
  readonly badgeY: number;
  readonly badgeAlign: "left" | "right" | "center";
  readonly tiltX: number;
  readonly tiltY: number;
}

/**
 * Geometría de los 8 tentáculos alrededor del núcleo central (500, 295).
 * Tentáculo 1 (z-overview) incorpora la escultura geométrica de la letra Z
 * inspirada directamente en el concepto del pulpo tecnológico facetado.
 */
const TENTACLE_GEOMETRIES: readonly TentacleGeometry[] = [
  {
    id: "z-overview",
    mainPath:
      "M 454 328 C 392 346, 336 334, 276 340 C 232 344, 198 318, 146 312",
    innerConduitPath:
      "M 454 328 C 392 346, 336 334, 276 340",
    nodePoints: [
      [392, 342],
      [342, 339],
      [294, 340],
    ],
    badgeX: 126,
    badgeY: 468,
    badgeAlign: "center",
    tiltX: -7,
    tiltY: 2,
  },
  {
    id: "custom-product",
    mainPath:
      "M 458 308 C 392 296, 358 214, 286 196 C 244 186, 206 206, 178 176",
    innerConduitPath:
      "M 458 308 C 392 296, 358 214, 286 196 C 244 186, 206 206, 178 176",
    nodePoints: [
      [392, 274],
      [340, 224],
      [278, 196],
      [220, 194],
    ],
    badgeX: 162,
    badgeY: 132,
    badgeAlign: "center",
    tiltX: -6,
    tiltY: -5,
  },
  {
    id: "enterprise-platforms",
    mainPath:
      "M 468 352 C 414 422, 332 496, 222 508 C 166 514, 128 486, 118 450",
    innerConduitPath:
      "M 468 352 C 414 422, 332 496, 222 508 C 166 514, 128 486, 118 450",
    nodePoints: [
      [424, 412],
      [364, 464],
      [294, 496],
      [216, 508],
    ],
    badgeX: 175,
    badgeY: 562,
    badgeAlign: "center",
    tiltX: -5,
    tiltY: 6,
  },
  {
    id: "architecture-modernization",
    mainPath:
      "M 484 364 C 464 448, 434 544, 344 584 C 304 602, 274 586, 266 558",
    innerConduitPath:
      "M 484 364 C 464 448, 434 544, 344 584 C 304 602, 274 586, 266 558",
    nodePoints: [
      [468, 432],
      [444, 498],
      [398, 554],
      [340, 584],
    ],
    badgeX: 356,
    badgeY: 644,
    badgeAlign: "center",
    tiltX: -2,
    tiltY: 7,
  },
  {
    id: "automation-integration",
    mainPath:
      "M 516 364 C 536 448, 566 544, 656 584 C 696 602, 726 586, 734 558",
    innerConduitPath:
      "M 516 364 C 536 448, 566 544, 656 584 C 696 602, 726 586, 734 558",
    nodePoints: [
      [532, 432],
      [556, 498],
      [602, 554],
      [660, 584],
    ],
    badgeX: 644,
    badgeY: 644,
    badgeAlign: "center",
    tiltX: 2,
    tiltY: 7,
  },
  {
    id: "tech-ecosystem",
    mainPath:
      "M 532 352 C 586 422, 668 496, 778 508 C 834 514, 872 486, 882 450",
    innerConduitPath:
      "M 532 352 C 586 422, 668 496, 778 508 C 834 514, 872 486, 882 450",
    nodePoints: [
      [576, 412],
      [636, 464],
      [706, 496],
      [784, 508],
    ],
    badgeX: 825,
    badgeY: 562,
    badgeAlign: "center",
    tiltX: 5,
    tiltY: 6,
  },
  {
    id: "zentrix-engine",
    mainPath:
      "M 546 330 C 612 346, 686 382, 778 366 C 830 356, 868 326, 892 344",
    innerConduitPath:
      "M 546 330 C 612 346, 686 382, 778 366 C 830 356, 868 326, 892 344",
    nodePoints: [
      [612, 348],
      [682, 368],
      [756, 368],
      [826, 346],
    ],
    badgeX: 862,
    badgeY: 392,
    badgeAlign: "center",
    tiltX: 7,
    tiltY: 2,
  },
  {
    id: "methodology-references",
    mainPath:
      "M 542 308 C 608 296, 642 214, 714 196 C 756 186, 794 206, 822 176",
    innerConduitPath:
      "M 542 308 C 608 296, 642 214, 714 196 C 756 186, 794 206, 822 176",
    nodePoints: [
      [608, 274],
      [660, 224],
      [722, 196],
      [780, 194],
    ],
    badgeX: 838,
    badgeY: 132,
    badgeAlign: "center",
    tiltX: 6,
    tiltY: -5,
  },
];

const GEOMETRY_MAP = new Map<TentacleId, TentacleGeometry>(
  TENTACLE_GEOMETRIES.map((g) => [g.id, g])
);

export function OctopusAtomVisual({
  selectedId,
  onSelect,
  onHoverChange,
  onResetCore,
  compact = false,
}: OctopusAtomVisualProps) {
  const { locale } = useLanguage();
  const { tentacles } = getOctopusData(locale);
  const [hoveredId, setHoveredId] = useState<TentacleId | null>(null);
  const [pointerOffset, setPointerOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const handleHover = (id: TentacleId | null) => {
    setHoveredId(id);
    onHoverChange?.(id);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    setPointerOffset({
      x: Math.max(-1, Math.min(1, nx)) * 6,
      y: Math.max(-1, Math.min(1, ny)) * 5,
    });
  };

  const handlePointerLeave = () => {
    setPointerOffset({ x: 0, y: 0 });
  };

  const focusedId = hoveredId ?? selectedId;

  const focusedTentacle = useMemo(
    () => tentacles.find((t) => t.id === focusedId) ?? null,
    [focusedId, tentacles]
  );

  const focusedGeo = focusedId ? GEOMETRY_MAP.get(focusedId) ?? null : null;

  const relatedIds = useMemo(() => {
    if (!focusedTentacle) return new Set<TentacleId>();
    return new Set<TentacleId>(focusedTentacle.relations.map((r) => r.targetId));
  }, [focusedTentacle]);

  const headX = focusedGeo ? focusedGeo.tiltX : pointerOffset.x;
  const headY = focusedGeo ? focusedGeo.tiltY : pointerOffset.y;

  const headTransform = !reducedMotion
    ? `translate(${headX.toFixed(1)}px, ${headY.toFixed(1)}px)`
    : "translate(0px, 0px)";

  return (
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex w-full flex-col items-center justify-center"
    >
      {/* Ambient radial energy aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full transition-all duration-700"
        style={{
          background: focusedTentacle
            ? `radial-gradient(circle at 50% 44%, ${focusedTentacle.glowColor.replace("0.55", "0.22").replace("0.52", "0.22").replace("0.65", "0.22").replace("0.48", "0.22")} 0%, rgba(23,105,170,0.09) 42%, transparent 72%)`
            : "radial-gradient(circle at 50% 44%, rgba(49,140,231,0.22) 0%, rgba(16,43,70,0.08) 46%, transparent 72%)",
        }}
      />

      <svg
        viewBox="0 0 1000 710"
        className={`relative z-10 h-auto w-full select-none ${
          compact ? "max-w-[720px]" : "max-w-[940px]"
        }`}
        role="group"
        aria-label="ZENTRIX Core Architecture — Átomo-Pulpo Interactivo de 8 dimensiones"
      >
        <defs>
          {/* Faceted Octopus Head Gradients */}
          <linearGradient id="oct-head-light" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B9AE8" />
            <stop offset="55%" stopColor="#1A6FB3" />
            <stop offset="100%" stopColor="#0E2E4F" />
          </linearGradient>
          <linearGradient id="oct-head-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#267CC6" />
            <stop offset="100%" stopColor="#102B46" />
          </linearGradient>
          <linearGradient id="oct-head-dark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#143A60" />
            <stop offset="100%" stopColor="#081A2C" />
          </linearGradient>
          <linearGradient id="oct-z-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E6C984" />
            <stop offset="50%" stopColor="#C6A45C" />
            <stop offset="100%" stopColor="#8E6F32" />
          </linearGradient>
          <linearGradient id="oct-z-blue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#1769AA" />
            <stop offset="100%" stopColor="#0C243D" />
          </linearGradient>
          <radialGradient id="oct-eye-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E0F7FF" />
            <stop offset="55%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
          </radialGradient>
          <filter id="oct-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="oct-strong-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. ATOMIC ORBITAL SHELLS (Atom-Octopus Fusion) */}
        <g aria-hidden="true" opacity={focusedId ? 0.9 : 0.72}>
          {/* Quantum field outer circle */}
          <circle
            cx="500"
            cy="340"
            r="285"
            fill="none"
            stroke="#318CE7"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeDasharray="4 8"
          />

          {/* Orbit 1 (-22 deg) */}
          <g transform="rotate(-22 500 335)">
            <ellipse
              cx="500"
              cy="335"
              rx="395"
              ry="142"
              fill="none"
              stroke={focusedTentacle ? focusedTentacle.accentColor : "#318CE7"}
              strokeOpacity={focusedTentacle ? 0.34 : 0.22}
              strokeWidth="1.2"
              className="transition-colors duration-500"
            />
            <circle cx="895" cy="335" r="3.5" fill="#C6A45C" opacity="0.85" />
            <circle cx="105" cy="335" r="2.8" fill="#38BDF8" opacity="0.75" />
          </g>

          {/* Orbit 2 (+22 deg) */}
          <g transform="rotate(22 500 335)">
            <ellipse
              cx="500"
              cy="335"
              rx="395"
              ry="142"
              fill="none"
              stroke="#C6A45C"
              strokeOpacity={focusedTentacle?.isZSpecial ? 0.45 : 0.2}
              strokeWidth="1.1"
              strokeDasharray="6 6"
            />
            <circle cx="500" cy="193" r="2.8" fill="#C6A45C" opacity="0.8" />
            <circle cx="500" cy="477" r="2.8" fill="#318CE7" opacity="0.75" />
          </g>

          {/* Orbit 3 (Horizontal equatorial orbit) */}
          <ellipse
            cx="500"
            cy="355"
            rx="420"
            ry="112"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.07"
            strokeWidth="1"
          />
        </g>

        {/* 2. CROSS-DIMENSION ECOSYSTEM DEPENDENCY ARCS */}
        {focusedTentacle && focusedGeo ? (
          <g aria-hidden="true">
            {focusedTentacle.relations.map((rel) => {
              const targetGeo = GEOMETRY_MAP.get(rel.targetId);
              if (!targetGeo) return null;
              const midX = (focusedGeo.badgeX + targetGeo.badgeX) / 2;
              const midY = (focusedGeo.badgeY + targetGeo.badgeY) / 2 - 42;
              const arcD = `M ${focusedGeo.badgeX} ${focusedGeo.badgeY} Q ${midX} ${midY}, ${targetGeo.badgeX} ${targetGeo.badgeY}`;
              return (
                <g key={`${focusedTentacle.id}-${rel.targetId}`}>
                  <path
                    d={arcD}
                    fill="none"
                    stroke={focusedTentacle.accentColor}
                    strokeOpacity="0.32"
                    strokeWidth="1.4"
                  />
                  {!reducedMotion ? (
                    <path
                      d={arcD}
                      fill="none"
                      stroke="#C6A45C"
                      strokeOpacity="0.8"
                      strokeWidth="1.5"
                      className="animate-dash-flow"
                    />
                  ) : null}
                </g>
              );
            })}
          </g>
        ) : null}

        {/* 3. EIGHT INTERACTIVE TENTACLES */}
        {tentacles.map((tentacle) => {
          const geo = GEOMETRY_MAP.get(tentacle.id);
          if (!geo) return null;

          const isSelected = selectedId === tentacle.id;
          const isHovered = hoveredId === tentacle.id;
          const isFocused = isSelected || isHovered;
          const isRelated = relatedIds.has(tentacle.id);
          const isDimmed =
            Boolean(focusedId) && !isFocused && !isRelated;

          const groupOpacity = isFocused
            ? 1
            : isRelated
              ? 0.92
              : isDimmed
                ? 0.36
                : 0.92;

          return (
            <g
              key={tentacle.id}
              opacity={groupOpacity}
              onMouseEnter={() => handleHover(tentacle.id)}
              onMouseLeave={() => handleHover(null)}
              onClick={() => onSelect(tentacle.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(tentacle.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              aria-label={`${tentacle.name} — ${tentacle.tagline}`}
              className="cursor-pointer outline-none transition-opacity duration-300"
            >
              {/* Generous invisible hit area for easy clicking */}
              <path
                d={geo.mainPath}
                fill="none"
                stroke="transparent"
                strokeWidth="44"
                strokeLinecap="round"
              />

              {/* Outer glow halo when focused */}
              {isFocused ? (
                <path
                  d={geo.mainPath}
                  fill="none"
                  stroke={tentacle.accentColor}
                  strokeOpacity="0.48"
                  strokeWidth="28"
                  strokeLinecap="round"
                  filter="url(#oct-strong-glow)"
                />
              ) : null}

              {/* Dark sculptural outer contour */}
              <path
                d={geo.mainPath}
                fill="none"
                stroke="#05111F"
                strokeWidth="24"
                strokeLinecap="round"
              />

              {/* Main faceted metallic-blue tentacle body */}
              <path
                d={geo.mainPath}
                fill="none"
                stroke={
                  isFocused
                    ? tentacle.accentColor
                    : tentacle.isZSpecial
                      ? "#1D5E96"
                      : "#154878"
                }
                strokeWidth="17"
                strokeLinecap="round"
                className="transition-colors duration-300"
              />

              {/* Specular inner highlight ridge */}
              <path
                d={geo.mainPath}
                fill="none"
                stroke={isFocused ? "#E0F2FE" : "#318CE7"}
                strokeOpacity={isFocused ? 0.65 : 0.32}
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Energized Core-to-Tentacle Synapse Pulse */}
              <path
                d={geo.innerConduitPath}
                fill="none"
                stroke={
                  isFocused
                    ? tentacle.isZSpecial
                      ? "#F6DC97"
                      : "#C6A45C"
                    : "#38BDF8"
                }
                strokeOpacity={isFocused ? 0.95 : isRelated ? 0.6 : 0.22}
                strokeWidth={isFocused ? 2.4 : 1.2}
                strokeLinecap="round"
                className={!reducedMotion && (isFocused || isRelated) ? "animate-dash-flow" : ""}
              />

              {/* Sculpted biometric/tech nodes along the tentacle arm */}
              {geo.nodePoints.map(([nx, ny], idx) => (
                <g key={`${tentacle.id}-pt-${idx}`}>
                  <circle
                    cx={nx}
                    cy={ny}
                    r={isFocused ? 4.2 : 3}
                    fill="#081A2C"
                    stroke={isFocused ? "#C6A45C" : "#38BDF8"}
                    strokeWidth="1.4"
                  />
                  <circle
                    cx={nx}
                    cy={ny}
                    r={isFocused ? 1.8 : 1.2}
                    fill={isFocused ? "#FFFFFF" : "#38BDF8"}
                  />
                </g>
              ))}

              {/* SPECIAL SCULPTED "Z" FORMATION ON TENTACLE 1 (Inspired by Reference Image!) */}
              {tentacle.isZSpecial ? (
                <g
                  transform="translate(110, 294)"
                  filter={isFocused ? "url(#oct-soft-glow)" : undefined}
                >
                  {/* Invisible hit box covering the Z */}
                  <rect x="-12" y="-10" width="168" height="150" fill="transparent" />

                  {/* Curling organic upper tip of Z tentacle */}
                  <path
                    d="M 18 22 C 2 14, -10 2, -6 -10 C 12 4, 34 8, 56 12"
                    fill="none"
                    stroke={isFocused ? "#C6A45C" : "#318CE7"}
                    strokeWidth="8"
                    strokeLinecap="round"
                  />

                  {/* Sculpted Faceted Geometric "Z" outer bevel */}
                  <path
                    d="M 16 14 L 122 14 L 54 102 L 138 102 L 128 126 L 14 126 L 82 38 L 24 38 Z"
                    fill="#061423"
                    stroke={isFocused ? "#C6A45C" : "#38BDF8"}
                    strokeWidth={isFocused ? 2.4 : 1.5}
                    strokeLinejoin="miter"
                  />

                  {/* Inner faceted fill of Z */}
                  <path
                    d="M 22 19 L 112 19 L 46 107 L 130 107 L 123 121 L 24 121 L 90 33 L 28 33 Z"
                    fill={isFocused ? "url(#oct-z-gold)" : "url(#oct-z-blue)"}
                  />

                  {/* Central diagonal highlight ridge of Z */}
                  <path
                    d="M 104 24 L 40 112"
                    stroke="#FFFFFF"
                    strokeOpacity={isFocused ? 0.85 : 0.45}
                    strokeWidth="2.2"
                  />

                  {/* Biometric node circles embedded inside the Z diagonal */}
                  {[
                    [88, 46],
                    [72, 68],
                    [56, 90],
                  ].map(([zx, zy], i) => (
                    <circle
                      key={`z-node-${i}`}
                      cx={zx}
                      cy={zy}
                      r="3"
                      fill="#091B2D"
                      stroke={isFocused ? "#FFFFFF" : "#C6A45C"}
                      strokeWidth="1.2"
                    />
                  ))}
                </g>
              ) : null}

              {/* INTERACTIVE ORBITAL TERMINAL BADGE */}
              <g transform={`translate(${geo.badgeX}, ${geo.badgeY})`}>
                {(() => {
                  const pillW = tentacle.isZSpecial ? 176 : 162;
                  const halfW = pillW / 2;
                  return (
                    <>
                      {isFocused ? (
                        <rect
                          x={-halfW - 4}
                          y={-22}
                          width={pillW + 8}
                          height={44}
                          rx="3"
                          fill="none"
                          stroke={tentacle.accentColor}
                          strokeOpacity="0.6"
                          strokeWidth="1.2"
                        />
                      ) : null}

                      <rect
                        x={-halfW}
                        y={-18}
                        width={pillW}
                        height={36}
                        rx="2"
                        fill={isFocused ? "#133558" : "#0A1E33"}
                        stroke={
                          isFocused
                            ? tentacle.accentColor
                            : isRelated
                              ? "#38BDF8"
                              : "rgba(255,255,255,0.2)"
                        }
                        strokeWidth={isFocused ? 1.8 : 1.1}
                      />

                      {/* Code box (Z, 02..08) */}
                      <rect
                        x={-halfW + 6}
                        y={-12}
                        width={24}
                        height={24}
                        rx="1.5"
                        fill={
                          tentacle.isZSpecial
                            ? "#C6A45C"
                            : isFocused
                              ? tentacle.accentColor
                              : "#153657"
                        }
                      />
                      <text
                        x={-halfW + 18}
                        y={4}
                        textAnchor="middle"
                        fill={
                          tentacle.isZSpecial || isFocused
                            ? "#091B2D"
                            : "#FFFFFF"
                        }
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="var(--font-jetbrains-mono), monospace"
                      >
                        {tentacle.badgeCode}
                      </text>

                      {/* Dimension Title */}
                      <text
                        x={-halfW + 38}
                        y={4}
                        textAnchor="start"
                        fill="#FFFFFF"
                        fontSize="11.5"
                        fontWeight={isFocused ? "700" : "500"}
                        fontFamily="var(--font-space-grotesk), sans-serif"
                      >
                        {tentacle.shortLabel}
                      </text>
                    </>
                  );
                })()}
              </g>
            </g>
          );
        })}

        {/* 4. CENTRAL FACETED OCTOPUS HEAD / ZENTRIX CORE ARCHITECTURE */}
        <g
          style={{
            transform: headTransform,
            transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          onClick={onResetCore}
          onKeyDown={(e) => {
            if (onResetCore && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              onResetCore();
            }
          }}
          tabIndex={onResetCore ? 0 : -1}
          role={onResetCore ? "button" : "img"}
          aria-label="Núcleo Central: ZENTRIX Core Architecture — clic para vista general"
          className={onResetCore ? "cursor-pointer outline-none" : ""}
        >
          {/* Outer Core Aura Ring */}
          <circle
            cx="500"
            cy="245"
            r="116"
            fill="none"
            stroke={focusedTentacle ? focusedTentacle.accentColor : "#318CE7"}
            strokeOpacity="0.28"
            strokeWidth="1.2"
            strokeDasharray="3 6"
          />

          {/* Sculpted Dark Silhouette Backing */}
          <path
            d="M 500 108 L 570 144 L 592 224 L 560 302 L 544 358 L 500 374 L 456 358 L 440 302 L 408 224 L 430 144 Z"
            fill="#061423"
            stroke={focusedTentacle ? focusedTentacle.accentColor : "#318CE7"}
            strokeOpacity="0.7"
            strokeWidth="2.2"
            strokeLinejoin="miter"
          />

          {/* FACETED LOW-POLY MANTLE (Faithful to Reference Image) */}
          {/* Top-Left Crown Facet */}
          <polygon points="500,114 435,148 452,216 500,192" fill="url(#oct-head-light)" />
          {/* Top-Right Crown Facet */}
          <polygon points="500,114 565,148 548,216 500,192" fill="url(#oct-head-mid)" />
          {/* Outer Left Temple Facet */}
          <polygon points="435,148 414,224 448,266 452,216" fill="#133D66" />
          {/* Outer Right Temple Facet */}
          <polygon points="565,148 586,224 552,266 548,216" fill="url(#oct-head-dark)" />
          {/* Center-Left Forehead Facet */}
          <polygon points="500,192 452,216 448,266 500,286" fill="#2172B8" />
          {/* Center-Right Forehead Facet */}
          <polygon points="500,192 548,216 552,266 500,286" fill="#144573" />
          {/* Lower Left Cheek & Mantle Base */}
          <polygon points="448,266 458,350 500,368 500,286" fill="#11365A" />
          {/* Lower Right Cheek & Mantle Base */}
          <polygon points="552,266 542,350 500,368 500,286" fill="#0B233B" />

          {/* Crisp Geometric Facet Edge Lines */}
          <path
            d="M 500 114 L 500 368 M 435 148 L 452 216 L 500 192 L 548 216 L 565 148 M 414 224 L 448 266 L 500 286 L 552 266 L 586 224"
            fill="none"
            stroke="#7DD3FC"
            strokeOpacity="0.28"
            strokeWidth="1"
          />

          {/* Central Specular Crest Highlight */}
          <line
            x1="500"
            y1="118"
            x2="500"
            y2="282"
            stroke="#BAE6FD"
            strokeOpacity="0.55"
            strokeWidth="1.6"
          />

          {/* LUMINOUS CYAN GEOMETRIC EYES (Signature Feature of Reference Octopus) */}
          <g filter="url(#oct-soft-glow)">
            {/* Left Eye */}
            <polygon
              points="446,274 472,276 484,295 456,294"
              fill="#071524"
              stroke="#38BDF8"
              strokeWidth="1.2"
            />
            <polygon
              points="451,278 470,280 479,292 459,291"
              fill={focusedId ? "#E0F7FF" : "#5EEAD4"}
            />

            {/* Right Eye */}
            <polygon
              points="554,274 528,276 516,295 544,294"
              fill="#071524"
              stroke="#38BDF8"
              strokeWidth="1.2"
            />
            <polygon
              points="549,278 530,280 521,292 541,291"
              fill={focusedId ? "#E0F7FF" : "#5EEAD4"}
            />
          </g>

          {/* CORE ARCHITECTURE NUCLEUS MARKER AT BASE OF HEAD */}
          <g transform="translate(500, 332)">
            <circle
              r="18"
              fill="#091B2D"
              stroke={focusedTentacle ? focusedTentacle.accentColor : "#C6A45C"}
              strokeWidth="1.4"
            />
            <rect
              x="-5.5"
              y="-5.5"
              width="11"
              height="11"
              transform="rotate(45)"
              fill="#C6A45C"
            />
          </g>
        </g>

        {/* Core Architecture Label Below Head */}
        <g aria-hidden="true" transform="translate(500, 52)">
          <rect
            x="-136"
            y="-18"
            width="272"
            height="34"
            rx="2"
            fill="#0A1E33"
            fillOpacity="0.9"
            stroke="rgba(198,164,92,0.5)"
            strokeWidth="1"
          />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            fill="#C6A45C"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-jetbrains-mono), monospace"
            letterSpacing="2.2"
          >
            ZENTRIX CORE ARCHITECTURE
          </text>
        </g>
      </svg>
    </div>
  );
}
