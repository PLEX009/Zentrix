import { NextResponse } from "next/server";
import type {
  InstagramFeedResponse,
  InstagramMediaItem,
  InstagramProfileInfo,
} from "@/src/types/social";

interface GraphProfilePayload {
  id?: string;
  username?: string;
  name?: string;
  biography?: string;
  profile_picture_url?: string;
  followers_count?: number;
  follows_count?: number;
  media_count?: number;
}

interface GraphMediaEntry {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp?: string;
  like_count?: number;
  comments_count?: number;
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

/**
 * Consulta la API oficial de Instagram (Meta Graph API v21.0):
 * - Si se configura ZENTRIX_INSTAGRAM_USER_ID: usa graph.facebook.com/v21.0/{user_id} (cuentas Business vinculadas a Página de Facebook).
 * - Si solo se configura ZENTRIX_INSTAGRAM_ACCESS_TOKEN: usa graph.instagram.com/v21.0/me (Instagram API con Instagram Login).
 */
async function fetchInstagramGraphApi(
  accessToken: string,
  igUserId: string,
  fallbackHandle: string,
  fallbackProfileUrl: string
): Promise<InstagramFeedResponse | null> {
  try {
    const baseHost = igUserId
      ? `https://graph.facebook.com/v21.0/${encodeURIComponent(igUserId)}`
      : "https://graph.instagram.com/v21.0/me";

    const profileFields = [
      "id",
      "username",
      "name",
      "biography",
      "profile_picture_url",
      "followers_count",
      "follows_count",
      "media_count",
    ].join(",");

    const mediaFields = [
      "id",
      "caption",
      "media_type",
      "media_url",
      "thumbnail_url",
      "permalink",
      "timestamp",
      "like_count",
      "comments_count",
    ].join(",");

    const [profileRes, mediaRes] = await Promise.all([
      fetch(
        `${baseHost}?fields=${profileFields}&access_token=${encodeURIComponent(accessToken)}`,
        {
          next: { revalidate: 900 },
          signal: AbortSignal.timeout(5500),
        }
      ),
      fetch(
        `${baseHost}/media?fields=${mediaFields}&limit=9&access_token=${encodeURIComponent(accessToken)}`,
        {
          next: { revalidate: 900 },
          signal: AbortSignal.timeout(5500),
        }
      ),
    ]);

    if (!mediaRes.ok && !profileRes.ok) {
      return null;
    }

    let profile: InstagramProfileInfo | undefined;
    let resolvedHandle = fallbackHandle;
    let resolvedProfileUrl = fallbackProfileUrl;

    if (profileRes.ok) {
      const p = (await profileRes.json()) as GraphProfilePayload;
      if (p.id || p.username) {
        const username = p.username ?? fallbackHandle.replace(/^@/, "");
        resolvedHandle = `@${username}`;
        resolvedProfileUrl = `https://www.instagram.com/${username}/`;
        profile = {
          id: p.id ?? username,
          username,
          name: p.name,
          biography: p.biography,
          avatarUrl: p.profile_picture_url,
          followersCount: p.followers_count,
          followsCount: p.follows_count,
          mediaCount: p.media_count,
        };
      }
    }

    let items: InstagramMediaItem[] = [];
    if (mediaRes.ok) {
      const m = (await mediaRes.json()) as GraphMediaPayload;
      items = (m.data ?? []).map((entry) => ({
        id: entry.id,
        permalink: entry.permalink,
        mediaType: entry.media_type,
        mediaUrl: entry.media_url,
        thumbnailUrl: entry.thumbnail_url,
        caption: entry.caption?.trim() || "Publicación oficial de ZENTRIX",
        timestamp: entry.timestamp,
        likeCount: entry.like_count,
        commentsCount: entry.comments_count,
      }));
    }

    if (!profile && items.length === 0) {
      return null;
    }

    return {
      ok: true,
      configured: true,
      source: "graph-api",
      handle: resolvedHandle,
      profileUrl: resolvedProfileUrl,
      profile,
      items,
    };
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const rawHandle =
    process.env.NEXT_PUBLIC_ZENTRIX_INSTAGRAM_HANDLE?.trim() || "@zentrix";
  const handle = rawHandle.startsWith("@") ? rawHandle : `@${rawHandle}`;
  const cleanHandle = handle.replace(/^@/, "");
  const profileUrl =
    process.env.NEXT_PUBLIC_ZENTRIX_INSTAGRAM_URL?.trim() ||
    `https://www.instagram.com/${cleanHandle}/`;

  const { searchParams } = new URL(request.url);
  const previewUrl = searchParams.get("url")?.trim();
  if (previewUrl) {
    const embedItem = buildInstagramEmbedItem(previewUrl);
    if (!embedItem) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          source: "profile-embed",
          handle,
          profileUrl,
          items: [],
          message: "URL de publicación o reel de Instagram inválida.",
        } satisfies InstagramFeedResponse,
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      source: "oembed-urls",
      handle,
      profileUrl,
      items: [embedItem],
    } satisfies InstagramFeedResponse);
  }

  // 1. Official Instagram Graph API v21.0 (Profile + Live Media Feed)
  const accessToken = process.env.ZENTRIX_INSTAGRAM_ACCESS_TOKEN?.trim() ?? "";
  const igUserId = process.env.ZENTRIX_INSTAGRAM_USER_ID?.trim() ?? "";

  if (accessToken) {
    const graphData = await fetchInstagramGraphApi(
      accessToken,
      igUserId,
      handle,
      profileUrl
    );
    if (graphData) {
      return NextResponse.json(graphData);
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
      return NextResponse.json({
        ok: true,
        configured: true,
        source: "oembed-urls",
        handle,
        profileUrl,
        items,
      } satisfies InstagramFeedResponse);
    }
  }

  // 3. Official Instagram Profile Embed fallback
  return NextResponse.json({
    ok: true,
    configured: false,
    source: "profile-embed",
    handle,
    profileUrl,
    items: [],
    message:
      "Mostrando el embed del perfil de Instagram. Para perfil nativo y publicaciones en vivo vía Instagram Graph API, configura ZENTRIX_INSTAGRAM_ACCESS_TOKEN en .env.local.",
  } satisfies InstagramFeedResponse);
}
