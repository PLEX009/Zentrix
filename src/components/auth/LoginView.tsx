"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/src/context/LanguageContext";
import { loginAdmin, verifyAdminMfa } from "@/src/services/adminService";
import { BrandMark } from "@/src/components/ui/BrandMark";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY_DIGITS: readonly string[] = ["", "", "", "", "", ""];

export function LoginView() {
  const router = useRouter();
  const { locale, setLocale } = useLanguage();
  const isEn = locale === "en";

  const [step, setStep] = useState<"credentials" | "mfa">("credentials");
  const [email, setEmail] = useState("");
  const [maskedEmail, setMaskedEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberSession, setRememberSession] = useState(true);
  const [otpDigits, setOtpDigits] = useState<string[]>([...EMPTY_DIGITS]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const digitRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleCredentialsSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setErrorMessage("");

    const cleanEmail = email.trim();
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setErrorMessage(
        isEn
          ? "Please enter a valid administrator email address."
          : "Ingresa un correo electrónico de administrador válido."
      );
      return;
    }

    if (password.length < 6) {
      setErrorMessage(
        isEn
          ? "Password must be at least 6 characters long."
          : "La contraseña debe tener al menos 6 caracteres."
      );
      return;
    }

    setSubmitting(true);
    try {
      const result = await loginAdmin(cleanEmail, password, rememberSession);
      if (!result.ok) {
        setErrorMessage(
          result.message ||
          (isEn
            ? "Invalid administrator credentials."
            : "Credenciales de administrador incorrectas.")
        );
        return;
      }

      setMaskedEmail(result.emailMasked || cleanEmail);
      setOtpDigits([...EMPTY_DIGITS]);
      setStep("mfa");
      window.setTimeout(() => digitRefs.current[0]?.focus(), 60);
    } catch {
      setErrorMessage(
        isEn
          ? "Connection error while verifying credentials."
          : "Error de conexión al verificar credenciales."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDigitChange = (index: number, rawValue: string) => {
    setErrorMessage("");
    const digitsOnly = rawValue.replace(/\D/g, "");

    if (digitsOnly.length > 1) {
      const next = [...EMPTY_DIGITS];
      digitsOnly
        .slice(0, 6)
        .split("")
        .forEach((d, i) => {
          next[i] = d;
        });
      setOtpDigits(next);
      const focusIdx = Math.min(digitsOnly.length, 5);
      digitRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...otpDigits];
    next[index] = digitsOnly;
    setOtpDigits(next);

    if (digitsOnly && index < 5) {
      digitRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Backspace" && !otpDigits[index] && index > 0) {
      digitRefs.current[index - 1]?.focus();
    }
  };

  const handleMfaSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    const code = otpDigits.join("");
    if (!/^\d{6}$/.test(code)) {
      setErrorMessage(
        isEn
          ? "Enter the complete 6-digit MFA verification code."
          : "Ingresa los 6 dígitos completos del código MFA."
      );
      return;
    }

    setSubmitting(true);
    try {
      const result = await verifyAdminMfa(code);
      if (!result.ok) {
        setErrorMessage(
          result.message ||
            (isEn
              ? "Invalid or expired MFA code."
              : "Código MFA inválido o expirado.")
        );
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setErrorMessage(
        isEn
          ? "Connection error while validating MFA code."
          : "Error de conexión al validar el código MFA."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-zentrix-navy-deep text-white">
      {/* Subtle architectural background grid + directional luminance */}
      <div className="zentrix-grid-dark pointer-events-none absolute inset-0 opacity-85" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(49,140,231,0.18),transparent_62%)]"
        aria-hidden="true"
      />

      {/* Minimal Top Bar with Back Link & ESP/ENG Toggle */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-zentrix-gold"
        >
          <span aria-hidden="true">←</span>
          <span>{isEn ? "Back to ZENTRIX" : "Volver a ZENTRIX"}</span>
        </Link>

        <div
          role="group"
          aria-label={isEn ? "Language selector" : "Selector de idioma"}
          className="inline-flex items-center border border-white/15 bg-white/[0.04] p-0.5 font-mono text-[11px] font-semibold tracking-[0.14em]"
        >
          <button
            type="button"
            onClick={() => setLocale("es")}
            aria-pressed={locale === "es"}
            className={`px-2.5 py-1.5 transition-colors ${
              locale === "es"
                ? "bg-zentrix-gold text-zentrix-navy"
                : "text-white/65 hover:text-white"
            }`}
          >
            ESP
          </button>
          <button
            type="button"
            onClick={() => setLocale("en")}
            aria-pressed={locale === "en"}
            className={`px-2.5 py-1.5 transition-colors ${
              locale === "en"
                ? "bg-zentrix-gold text-zentrix-navy"
                : "text-white/65 hover:text-white"
            }`}
          >
            ENG
          </button>
        </div>
      </header>

      {/* Wide Centered Login Window with Generous Side Margins */}
      <main
        id="contenido-principal"
        className="relative z-10 flex flex-1 items-center justify-center px-6 py-10 sm:px-12 md:px-20"
      >
        <div className="relative w-full max-w-2xl p-2 sm:p-3">
          {/* Precision Gold Architectural Corner Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-zentrix-gold/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-zentrix-gold/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-zentrix-gold/80"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-zentrix-gold/80"
          />

          <section
            aria-labelledby="login-heading"
            className="overflow-hidden rounded-2xl border border-white/15 bg-zentrix-navy/92 shadow-[0_28px_80px_rgba(4,12,24,0.65)] backdrop-blur-md"
          >
            {/* Top gradient accent hairline */}
            <span
              aria-hidden="true"
              className="block h-[3px] w-full bg-gradient-to-r from-zentrix-blue via-zentrix-electric to-zentrix-gold"
            />

            <div className="p-8 sm:p-12">
              {/* Brand Emblem & 2-Step MFA Progress Indicator */}
              <div className="flex flex-col items-center text-center">
                <BrandMark variant="light" showTagline />

                <div className="mt-7 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${
                      step === "credentials"
                        ? "border-zentrix-gold bg-zentrix-gold/15 text-zentrix-gold"
                        : "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                    }`}
                  >
                    <span>{step === "mfa" ? "✓" : "01"}</span>
                    <span>{isEn ? "Credentials" : "Credenciales"}</span>
                  </span>

                  <span className="h-px w-6 bg-white/20" aria-hidden="true" />

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${
                      step === "mfa"
                        ? "border-zentrix-gold bg-zentrix-gold/15 text-zentrix-gold"
                        : "border-white/15 text-white/45"
                    }`}
                  >
                    <span>02</span>
                    <span>MFA · TOTP</span>
                  </span>
                </div>

                <h1
                  id="login-heading"
                  className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl"
                >
                  {step === "credentials"
                    ? isEn
                      ? "Administrator Sign In"
                      : "Iniciar sesión · Administrador"
                    : isEn
                      ? "Two-Factor Verification (MFA)"
                      : "Verificación en dos pasos (MFA)"}
                </h1>

                <p className="mt-2 max-w-md text-xs leading-relaxed text-white/65 sm:text-sm">
                  {step === "credentials"
                    ? isEn
                      ? "Sign in with your administrator credentials. A 6-digit MFA code will be required next."
                      : "Ingresa tus credenciales de administrador. A continuación se solicitará tu código MFA de 6 dígitos."
                    : isEn
                      ? `Enter the 6-digit TOTP code from your authenticator app for ${maskedEmail}.`
                      : `Ingresa el código TOTP de 6 dígitos generado por tu app autenticadora para ${maskedEmail}.`}
                </p>
              </div>

              {/* STEP 1: Primary Credentials */}
              {step === "credentials" ? (
                <form
                  onSubmit={handleCredentialsSubmit}
                  noValidate
                  className="mt-8 space-y-5"
                >
                  <div>
                    <label
                      htmlFor="login-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-white/75"
                    >
                      {isEn ? "Administrator Email" : "Correo de administrador"}
                    </label>
                    <input
                      id="login-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMessage) setErrorMessage("");
                      }}
                      placeholder="admin@zentrix.tech"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-zentrix-navy-deep/80 px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-zentrix-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="login-password"
                        className="block font-mono text-[11px] uppercase tracking-[0.16em] text-white/75"
                      >
                        {isEn ? "Password" : "Contraseña"}
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="font-mono text-[10px] uppercase tracking-[0.14em] text-zentrix-electric transition-colors hover:text-zentrix-gold"
                      >
                        {showPassword
                          ? isEn
                            ? "Hide"
                            : "Ocultar"
                          : isEn
                            ? "Show"
                            : "Mostrar"}
                      </button>
                    </div>

                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errorMessage) setErrorMessage("");
                      }}
                      placeholder="••••••••"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-zentrix-navy-deep/80 px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-zentrix-gold focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-white/70">
                      <input
                        type="checkbox"
                        checked={rememberSession}
                        onChange={(e) => setRememberSession(e.target.checked)}
                        className="h-4 w-4 rounded border-white/25 bg-zentrix-navy-deep accent-zentrix-gold"
                      />
                      <span>
                        {isEn ? "Keep session active" : "Mantener sesión activa"}
                      </span>
                    </label>

                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zentrix-gold/85">
                      MFA · RFC 6238
                    </span>
                  </div>

                  {errorMessage ? (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-400/50 bg-red-950/45 px-4 py-3 text-xs leading-relaxed text-red-200"
                    >
                      {errorMessage}
                    </div>
                  ) : null}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group flex w-full items-center justify-center gap-2.5 rounded-lg bg-zentrix-electric px-5 py-3.5 text-sm font-semibold tracking-[0.03em] text-white transition-all duration-300 hover:bg-zentrix-blue disabled:cursor-wait disabled:opacity-65"
                  >
                    <span>
                      {submitting
                        ? isEn
                          ? "Verifying credentials..."
                          : "Verificando credenciales..."
                        : isEn
                          ? "Continue to MFA"
                          : "Continuar a verificación MFA"}
                    </span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </button>
                </form>
              ) : (
                /* STEP 2: 6-Digit TOTP MFA Verification */
                <form
                  onSubmit={handleMfaSubmit}
                  noValidate
                  className="mt-8 space-y-6"
                >
                  <div>
                    <label className="mb-3 block text-center font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">
                      {isEn
                        ? "6-digit authentication code"
                        : "Código de autenticación de 6 dígitos"}
                    </label>

                    <div className="mx-auto grid max-w-sm grid-cols-6 gap-2.5 sm:gap-3">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          ref={(el) => {
                            digitRefs.current[idx] = el;
                          }}
                          type="text"
                          inputMode="numeric"
                          autoComplete={idx === 0 ? "one-time-code" : "off"}
                          maxLength={6}
                          value={digit}
                          aria-label={`${isEn ? "Digit" : "Dígito"} ${idx + 1}`}
                          onChange={(e) => handleDigitChange(idx, e.target.value)}
                          onKeyDown={(e) => handleDigitKeyDown(idx, e)}
                          className="h-14 w-full rounded-lg border border-white/20 bg-zentrix-navy-deep/90 text-center font-mono text-2xl font-bold text-white transition-colors focus:border-zentrix-gold focus:outline-none"
                        />
                      ))}
                    </div>

                    <p className="mt-3 text-center text-[11px] text-white/50">
                      {isEn
                        ? "Compatible with Google Authenticator, Authy, Microsoft Authenticator, and 1Password."
                        : "Compatible con Google Authenticator, Authy, Microsoft Authenticator y 1Password."}
                    </p>
                  </div>

                  {errorMessage ? (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-400/50 bg-red-950/45 px-4 py-3 text-xs leading-relaxed text-red-200"
                    >
                      {errorMessage}
                    </div>
                  ) : null}

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => {
                        setStep("credentials");
                        setErrorMessage("");
                        setOtpDigits([...EMPTY_DIGITS]);
                      }}
                      className="rounded-lg border border-white/20 bg-white/[0.03] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-white/75 transition-colors hover:border-zentrix-gold hover:text-zentrix-gold sm:w-auto"
                    >
                      ← {isEn ? "Back" : "Volver"}
                    </button>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group flex flex-1 items-center justify-center gap-2.5 rounded-lg bg-zentrix-gold px-5 py-3.5 text-sm font-semibold tracking-[0.03em] text-zentrix-navy transition-all duration-300 hover:bg-[#d8b870] disabled:cursor-wait disabled:opacity-65"
                    >
                      <span>
                        {submitting
                          ? isEn
                            ? "Validating MFA..."
                            : "Validando MFA..."
                          : isEn
                            ? "Verify & Enter Admin"
                            : "Verificar y entrar al Panel"}
                      </span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="border-t border-white/10 bg-[#071524]/90 px-8 py-4 text-center">
              <p className="font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase">
                ZENTRIX · MFA PROTECTED ACCESS PORTAL
              </p>
            </div>
          </section>
        </div>
      </main>

      {/* Subtle Bottom Footer Strip */}
      <footer className="relative z-10 py-5 text-center font-mono text-[10px] tracking-[0.16em] text-white/40 uppercase">
        © ZENTRIX · {isEn ? "MFA Secure Access" : "Acceso Seguro con MFA"}
      </footer>
    </div>
  );
}
