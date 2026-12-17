export interface TikTokProfileInfo {
  readonly displayName: string;
  readonly handle: string;
  readonly avatarUrl?: string;
  readonly bio?: string;
  readonly isVerified?: boolean;
  readonly followingCount?: number;
  readonly followerCount?: number;
  readonly likesCount?: number;
  readonly videoCount?: number;
}

export interface TikTokVideoItem {
  readonly id: string;
  readonly url: string;
  readonly embedUrl: string;
  readonly title: string;
  readonly authorName: string;
  readonly thumbnailUrl?: string;
  readonly viewCount?: number;
  readonly likeCount?: number;
}

export interface TikTokFeedResponse {
  readonly ok: boolean;
  readonly configured: boolean;
  readonly source: "display-api" | "oembed-urls" | "creator-embed";
  readonly handle: string;
  readonly profileUrl: string;
  readonly profile?: TikTokProfileInfo;
  readonly videos: readonly TikTokVideoItem[];
  readonly message?: string;
}

export interface InstagramProfileInfo {
  readonly id: string;
  readonly username: string;
  readonly name?: string;
  readonly biography?: string;
  readonly avatarUrl?: string;
  readonly followersCount?: number;
  readonly followsCount?: number;
  readonly mediaCount?: number;
}

export interface InstagramMediaItem {
  readonly id: string;
  readonly permalink: string;
  readonly embedUrl?: string;
  readonly mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM" | "EMBED";
  readonly mediaUrl?: string;
  readonly thumbnailUrl?: string;
  readonly caption: string;
  readonly timestamp?: string;
  readonly likeCount?: number;
  readonly commentsCount?: number;
}

export interface InstagramFeedResponse {
  readonly ok: boolean;
  readonly configured: boolean;
  readonly source: "graph-api" | "oembed-urls" | "profile-embed";
  readonly handle: string;
  readonly profileUrl: string;
  readonly profile?: InstagramProfileInfo;
  readonly items: readonly InstagramMediaItem[];
  readonly message?: string;
}

export interface WhatsAppStatusResponse {
  readonly ok: boolean;
  readonly cloudApiConfigured: boolean;
  readonly displayPhone: string;
  readonly directUrl: string;
}

export interface WhatsAppSendPayload {
  readonly message: string;
  readonly senderName?: string;
}

export interface WhatsAppSendResponse {
  readonly ok: boolean;
  readonly mode: "cloud-api" | "handoff";
  readonly message: string;
  readonly messageId?: string;
  readonly handoffUrl?: string;
  readonly timestamp: string;
}
