"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/src/context/LanguageContext";
import { fetchAdminSession } from "@/src/services/adminService";

type TaskbarView = "menu" | "preferences";

function MiniOctopusEmblem() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Flowing tentacles */}
      <path
        d="M13 21.5C9.5 23 6.5 21.5 5 18.5M14.5 23C10.5 26 7.5 27.5 5.5 26M16 24C14 27.5 12 30 9.5 30.5M23 21.5C26.5 23 29.5 21.5 31 18.5M21.5 23C25.5 26 28.5 27.5 30.5 26M20 24C22 27.5 24 30 26.5 30.5"
        stroke="#318CE7"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Sculpted faceted head */}
      <path
        d="M18 5L24.5 9L26 16.5L22.5 22.5L18 24.5L13.5 22.5L10 16.5L11.5 9L18 5Z"
        fill="#1769AA"
        stroke="#7DD3FC"
        strokeOpacity="0.65"
        strokeWidth="1"
      />
      {/* Left brighter facet */}
      <polygon points="18,5.6 12,9.3 13.5,16.5 18,14.5" fill="#318CE7" />
      {/* Luminous cyan eyes */}
      <polygon points="13.5,16.8 16.2,17.2 16.8,19 14.3,18.8" fill="#5EEAD4" />
      <polygon points="22.5,16.8 19.8,17.2 19.2,19 21.7,18.8" fill="#5EEAD4" />
      {/* Core gold dot */}
      <rect
        x="17"
        y="20.6"
        width="2"
        height="2"
        transform="rotate(45 18 21.6)"
        fill="#C6A45C"
      />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M5.25 3.25L9 7L5.25 10.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 15.25A3.25 3.25 0 1 0 12 8.75a3.25 3.25 0 0 0 0 6.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Barra de tareas flotante de ZENTRIX ubicada en la esquina inferior derecha.
 * Botón circular con el emblema del pulpo que despliega accesos rápidos,
 * navegación directa a la ventana centrada de /login y Preferencias.
 */
export function OctopusTaskbar() {
  const { locale, setLocale } = useLanguage();
  const isEn = locale === "en";

  const [open, setOpen] = useState(false);
  const [view, setView] = useState<TaskbarView>("menu");
  const [isAdminSignedIn, setIsAdminSignedIn] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    let active = true;
    fetchAdminSession()
      .then((res) => {
        if (active) setIsAdminSignedIn(res.authenticated);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        setView("menu");
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setView("menu");
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (!next) {
        setView("menu");
      }
      return next;
    });
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className="fixed right-5 bottom-5 z-50 flex flex-col items-end"
    >
      {/* Floating Popover Panel */}
      {open ? (
        <div
          role="dialog"
          aria-label={isEn ? "ZENTRIX quick taskbar" : "Barra de tareas ZENTRIX"}
          className="mb-3 w-[272px] overflow-hidden rounded-2xl border border-zentrix-navy/12 bg-white text-zentrix-navy shadow-[0_20px_54px_rgba(9,27,45,0.28)]"
        >
          {view === "menu" ? (
            <div>
              {/* Top Status / Metadata rows */}
              <div className="space-y-2.5 px-4 pt-4 pb-3 text-[13px]">
                <div className="flex items-center justify-between text-zentrix-slate/65">
                  <span>{isEn ? "Platform" : "Plataforma"}</span>
                  <span className="font-medium text-zentrix-slate/85">
                    ZENTRIX Core
                  </span>
                </div>
                <div className="flex items-center justify-between text-zentrix-slate/65">
                  <span>{isEn ? "Language" : "Idioma"}</span>
                  <span className="font-mono text-xs font-semibold text-zentrix-blue">
                    {locale === "es" ? "ESP" : "ENG"}
                  </span>
                </div>
              </div>

              {/* Primary Interactive Menu Actions */}
              <div className="px-2 pb-2 text-[14px]">
                <Link
                  href={isAdminSignedIn ? "/admin" : "/login"}
                  onClick={() => {
                    setOpen(false);
                    setView("menu");
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2.5 text-left font-medium text-zentrix-navy transition-colors hover:bg-zentrix-light"
                >
                  <span>
                    {isAdminSignedIn
                      ? isEn
                        ? "Admin Panel"
                        : "Panel Administrador"
                      : isEn
                        ? "Sign in"
                        : "Iniciar sesión"}
                  </span>
                  <span className="text-zentrix-slate/55">
                    <ChevronRightIcon />
                  </span>
                </Link>

                <Link
                  href="/core-architecture"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2.5 text-left font-medium text-zentrix-navy transition-colors hover:bg-zentrix-light"
                >
                  <span>Core Architecture</span>
                  <span className="text-zentrix-slate/55">
                    <ChevronRightIcon />
                  </span>
                </Link>

                <Link
                  href="/#contactanos"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2.5 text-left font-medium text-zentrix-navy transition-colors hover:bg-zentrix-light"
                >
                  <span>{isEn ? "Contact Us" : "Contáctanos"}</span>
                  <span className="text-zentrix-slate/55">
                    <ChevronRightIcon />
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={handleScrollTop}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2.5 text-left font-medium text-zentrix-navy transition-colors hover:bg-zentrix-light"
                >
                  <span>{isEn ? "Back to top" : "Volver arriba"}</span>
                  <span className="text-zentrix-slate/55">
                    <ChevronRightIcon />
                  </span>
                </button>
              </div>

              {/* Bottom Divider + Preferences Footer Row */}
              <div className="border-t border-zentrix-navy/10 p-2">
                <button
                  type="button"
                  onClick={() => setView("preferences")}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2.5 text-left text-[14px] font-medium text-zentrix-navy transition-colors hover:bg-zentrix-light"
                >
                  <span>{isEn ? "Preferences" : "Preferencias"}</span>
                  <span className="text-zentrix-slate/65">
                    <GearIcon />
                  </span>
                </button>
              </div>
            </div>
          ) : null}

          {view === "preferences" ? (
            <div className="p-4">
              <div className="mb-3 flex items-center justify-between border-b border-zentrix-navy/10 pb-2.5">
                <button
                  type="button"
                  onClick={() => setView("menu")}
                  className="font-mono text-[11px] font-medium text-zentrix-blue hover:text-zentrix-navy"
                >
                  ← {isEn ? "Back" : "Volver"}
                </button>
                <span className="font-display text-xs font-semibold text-zentrix-navy">
                  {isEn ? "Preferences" : "Preferencias"}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zentrix-slate">
                    {isEn ? "System language" : "Idioma del sistema"}
                  </span>
                  <div className="inline-flex rounded-lg border border-zentrix-navy/15 bg-zentrix-light p-0.5 font-mono text-[10px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setLocale("es")}
                      className={`rounded-md px-2.5 py-1 transition-colors ${
                        locale === "es"
                          ? "bg-zentrix-navy text-white"
                          : "text-zentrix-navy/65 hover:text-zentrix-navy"
                      }`}
                    >
                      ESP
                    </button>
                    <button
                      type="button"
                      onClick={() => setLocale("en")}
                      className={`rounded-md px-2.5 py-1 transition-colors ${
                        locale === "en"
                          ? "bg-zentrix-navy text-white"
                          : "text-zentrix-navy/65 hover:text-zentrix-navy"
                      }`}
                    >
                      ENG
                    </button>
                  </div>
                </div>

                <p className="rounded-lg bg-zentrix-light/70 p-2.5 text-[11px] leading-relaxed text-zentrix-slate/75">
                  {isEn
                    ? "Additional ZENTRIX workspace tools and shortcuts will appear here as modules are added."
                    : "Aquí se irán incorporando nuevas herramientas y accesos de ZENTRIX a medida que crezca la plataforma."}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Compact Circular Floating Octopus Button */}
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={
          open
            ? isEn
              ? "Close ZENTRIX taskbar"
              : "Cerrar barra de tareas ZENTRIX"
            : isEn
              ? "Open ZENTRIX taskbar"
              : "Abrir barra de tareas ZENTRIX"
        }
        className={`group flex h-11 w-11 items-center justify-center rounded-full border-2 bg-[#0B1726] shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-all duration-200 hover:scale-105 ${
          open
            ? "border-zentrix-gold ring-4 ring-zentrix-gold/20"
            : "border-white/20 hover:border-zentrix-electric"
        }`}
      >
        <span className="transition-transform duration-300 group-hover:scale-105">
          <MiniOctopusEmblem />
        </span>
      </button>
    </div>
  );
}
