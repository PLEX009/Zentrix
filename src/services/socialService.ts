import type {
  InstagramFeedResponse,
  TikTokFeedResponse,
  WhatsAppSendPayload,
  WhatsAppSendResponse,
  WhatsAppStatusResponse,
} from "@/src/types/social";

export async function fetchTikTokFeed(previewUrl?: string): Promise<TikTokFeedResponse> {
  const endpoint = previewUrl
    ? `/api/social/tiktok?url=${encodeURIComponent(previewUrl)}`
    : "/api/social/tiktok";
  const res = await fetch(endpoint);
  return (await res.json()) as TikTokFeedResponse;
}

export async function fetchInstagramFeed(
  previewUrl?: string
): Promise<InstagramFeedResponse> {
  const endpoint = previewUrl
    ? `/api/social/instagram?url=${encodeURIComponent(previewUrl)}`
    : "/api/social/instagram";
  const res = await fetch(endpoint);
  return (await res.json()) as InstagramFeedResponse;
}

export async function fetchWhatsAppStatus(): Promise<WhatsAppStatusResponse> {
  const res = await fetch("/api/social/whatsapp");
  return (await res.json()) as WhatsAppStatusResponse;
}

export async function sendWhatsAppMessage(
  payload: WhatsAppSendPayload
): Promise<WhatsAppSendResponse> {
  const res = await fetch("/api/social/whatsapp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return (await res.json()) as WhatsAppSendResponse;
}
