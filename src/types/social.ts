export interface TikTokVideoItem {
  readonly id: string;
  readonly url: string;
  readonly embedUrl: string;
  readonly title: string;
  readonly authorName: string;
  readonly thumbnailUrl?: string;
}

export interface TikTokFeedResponse {
  readonly ok: boolean;
  readonly configured: boolean;
  readonly handle: string;
  readonly profileUrl: string;
  readonly videos: readonly TikTokVideoItem[];
  readonly message?: string;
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
}

export interface InstagramFeedResponse {
  readonly ok: boolean;
  readonly configured: boolean;
  readonly source: "graph-api" | "oembed-urls" | "unconfigured";
  readonly handle: string;
  readonly profileUrl: string;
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
