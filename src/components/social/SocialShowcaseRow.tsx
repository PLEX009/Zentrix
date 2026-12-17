"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import { useReducedMotion } from "@/src/hooks/useReducedMotion";

export interface SocialBulletItem {
  readonly lead: string;
  readonly text: string;
}

interface SocialShowcaseRowProps {
  readonly id: string;
  readonly eyebrowHandle: string;
  readonly eyebrowSuffix: string;
  readonly title: string;
  readonly description: string;
  readonly bullets: readonly SocialBulletItem[];
  readonly ctaOverline: string;
  readonly ctaLabel: string;
  readonly profileUrl: string;
  readonly cardHandle: string;
  readonly cardStatusText: string;
  readonly cardActionLabel: string;
  readonly accentColor: string;
  readonly icon: ReactNode;
  readonly children: ReactNode;
}

/**
 * Composición editorial innovada de 2 columnas para cada red social en Contáctanos:
 * - Columna izquierda: Eyebrow + título + barra dual + descripción + tarjetas-viñeta interactivas + CTA oscuro.
 * - Columna derecha: Marco arquitectónico ZENTRIX con aura adaptativa al color de la red,
 *   respuesta sutil de profundidad al puntero, acción rápida de copiar enlace y tarjeta oficial embebida.
 */
export function SocialShowcaseRow({
  id,
  eyebrowHandle,
  eyebrowSuffix,
  title,
  description,
  bullets,
  ctaOverline,
  ctaLabel,
  profileUrl,
  cardHandle,
  cardStatusText,
  cardActionLabel,
  accentColor,
  icon,
  children,
}: SocialShowcaseRowProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 3.2).toFixed(2)),
      ry: Number((nx * 3.2).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      id={id}
      className="grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
    >
      {/* Left Editorial Column (5 cols) */}
      <div className="lg:col-span-5">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-zentrix-navy/10 bg-zentrix-light/80 px-3.5 py-1.5 text-zentrix-slate">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: accentColor }}
            aria-hidden="true"
          />
          <span className="inline-flex h-4 w-4 items-center justify-center text-zentrix-navy">
            {icon}
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zentrix-navy/80">
            {eyebrowHandle} · {eyebrowSuffix}
          </span>
        </div>

        <h3 className="mt-5 font-display text-3xl font-bold tracking-[-0.028em] text-zentrix-navy sm:text-[2.4rem] sm:leading-[1.1]">
          {title}
        </h3>

        {/* Dual-tone architectural accent bar */}
        <div className="mt-4 flex items-center gap-2" aria-hidden="true">
          <span className="h-[3px] w-14 rounded-full bg-zentrix-navy" />
          <span
            className="h-[3px] w-4 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          <span className="h-[3px] w-2 rounded-full bg-zentrix-gold" />
        </div>

        <p className="mt-5 text-sm leading-relaxed text-zentrix-slate/85 sm:text-[0.98rem]">
          {description}
        </p>

        {/* Interactive Highlightable Editorial Bullets */}
        <ul className="mt-6 space-y-2.5">
          {bullets.map((bullet, idx) => (
            <li
              key={bullet.lead}
              className="group flex items-start gap-3.5 rounded-xl border border-transparent bg-zentrix-light/55 px-4 py-3 text-sm leading-relaxed text-zentrix-slate/90 transition-all duration-300 hover:border-zentrix-navy/12 hover:bg-white hover:shadow-[0_10px_28px_rgba(16,43,70,0.06)]"
            >
              <span
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-semibold text-white transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: idx === 0 ? accentColor : "#102B46" }}
                aria-hidden="true"
              >
                0{idx + 1}
              </span>
              <span>
                <strong className="font-semibold text-zentrix-navy">
                  {bullet.lead}:
                </strong>{" "}
                {bullet.text}
              </span>
            </li>
          ))}
        </ul>

        {/* Signature Dark Navy Pill CTA + Quick Copy Link */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3.5 rounded-xl bg-zentrix-navy px-5 py-3.5 text-white shadow-[0_14px_32px_rgba(16,43,70,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-zentrix-navy-elevated"
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white transition-transform duration-300 group-hover:scale-105"
              style={{ backgroundColor: `${accentColor}33` }}
            >
              {icon}
            </span>
            <span className="flex flex-col text-left leading-tight">
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-white/65">
                {ctaOverline}
              </span>
              <span className="mt-0.5 text-sm font-semibold text-white">
                {ctaLabel}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="ml-2 text-sm text-white/75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zentrix-gold"
            >
              ↗
            </span>
          </a>

          <button
            type="button"
            onClick={() => void handleCopyLink()}
            className="inline-flex items-center gap-2 rounded-xl border border-zentrix-navy/15 bg-white px-4 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-zentrix-navy transition-colors hover:border-zentrix-gold hover:text-zentrix-blue"
          >
            <span>
              {copied
                ? isEn
                  ? "Copied ✓"
                  : "Copiado ✓"
                : isEn
                  ? "Copy link"
                  : "Copiar enlace"}
            </span>
          </button>
        </div>
      </div>

      {/* Right Live Embedded Card Column with ZENTRIX Blueprint Frame & Subtle Depth Tilt (7 cols) */}
      <div className="lg:col-span-7">
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative p-2 sm:p-3.5"
        >
          {/* Adaptive Platform Ambient Aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-3xl opacity-20 blur-2xl transition-colors duration-500"
            style={{
              background: `radial-gradient(circle at 60% 40%, ${accentColor}, transparent 68%)`,
            }}
          />

          {/* ZENTRIX Precision Gold Architectural Corner Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-zentrix-gold/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-zentrix-gold/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-zentrix-gold/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-zentrix-gold/80"
          />

          <div
            style={{
              transform: reducedMotion
                ? undefined
                : `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="relative overflow-hidden rounded-2xl border border-zentrix-navy/12 bg-white shadow-[0_28px_72px_rgba(16,43,70,0.14)]"
          >
            {/* Accent top pulse line */}
            <span
              aria-hidden="true"
              className="block h-[3px] w-full"
              style={{
                background: `linear-gradient(90deg, #102B46 0%, ${accentColor} 55%, #C6A45C 100%)`,
              }}
            />

            {/* Dark Navy Official Card Top Bar */}
            <div className="flex items-center justify-between gap-3 bg-zentrix-navy px-5 py-3.5 text-white">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: `${accentColor}30` }}
                >
                  {icon}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-white">
                    {cardHandle}
                  </p>
                  <p className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    <span className="truncate">{cardStatusText}</span>
                  </p>
                </div>
              </div>

              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-zentrix-gold hover:bg-zentrix-gold hover:text-zentrix-navy"
              >
                <span>{cardActionLabel}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            {/* Framed White Interactive Embed / API Stage */}
            <div className="p-4 sm:p-5">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
