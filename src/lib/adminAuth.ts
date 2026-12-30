import crypto from "crypto";
import { cookies } from "next/headers";
import type { AdminSessionUser } from "@/src/types/admin";

export const ADMIN_SESSION_COOKIE = "zentrix_admin_session";
export const ADMIN_MFA_CHALLENGE_COOKIE = "zentrix_mfa_challenge";

const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours
const MFA_CHALLENGE_TTL_SECONDS = 60 * 5; // 5 minutes
const TOTP_STEP_SECONDS = 30;
const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

interface SessionPayload {
  email: string;
  name: string;
  role: "admin";
  mfaVerified: true;
  exp: number;
}

interface MfaChallengePayload {
  email: string;
  name: string;
  remember: boolean;
  exp: number;
}

function getSigningSecret(): string {
  return (
    process.env.ZENTRIX_SESSION_SECRET?.trim() ||
    "zentrix-local-dev-session-secret-change-in-production"
  );
}

export function getAdminCredentials() {
  const email = (
    process.env.ZENTRIX_ADMIN_EMAIL?.trim() || "admin@zentrix.tech"
  ).toLowerCase();
  const password = process.env.ZENTRIX_ADMIN_PASSWORD?.trim() || "zentrix2026";
  const name = process.env.ZENTRIX_ADMIN_NAME?.trim() || "Administrador ZENTRIX";
  // Base32 TOTP secret compatible with Google Authenticator / Authy / 1Password
  const mfaSecret = (
    process.env.ZENTRIX_ADMIN_MFA_SECRET?.trim() || "JBSWY3DPEHPK3PXP"
  )
    .toUpperCase()
    .replace(/[^A-Z2-7]/g, "");

  return { email, password, name, mfaSecret };
}

function decodeBase32(input: string): Buffer {
  const clean = input.toUpperCase().replace(/[^A-Z2-7]/g, "");
  let bits = 0;
  let value = 0;
  const output: number[] = [];

  for (const char of clean) {
    const idx = BASE32_ALPHABET.indexOf(char);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      output.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return Buffer.from(output);
}

/**
 * Generates a 6-digit RFC 6238 TOTP code for a given Base32 secret and time step.
 */
export function generateTotpCode(
  base32Secret: string,
  timestampMs = Date.now()
): string {
  const key = decodeBase32(base32Secret);
  const counter = Math.floor(timestampMs / 1000 / TOTP_STEP_SECONDS);
  const counterBuf = Buffer.alloc(8);
  counterBuf.writeUInt32BE(Math.floor(counter / 0x100000000), 0);
  counterBuf.writeUInt32BE(counter >>> 0, 4);

  const hmac = crypto.createHmac("sha1", key).update(counterBuf).digest();
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  return String(binary % 1_000_000).padStart(6, "0");
}

/**
 * Verifies a 6-digit TOTP code allowing +/- 1 time step (30s drift window).
 */
export function verifyTotpCode(
  code: string,
  base32Secret: string,
  timestampMs = Date.now()
): boolean {
  const normalized = code.replace(/\s+/g, "");
  if (!/^\d{6}$/.test(normalized)) return false;

  const provided = Buffer.from(normalized);
  for (const stepOffset of [-1, 0, 1]) {
    const candidate = generateTotpCode(
      base32Secret,
      timestampMs + stepOffset * TOTP_STEP_SECONDS * 1000
    );
    const expected = Buffer.from(candidate);
    if (crypto.timingSafeEqual(provided, expected)) {
      return true;
    }
  }
  return false;
}

function signEncoded(encodedPayload: string): string {
  return crypto
    .createHmac("sha256", getSigningSecret())
    .update(encodedPayload)
    .digest("base64url");
}

function verifySignedToken<T>(token: string | undefined): T | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, providedSignature] = parts;
  if (!encoded || !providedSignature) return null;

  const expectedSignature = signEncoded(encoded);
  const a = Buffer.from(providedSignature);
  const b = Buffer.from(expectedSignature);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

export function createMfaChallengeToken(
  email: string,
  name: string,
  remember: boolean
): string {
  const payload: MfaChallengePayload = {
    email,
    name,
    remember,
    exp: Math.floor(Date.now() / 1000) + MFA_CHALLENGE_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  return `${encoded}.${signEncoded(encoded)}`;
}

export function verifyMfaChallengeToken(
  token: string | undefined
): MfaChallengePayload | null {
  const parsed = verifySignedToken<MfaChallengePayload>(token);
  if (
    !parsed ||
    typeof parsed.email !== "string" ||
    typeof parsed.exp !== "number" ||
    parsed.exp < Math.floor(Date.now() / 1000)
  ) {
    return null;
  }
  return parsed;
}

export function createSessionToken(user: AdminSessionUser): string {
  const payload: SessionPayload = {
    email: user.email,
    name: user.name,
    role: "admin",
    mfaVerified: true,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  return `${encoded}.${signEncoded(encoded)}`;
}

export function verifySessionToken(
  token: string | undefined
): AdminSessionUser | null {
  const parsed = verifySignedToken<SessionPayload>(token);
  if (
    !parsed ||
    parsed.role !== "admin" ||
    parsed.mfaVerified !== true ||
    typeof parsed.exp !== "number" ||
    parsed.exp < Math.floor(Date.now() / 1000)
  ) {
    return null;
  }

  return {
    email: parsed.email,
    name: parsed.name,
    role: "admin",
  };
}

export async function getCurrentAdminSession(): Promise<AdminSessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

export function getSessionCookieOptions(remember: boolean) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    ...(remember ? { maxAge: SESSION_TTL_SECONDS } : {}),
  };
}

export function getMfaChallengeCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MFA_CHALLENGE_TTL_SECONDS,
  };
}
