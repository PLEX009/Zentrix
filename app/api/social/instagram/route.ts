import { NextResponse } from "next/server";
import type {
  InstagramFeedResponse,
  InstagramMediaItem,
} from "@/src/types/social";

interface GraphMediaEntry {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp?: string;
}

interface GraphMediaPayload {
  data?: GraphMediaEntry[];
}

function buildInstagramEmbedItem(rawUrl: string): InstagramMediaItem | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (!parsed.hostname.includes("instagram.com")) {
      return null;
    }
    const match = parsed.pathname.match(/\/(p|reel|tv)\/([A-Za-z0-9_-]+)/);
    if (!match) return null;

    const kind = match[1];
    const shortcode = match[2];
    const permalink = `https://www.instagram.com/${kind}/${shortcode}/`;
    const embedUrl = `https://www.instagram.com/${kind}/${shortcode}/embed/captioned/`;

    return {
      id: shortcode,
      permalink,
      embedUrl,
      mediaType: "EMBED",
      caption: "Publicación interactiva de Instagram",
    };
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const handle = process.env.NEXT_PUBLIC_ZENTRIX_INSTAGRAM_HANDLE ?? "@zentrix";
  const cleanHandle = handle.replace(/^@/, "");
  const profileUrl =
    process.env.NEXT_PUBLIC_ZENTRIX_INSTAGRAM_URL ??
    `https://www.instagram.com/${cleanHandle}/`;

  const { searchParams } = new URL(request.url);
  const previewUrl = searchParams.get("url")?.trim();

  if (previewUrl) {
    const embedItem = buildInstagramEmbedItem(previewUrl);
    if (!embedItem) {
      const errorResponse: InstagramFeedResponse = {
        ok: false,
        configured: false,
        source: "unconfigured",
        handle,
        profileUrl,
        items: [],
        message: "Ingresa una URL válida de post o reel de Instagram (ej. https://www.instagram.com/p/CODIGO/).",
      };
      return NextResponse.json(errorResponse, { status: 400 });
    }

    const previewResponse: InstagramFeedResponse = {
      ok: true,
      configured: true,
      source: "oembed-urls",
      handle,
      profileUrl,
      items: [embedItem],
    };
    return NextResponse.json(previewResponse);
  }

  // 1. Live Instagram Graph API (server-side token, never exposed to client)
  const accessToken = process.env.ZENTRIX_INSTAGRAM_ACCESS_TOKEN?.trim();
  if (accessToken) {
    try {
      const fields = "id,caption,media_type,media_url,permalink,thumbnail_url,timestamp";
      const graphUrl = `https://graph.instagram.com/me/media?fields=${fields}&limit=6&access_token=${encodeURIComponent(accessToken)}`;
      const res = await fetch(graphUrl, {
        next: { revalidate: 900 },
        signal: AbortSignal.timeout(5000),
      });

      if (res.ok) {
        const payload = (await res.json()) as GraphMediaPayload;
        const items: InstagramMediaItem[] = (payload.data ?? []).map((entry) => ({
          id: entry.id,
          permalink: entry.permalink,
          mediaType: entry.media_type,
          mediaUrl: entry.media_url,
          thumbnailUrl: entry.thumbnail_url,
          caption: entry.caption ?? "Publicación oficial de ZENTRIX",
          timestamp: entry.timestamp,
        }));

        const response: InstagramFeedResponse = {
          ok: true,
          configured: items.length > 0,
          source: "graph-api",
          handle,
          profileUrl,
          items,
        };
        return NextResponse.json(response);
      }
    } catch {
      // Fall through cleanly to embed URLs or unconfigured status
    }
  }

  // 2. Configured Official Instagram Post / Reel Embeds
  const rawPostUrls = (process.env.ZENTRIX_INSTAGRAM_POST_URLS ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 6);

  if (rawPostUrls.length > 0) {
    const items = rawPostUrls
      .map(buildInstagramEmbedItem)
      .filter((item): item is InstagramMediaItem => item !== null);

    if (items.length > 0) {
      const response: InstagramFeedResponse = {
        ok: true,
        configured: true,
        source: "oembed-urls",
        handle,
        profileUrl,
        items,
      };
      return NextResponse.json(response);
    }
  }

  const unconfiguredResponse: InstagramFeedResponse = {
    ok: true,
    configured: false,
    source: "unconfigured",
    handle,
    profileUrl,
    items: [],
    message:
      "API de Instagram activa. Configura ZENTRIX_INSTAGRAM_ACCESS_TOKEN (Graph API) o ZENTRIX_INSTAGRAM_POST_URLS en .env.local para mostrar publicaciones interactivas en vivo.",
  };
  return NextResponse.json(unconfiguredResponse);
}
