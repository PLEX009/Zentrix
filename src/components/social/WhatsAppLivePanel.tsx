"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import type { WhatsAppStatusResponse } from "@/src/types/social";
import {
  fetchWhatsAppStatus,
  sendWhatsAppMessage,
} from "@/src/services/socialService";
import { SocialShowcaseRow } from "@/src/components/social/SocialShowcaseRow";

interface ChatBubble {
  readonly id: string;
  readonly sender: "zentrix" | "user";
  readonly text: string;
  readonly handoffUrl?: string;
  readonly messageId?: string;
}

const WHATSAPP_ICON = (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91A9.89 9.89 0 0 0 12.04 2zm5.77 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.93-4.3-5.08-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.07.12.07.72-.17 1.4z" />
  </svg>
);

export function WhatsAppLivePanel() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const quickTopics = isEn
    ? ["Custom software", "Enterprise platform", "API integration", "Tech consulting"]
    : ["Software a medida", "Plataforma empresarial", "Integración de APIs", "Consultoría técnica"];

  const [status, setStatus] = useState<WhatsAppStatusResponse | null>(null);
  const [messages, setMessages] = useState<ChatBubble[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let active = true;
    fetchWhatsAppStatus()
      .then((data) => {
        if (active) setStatus(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const dispatchMessage = async (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean || sending) return;

    const userBubbleId = `u-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: userBubbleId, sender: "user", text: clean },
    ]);
    setDraft("");
    setSending(true);

    try {
      const result = await sendWhatsAppMessage({ message: clean });
      setMessages((prev) => [
        ...prev,
        {
          id: `z-${Date.now()}`,
          sender: "zentrix",
          text: result.message,
          handoffUrl: result.handoffUrl,
          messageId: result.messageId,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "zentrix",
          text: isEn
            ? "Could not reach the API right now. You can open WhatsApp directly below."
            : "No se pudo contactar la API en este momento. Puedes abrir WhatsApp directamente abajo.",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void dispatchMessage(draft);
  };

  const directUrl = status?.directUrl ?? "https://web.whatsapp.com/";
  const displayPhone =
    status?.displayPhone ?? (isEn ? "ZENTRIX WhatsApp Business" : "WhatsApp Oficial ZENTRIX");

  return (
    <SocialShowcaseRow
      id="canal-whatsapp"
      eyebrowHandle="WHATSAPP BUSINESS"
      eyebrowSuffix={isEn ? "DIRECT CHANNEL" : "CANAL DIRECTO"}
      title={isEn ? "ZENTRIX on WhatsApp" : "ZENTRIX en WhatsApp"}
      description={
        isEn
          ? "Start a live technical conversation with our engineering team right here without leaving the page."
          : "Inicia una conversación técnica en vivo con nuestro equipo directamente desde aquí sin salir de la página."
      }
      bullets={
        isEn
          ? [
              {
                lead: "Direct engineering dialogue",
                text: "Discuss scope, architecture, and feasibility straight with technical specialists.",
              },
              {
                lead: "Interactive API messaging",
                text: "Send your inquiry via our WhatsApp Cloud API endpoint or pick a quick topic.",
              },
              {
                lead: "Seamless continuity",
                text: "Jump into your WhatsApp app anytime with your conversation context prefilled.",
              },
            ]
          : [
              {
                lead: "Diálogo técnico directo",
                text: "Resuelve dudas sobre arquitectura, alcance y viabilidad sin intermediarios.",
              },
              {
                lead: "Mensajería interactiva por API",
                text: "Envía tu consulta mediante nuestra API de WhatsApp o elige un tema rápido.",
              },
              {
                lead: "Continuidad inmediata",
                text: "Si prefieres seguir desde tu teléfono o escritorio, abre el hilo directo en WhatsApp.",
              },
            ]
      }
      ctaOverline={isEn ? "OFFICIAL WHATSAPP" : "WHATSAPP OFICIAL"}
      ctaLabel={isEn ? "Chat with ZENTRIX" : "Chatear con ZENTRIX"}
      profileUrl={directUrl}
      cardHandle={displayPhone}
      cardStatusText={
        status?.cloudApiConfigured
          ? "WhatsApp Cloud API Activa"
          : isEn
            ? "Official WhatsApp Channel"
            : "Canal Oficial WhatsApp"
      }
      cardActionLabel={isEn ? "Open chat" : "Abrir chat"}
      accentColor="#25D366"
      icon={WHATSAPP_ICON}
    >
      <div className="rounded-xl border border-zentrix-navy/10 bg-zentrix-light/45 p-3 sm:p-4">
        <div className="flex h-[370px] flex-col justify-between overflow-hidden rounded-lg border border-zentrix-navy/10 bg-white">
          {/* Interactive Message Feed */}
          <div
            className="flex-1 space-y-3 overflow-y-auto bg-[#F4F7FA] p-4"
            aria-live="polite"
          >
            <div className="flex flex-col items-start">
              <div className="max-w-[88%] rounded-xl rounded-tl-none border border-zentrix-navy/10 bg-white px-4 py-3 text-xs leading-relaxed text-zentrix-slate shadow-sm">
                <p className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-zentrix-blue">
                  ZENTRIX Engineering
                </p>
                <p>
                  {isEn
                    ? "Hello! Write your inquiry directly here to interact with our WhatsApp channel."
                    : "¡Hola! Escribe tu consulta directamente aquí para interactuar con nuestro canal de WhatsApp."}
                </p>
              </div>
            </div>

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-4 py-2.5 text-xs leading-relaxed shadow-sm ${
                    msg.sender === "user"
                      ? "rounded-tr-none bg-zentrix-navy text-white"
                      : "rounded-tl-none border border-zentrix-navy/10 bg-white text-zentrix-slate"
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.messageId ? (
                    <p className="mt-1.5 font-mono text-[10px] text-emerald-600">
                      ID: {msg.messageId}
                    </p>
                  ) : null}
                  {msg.handoffUrl ? (
                    <a
                      href={msg.handoffUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[#25D366]/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700 transition-colors hover:bg-[#25D366]/25"
                    >
                      <span>{isEn ? "Continue on WhatsApp" : "Continuar en WhatsApp"}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Topic Chips + Message Composer */}
          <div className="border-t border-zentrix-navy/10 bg-white p-3">
            <div className="mb-2.5 flex flex-wrap gap-1.5">
              {quickTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  disabled={sending}
                  onClick={() =>
                    void dispatchMessage(
                      isEn
                        ? `Hello ZENTRIX, I'd like to inquire about: ${topic}.`
                        : `Hola ZENTRIX, quiero consultar sobre: ${topic}.`
                    )
                  }
                  className="rounded-md border border-zentrix-navy/15 bg-zentrix-light/70 px-2.5 py-1 text-[11px] font-medium text-zentrix-navy transition-colors hover:border-zentrix-blue hover:bg-zentrix-blue hover:text-white disabled:opacity-45"
                >
                  {topic}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
              <label htmlFor="whatsapp-live-input" className="sr-only">
                {isEn
                  ? "Write a message for ZENTRIX WhatsApp"
                  : "Escribe un mensaje para WhatsApp de ZENTRIX"}
              </label>
              <input
                id="whatsapp-live-input"
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  isEn ? "Type your message here..." : "Escribe tu mensaje aquí..."
                }
                className="min-w-0 flex-1 rounded-lg border border-zentrix-navy/15 bg-zentrix-light/50 px-3.5 py-2 text-xs text-zentrix-navy placeholder:text-zentrix-slate/50 focus:border-zentrix-blue focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending || draft.trim().length < 2}
                className="shrink-0 rounded-lg bg-zentrix-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zentrix-blue disabled:cursor-not-allowed disabled:opacity-40"
              >
                {sending ? "..." : isEn ? "Send" : "Enviar"}
              </button>
            </form>
          </div>
        </div>

        {/* Clean Bottom Platform Strip matching reference card */}
        <div className="mt-3 flex items-center justify-between border-t border-zentrix-navy/10 pt-3">
          <div>
            <p className="font-display text-sm font-bold text-zentrix-navy">
              WhatsApp
            </p>
            <p className="text-[11px] text-zentrix-slate/65">
              {status?.cloudApiConfigured
                ? isEn
                  ? "Connected via Meta WhatsApp Cloud API"
                  : "Conectado vía Meta WhatsApp Cloud API"
                : isEn
                  ? "Interactive channel & direct handoff"
                  : "Canal interactivo y enlace directo"}
            </p>
          </div>
          <a
            href={directUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#25D366] px-4 py-2 text-xs font-semibold text-zentrix-navy-deep transition-opacity hover:opacity-90"
          >
            {isEn ? "Open WhatsApp" : "Abrir WhatsApp"}
          </a>
        </div>
      </div>
    </SocialShowcaseRow>
  );
}
