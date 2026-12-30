import { NextResponse } from "next/server";
import {
  ADMIN_MFA_CHALLENGE_COOKIE,
  createMfaChallengeToken,
  generateTotpCode,
  getAdminCredentials,
  getMfaChallengeCookieOptions,
} from "@/src/lib/adminAuth";

function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return email;
  const visible = local.slice(0, 2);
  return `${visible}${"*".repeat(Math.max(2, local.length - 2))}@${domain}`;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Formato de solicitud inválido." },
      { status: 400 }
    );
  }

  const record = (body && typeof body === "object" ? body : {}) as Record<
    string,
    unknown
  >;
  const email =
    typeof record.email === "string" ? record.email.trim().toLowerCase() : "";
  const password =
    typeof record.password === "string" ? record.password.trim() : "";
  const remember = record.remember !== false;

  const expected = getAdminCredentials();

  if (email !== expected.email || password !== expected.password) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Credenciales incorrectas. Verifica tu correo y contraseña de administrador.",
      },
      { status: 401 }
    );
  }

  // Step 1 passed -> Issue short-lived signed MFA challenge cookie (session is NOT granted yet)
  const challengeToken = createMfaChallengeToken(
    expected.email,
    expected.name,
    remember
  );

  // In local development, log the active TOTP code to server console for easy testing
  if (process.env.NODE_ENV !== "production") {
    const currentCode = generateTotpCode(expected.mfaSecret);
    console.info(
      `[ZENTRIX MFA TOTP — Desarrollo] Código activo (30s): ${currentCode}`
    );
  }

  const response = NextResponse.json({
    ok: true,
    mfaRequired: true,
    method: "totp",
    emailMasked: maskEmail(expected.email),
  });

  response.cookies.set(
    ADMIN_MFA_CHALLENGE_COOKIE,
    challengeToken,
    getMfaChallengeCookieOptions()
  );

  return response;
}
