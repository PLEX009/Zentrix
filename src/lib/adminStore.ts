import fs from "fs/promises";
import path from "path";
import type {
  AdminWorkspaceData,
  CreateCompanyInput,
  CreateProjectInput,
  PersonalProject,
  PersonalProjectStatus,
  RegisteredCompany,
  RequestStage,
  SoftwareRequest,
} from "@/src/types/admin";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "admin-store.json");

const INITIAL_SEED: AdminWorkspaceData = {
  companies: [
    {
      id: "emp-001",
      name: "Grupo Industrial Norte (Ejemplo)",
      sector: "Manufactura & Logística",
      contactName: "Dirección de Operaciones",
      email: "operaciones@ejemplo-norte.com",
      status: "activa",
      registeredAt: "2026-11-18",
    },
    {
      id: "emp-002",
      name: "Corporación Nexus Retail (Ejemplo)",
      sector: "Comercio Multi-Sede",
      contactName: "Gerencia de Tecnología",
      email: "ti@ejemplo-nexus.com",
      status: "activa",
      registeredAt: "2026-12-02",
    },
    {
      id: "emp-003",
      name: "Servicios Financieros Andinos (Ejemplo)",
      sector: "Servicios Financieros",
      contactName: "Arquitectura Empresarial",
      email: "arquitectura@ejemplo-andinos.com",
      status: "onboarding",
      registeredAt: "2026-12-14",
    },
  ],
  softwareRequests: [
    {
      id: "sol-001",
      companyName: "Grupo Industrial Norte (Ejemplo)",
      projectName: "NEXUS Core Operations ERP",
      softwareType: "Sistema empresarial / ERP a medida",
      priority: "alta",
      stage: "en-desarrollo",
      summary:
        "Plataforma administrativa multi-sede con control de inventario, aprobaciones financieras y auditoría RBAC.",
      technologies: ["Next.js", "Node.js", "PostgreSQL", "Docker"],
      requestedAt: "2026-11-24",
    },
    {
      id: "sol-002",
      companyName: "Corporación Nexus Retail (Ejemplo)",
      projectName: "VECTOR Flow Orchestrator",
      softwareType: "Aplicación web + móvil de logística",
      priority: "alta",
      stage: "propuesta",
      summary:
        "Coordinación de despachos en tiempo real con alertas operativas y sincronización móvil para equipos en campo.",
      technologies: ["React", "Python", "PostgreSQL", "AWS"],
      requestedAt: "2026-12-09",
    },
    {
      id: "sol-003",
      companyName: "Servicios Financieros Andinos (Ejemplo)",
      projectName: "BRIDGE Integration Hub",
      softwareType: "Integración de APIs y modernización",
      priority: "media",
      stage: "en-analisis",
      summary:
        "Capa de interoperabilidad segura con contratos versionados para conectar un núcleo legado SQL con CRM y facturación.",
      technologies: ["Java", "Node.js", "SQL Server", "Azure"],
      requestedAt: "2026-12-19",
    },
  ],
  personalProjects: [
    {
      id: "prj-001",
      name: "ZENTRIX Core Architecture Portal",
      category: "Plataforma Corporativa & Identidad",
      status: "en-desarrollo",
      progress: 82,
      summary:
        "Experiencia digital insignia de ZENTRIX con The Octopus Concept, canales sociales por API y consola administrativa interna.",
      technologies: ["Next.js", "React", "TypeScript", "GSAP"],
      updatedAt: "2026-12-26",
    },
    {
      id: "prj-002",
      name: "ZENTRIX Auth & RBAC Boilerplate",
      category: "Herramienta Interna de Ingeniería",
      status: "pruebas",
      progress: 65,
      summary:
        "Módulo reutilizable de autenticación, sesiones firmadas, permisos granulares y auditoría para proyectos a medida.",
      technologies: ["Node.js", "PostgreSQL", "Docker", "CI/CD"],
      updatedAt: "2026-12-21",
    },
    {
      id: "prj-003",
      name: "Telemetry & API Monitor Kit",
      category: "Observabilidad & DevOps",
      status: "arquitectura",
      progress: 30,
      summary:
        "Panel interno para monitorear latencia, reintentos y salud de integraciones en despliegues de clientes.",
      technologies: ["Python", "PostgreSQL", "Docker", "AWS"],
      updatedAt: "2026-12-15",
    },
  ],
};

async function ensureStoreFile(): Promise<AdminWorkspaceData> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as AdminWorkspaceData;
    if (
      parsed &&
      Array.isArray(parsed.companies) &&
      Array.isArray(parsed.softwareRequests) &&
      Array.isArray(parsed.personalProjects)
    ) {
      return parsed;
    }
  } catch {
    // Store doesn't exist yet; create with initial seed
  }

  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(INITIAL_SEED, null, 2), "utf8");
  return INITIAL_SEED;
}

async function writeStoreFile(data: AdminWorkspaceData): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf8");
}

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export async function readAdminWorkspace(): Promise<AdminWorkspaceData> {
  return ensureStoreFile();
}

export async function addAdminProject(
  input: CreateProjectInput
): Promise<AdminWorkspaceData> {
  const current = await ensureStoreFile();
  const date = todayIsoDate();

  if (input.kind === "software-request") {
    const newRequest: SoftwareRequest = {
      id: createId("sol"),
      companyName: input.companyName?.trim() || "Empresa sin especificar",
      projectName: input.name.trim(),
      softwareType: input.categoryOrType.trim(),
      priority: input.priority ?? "media",
      stage: input.stage ?? "nuevo",
      summary: input.summary.trim(),
      technologies: input.technologies,
      requestedAt: date,
    };

    const next: AdminWorkspaceData = {
      ...current,
      softwareRequests: [newRequest, ...current.softwareRequests],
    };
    await writeStoreFile(next);
    return next;
  }

  const boundedProgress = Math.max(
    0,
    Math.min(100, Math.round(input.progress ?? 10))
  );

  const newPersonal: PersonalProject = {
    id: createId("prj"),
    name: input.name.trim(),
    category: input.categoryOrType.trim(),
    status: input.status ?? "en-desarrollo",
    progress: boundedProgress,
    summary: input.summary.trim(),
    technologies: input.technologies,
    updatedAt: date,
  };

  const next: AdminWorkspaceData = {
    ...current,
    personalProjects: [newPersonal, ...current.personalProjects],
  };
  await writeStoreFile(next);
  return next;
}

export async function addRegisteredCompany(
  input: CreateCompanyInput
): Promise<AdminWorkspaceData> {
  const current = await ensureStoreFile();
  const newCompany: RegisteredCompany = {
    id: createId("emp"),
    name: input.name.trim(),
    sector: input.sector.trim(),
    contactName: input.contactName.trim(),
    email: input.email.trim(),
    status: input.status,
    registeredAt: todayIsoDate(),
  };

  const next: AdminWorkspaceData = {
    ...current,
    companies: [newCompany, ...current.companies],
  };
  await writeStoreFile(next);
  return next;
}

export async function updateSoftwareRequestStage(
  id: string,
  stage: RequestStage
): Promise<AdminWorkspaceData> {
  const current = await ensureStoreFile();
  const next: AdminWorkspaceData = {
    ...current,
    softwareRequests: current.softwareRequests.map((item) =>
      item.id === id ? { ...item, stage } : item
    ),
  };
  await writeStoreFile(next);
  return next;
}

export async function updatePersonalProjectState(
  id: string,
  updates: { status?: PersonalProjectStatus; progress?: number }
): Promise<AdminWorkspaceData> {
  const current = await ensureStoreFile();
  const next: AdminWorkspaceData = {
    ...current,
    personalProjects: current.personalProjects.map((item) => {
      if (item.id !== id) return item;
      return {
        ...item,
        status: updates.status ?? item.status,
        progress:
          typeof updates.progress === "number"
            ? Math.max(0, Math.min(100, Math.round(updates.progress)))
            : item.progress,
        updatedAt: todayIsoDate(),
      };
    }),
  };
  await writeStoreFile(next);
  return next;
}

export async function deleteAdminRecord(
  kind: "company" | "software-request" | "personal-project",
  id: string
): Promise<AdminWorkspaceData> {
  const current = await ensureStoreFile();
  const next: AdminWorkspaceData = {
    companies:
      kind === "company"
        ? current.companies.filter((c) => c.id !== id)
        : current.companies,
    softwareRequests:
      kind === "software-request"
        ? current.softwareRequests.filter((r) => r.id !== id)
        : current.softwareRequests,
    personalProjects:
      kind === "personal-project"
        ? current.personalProjects.filter((p) => p.id !== id)
        : current.personalProjects,
  };
  await writeStoreFile(next);
  return next;
}
