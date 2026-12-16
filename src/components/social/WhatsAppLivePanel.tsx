"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import type { WhatsAppStatusResponse } from "@/src/types/social";
import {
  fetchWhatsAppStatus,
  sendWhatsAppMessage,
} from "@/src/services/socialService";

interface ChatBubble {
  readonly id: string;
  readonly sender: "zentrix" | "user";
  readonly text: string;
  readonly handoffUrl?: string;
  readonly messageId?: string;
}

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
          text: "No se pudo contactar la API en este momento. Puedes abrir WhatsApp directamente abajo.",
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

  return (
    <article className="flex h-full flex-col justify-between border border-white/14 bg-zentrix-navy-deep/90 text-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91A9.89 9.89 0 0 0 12.04 2zm5.77 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.93-4.3-5.08-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.07.12.07.72-.17 1.4z" />
            </svg>
          </span>
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              WhatsApp
            </h3>
            <p className="font-mono text-[10px] tracking-[0.16em] text-white/55">
              {status?.displayPhone ?? "WHATSAPP CLOUD API"}
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
            status?.cloudApiConfigured
              ? "border-emerald-400/60 text-emerald-300"
              : "border-zentrix-gold/50 text-zentrix-gold"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
          {status?.cloudApiConfigured ? "Cloud API" : isEn ? "Live chat" : "Chat activo"}
        </span>
      </div>

      {/* Interactive Chat Area */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex h-[360px] flex-col justify-between border border-white/10 bg-[#071524]">
          {/* Messages feed */}
          <div
            className="flex-1 space-y-3 overflow-y-auto p-4"
            aria-live="polite"
          >
            <div className="flex flex-col items-start">
              <div className="max-w-[88%] border border-white/12 bg-zentrix-navy/85 px-3.5 py-2.5 text-xs leading-relaxed text-white/85">
                <p>
                  {isEn
                    ? "Hello, we are the ZENTRIX engineering team. Type your inquiry right here to interact directly with our WhatsApp channel."
                    : "Hola, somos el equipo de ingeniería de ZENTRIX. Escribe tu consulta directamente aquí para interactuar con nuestro canal de WhatsApp."}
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
                  className={`max-w-[88%] border px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "border-zentrix-electric/50 bg-zentrix-blue/40 text-white"
                      : "border-white/12 bg-zentrix-navy/85 text-white/85"
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.messageId ? (
                    <p className="mt-1.5 font-mono text-[9px] text-emerald-300">
                      ID: {msg.messageId}
                    </p>
                  ) : null}
                  {msg.handoffUrl ? (
                    <a
                      href={msg.handoffUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 border border-emerald-400/50 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] text-emerald-300 transition-colors hover:bg-emerald-500/25"
                    >
                      <span>{isEn ? "Continue on WhatsApp" : "Continuar en WhatsApp"}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          {/* Quick-topic chips + Live input */}
          <div className="border-t border-white/10 bg-zentrix-navy/55 p-3">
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
                  className="border border-white/12 bg-white/[0.03] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-white/70 transition-colors hover:border-zentrix-gold hover:text-zentrix-gold disabled:opacity-40"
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
                className="min-w-0 flex-1 border border-white/15 bg-[#071524] px-3 py-2 text-xs text-white placeholder:text-white/35 focus:border-zentrix-gold focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending || draft.trim().length < 2}
                className="shrink-0 bg-emerald-600 px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-45"
              >
                {sending ? "..." : isEn ? "Send" : "Enviar"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Direct Action to WhatsApp */}
      <div className="border-t border-white/10 bg-[#071524] px-5 py-4">
        <a
          href={directUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex w-full items-center justify-between border border-emerald-400/45 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-300 transition-colors hover:border-emerald-300 hover:bg-emerald-500/15"
        >
          <span>{isEn ? "Open WhatsApp directly" : "Abrir WhatsApp directo"}</span>
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>
      </div>
    </article>
  );
}
