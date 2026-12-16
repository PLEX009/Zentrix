"use client";

import { useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import { SectionHeader } from "@/src/components/ui/SectionHeader";
import { TikTokLivePanel } from "@/src/components/social/TikTokLivePanel";
import { InstagramLivePanel } from "@/src/components/social/InstagramLivePanel";
import { WhatsAppLivePanel } from "@/src/components/social/WhatsAppLivePanel";

type SocialChannelTab = "tiktok" | "instagram" | "whatsapp";

const CHANNEL_TABS: readonly { id: SocialChannelTab; label: string }[] = [
  { id: "tiktok", label: "TikTok" },
  { id: "instagram", label: "Instagram" },
  { id: "whatsapp", label: "WhatsApp" },
];

export function ContactSection() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [mobileTab, setMobileTab] = useState<SocialChannelTab>("whatsapp");

  return (
    <section
      id="contactanos"
      className="relative overflow-hidden bg-zentrix-navy py-24 text-white sm:py-28 lg:py-36"
    >
      <div className="zentrix-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zentrix-gold/70 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="07"
          eyebrow={
            isEn
              ? "US // Live Interactive API Channels"
              : "US // Canales Interactivos por API"
          }
          title={isEn ? "Contact Us" : "Contáctanos"}
          description={
            isEn
              ? "Interact directly with our TikTok content, Instagram feed, and WhatsApp channel right from the page. Whenever you want to explore more, jump straight into each official platform."
              : "Interactúa directamente con nuestro contenido de TikTok, publicaciones de Instagram y canal de WhatsApp sin salir de la página. Si quieres explorar más, accede directamente a cada plataforma."
          }
          theme="dark"
          align="split"
        />

        {/* Mobile Channel Switcher (Dedicated smartphone UX) */}
        <div
          className="mt-10 grid grid-cols-3 gap-2 lg:hidden"
          role="tablist"
          aria-label="Canales interactivos de contacto"
        >
          {CHANNEL_TABS.map((tab) => {
            const isSelected = mobileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setMobileTab(tab.id)}
                className={`border py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                  isSelected
                    ? "border-zentrix-gold bg-zentrix-gold/15 text-zentrix-gold"
                    : "border-white/15 bg-white/[0.02] text-white/65"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Mobile Active Panel */}
        <div className="mt-5 lg:hidden">
          {mobileTab === "tiktok" ? <TikTokLivePanel /> : null}
          {mobileTab === "instagram" ? <InstagramLivePanel /> : null}
          {mobileTab === "whatsapp" ? <WhatsAppLivePanel /> : null}
        </div>

        {/* Desktop 3-Channel Live Interactive Grid */}
        <div className="mt-14 hidden lg:grid lg:grid-cols-3 lg:gap-6">
          <TikTokLivePanel />
          <InstagramLivePanel />
          <WhatsAppLivePanel />
        </div>
      </div>
    </section>
  );
}
