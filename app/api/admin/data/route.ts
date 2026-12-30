import { NextResponse } from "next/server";
import { getCurrentAdminSession } from "@/src/lib/adminAuth";
import {
  addRegisteredCompany,
  deleteAdminRecord,
  readAdminWorkspace,
  updatePersonalProjectState,
  updateSoftwareRequestStage,
} from "@/src/lib/adminStore";
import type {
  CompanyStatus,
  PersonalProjectStatus,
  RequestStage,
} from "@/src/types/admin";

const VALID_STAGES: readonly RequestStage[] = [
  "nuevo",
  "en-analisis",
  "propuesta",
  "aprobado",
  "en-desarrollo",
];

const VALID_PROJECT_STATUSES: readonly PersonalProjectStatus[] = [
  "arquitectura",
  "en-desarrollo",
  "pruebas",
  "pausado",
  "completado",
];

const VALID_COMPANY_STATUSES: readonly CompanyStatus[] = [
  "activa",
  "onboarding",
  "inactiva",
];

async function requireAdmin() {
  const session = await getCurrentAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: "Sesión de administrador requerida." },
      { status: 401 }
    );
  }
  return null;
}

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const data = await readAdminWorkspace();
  return NextResponse.json({ ok: true, data });
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Cuerpo JSON inválido." },
      { status: 400 }
    );
  }

  const rec = (body && typeof body === "object" ? body : {}) as Record<
    string,
    unknown
  >;
  const name = typeof rec.name === "string" ? rec.name.trim() : "";
  const sector = typeof rec.sector === "string" ? rec.sector.trim() : "";
  const contactName =
    typeof rec.contactName === "string" ? rec.contactName.trim() : "";
  const email = typeof rec.email === "string" ? rec.email.trim() : "";
  const status =
    typeof rec.status === "string" &&
    (VALID_COMPANY_STATUSES as readonly string[]).includes(rec.status)
      ? (rec.status as CompanyStatus)
      : "activa";

  if (name.length < 2 || sector.length < 2 || !email.includes("@")) {
    return NextResponse.json(
      {
        ok: false,
        message: "Completa nombre de empresa, sector y correo electrónico válido.",
      },
      { status: 422 }
    );
  }

  const data = await addRegisteredCompany({
    name,
    sector,
    contactName: contactName || "Contacto Principal",
    email,
    status,
  });

  return NextResponse.json({ ok: true, data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Cuerpo JSON inválido." },
      { status: 400 }
    );
  }

  const rec = (body && typeof body === "object" ? body : {}) as Record<
    string,
    unknown
  >;
  const kind = rec.kind;
  const id = typeof rec.id === "string" ? rec.id.trim() : "";

  if (!id) {
    return NextResponse.json(
      { ok: false, message: "ID de registro requerido." },
      { status: 400 }
    );
  }

  if (
    kind === "software-request" &&
    typeof rec.stage === "string" &&
    (VALID_STAGES as readonly string[]).includes(rec.stage)
  ) {
    const data = await updateSoftwareRequestStage(id, rec.stage as RequestStage);
    return NextResponse.json({ ok: true, data });
  }

  if (kind === "personal-project") {
    const status =
      typeof rec.status === "string" &&
      (VALID_PROJECT_STATUSES as readonly string[]).includes(rec.status)
        ? (rec.status as PersonalProjectStatus)
        : undefined;
    const progress =
      typeof rec.progress === "number" && Number.isFinite(rec.progress)
        ? rec.progress
        : undefined;

    const data = await updatePersonalProjectState(id, { status, progress });
    return NextResponse.json({ ok: true, data });
  }

  return NextResponse.json(
    { ok: false, message: "Parámetros de actualización no válidos." },
    { status: 422 }
  );
}

export async function DELETE(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Cuerpo JSON inválido." },
      { status: 400 }
    );
  }

  const rec = (body && typeof body === "object" ? body : {}) as Record<
    string,
    unknown
  >;
  const kind = rec.kind;
  const id = typeof rec.id === "string" ? rec.id.trim() : "";

  if (
    !id ||
    (kind !== "company" &&
      kind !== "software-request" &&
      kind !== "personal-project")
  ) {
    return NextResponse.json(
      { ok: false, message: "Tipo o ID inválido para eliminar." },
      { status: 422 }
    );
  }

  const data = await deleteAdminRecord(kind, id);
  return NextResponse.json({ ok: true, data });
}
