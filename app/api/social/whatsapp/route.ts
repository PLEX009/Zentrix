import { NextResponse } from "next/server";
import type {
  WhatsAppSendResponse,
  WhatsAppStatusResponse,
} from "@/src/types/social";

function normalizePhoneDigits(raw: string): string {
  return raw.replace(/[^\d]/g, "");
}

function getWhatsAppConfig() {
  const token = process.env.ZENTRIX_WHATSAPP_TOKEN?.trim() ?? "";
  const phoneNumberId = process.env.ZENTRIX_WHATSAPP_PHONE_NUMBER_ID?.trim() ?? "";
  const recipientRaw =
    process.env.ZENTRIX_WHATSAPP_RECIPIENT_NUMBER?.trim() ??
    process.env.NEXT_PUBLIC_ZENTRIX_WHATSAPP_NUMBER?.trim() ??
    "";
  const recipientDigits = normalizePhoneDigits(recipientRaw);
  const displayPhone =
    process.env.NEXT_PUBLIC_ZENTRIX_WHATSAPP_DISPLAY?.trim() ||
    (recipientRaw ? recipientRaw : "Canal WhatsApp Business");

  const directUrl = recipientDigits
    ? `https://wa.me/${recipientDigits}`
    : "https://web.whatsapp.com/";

  const cloudApiConfigured = Boolean(token && phoneNumberId && recipientDigits);

  return {
    token,
    phoneNumberId,
    recipientDigits,
    displayPhone,
    directUrl,
    cloudApiConfigured,
  };
}

export async function GET() {
  const cfg = getWhatsAppConfig();
  const response: WhatsAppStatusResponse = {
    ok: true,
    cloudApiConfigured: cfg.cloudApiConfigured,
    displayPhone: cfg.displayPhone,
    directUrl: cfg.directUrl,
  };
  return NextResponse.json(response);
}

interface MetaCloudApiResult {
  messages?: { id?: string }[];
  error?: { message?: string };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        mode: "handoff",
        message: "Solicitud inválida.",
        timestamp: new Date().toISOString(),
      } satisfies WhatsAppSendResponse,
      { status: 400 }
    );
  }

  const record = (body && typeof body === "object" ? body : {}) as Record<
    string,
    unknown
  >;
  const rawMessage =
    typeof record.message === "string" ? record.message.trim() : "";
  const senderName =
    typeof record.senderName === "string"
      ? record.senderName.replace(/\s+/g, " ").trim().slice(0, 80)
      : "";

  if (rawMessage.length < 2 || rawMessage.length > 1000) {
    return NextResponse.json(
      {
        ok: false,
        mode: "handoff",
        message: "Escribe un mensaje entre 2 y 1000 caracteres.",
        timestamp: new Date().toISOString(),
      } satisfies WhatsAppSendResponse,
      { status: 422 }
    );
  }

  const composedText = senderName
    ? `[ZENTRIX Web — ${senderName}]: ${rawMessage}`
    : `[ZENTRIX Web]: ${rawMessage}`;

  const cfg = getWhatsAppConfig();
  const timestamp = new Date().toISOString();

  // Official Meta WhatsApp Cloud API dispatch when configured
  if (cfg.cloudApiConfigured) {
    try {
      const apiRes = await fetch(
        `https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.phoneNumberId)}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${cfg.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            recipient_type: "individual",
            to: cfg.recipientDigits,
            type: "text",
            text: { body: composedText },
          }),
          signal: AbortSignal.timeout(6000),
        }
      );

      const apiData = (await apiRes.json()) as MetaCloudApiResult;

      if (apiRes.ok) {
        const messageId = apiData.messages?.[0]?.id;
        return NextResponse.json({
          ok: true,
          mode: "cloud-api",
          message:
            "Mensaje entregado vía WhatsApp Cloud API. Nuestro equipo responderá a la brevedad.",
          messageId,
          handoffUrl: `${cfg.directUrl}?text=${encodeURIComponent(rawMessage)}`,
          timestamp,
        } satisfies WhatsAppSendResponse);
      }
    } catch {
      // Graceful fallback to direct handoff link
    }
  }

  const handoffUrl = cfg.recipientDigits
    ? `https://wa.me/${cfg.recipientDigits}?text=${encodeURIComponent(composedText)}`
    : `https://api.whatsapp.com/send?text=${encodeURIComponent(composedText)}`;

  return NextResponse.json({
    ok: true,
    mode: "handoff",
    message:
      "Mensaje preparado en el canal de WhatsApp. Puedes continuar la conversación directamente en WhatsApp o conectar WhatsApp Cloud API en servidor para envío automático.",
    handoffUrl,
    timestamp,
  } satisfies WhatsAppSendResponse);
}
