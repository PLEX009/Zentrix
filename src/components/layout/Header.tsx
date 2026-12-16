"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NAV_ITEMS } from "@/src/data/zentrix";
import { getSiteData } from "@/src/data/i18n";
import { useLanguage } from "@/src/context/LanguageContext";
import { useActiveSection } from "@/src/hooks/useActiveSection";
import { BrandMark } from "@/src/components/ui/BrandMark";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Header() {
  const { locale, setLocale } = useLanguage();
  const { navItems } = getSiteData(locale);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-zentrix-navy/92 backdrop-blur-md border-b border-white/10 py-3.5 shadow-[0_12px_36px_rgba(9,27,45,0.28)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 sm:px-8 lg:px-10">
        {/* Left: Brand Mark */}
        <Link
          href="/#inicio"
          aria-label={
            locale === "en" ? "ZENTRIX — Back to top" : "ZENTRIX — Volver al inicio"
          }
          className="group focus-visible:outline-zentrix-gold"
        >
          <BrandMark variant="light" />
        </Link>

        {/* Center: Centered Desktop Navigation (including Contáctanos) */}
        <nav
          aria-label={locale === "en" ? "Main navigation" : "Navegación principal"}
          className="hidden lg:flex lg:items-center lg:justify-center lg:gap-0.5 xl:gap-1"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className={`relative whitespace-nowrap px-2.5 py-2 text-[13px] font-medium tracking-[0.02em] transition-colors xl:px-3.5 ${
                  isActive ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute right-2.5 bottom-0 left-2.5 h-[1.5px] bg-zentrix-gold transition-transform duration-300 origin-left xl:right-3.5 xl:left-3.5 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Spacer for mobile grid alignment */}
        <div className="lg:hidden" aria-hidden="true" />

        {/* Right: Desktop "Iniciar proyecto" button (no functionality for now) + ESP/ENG Switcher */}
        <div className="hidden lg:flex lg:items-center lg:gap-3">
          <button
            type="button"
            aria-disabled="true"
            className="group relative inline-flex cursor-default items-center gap-2.5 whitespace-nowrap border border-zentrix-gold/70 bg-zentrix-navy-elevated/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-zentrix-gold hover:bg-zentrix-gold hover:text-zentrix-navy"
          >
            <span>{locale === "en" ? "Start project" : "Iniciar proyecto"}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <path
                d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="square"
              />
            </svg>
          </button>

          {/* Language Toggle: ESP / ENG */}
          <div
            role="group"
            aria-label={locale === "en" ? "Language selector" : "Selector de idioma"}
            className="inline-flex items-center border border-white/20 bg-white/[0.04] p-0.5 font-mono text-[11px] font-semibold tracking-[0.14em]"
          >
            <button
              type="button"
              onClick={() => setLocale("es")}
              aria-pressed={locale === "es"}
              className={`px-2.5 py-2 transition-colors ${
                locale === "es"
                  ? "bg-zentrix-gold text-zentrix-navy"
                  : "text-white/65 hover:text-white"
              }`}
            >
              ESP
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`px-2.5 py-2 transition-colors ${
                locale === "en"
                  ? "bg-zentrix-gold text-zentrix-navy"
                  : "text-white/65 hover:text-white"
              }`}
            >
              ENG
            </button>
          </div>
        </div>

        {/* Mobile Right Controls: Iniciar proyecto (no action yet) + ESP/ENG + Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            aria-disabled="true"
            className="inline-flex cursor-default items-center gap-1.5 whitespace-nowrap border border-zentrix-gold/70 bg-zentrix-navy-elevated/60 px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-zentrix-gold hover:text-zentrix-navy"
          >
            <span>{locale === "en" ? "Start project" : "Iniciar proyecto"}</span>
          </button>

          <button
            type="button"
            onClick={() => setLocale(locale === "es" ? "en" : "es")}
            aria-label={
              locale === "es" ? "Switch language to English" : "Cambiar idioma a Español"
            }
            className="border border-white/20 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-zentrix-gold transition-colors hover:border-zentrix-gold"
          >
            {locale === "es" ? "ESP" : "ENG"}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="zentrix-mobile-drawer"
            aria-label={
              mobileMenuOpen
                ? locale === "en"
                  ? "Close navigation menu"
                  : "Cerrar menú de navegación"
                : locale === "en"
                  ? "Open navigation menu"
                  : "Abrir menú de navegación"
            }
            className="inline-flex h-9 w-9 items-center justify-center border border-white/20 bg-white/[0.04] text-white transition-colors hover:border-zentrix-gold"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {mobileMenuOpen ? (
                <path
                  d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
              ) : (
                <path
                  d="M3 5.5H17M3 10H17M7.5 14.5H17"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Centered Mobile Sidebar / Drawer Navigation */}
      <div
        id="zentrix-mobile-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-x-0 top-[64px] bottom-0 z-40 h-[calc(100dvh-64px)] bg-zentrix-navy-deep/98 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto opacity-100 translate-y-0"
            : "pointer-events-none opacity-0 -translate-y-3"
        }`}
      >
        <div className="zentrix-grid-dark flex h-full flex-col items-center justify-between overflow-y-auto px-6 py-8 text-center">
          <div className="w-full max-w-sm">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.24em] text-zentrix-gold">
              {locale === "en" ? "Navigation Architecture" : "Arquitectura de Navegación"}
            </p>
            <nav
              aria-label={locale === "en" ? "Mobile navigation" : "Navegación móvil"}
              className="divide-y divide-white/10 border-y border-white/10"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={`/#${item.id}`}
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-3 py-4 transition-colors hover:text-zentrix-gold"
                  >
                    <span className="font-mono text-xs text-zentrix-gold/90">
                      {item.index}
                    </span>
                    <span
                      className={`font-display text-xl font-medium ${
                        isActive ? "text-white" : "text-white/80"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 w-full max-w-sm border-t border-white/10 pt-6">
            <div className="mb-4 flex items-center justify-center gap-2">
              <button
                type="button"
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={() => setLocale("es")}
                className={`border px-4 py-2 font-mono text-xs font-semibold tracking-[0.16em] ${
                  locale === "es"
                    ? "border-zentrix-gold bg-zentrix-gold text-zentrix-navy"
                    : "border-white/20 text-white/70"
                }`}
              >
                ESP
              </button>
              <button
                type="button"
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={() => setLocale("en")}
                className={`border px-4 py-2 font-mono text-xs font-semibold tracking-[0.16em] ${
                  locale === "en"
                    ? "border-zentrix-gold bg-zentrix-gold text-zentrix-navy"
                    : "border-white/20 text-white/70"
                }`}
              >
                ENG
              </button>
            </div>

            <button
              type="button"
              aria-disabled="true"
              tabIndex={mobileMenuOpen ? 0 : -1}
              className="flex w-full cursor-default items-center justify-center gap-2 border border-zentrix-gold/80 bg-zentrix-navy-elevated px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-zentrix-gold hover:text-zentrix-navy"
            >
              <span>{locale === "en" ? "Start project" : "Iniciar proyecto"}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
