"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLanguage } from "@/src/context/LanguageContext";
import { useReducedMotion } from "@/src/hooks/useReducedMotion";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { TikTokLivePanel } from "@/src/components/social/TikTokLivePanel";
import { InstagramLivePanel } from "@/src/components/social/InstagramLivePanel";
import { WhatsAppLivePanel } from "@/src/components/social/WhatsAppLivePanel";

type SocialChannelId = "tiktok" | "instagram" | "whatsapp";

interface ChannelTabMeta {
  readonly id: SocialChannelId;
  readonly index: string;
  readonly name: string;
  readonly subtitleEs: string;
  readonly subtitleEn: string;
  readonly accent: string;
}

const CHANNELS: readonly ChannelTabMeta[] = [
  {
    id: "tiktok",
    index: "01",
    name: "TikTok",
    subtitleEs: "Videos & Arquitectura en corto",
    subtitleEn: "Short-form Architecture & Clips",
    accent: "#FE2C55",
  },
  {
    id: "instagram",
    index: "02",
    name: "Instagram",
    subtitleEs: "Feed visual & Producto digital",
    subtitleEn: "Visual Feed & Digital Craft",
    accent: "#E1306C",
  },
  {
    id: "whatsapp",
    index: "03",
    name: "WhatsApp",
    subtitleEs: "Chat técnico directo en vivo",
    subtitleEn: "Direct Live Technical Chat",
    accent: "#25D366",
  },
];

export function ContactSection() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const reducedMotion = useReducedMotion();
  const [activeChannel, setActiveChannel] = useState<SocialChannelId>("tiktok");
  const [viewMode, setViewMode] = useState<"stage" | "all">("stage");
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeIndex = CHANNELS.findIndex((c) => c.id === activeChannel);

  useEffect(() => {
    if (viewMode !== "stage" || reducedMotion || !stageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, stageRef);
    return () => ctx.revert();
  }, [activeChannel, viewMode, reducedMotion]);

  const stepChannel = (delta: number) => {
    const nextIdx = (activeIndex + delta + CHANNELS.length) % CHANNELS.length;
    setActiveChannel(CHANNELS[nextIdx].id);
  };

  return (
    <section
      id="contactanos"
      className="relative overflow-hidden bg-zentrix-white py-24 text-zentrix-slate sm:py-28 lg:py-36"
    >
      {/* Subtle architectural blueprint texture */}
      <div
        className="zentrix-grid-light pointer-events-none absolute inset-0 opacity-55"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-zentrix-navy/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Editorial Heading + View Mode Toggle */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="07"
            eyebrow={
              isEn
                ? "ZENTRIX Signal Hub // Live Channels"
                : "ZENTRIX Signal Hub // Canales Oficiales"
            }
            title={isEn ? "Contact Us" : "Contáctanos"}
            description={
              isEn
                ? "Switch smoothly between our official TikTok, Instagram, and WhatsApp channels right inside this interactive stage—or expand all three at once."
                : "Explora e interactúa en vivo con nuestras cuentas oficiales de TikTok, Instagram y WhatsApp desde este escenario interactivo, o despliega los tres canales a la vez."
            }
            theme="light"
          />

          {/* Stage vs. All Channels View Switcher */}
          <div
            role="group"
            aria-label={isEn ? "Layout mode" : "Modo de visualización"}
            className="inline-flex self-start rounded-xl border border-zentrix-navy/12 bg-zentrix-light/85 p-1 font-mono text-[11px] lg:self-end"
          >
            <button
              type="button"
              onClick={() => setViewMode("stage")}
              aria-pressed={viewMode === "stage"}
              className={`rounded-lg px-3.5 py-2 font-medium uppercase tracking-[0.14em] transition-colors ${
                viewMode === "stage"
                  ? "bg-zentrix-navy text-white shadow-sm"
                  : "text-zentrix-navy/70 hover:text-zentrix-navy"
              }`}
            >
              {isEn ? "Focus stage" : "Vista enfoque"}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("all")}
              aria-pressed={viewMode === "all"}
              className={`rounded-lg px-3.5 py-2 font-medium uppercase tracking-[0.14em] transition-colors ${
                viewMode === "all"
                  ? "bg-zentrix-navy text-white shadow-sm"
                  : "text-zentrix-navy/70 hover:text-zentrix-navy"
              }`}
            >
              {isEn ? "Show all (3)" : "Ver los 3"}
            </button>
          </div>
        </div>

        {/* Interactive Architectural Signal Dock (Channel Selector) */}
        {viewMode === "stage" ? (
          <div className="mt-10">
            <div
              role="tablist"
              aria-label={isEn ? "Official social channels" : "Canales oficiales"}
              className="grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {CHANNELS.map((channel) => {
                const isSelected = activeChannel === channel.id;
                return (
                  <button
                    key={channel.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveChannel(channel.id)}
                    className={`group relative overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                      isSelected
                        ? "border-zentrix-navy bg-zentrix-navy text-white shadow-[0_16px_40px_rgba(16,43,70,0.18)]"
                        : "border-zentrix-navy/12 bg-white text-zentrix-navy hover:border-zentrix-navy/35 hover:bg-zentrix-light/40"
                    }`}
                  >
                    {/* Bottom illuminated accent indicator */}
                    <span
                      aria-hidden="true"
                      className={`absolute right-0 bottom-0 left-0 h-[3px] transition-opacity duration-300 ${
                        isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-45"
                      }`}
                      style={{ backgroundColor: channel.accent }}
                    />

                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[11px] font-semibold tracking-[0.2em] ${
                          isSelected ? "text-zentrix-gold" : "text-zentrix-navy/45"
                        }`}
                      >
                        {channel.index} {"//"} LIVE
                      </span>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: channel.accent }}
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-2 font-display text-lg font-bold">
                      {channel.name}
                    </p>
                    <p
                      className={`mt-0.5 text-xs ${
                        isSelected ? "text-white/70" : "text-zentrix-slate/70"
                      }`}
                    >
                      {isEn ? channel.subtitleEn : channel.subtitleEs}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Channel Interactive Spotlight Stage */}
            <div
              ref={stageRef}
              className="mt-6 rounded-2xl border border-zentrix-navy/10 bg-white/95 px-4 shadow-[0_12px_40px_rgba(16,43,70,0.05)] sm:px-8"
            >
              {activeChannel === "tiktok" ? <TikTokLivePanel /> : null}
              {activeChannel === "instagram" ? <InstagramLivePanel /> : null}
              {activeChannel === "whatsapp" ? <WhatsAppLivePanel /> : null}
            </div>

            {/* Bottom Stage Navigation Rail */}
            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => stepChannel(-1)}
                className="inline-flex items-center gap-2 rounded-lg border border-zentrix-navy/15 bg-white px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-zentrix-navy transition-colors hover:border-zentrix-navy hover:bg-zentrix-navy hover:text-white"
              >
                <span aria-hidden="true">←</span>
                <span>{isEn ? "Previous" : "Anterior"}</span>
              </button>

              <div className="flex items-center gap-2" aria-hidden="true">
                {CHANNELS.map((c) => (
                  <span
                    key={c.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      c.id === activeChannel ? "w-8" : "w-2 bg-zentrix-navy/20"
                    }`}
                    style={
                      c.id === activeChannel
                        ? { backgroundColor: c.accent }
                        : undefined
                    }
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => stepChannel(1)}
                className="inline-flex items-center gap-2 rounded-lg border border-zentrix-navy bg-zentrix-navy px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:border-zentrix-blue hover:bg-zentrix-blue"
              >
                <span>{isEn ? "Next channel" : "Siguiente"}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        ) : (
          /* Expanded All-3-Channels Full Showcase View */
          <div className="mt-10 divide-y divide-zentrix-navy/10">
            <TikTokLivePanel />
            <InstagramLivePanel />
            <WhatsAppLivePanel />
          </div>
        )}
      </div>
    </section>
  );
}
