import { NextResponse } from "next/server";
import { getCurrentAdminSession } from "@/src/lib/adminAuth";
import { addAdminProject } from "@/src/lib/adminStore";
import type {
  PersonalProjectStatus,
  PriorityLevel,
  RequestStage,
} from "@/src/types/admin";

const VALID_PRIORITIES: readonly PriorityLevel[] = ["alta", "media", "baja"];
const VALID_STAGES: readonly RequestStage[] = [
  "nuevo",
  "en-analisis",
  "propuesta",
  "aprobado",
  "en-desarrollo",
];
const VALID_STATUSES: readonly PersonalProjectStatus[] = [
  "arquitectura",
  "en-desarrollo",
  "pruebas",
  "pausado",
  "completado",
];

export async function POST(request: Request) {
  const session = await getCurrentAdminSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, message: "Sesión de administrador requerida." },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Solicitud JSON inválida." },
      { status: 400 }
    );
  }

  const rec = (body && typeof body === "object" ? body : {}) as Record<
    string,
    unknown
  >;
  const kind = rec.kind === "software-request" ? "software-request" : "personal";
  const name = typeof rec.name === "string" ? rec.name.trim() : "";
  const companyName =
    typeof rec.companyName === "string" ? rec.companyName.trim() : "";
  const categoryOrType =
    typeof rec.categoryOrType === "string" ? rec.categoryOrType.trim() : "";
  const summary = typeof rec.summary === "string" ? rec.summary.trim() : "";

  const technologies = Array.isArray(rec.technologies)
    ? rec.technologies
        .filter((t): t is string => typeof t === "string")
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 10)
    : [];

  if (name.length < 3) {
    return NextResponse.json(
      { ok: false, message: "El nombre del proyecto debe tener al menos 3 caracteres." },
      { status: 422 }
    );
  }

  if (kind === "software-request" && companyName.length < 2) {
    return NextResponse.json(
      { ok: false, message: "Indica el nombre de la empresa solicitante." },
      { status: 422 }
    );
  }

  if (summary.length < 10) {
    return NextResponse.json(
      { ok: false, message: "Agrega una descripción breve (mínimo 10 caracteres)." },
      { status: 422 }
    );
  }

  const priority =
    typeof rec.priority === "string" &&
    (VALID_PRIORITIES as readonly string[]).includes(rec.priority)
      ? (rec.priority as PriorityLevel)
      : "media";

  const stage =
    typeof rec.stage === "string" &&
    (VALID_STAGES as readonly string[]).includes(rec.stage)
      ? (rec.stage as RequestStage)
      : "nuevo";

  const status =
    typeof rec.status === "string" &&
    (VALID_STATUSES as readonly string[]).includes(rec.status)
      ? (rec.status as PersonalProjectStatus)
      : "en-desarrollo";

  const progress =
    typeof rec.progress === "number" && Number.isFinite(rec.progress)
      ? rec.progress
      : 10;

  const data = await addAdminProject({
    kind,
    name,
    companyName,
    categoryOrType:
      categoryOrType ||
      (kind === "software-request" ? "Software a medida" : "Proyecto interno"),
    priority,
    stage,
    status,
    progress,
    summary,
    technologies: technologies.length > 0 ? technologies : ["TypeScript"],
  });

  return NextResponse.json({ ok: true, data }, { status: 201 });
}
