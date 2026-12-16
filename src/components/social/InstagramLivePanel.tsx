"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import type { InstagramFeedResponse } from "@/src/types/social";
import { fetchInstagramFeed } from "@/src/services/socialService";

export function InstagramLivePanel() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [feed, setFeed] = useState<InstagramFeedResponse | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [testUrl, setTestUrl] = useState("");
  const [previewError, setPreviewError] = useState("");

  useEffect(() => {
    let active = true;
    fetchInstagramFeed()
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
      const result = await fetchInstagramFeed(testUrl.trim());
      if (!result.ok || result.items.length === 0) {
        setPreviewError(result.message ?? "No se pudo cargar esa publicación.");
      } else {
        setFeed(result);
        setActiveIndex(0);
        setTestUrl("");
      }
    } catch {
      setPreviewError("Error al consultar la API de Instagram.");
    } finally {
      setLoading(false);
    }
  };

  const activeItem = feed?.items[activeIndex] ?? null;
  const profileUrl = feed?.profileUrl ?? "https://www.instagram.com/";
  const handle = feed?.handle ?? "@zentrix";

  return (
    <article className="flex h-full flex-col justify-between border border-white/14 bg-zentrix-navy-deep/90 text-white">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center border border-white/15 bg-zentrix-navy text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Instagram
            </h3>
            <p className="font-mono text-[10px] tracking-[0.16em] text-white/55">
              {handle} · GRAPH / EMBED API
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
            activeItem
              ? "border-zentrix-electric/60 text-zentrix-electric"
              : "border-zentrix-gold/50 text-zentrix-gold"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
          {activeItem ? (isEn ? "Live" : "En vivo") : isEn ? "API ready" : "API lista"}
        </span>
      </div>

      {/* Interactive Feed / Embed Stage */}
      <div className="flex flex-1 flex-col p-5">
        {loading ? (
          <div className="flex h-[360px] items-center justify-center border border-white/10 bg-[#071524]">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
              {isEn ? "Connecting Instagram API..." : "Conectando API de Instagram..."}
            </span>
          </div>
        ) : activeItem ? (
          <div className="flex flex-1 flex-col">
            {activeItem.mediaType === "EMBED" && activeItem.embedUrl ? (
              <div className="relative h-[360px] w-full overflow-hidden border border-white/12 bg-white">
                <iframe
                  key={activeItem.id}
                  src={activeItem.embedUrl}
                  title={`Instagram ${activeItem.id}`}
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="flex h-[360px] flex-col overflow-hidden border border-white/12 bg-[#071524]">
                <div className="relative flex-1 overflow-hidden bg-black">
                  {activeItem.mediaType === "VIDEO" && activeItem.mediaUrl ? (
                    <video
                      key={activeItem.id}
                      src={activeItem.mediaUrl}
                      poster={activeItem.thumbnailUrl}
                      controls
                      playsInline
                      className="h-full w-full object-contain"
                    />
                  ) : activeItem.mediaUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={activeItem.mediaUrl}
                      alt={activeItem.caption}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="border-t border-white/10 p-3">
                  <p className="line-clamp-2 text-xs leading-relaxed text-white/80">
                    {activeItem.caption}
                  </p>
                </div>
              </div>
            )}

            {feed && feed.items.length > 1 ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {feed.items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                      idx === activeIndex
                        ? "border-zentrix-gold bg-zentrix-gold/15 text-zentrix-gold"
                        : "border-white/15 text-white/60 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    Post 0{idx + 1}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="flex h-[360px] flex-col justify-between border border-white/10 bg-[#071524] p-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-gold">
                {isEn ? "Active endpoint" : "Endpoint activo"} · /api/social/instagram
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                {isEn
                  ? "Interactive feed powered by Instagram Graph API and official reel/post embeds."
                  : "Visor interactivo conectado a Instagram Graph API y embeds oficiales de reels y publicaciones."}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/55">
                {isEn
                  ? "Instagram API ready. Set ZENTRIX_INSTAGRAM_ACCESS_TOKEN or ZENTRIX_INSTAGRAM_POST_URLS in .env.local to stream live posts."
                  : feed?.message}
              </p>
            </div>

            <form onSubmit={handleLoadPreview} className="space-y-2.5 border-t border-white/10 pt-4">
              <label
                htmlFor="instagram-preview-url"
                className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/65"
              >
                {isEn ? "Test a post or reel via live API" : "Probar post o reel por API en vivo"}
              </label>
              <div className="flex gap-2">
                <input
                  id="instagram-preview-url"
                  type="url"
                  value={testUrl}
                  onChange={(e) => setTestUrl(e.target.value)}
                  placeholder="https://www.instagram.com/p/..."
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

      {/* Direct Action to Instagram Profile */}
      <div className="border-t border-white/10 bg-[#071524] px-5 py-4">
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex w-full items-center justify-between border border-white/20 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors hover:border-zentrix-gold hover:text-zentrix-gold"
        >
          <span>{isEn ? "See more on Instagram" : "Ver más en Instagram"}</span>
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
