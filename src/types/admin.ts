export type CompanyStatus = "activa" | "onboarding" | "inactiva";

export interface RegisteredCompany {
  readonly id: string;
  readonly name: string;
  readonly sector: string;
  readonly contactName: string;
  readonly email: string;
  readonly status: CompanyStatus;
  readonly registeredAt: string;
}

export type RequestStage =
  | "nuevo"
  | "en-analisis"
  | "propuesta"
  | "aprobado"
  | "en-desarrollo";

export type PriorityLevel = "alta" | "media" | "baja";

export interface SoftwareRequest {
  readonly id: string;
  readonly companyName: string;
  readonly projectName: string;
  readonly softwareType: string;
  readonly priority: PriorityLevel;
  readonly stage: RequestStage;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly requestedAt: string;
}

export type PersonalProjectStatus =
  | "arquitectura"
  | "en-desarrollo"
  | "pruebas"
  | "pausado"
  | "completado";

export interface PersonalProject {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly status: PersonalProjectStatus;
  readonly progress: number;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly updatedAt: string;
}

export interface AdminWorkspaceData {
  readonly companies: readonly RegisteredCompany[];
  readonly softwareRequests: readonly SoftwareRequest[];
  readonly personalProjects: readonly PersonalProject[];
}

export interface AdminSessionUser {
  readonly email: string;
  readonly name: string;
  readonly role: "admin";
}

export interface CreateProjectInput {
  readonly kind: "personal" | "software-request";
  readonly name: string;
  readonly companyName?: string;
  readonly categoryOrType: string;
  readonly priority?: PriorityLevel;
  readonly status?: PersonalProjectStatus;
  readonly stage?: RequestStage;
  readonly progress?: number;
  readonly summary: string;
  readonly technologies: readonly string[];
}

export interface CreateCompanyInput {
  readonly name: string;
  readonly sector: string;
  readonly contactName: string;
  readonly email: string;
  readonly status: CompanyStatus;
}
