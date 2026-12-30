import type {
  AdminSessionUser,
  AdminWorkspaceData,
  CreateCompanyInput,
  CreateProjectInput,
  PersonalProjectStatus,
  RequestStage,
} from "@/src/types/admin";

interface LoginStepResult {
  readonly ok: boolean;
  readonly mfaRequired?: boolean;
  readonly emailMasked?: string;
  readonly message?: string;
}

interface ApiResult<T = undefined> {
  readonly ok: boolean;
  readonly message?: string;
  readonly data?: T;
  readonly user?: AdminSessionUser;
}

export async function loginAdmin(
  email: string,
  password: string,
  remember: boolean
): Promise<LoginStepResult> {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, remember }),
  });
  return (await res.json()) as LoginStepResult;
}

export async function verifyAdminMfa(code: string): Promise<ApiResult> {
  const res = await fetch("/api/auth/mfa/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });
  return (await res.json()) as ApiResult;
}

export async function logoutAdmin(): Promise<void> {
  await fetch("/api/auth/logout", { method: "POST" });
}

export async function fetchAdminSession(): Promise<{
  authenticated: boolean;
  user: AdminSessionUser | null;
}> {
  const res = await fetch("/api/auth/session", { cache: "no-store" });
  return (await res.json()) as {
    authenticated: boolean;
    user: AdminSessionUser | null;
  };
}

export async function fetchAdminWorkspace(): Promise<ApiResult<AdminWorkspaceData>> {
  const res = await fetch("/api/admin/data", { cache: "no-store" });
  return (await res.json()) as ApiResult<AdminWorkspaceData>;
}

export async function createAdminProject(
  input: CreateProjectInput
): Promise<ApiResult<AdminWorkspaceData>> {
  const res = await fetch("/api/admin/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return (await res.json()) as ApiResult<AdminWorkspaceData>;
}

export async function registerCompany(
  input: CreateCompanyInput
): Promise<ApiResult<AdminWorkspaceData>> {
  const res = await fetch("/api/admin/data", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return (await res.json()) as ApiResult<AdminWorkspaceData>;
}

export async function patchSoftwareRequestStage(
  id: string,
  stage: RequestStage
): Promise<ApiResult<AdminWorkspaceData>> {
  const res = await fetch("/api/admin/data", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind: "software-request", id, stage }),
  });
  return (await res.json()) as ApiResult<AdminWorkspaceData>;
}

export async function patchPersonalProject(
  id: string,
  updates: { status?: PersonalProjectStatus; progress?: number }
): Promise<ApiResult<AdminWorkspaceData>> {
  const res = await fetch("/api/admin/data", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind: "personal-project", id, ...updates }),
  });
  return (await res.json()) as ApiResult<AdminWorkspaceData>;
}

export async function removeAdminRecord(
  kind: "company" | "software-request" | "personal-project",
  id: string
): Promise<ApiResult<AdminWorkspaceData>> {
  const res = await fetch("/api/admin/data", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, id }),
  });
  return (await res.json()) as ApiResult<AdminWorkspaceData>;
}
