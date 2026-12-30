import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ADMIN_MFA_CHALLENGE_COOKIE,
  ADMIN_SESSION_COOKIE,
  createSessionToken,
  getAdminCredentials,
  getSessionCookieOptions,
  verifyMfaChallengeToken,
  verifyTotpCode,
} from "@/src/lib/adminAuth";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const challengeToken = cookieStore.get(ADMIN_MFA_CHALLENGE_COOKIE)?.value;
  const challenge = verifyMfaChallengeToken(challengeToken);

  if (!challenge) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "El desafío MFA expiró o no es válido. Vuelve a ingresar tus credenciales.",
      },
      { status: 401 }
    );
  }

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
  const code = typeof record.code === "string" ? record.code.trim() : "";

  const { mfaSecret } = getAdminCredentials();
  const validCode = verifyTotpCode(code, mfaSecret);

  if (!validCode) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Código MFA inválido o expirado. Verifica los 6 dígitos en tu app autenticadora.",
      },
      { status: 401 }
    );
  }

  const user = {
    email: challenge.email,
    name: challenge.name,
    role: "admin" as const,
  };
  const sessionToken = createSessionToken(user);

  const response = NextResponse.json({
    ok: true,
    user,
  });

  // Clear one-time MFA challenge cookie and issue signed MFA-verified session cookie
  response.cookies.set(ADMIN_MFA_CHALLENGE_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  response.cookies.set(
    ADMIN_SESSION_COOKIE,
    sessionToken,
    getSessionCookieOptions(challenge.remember)
  );

  return response;
}
