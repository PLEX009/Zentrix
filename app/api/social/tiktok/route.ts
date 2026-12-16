import { NextResponse } from "next/server";
import type { TikTokFeedResponse, TikTokVideoItem } from "@/src/types/social";

function extractTikTokVideoId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (!parsed.hostname.includes("tiktok.com")) {
      return null;
    }
    const match = parsed.pathname.match(/\/video\/(\d+)/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

interface TikTokOEmbedPayload {
  title?: string;
  author_name?: string;
  thumbnail_url?: string;
}

async function resolveTikTokVideo(rawUrl: string): Promise<TikTokVideoItem | null> {
  const videoId = extractTikTokVideoId(rawUrl);
  if (!videoId) return null;

  const embedUrl = `https://www.tiktok.com/player/v1/${videoId}?music_info=1&description=1`;

  try {
    const oembedUrl = `https://www.tiktok.com/oembed?url=${encodeURIComponent(rawUrl)}`;
    const res = await fetch(oembedUrl, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4500),
    });

    if (res.ok) {
      const data = (await res.json()) as TikTokOEmbedPayload;
      return {
        id: videoId,
        url: rawUrl,
        embedUrl,
        title: data.title?.trim() || "Publicación oficial en TikTok",
        authorName: data.author_name?.trim() || "ZENTRIX",
        thumbnailUrl: data.thumbnail_url,
      };
    }
  } catch {
    // Fallback to direct official TikTok player URL when oEmbed is unreachable
  }

  return {
    id: videoId,
    url: rawUrl,
    embedUrl,
    title: "Video interactivo de ZENTRIX",
    authorName: "ZENTRIX",
  };
}

export async function GET(request: Request) {
  const handle = process.env.NEXT_PUBLIC_ZENTRIX_TIKTOK_HANDLE ?? "@zentrix";
  const profileUrl =
    process.env.NEXT_PUBLIC_ZENTRIX_TIKTOK_URL ??
    `https://www.tiktok.com/${handle.startsWith("@") ? handle : `@${handle}`}`;

  const { searchParams } = new URL(request.url);
  const previewUrl = searchParams.get("url")?.trim();

  if (previewUrl) {
    const resolved = await resolveTikTokVideo(previewUrl);
    if (!resolved) {
      const errorResponse: TikTokFeedResponse = {
        ok: false,
        configured: false,
        handle,
        profileUrl,
        videos: [],
        message: "Ingresa una URL válida de video de TikTok (ej. https://www.tiktok.com/@usuario/video/123...).",
      };
      return NextResponse.json(errorResponse, { status: 400 });
    }

    const previewResponse: TikTokFeedResponse = {
      ok: true,
      configured: true,
      handle,
      profileUrl,
      videos: [resolved],
    };
    return NextResponse.json(previewResponse);
  }

  const rawUrls = (process.env.ZENTRIX_TIKTOK_VIDEO_URLS ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 6);

  if (rawUrls.length === 0) {
    const unconfiguredResponse: TikTokFeedResponse = {
      ok: true,
      configured: false,
      handle,
      profileUrl,
      videos: [],
      message:
        "API de TikTok activa. Configura ZENTRIX_TIKTOK_VIDEO_URLS en .env.local para cargar automáticamente los videos oficiales en el reproductor embebido.",
    };
    return NextResponse.json(unconfiguredResponse);
  }

  const resolvedList = await Promise.all(rawUrls.map(resolveTikTokVideo));
  const videos = resolvedList.filter((item): item is TikTokVideoItem => item !== null);

  const response: TikTokFeedResponse = {
    ok: true,
    configured: videos.length > 0,
    handle,
    profileUrl,
    videos,
  };

  return NextResponse.json(response);
}
