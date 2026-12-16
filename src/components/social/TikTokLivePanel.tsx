"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import type { TikTokFeedResponse } from "@/src/types/social";
import { fetchTikTokFeed } from "@/src/services/socialService";

export function TikTokLivePanel() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [feed, setFeed] = useState<TikTokFeedResponse | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [testUrl, setTestUrl] = useState("");
  const [previewError, setPreviewError] = useState("");

  useEffect(() => {
    let active = true;
    fetchTikTokFeed()
      .then((data) => {
        if (active) {
          setFeed(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLoadPreview = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!testUrl.trim()) return;
    setPreviewError("");
    setLoading(true);
    try {
      const result = await fetchTikTokFeed(testUrl.trim());
      if (!result.ok || result.videos.length === 0) {
        setPreviewError(result.message ?? "No se pudo cargar ese video de TikTok.");
      } else {
        setFeed(result);
        setActiveIndex(0);
        setTestUrl("");
      }
    } catch {
      setPreviewError("Error al consultar la API de TikTok.");
    } finally {
      setLoading(false);
    }
  };

  const activeVideo = feed?.videos[activeIndex] ?? null;
  const profileUrl = feed?.profileUrl ?? "https://www.tiktok.com/";
  const handle = feed?.handle ?? "@zentrix";

  return (
    <article className="flex h-full flex-col justify-between border border-white/14 bg-zentrix-navy-deep/90 text-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center border border-white/15 bg-black/50 text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
            </svg>
          </span>
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              TikTok
            </h3>
            <p className="font-mono text-[10px] tracking-[0.16em] text-white/55">
              {handle} · API OEMBED
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
            activeVideo
              ? "border-zentrix-electric/60 text-zentrix-electric"
              : "border-zentrix-gold/50 text-zentrix-gold"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
          {activeVideo ? (isEn ? "Live" : "En vivo") : isEn ? "API ready" : "API lista"}
        </span>
      </div>

      {/* Interactive Player Stage */}
      <div className="flex flex-1 flex-col p-5">
        {loading ? (
          <div className="flex h-[360px] items-center justify-center border border-white/10 bg-[#071524]">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
              {isEn ? "Connecting TikTok API..." : "Conectando API de TikTok..."}
            </span>
          </div>
        ) : activeVideo ? (
          <div className="flex flex-1 flex-col">
            <div className="relative h-[360px] w-full overflow-hidden border border-white/12 bg-black">
              <iframe
                key={activeVideo.id}
                src={activeVideo.embedUrl}
                title={activeVideo.title}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-white/80">
              {activeVideo.title}
            </p>

            {feed && feed.videos.length > 1 ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {feed.videos.map((vid, idx) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                      idx === activeIndex
                        ? "border-zentrix-gold bg-zentrix-gold/15 text-zentrix-gold"
                        : "border-white/15 text-white/60 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    Video 0{idx + 1}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="flex h-[360px] flex-col justify-between border border-white/10 bg-[#071524] p-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-gold">
                {isEn ? "Active endpoint" : "Endpoint activo"} · /api/social/tiktok
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                {isEn
                  ? "Interactive player powered by TikTok's official oEmbed API."
                  : "Reproductor interactivo conectado a la API oEmbed oficial de TikTok."}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/55">
                {isEn
                  ? "TikTok API ready. Set ZENTRIX_TIKTOK_VIDEO_URLS in .env.local to load official videos directly into this player."
                  : feed?.message}
              </p>
            </div>

            {/* Interactive live test loader via our TikTok API */}
            <form onSubmit={handleLoadPreview} className="space-y-2.5 border-t border-white/10 pt-4">
              <label
                htmlFor="tiktok-preview-url"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/65"
              >
                {isEn ? "Test a TikTok video via live API" : "Probar video por API en vivo"}
              </label>
              <div className="flex gap-2">
                <input
                  id="tiktok-preview-url"
                  type="url"
                  value={testUrl}
                  onChange={(e) => setTestUrl(e.target.value)}
                  placeholder="https://www.tiktok.com/@.../video/..."
                  className="min-w-0 flex-1 border border-white/15 bg-zentrix-navy/70 px-3 py-2 text-xs text-white placeholder:text-white/30 focus:border-zentrix-gold focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 border border-zentrix-electric bg-zentrix-electric/20 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-zentrix-electric"
                >
                  {isEn ? "Load" : "Cargar"}
                </button>
              </div>
              {previewError ? (
                <p className="text-[11px] text-red-300">{previewError}</p>
              ) : null}
            </form>
          </div>
        )}
      </div>

      {/* Direct Action to TikTok Profile */}
      <div className="border-t border-white/10 bg-[#071524] px-5 py-4">
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex w-full items-center justify-between border border-white/20 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:border-zentrix-gold hover:text-zentrix-gold"
        >
          <span>{isEn ? "See more on TikTok" : "Ver más en TikTok"}</span>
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
