import { NextResponse } from "next/server";
import type {
  TikTokFeedResponse,
  TikTokProfileInfo,
  TikTokVideoItem,
} from "@/src/types/social";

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

interface TikTokDisplayUserResponse {
  data?: {
    user?: {
      display_name?: string;
      avatar_url?: string;
      bio_description?: string;
      profile_deep_link?: string;
      is_verified?: boolean;
      follower_count?: number;
      following_count?: number;
      likes_count?: number;
      video_count?: number;
    };
  };
  error?: {
    code?: string;
    message?: string;
  };
}

interface TikTokDisplayVideosResponse {
  data?: {
    videos?: {
      id: string;
      title?: string;
      video_description?: string;
      cover_image_url?: string;
      embed_link?: string;
      share_url?: string;
      view_count?: number;
      like_count?: number;
    }[];
  };
}

interface TikTokOEmbedPayload {
  title?: string;
  author_name?: string;
  thumbnail_url?: string;
}

/**
 * Consulta la API oficial TikTok Display API v2:
 * - /v2/user/info/ (avatar, nombre, bio, seguidores, siguiendo, me gusta)
 * - /v2/video/list/ (últimos videos públicos con portada, vistas y reproductor oficial)
 */
async function fetchTikTokDisplayApi(
  accessToken: string,
  fallbackHandle: string,
  fallbackProfileUrl: string
): Promise<TikTokFeedResponse | null> {
  try {
    const userFields = [
      "avatar_url",
      "display_name",
      "bio_description",
      "profile_deep_link",
      "is_verified",
      "follower_count",
      "following_count",
      "likes_count",
      "video_count",
    ].join(",");

    const videoFields = [
      "id",
      "title",
      "video_description",
      "cover_image_url",
      "embed_link",
      "share_url",
      "view_count",
      "like_count",
    ].join(",");

    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };

    const [userRes, videosRes] = await Promise.all([
      fetch(`https://open.tiktokapis.com/v2/user/info/?fields=${userFields}`, {
        method: "GET",
        headers,
        next: { revalidate: 900 },
        signal: AbortSignal.timeout(5500),
      }),
      fetch(`https://open.tiktokapis.com/v2/video/list/?fields=${videoFields}`, {
        method: "POST",
        headers,
        body: JSON.stringify({ max_count: 8 }),
        next: { revalidate: 900 },
        signal: AbortSignal.timeout(5500),
      }),
    ]);

    if (!userRes.ok) {
      return null;
    }

    const userPayload = (await userRes.json()) as TikTokDisplayUserResponse;
    const rawUser = userPayload.data?.user;
    if (!rawUser) {
      return null;
    }

    const profile: TikTokProfileInfo = {
      displayName: rawUser.display_name?.trim() || fallbackHandle.replace(/^@/, ""),
      handle: fallbackHandle,
      avatarUrl: rawUser.avatar_url,
      bio: rawUser.bio_description?.trim(),
      isVerified: rawUser.is_verified,
      followingCount: rawUser.following_count,
      followerCount: rawUser.follower_count,
      likesCount: rawUser.likes_count,
      videoCount: rawUser.video_count,
    };

    let videos: TikTokVideoItem[] = [];
    if (videosRes.ok) {
      const videosPayload = (await videosRes.json()) as TikTokDisplayVideosResponse;
      videos = (videosPayload.data?.videos ?? []).map((vid) => ({
        id: vid.id,
        url: vid.share_url || fallbackProfileUrl,
        embedUrl:
          vid.embed_link ||
          `https://www.tiktok.com/player/v1/${vid.id}?music_info=1&description=1`,
        title:
          vid.title?.trim() ||
          vid.video_description?.trim() ||
          "Video oficial en TikTok",
        authorName: profile.displayName,
        thumbnailUrl: vid.cover_image_url,
        viewCount: vid.view_count,
        likeCount: vid.like_count,
      }));
    }

    return {
      ok: true,
      configured: true,
      source: "display-api",
      handle: fallbackHandle,
      profileUrl: rawUser.profile_deep_link || fallbackProfileUrl,
      profile,
      videos,
    };
  } catch {
    return null;
  }
}

async function resolveTikTokOEmbed(rawUrl: string): Promise<TikTokVideoItem | null> {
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
    // Fallback to direct official TikTok player URL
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
  const rawHandle = process.env.NEXT_PUBLIC_ZENTRIX_TIKTOK_HANDLE?.trim() || "@zentrix";
  const handle = rawHandle.startsWith("@") ? rawHandle : `@${rawHandle}`;
  const profileUrl =
    process.env.NEXT_PUBLIC_ZENTRIX_TIKTOK_URL?.trim() ||
    `https://www.tiktok.com/${handle}`;

  // Optional single-video preview query
  const { searchParams } = new URL(request.url);
  const previewUrl = searchParams.get("url")?.trim();
  if (previewUrl) {
    const resolved = await resolveTikTokOEmbed(previewUrl);
    if (!resolved) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          source: "creator-embed",
          handle,
          profileUrl,
          videos: [],
          message: "URL de video de TikTok inválida.",
        } satisfies TikTokFeedResponse,
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      source: "oembed-urls",
      handle,
      profileUrl,
      videos: [resolved],
    } satisfies TikTokFeedResponse);
  }

  // 1. Official TikTok Display API v2 (Full profile + live video list)
  const accessToken = process.env.ZENTRIX_TIKTOK_ACCESS_TOKEN?.trim();
  if (accessToken) {
    const displayData = await fetchTikTokDisplayApi(accessToken, handle, profileUrl);
    if (displayData) {
      return NextResponse.json(displayData);
    }
  }

  // 2. Configured Official Video URLs via TikTok oEmbed API
  const rawUrls = (process.env.ZENTRIX_TIKTOK_VIDEO_URLS ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 8);

  if (rawUrls.length > 0) {
    const resolvedList = await Promise.all(rawUrls.map(resolveTikTokOEmbed));
    const videos = resolvedList.filter(
      (item): item is TikTokVideoItem => item !== null
    );
    if (videos.length > 0) {
      return NextResponse.json({
        ok: true,
        configured: true,
        source: "oembed-urls",
        handle,
        profileUrl,
        videos,
      } satisfies TikTokFeedResponse);
    }
  }

  // 3. Zero-credential Official TikTok Creator Embed fallback
  return NextResponse.json({
    ok: true,
    configured: false,
    source: "creator-embed",
    handle,
    profileUrl,
    videos: [],
    message:
      "Mostrando el embed oficial del perfil de TikTok. Para cargar perfil nativo y lista completa vía Display API v2, configura ZENTRIX_TIKTOK_ACCESS_TOKEN en .env.local.",
  } satisfies TikTokFeedResponse);
}
