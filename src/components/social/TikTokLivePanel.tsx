"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import type { TikTokFeedResponse, TikTokVideoItem } from "@/src/types/social";
import { fetchTikTokFeed } from "@/src/services/socialService";
import { SocialShowcaseRow } from "@/src/components/social/SocialShowcaseRow";

const TIKTOK_ICON = (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

function formatCompactCount(value?: number): string {
  if (typeof value !== "number") return "—";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return String(value);
}

export function TikTokLivePanel() {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const [feed, setFeed] = useState<TikTokFeedResponse | null>(null);
  const [activeVideo, setActiveVideo] = useState<TikTokVideoItem | null>(null);

  useEffect(() => {
    let active = true;
    fetchTikTokFeed()
      .then((data) => {
        if (!active) return;
        setFeed(data);
        if (data.source === "oembed-urls" && data.videos.length > 0) {
          setActiveVideo(data.videos[0]);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handle = feed?.handle ?? "@zentrix";
  const cleanHandle = handle.replace(/^@/, "");
  const profileUrl = feed?.profileUrl ?? `https://www.tiktok.com/@${cleanHandle}`;
  const isDisplayApi = feed?.source === "display-api" && Boolean(feed.profile);
  const isOEmbed = feed?.source === "oembed-urls" && feed.videos.length > 0;

  // Load TikTok's official Creator Embed script only when using the zero-credential embed fallback
  useEffect(() => {
    if (isDisplayApi || isOEmbed) return;
    const scriptId = "zentrix-tiktok-embed-js";
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();
    const script = document.createElement("script");
    script.id = scriptId;
    script.src = "https://www.tiktok.com/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, [isDisplayApi, isOEmbed, cleanHandle]);

  return (
    <SocialShowcaseRow
      id="canal-tiktok"
      eyebrowHandle={handle}
      eyebrowSuffix={isEn ? "OFFICIAL CHANNEL" : "CANAL OFICIAL"}
      title={isEn ? "ZENTRIX on TikTok" : "ZENTRIX en TikTok"}
      description={
        isEn
          ? "Watch our latest official TikTok videos right here without leaving the page."
          : "Reproduce aquí mismo los últimos videos publicados en nuestra cuenta oficial de TikTok sin salir de la página."
      }
      bullets={
        isEn
          ? [
              {
                lead: "Architecture in short form",
                text: "Visual breakdowns of how we design scalable systems and custom software.",
              },
              {
                lead: "Production engineering",
                text: "Walkthroughs of real development workflows, automation, and API integrations.",
              },
              {
                lead: "ZENTRIX engineering team",
                text: "Get a closer look at our standards, technical culture, and behind-the-scenes craft.",
              },
            ]
          : [
              {
                lead: "Arquitectura en corto",
                text: "Explicaciones visuales sobre cómo diseñamos sistemas escalables y plataformas a medida.",
              },
              {
                lead: "Ingeniería en producción",
                text: "Recorridos prácticos por flujos de desarrollo, automatización e integración de APIs.",
              },
              {
                lead: "Equipo ZENTRIX",
                text: "Conoce de cerca nuestros estándares técnicos, herramientas y cultura de ingeniería.",
              },
            ]
      }
      ctaOverline={isEn ? "OFFICIAL TIKTOK" : "TIKTOK OFICIAL"}
      ctaLabel={isEn ? `Follow ${handle}` : `Seguir a ${handle}`}
      profileUrl={profileUrl}
      cardHandle={handle}
      cardStatusText={
        isDisplayApi
          ? "TikTok Display API v2"
          : isEn
            ? "Official TikTok Account"
            : "Cuenta Oficial TikTok"
      }
      cardActionLabel={isEn ? "View profile" : "Ver perfil"}
      accentColor="#FE2C55"
      icon={TIKTOK_ICON}
    >
      <div className="rounded-xl border border-zentrix-navy/10 bg-zentrix-light/45 p-3 sm:p-4">
        {/* MODE A: Full Native TikTok Display API v2 Profile + Interactive Video Carousel */}
        {isDisplayApi && feed?.profile ? (
          <div className="rounded-lg bg-white p-4">
            {/* Profile Header (Avatar + Display Name + Counters + Bio) */}
            <div className="flex flex-wrap items-center gap-4">
              {feed.profile.avatarUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={feed.profile.avatarUrl}
                  alt={feed.profile.displayName}
                  className="h-14 w-14 rounded-full border border-zentrix-navy/12 object-cover"
                />
              ) : (
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-zentrix-navy text-white">
                  {TIKTOK_ICON}
                </span>
              )}

              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-bold text-zentrix-navy">
                  {feed.profile.displayName}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-5 text-xs">
                  <span>
                    <strong className="font-bold text-zentrix-navy">
                      {formatCompactCount(feed.profile.followingCount)}
                    </strong>{" "}
                    <span className="text-zentrix-slate/70">
                      {isEn ? "Following" : "Siguiendo"}
                    </span>
                  </span>
                  <span>
                    <strong className="font-bold text-zentrix-navy">
                      {formatCompactCount(feed.profile.followerCount)}
                    </strong>{" "}
                    <span className="text-zentrix-slate/70">
                      {isEn ? "Followers" : "Seguidores"}
                    </span>
                  </span>
                  <span>
                    <strong className="font-bold text-zentrix-navy">
                      {formatCompactCount(feed.profile.likesCount)}
                    </strong>{" "}
                    <span className="text-zentrix-slate/70">
                      {isEn ? "Likes" : "Me gusta"}
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {feed.profile.bio ? (
              <p className="mt-3 text-xs leading-relaxed text-zentrix-slate/85">
                {feed.profile.bio}
              </p>
            ) : null}

            {/* Active Video Player OR Scrollable Horizontal Video Cards */}
            {activeVideo ? (
              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="truncate text-xs font-medium text-zentrix-navy">
                    {activeVideo.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(null)}
                    className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-zentrix-blue hover:text-zentrix-navy"
                  >
                    ← {isEn ? "Back to grid" : "Volver a videos"}
                  </button>
                </div>
                <div className="relative h-[320px] w-full overflow-hidden rounded-lg bg-black">
                  <iframe
                    key={activeVideo.id}
                    src={activeVideo.embedUrl}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            ) : (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {feed.videos.map((vid) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveVideo(vid)}
                    className="group relative h-[215px] w-[142px] shrink-0 overflow-hidden rounded-lg bg-zentrix-navy-deep text-left"
                  >
                    {vid.thumbnailUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={vid.thumbnailUrl}
                        alt={vid.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-white">
                      <span aria-hidden="true">▷</span>
                      <span>{formatCompactCount(vid.viewCount)}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : isOEmbed && activeVideo ? (
          /* MODE B: Configured Video URLs via TikTok oEmbed API */
          <div>
            <div className="relative h-[390px] w-full overflow-hidden rounded-lg bg-black">
              <iframe
                key={activeVideo.id}
                src={activeVideo.embedUrl}
                title={activeVideo.title}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            {feed && feed.videos.length > 1 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {feed.videos.map((vid, idx) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveVideo(vid)}
                    className={`rounded-md border px-3 py-1 font-mono text-[11px] transition-colors ${
                      vid.id === activeVideo.id
                        ? "border-zentrix-navy bg-zentrix-navy text-white"
                        : "border-zentrix-navy/15 bg-white text-zentrix-navy hover:border-zentrix-blue"
                    }`}
                  >
                    Video 0{idx + 1}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          /* MODE C: Zero-credential Official TikTok Creator Profile Embed */
          <div className="min-h-[370px] overflow-hidden rounded-lg bg-white">
            <blockquote
              className="tiktok-embed"
              cite={profileUrl}
              data-unique-id={cleanHandle}
              data-embed-type="creator"
              style={{ maxWidth: "780px", minWidth: "288px", margin: "0 auto" }}
            >
              <section className="flex min-h-[340px] flex-col items-center justify-center p-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-zentrix-navy text-white">
                  {TIKTOK_ICON}
                </span>
                <p className="mt-4 font-display text-base font-semibold text-zentrix-navy">
                  {handle}
                </p>
                <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-zentrix-slate/75">
                  {isEn
                    ? "Official TikTok Creator Embed. Set NEXT_PUBLIC_ZENTRIX_TIKTOK_HANDLE or ZENTRIX_TIKTOK_ACCESS_TOKEN in .env.local to render your live TikTok profile."
                    : "Embed oficial del perfil creador de TikTok. Configura NEXT_PUBLIC_ZENTRIX_TIKTOK_HANDLE o ZENTRIX_TIKTOK_ACCESS_TOKEN en .env.local para mostrar tu perfil real."}
                </p>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={profileUrl}
                  className="mt-4 font-mono text-xs font-medium text-zentrix-blue underline-offset-4 hover:underline"
                >
                  {handle}
                </a>
              </section>
            </blockquote>
          </div>
        )}

        {/* Bottom Platform Strip */}
        <div className="mt-3 flex items-center justify-between border-t border-zentrix-navy/10 pt-3">
          <div>
            <p className="font-display text-sm font-bold text-zentrix-navy">
              TikTok
            </p>
            <p className="text-[11px] text-zentrix-slate/65">
              {isDisplayApi
                ? isEn
                  ? "Connected via TikTok Display API v2"
                  : "Conectado vía TikTok Display API v2"
                : isEn
                  ? "Official TikTok profile & oEmbed API"
                  : "Perfil oficial y API oEmbed de TikTok"}
            </p>
          </div>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#FE2C55] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            {isEn ? "Open TikTok" : "Abrir TikTok"}
          </a>
        </div>
      </div>
    </SocialShowcaseRow>
  );
}
