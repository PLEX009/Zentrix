"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import type {
  InstagramFeedResponse,
  InstagramMediaItem,
} from "@/src/types/social";
import { fetchInstagramFeed } from "@/src/services/socialService";
import { SocialShowcaseRow } from "@/src/components/social/SocialShowcaseRow";

const INSTAGRAM_ICON = (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

function formatCount(value?: number): string {
  if (typeof value !== "number") return "—";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return String(value);
}

export function InstagramLivePanel() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [feed, setFeed] = useState<InstagramFeedResponse | null>(null);
  const [selectedPost, setSelectedPost] = useState<InstagramMediaItem | null>(
    null
  );
  const [embedIndex, setEmbedIndex] = useState(0);

  useEffect(() => {
    let active = true;
    fetchInstagramFeed()
      .then((data) => {
        if (active) setFeed(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handle = feed?.handle ?? "@zentrix";
  const cleanHandle = handle.replace(/^@/, "");
  const profileUrl = feed?.profileUrl ?? `https://www.instagram.com/${cleanHandle}/`;
  const profileEmbedUrl = `https://www.instagram.com/${cleanHandle}/embed`;
  const isGraphApi = feed?.source === "graph-api";
  const isOEmbed = feed?.source === "oembed-urls" && feed.items.length > 0;
  const activeEmbedItem = isOEmbed ? feed.items[embedIndex] ?? feed.items[0] : null;

  return (
    <SocialShowcaseRow
      id="canal-instagram"
      eyebrowHandle={handle}
      eyebrowSuffix={isEn ? "OFFICIAL CHANNEL" : "CANAL OFICIAL"}
      title={isEn ? "ZENTRIX on Instagram" : "ZENTRIX en Instagram"}
      description={
        isEn
          ? "Explore our latest Instagram posts, product architecture visuals, and engineering updates directly from this page."
          : "Explora aquí mismo nuestras publicaciones recientes de Instagram, diseños de arquitectura y avances técnicos sin salir de la página."
      }
      bullets={
        isEn
          ? [
              {
                lead: "Product & UI craft",
                text: "Snapshots of enterprise consoles, design systems, and custom platforms.",
              },
              {
                lead: "Technology ecosystem",
                text: "Engineering tips across React, Next.js, Node.js, Python, cloud, and CI/CD.",
              },
              {
                lead: "ZENTRIX updates",
                text: "New architectural concepts, technical releases, and studio highlights.",
              },
            ]
          : [
              {
                lead: "Producto y diseño técnico",
                text: "Vistas de consolas empresariales, sistemas de interfaz y plataformas a medida.",
              },
              {
                lead: "Ecosistema tecnológico",
                text: "Buenas prácticas en React, Next.js, Node.js, Python, infraestructura cloud y CI/CD.",
              },
              {
                lead: "Novedades ZENTRIX",
                text: "Nuevos conceptos de arquitectura, lanzamientos y actividad del equipo.",
              },
            ]
      }
      ctaOverline={isEn ? "OFFICIAL INSTAGRAM" : "INSTAGRAM OFICIAL"}
      ctaLabel={isEn ? `Follow ${handle}` : `Seguir a ${handle}`}
      profileUrl={profileUrl}
      cardHandle={handle}
      cardStatusText={
        isGraphApi
          ? "Instagram Graph API v21"
          : isEn
            ? "Official Instagram Account"
            : "Cuenta Oficial Instagram"
      }
      cardActionLabel={isEn ? "View profile" : "Ver perfil"}
      accentColor="#E1306C"
      icon={INSTAGRAM_ICON}
    >
      <div className="rounded-xl border border-zentrix-navy/10 bg-zentrix-light/45 p-3 sm:p-4">
        {/* MODE A: Full Native Instagram Graph API Profile + Interactive 3-Column Feed */}
        {isGraphApi && feed ? (
          <div className="rounded-lg bg-white p-4">
            {feed.profile ? (
              <div className="border-b border-zentrix-navy/10 pb-3.5">
                <div className="flex flex-wrap items-center gap-4">
                  {feed.profile.avatarUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={feed.profile.avatarUrl}
                      alt={feed.profile.username}
                      className="h-14 w-14 rounded-full border-2 border-[#E1306C]/70 object-cover p-0.5"
                    />
                  ) : (
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-zentrix-navy text-white">
                      {INSTAGRAM_ICON}
                    </span>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="font-display text-base font-bold text-zentrix-navy">
                      {feed.profile.name || feed.profile.username}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-5 text-xs">
                      <span>
                        <strong className="font-bold text-zentrix-navy">
                          {formatCount(feed.profile.mediaCount)}
                        </strong>{" "}
                        <span className="text-zentrix-slate/70">
                          {isEn ? "Posts" : "Publicaciones"}
                        </span>
                      </span>
                      <span>
                        <strong className="font-bold text-zentrix-navy">
                          {formatCount(feed.profile.followersCount)}
                        </strong>{" "}
                        <span className="text-zentrix-slate/70">
                          {isEn ? "Followers" : "Seguidores"}
                        </span>
                      </span>
                      <span>
                        <strong className="font-bold text-zentrix-navy">
                          {formatCount(feed.profile.followsCount)}
                        </strong>{" "}
                        <span className="text-zentrix-slate/70">
                          {isEn ? "Following" : "Siguiendo"}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                {feed.profile.biography ? (
                  <p className="mt-2.5 text-xs leading-relaxed text-zentrix-slate/85">
                    {feed.profile.biography}
                  </p>
                ) : null}
              </div>
            ) : null}

            {/* Selected Post Viewer OR 3-Column Interactive Grid */}
            {selectedPost ? (
              <div className="mt-3.5">
                <div className="mb-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-zentrix-blue hover:text-zentrix-navy"
                  >
                    ← {isEn ? "Back to posts" : "Volver al perfil"}
                  </button>
                  <a
                    href={selectedPost.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E1306C] hover:underline"
                  >
                    {isEn ? "Open post ↗" : "Ver en Instagram ↗"}
                  </a>
                </div>
                <div className="overflow-hidden rounded-lg border border-zentrix-navy/10 bg-zentrix-navy-deep">
                  {selectedPost.mediaType === "VIDEO" && selectedPost.mediaUrl ? (
                    <video
                      key={selectedPost.id}
                      src={selectedPost.mediaUrl}
                      poster={selectedPost.thumbnailUrl}
                      controls
                      playsInline
                      className="h-[260px] w-full object-contain"
                    />
                  ) : selectedPost.mediaUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={selectedPost.mediaUrl}
                      alt={selectedPost.caption}
                      className="h-[260px] w-full object-cover"
                    />
                  ) : null}
                </div>
                <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-zentrix-slate">
                  {selectedPost.caption}
                </p>
              </div>
            ) : (
              <div className="mt-3.5 grid grid-cols-3 gap-2">
                {feed.items.slice(0, 6).map((item) => {
                  const preview =
                    item.mediaType === "VIDEO"
                      ? item.thumbnailUrl || item.mediaUrl
                      : item.mediaUrl;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedPost(item)}
                      className="group relative aspect-square overflow-hidden rounded-md bg-zentrix-light"
                    >
                      {preview ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={preview}
                          alt={item.caption}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : null}
                      {item.mediaType === "VIDEO" ? (
                        <span
                          aria-hidden="true"
                          className="absolute top-2 right-2 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[9px] text-white"
                        >
                          ▶
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : activeEmbedItem && activeEmbedItem.embedUrl ? (
          /* MODE B: Configured Official Post/Reel URLs */
          <div>
            <div className="relative h-[390px] w-full overflow-hidden rounded-lg bg-white">
              <iframe
                key={activeEmbedItem.id}
                src={activeEmbedItem.embedUrl}
                title={`Instagram ${activeEmbedItem.id}`}
                className="h-full w-full border-0"
              />
            </div>

            {feed && feed.items.length > 1 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {feed.items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setEmbedIndex(idx)}
                    className={`rounded-md border px-3 py-1 font-mono text-[11px] transition-colors ${
                      idx === embedIndex
                        ? "border-zentrix-navy bg-zentrix-navy text-white"
                        : "border-zentrix-navy/15 bg-white text-zentrix-navy hover:border-zentrix-blue"
                    }`}
                  >
                    Post 0{idx + 1}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          /* MODE C: Official Instagram Interactive Profile Embed Frame */
          <div className="relative h-[390px] w-full overflow-hidden rounded-lg border border-zentrix-navy/10 bg-white">
            <iframe
              src={profileEmbedUrl}
              title={`Instagram ${handle}`}
              loading="lazy"
              className="h-full w-full border-0"
            />
          </div>
        )}

        {/* Bottom Platform Strip */}
        <div className="mt-3 flex items-center justify-between border-t border-zentrix-navy/10 pt-3">
          <div>
            <p className="font-display text-sm font-bold text-zentrix-navy">
              Instagram
            </p>
            <p className="text-[11px] text-zentrix-slate/65">
              {isGraphApi
                ? isEn
                  ? "Connected via Instagram Graph API v21"
                  : "Conectado vía Instagram Graph API v21"
                : isEn
                  ? "Official interactive Instagram embed"
                  : "Embed oficial interactivo de Instagram"}
            </p>
          </div>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            {isEn ? "Open Instagram" : "Abrir Instagram"}
          </a>
        </div>
      </div>
    </SocialShowcaseRow>
  );
}
