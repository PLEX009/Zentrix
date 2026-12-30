"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/src/context/LanguageContext";
import {
  logoutAdmin,
  patchPersonalProject,
  patchSoftwareRequestStage,
  removeAdminRecord,
} from "@/src/services/adminService";
import type {
  AdminSessionUser,
  AdminWorkspaceData,
  PersonalProjectStatus,
  RequestStage,
} from "@/src/types/admin";
import { BrandMark } from "@/src/components/ui/BrandMark";
import {
  NewProjectModal,
  type AdminModalMode,
} from "@/src/components/admin/NewProjectModal";

type AdminNavTab = "overview" | "companies" | "requests" | "personal";

interface AdminDashboardProps {
  readonly user: AdminSessionUser;
  readonly initialData: AdminWorkspaceData;
}

export function AdminDashboard({ user, initialData }: AdminDashboardProps) {
  const router = useRouter();
  const { locale, setLocale } = useLanguage();
  const isEn = locale === "en";

  const [data, setData] = useState<AdminWorkspaceData>(initialData);
  const [activeTab, setActiveTab] = useState<AdminNavTab>("overview");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<AdminModalMode>("personal");
  const [toast, setToast] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3500);
  };

  const openModal = (mode: AdminModalMode) => {
    setModalMode(mode);
    setModalOpen(true);
  };

  const handleLogout = async () => {
    await logoutAdmin();
    router.push("/login");
    router.refresh();
  };

  const handleStageChange = async (id: string, nextStage: RequestStage) => {
    const res = await patchSoftwareRequestStage(id, nextStage);
    if (res.ok && res.data) {
      setData(res.data);
      showToast(isEn ? "Request stage updated." : "Etapa de solicitud actualizada.");
    }
  };

  const handlePersonalProjectUpdate = async (
    id: string,
    updates: { status?: PersonalProjectStatus; progress?: number }
  ) => {
    const res = await patchPersonalProject(id, updates);
    if (res.ok && res.data) {
      setData(res.data);
    }
  };

  const handleDelete = async (
    kind: "company" | "software-request" | "personal-project",
    id: string
  ) => {
    const res = await removeAdminRecord(kind, id);
    if (res.ok && res.data) {
      setData(res.data);
      showToast(isEn ? "Record removed." : "Registro eliminado.");
    }
  };

  const query = search.trim().toLowerCase();

  const filteredCompanies = useMemo(
    () =>
      data.companies.filter(
        (c) =>
          !query ||
          c.name.toLowerCase().includes(query) ||
          c.sector.toLowerCase().includes(query) ||
          c.email.toLowerCase().includes(query)
      ),
    [data.companies, query]
  );

  const filteredRequests = useMemo(
    () =>
      data.softwareRequests.filter(
        (r) =>
          !query ||
          r.companyName.toLowerCase().includes(query) ||
          r.projectName.toLowerCase().includes(query) ||
          r.softwareType.toLowerCase().includes(query)
      ),
    [data.softwareRequests, query]
  );

  const filteredPersonal = useMemo(
    () =>
      data.personalProjects.filter(
        (p) =>
          !query ||
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.summary.toLowerCase().includes(query)
      ),
    [data.personalProjects, query]
  );

  const avgPersonalProgress = useMemo(() => {
    if (data.personalProjects.length === 0) return 0;
    const sum = data.personalProjects.reduce((acc, p) => acc + p.progress, 0);
    return Math.round(sum / data.personalProjects.length);
  }, [data.personalProjects]);

  const navLinks: readonly { id: AdminNavTab; label: string; count?: number }[] = [
    {
      id: "overview",
      label: isEn ? "Executive Overview" : "Resumen general",
    },
    {
      id: "companies",
      label: isEn ? "Registered Companies" : "Empresas registradas",
      count: data.companies.length,
    },
    {
      id: "requests",
      label: isEn ? "Software Requests" : "Pedidos de software",
      count: data.softwareRequests.length,
    },
    {
      id: "personal",
      label: isEn ? "Personal Projects" : "Proyectos personales",
      count: data.personalProjects.length,
    },
  ];

  const renderCompaniesBlock = () => (
    <section className="overflow-hidden rounded-2xl border border-zentrix-navy/10 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zentrix-navy/10 px-6 py-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-gold">
            01 {"//"} {isEn ? "DIRECTORY" : "DIRECTORIO"}
          </p>
          <h2 className="mt-0.5 font-display text-lg font-bold text-zentrix-navy">
            {isEn ? "Registered Companies" : "Empresas registradas"}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => openModal("company")}
          className="rounded-lg border border-zentrix-navy/15 bg-zentrix-light/70 px-3.5 py-2 font-mono text-[11px] font-semibold text-zentrix-navy transition-colors hover:border-zentrix-navy hover:bg-zentrix-navy hover:text-white"
        >
          + {isEn ? "Register company" : "Registrar empresa"}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-zentrix-navy/10 bg-zentrix-light/55 font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/70">
              <th className="px-6 py-3">{isEn ? "Company" : "Empresa"}</th>
              <th className="px-4 py-3">{isEn ? "Sector" : "Sector"}</th>
              <th className="px-4 py-3">{isEn ? "Contact" : "Contacto"}</th>
              <th className="px-4 py-3">{isEn ? "Status" : "Estado"}</th>
              <th className="px-4 py-3">{isEn ? "Registered" : "Registro"}</th>
              <th className="px-4 py-3 text-right">{isEn ? "Action" : "Acción"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zentrix-navy/8">
            {filteredCompanies.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-8 text-center text-xs text-zentrix-slate/65"
                >
                  {isEn
                    ? "No registered companies match your filter."
                    : "No se encontraron empresas registradas con ese filtro."}
                </td>
              </tr>
            ) : (
              filteredCompanies.map((company) => (
                <tr
                  key={company.id}
                  className="transition-colors hover:bg-zentrix-light/40"
                >
                  <td className="px-6 py-4 font-semibold text-zentrix-navy">
                    {company.name}
                  </td>
                  <td className="px-4 py-4 text-xs text-zentrix-slate">
                    {company.sector}
                  </td>
                  <td className="px-4 py-4 text-xs">
                    <p className="font-medium text-zentrix-navy">
                      {company.contactName}
                    </p>
                    <p className="text-zentrix-slate/65">{company.email}</p>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                        company.status === "activa"
                          ? "bg-emerald-50 text-emerald-700"
                          : company.status === "onboarding"
                            ? "bg-blue-50 text-zentrix-blue"
                            : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {company.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 font-mono text-xs text-zentrix-slate/70">
                    {company.registeredAt}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => void handleDelete("company", company.id)}
                      className="font-mono text-[11px] text-red-600/80 hover:text-red-700 hover:underline"
                    >
                      {isEn ? "Remove" : "Eliminar"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );

  const renderSoftwareRequestsBlock = () => (
    <section className="overflow-hidden rounded-2xl border border-zentrix-navy/10 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zentrix-navy/10 px-6 py-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-gold">
            02 {"//"} {isEn ? "CLIENT PIPELINE" : "SOLICITUDES DE SOFTWARE"}
          </p>
          <h2 className="mt-0.5 font-display text-lg font-bold text-zentrix-navy">
            {isEn
              ? "Companies Requesting Software"
              : "Empresas que nos pidieron software"}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => openModal("software-request")}
          className="rounded-lg border border-zentrix-navy/15 bg-zentrix-light/70 px-3.5 py-2 font-mono text-[11px] font-semibold text-zentrix-navy transition-colors hover:border-zentrix-navy hover:bg-zentrix-navy hover:text-white"
        >
          + {isEn ? "Add software request" : "Agregar pedido"}
        </button>
      </div>

      <div className="divide-y divide-zentrix-navy/10">
        {filteredRequests.length === 0 ? (
          <p className="px-6 py-8 text-center text-xs text-zentrix-slate/65">
            {isEn
              ? "No software requests match your filter."
              : "No hay solicitudes de software que coincidan con el filtro."}
          </p>
        ) : (
          filteredRequests.map((req) => (
            <article
              key={req.id}
              className="grid grid-cols-1 gap-4 px-6 py-5 transition-colors hover:bg-zentrix-light/35 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-zentrix-blue">
                    {req.companyName}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] ${
                      req.priority === "alta"
                        ? "bg-rose-50 text-rose-700"
                        : req.priority === "media"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {isEn ? "Priority" : "Prioridad"}: {req.priority}
                  </span>
                </div>

                <h3 className="mt-1.5 font-display text-base font-bold text-zentrix-navy">
                  {req.projectName}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-zentrix-slate/70">
                  {req.softwareType} · {req.requestedAt}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zentrix-slate/85">
                  {req.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 lg:col-span-3">
                {req.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-zentrix-navy/12 bg-zentrix-light px-2 py-0.5 font-mono text-[10px] text-zentrix-navy"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 lg:col-span-3 lg:justify-end">
                <select
                  aria-label={`Etapa de ${req.projectName}`}
                  value={req.stage}
                  onChange={(e) =>
                    void handleStageChange(req.id, e.target.value as RequestStage)
                  }
                  className="rounded-lg border border-zentrix-navy/20 bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-zentrix-navy focus:border-zentrix-blue focus:outline-none"
                >
                  <option value="nuevo">Nuevo</option>
                  <option value="en-analisis">En análisis</option>
                  <option value="propuesta">Propuesta</option>
                  <option value="aprobado">Aprobado</option>
                  <option value="en-desarrollo">En desarrollo</option>
                </select>

                <button
                  type="button"
                  onClick={() => void handleDelete("software-request", req.id)}
                  className="font-mono text-[11px] text-red-600/80 hover:text-red-700 hover:underline"
                >
                  {isEn ? "Remove" : "Eliminar"}
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );

  const renderPersonalProjectsBlock = () => (
    <section className="overflow-hidden rounded-2xl border border-zentrix-navy/10 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zentrix-navy/10 px-6 py-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-gold">
            03 {"//"} {isEn ? "INTERNAL LAB" : "LABORATORIO INTERNO"}
          </p>
          <h2 className="mt-0.5 font-display text-lg font-bold text-zentrix-navy">
            {isEn
              ? "Active Personal & Internal Projects"
              : "Proyectos personales que se están realizando"}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => openModal("personal")}
          className="rounded-lg bg-zentrix-navy px-4 py-2 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-zentrix-blue"
        >
          + {isEn ? "New project" : "Nuevo proyecto"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredPersonal.length === 0 ? (
          <p className="col-span-full py-6 text-center text-xs text-zentrix-slate/65">
            {isEn
              ? "No personal projects found."
              : "No hay proyectos personales que coincidan con el filtro."}
          </p>
        ) : (
          filteredPersonal.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-zentrix-navy/12 bg-zentrix-light/35 p-5 transition-all hover:border-zentrix-blue/50 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zentrix-blue">
                    {project.category}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      void handleDelete("personal-project", project.id)
                    }
                    className="font-mono text-[10px] text-red-600/75 hover:text-red-700"
                  >
                    ×
                  </button>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold text-zentrix-navy">
                  {project.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zentrix-slate/85">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zentrix-navy/12 bg-white px-2 py-0.5 font-mono text-[10px] text-zentrix-navy"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-zentrix-navy/10 pt-4">
                <div className="flex items-center justify-between text-xs">
                  <select
                    aria-label={`Estado de ${project.name}`}
                    value={project.status}
                    onChange={(e) =>
                      void handlePersonalProjectUpdate(project.id, {
                        status: e.target.value as PersonalProjectStatus,
                      })
                    }
                    className="rounded border border-zentrix-navy/15 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-zentrix-navy focus:border-zentrix-blue focus:outline-none"
                  >
                    <option value="arquitectura">Arquitectura</option>
                    <option value="en-desarrollo">En desarrollo</option>
                    <option value="pruebas">En pruebas</option>
                    <option value="pausado">Pausado</option>
                    <option value="completado">Completado</option>
                  </select>

                  <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-zentrix-navy">
                    <button
                      type="button"
                      onClick={() =>
                        void handlePersonalProjectUpdate(project.id, {
                          progress: Math.max(0, project.progress - 10),
                        })
                      }
                      aria-label="Reducir avance 10%"
                      className="flex h-6 w-6 items-center justify-center rounded border border-zentrix-navy/15 bg-white hover:border-zentrix-navy"
                    >
                      −
                    </button>
                    <span className="w-10 text-center">{project.progress}%</span>
                    <button
                      type="button"
                      onClick={() =>
                        void handlePersonalProjectUpdate(project.id, {
                          progress: Math.min(100, project.progress + 10),
                        })
                      }
                      aria-label="Aumentar avance 10%"
                      className="flex h-6 w-6 items-center justify-center rounded border border-zentrix-navy/15 bg-white hover:border-zentrix-navy"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-zentrix-navy/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-zentrix-blue via-zentrix-electric to-zentrix-gold transition-all duration-300"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <p className="mt-2 font-mono text-[10px] text-zentrix-slate/55">
                  {isEn ? "Updated:" : "Actualizado:"} {project.updatedAt}
                </p>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );

  return (
    <div className="flex min-h-screen bg-zentrix-light text-zentrix-slate">
      {/* Desktop Architectural Sidebar */}
      <aside className="hidden w-72 shrink-0 flex-col justify-between bg-zentrix-navy-deep p-6 text-white lg:flex">
        <div>
          <Link href="/" className="inline-block">
            <BrandMark variant="light" showTagline />
          </Link>

          <div className="mt-7 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2.5">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>MFA VERIFICADO · TOTP</span>
            </div>
            <p className="mt-1 truncate text-xs font-medium text-white">
              {user.name}
            </p>
            <p className="truncate font-mono text-[10px] text-white/55">
              {user.email}
            </p>
          </div>

          <nav className="mt-7 space-y-1.5" aria-label="Navegación de administrador">
            {navLinks.map((item) => {
              const isCurrent = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    isCurrent
                      ? "bg-zentrix-navy text-white ring-1 ring-zentrix-gold/60"
                      : "text-white/70 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {typeof item.count === "number" ? (
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                        isCurrent
                          ? "bg-zentrix-gold text-zentrix-navy"
                          : "bg-white/10 text-white/75"
                      }`}
                    >
                      {item.count}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => openModal("personal")}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-zentrix-electric px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-zentrix-blue"
          >
            <span>+ {isEn ? "New Project" : "Nuevo Proyecto"}</span>
          </button>
        </div>

        <div className="space-y-3 border-t border-white/10 pt-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
              {isEn ? "Language" : "Idioma"}
            </span>
            <div className="inline-flex rounded border border-white/15 bg-white/[0.04] p-0.5 font-mono text-[10px] font-semibold">
              <button
                type="button"
                onClick={() => setLocale("es")}
                className={`px-2 py-1 ${
                  locale === "es"
                    ? "bg-zentrix-gold text-zentrix-navy"
                    : "text-white/65"
                }`}
              >
                ESP
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2 py-1 ${
                  locale === "en"
                    ? "bg-zentrix-gold text-zentrix-navy"
                    : "text-white/65"
                }`}
              >
                ENG
              </button>
            </div>
          </div>

          <Link
            href="/"
            className="block w-full rounded-lg border border-white/15 px-3.5 py-2 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-white/75 transition-colors hover:border-zentrix-gold hover:text-zentrix-gold"
          >
            ← {isEn ? "Public website" : "Volver al sitio"}
          </Link>

          <button
            type="button"
            onClick={() => void handleLogout()}
            className="block w-full rounded-lg border border-red-400/30 bg-red-500/10 px-3.5 py-2 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-red-200 transition-colors hover:bg-red-500/20"
          >
            {isEn ? "Sign out" : "Cerrar sesión"}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Admin Header Bar */}
        <header className="sticky top-0 z-30 border-b border-zentrix-navy/10 bg-white/95 px-5 py-4 backdrop-blur-md sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                aria-label="Abrir menú de administrador"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zentrix-navy/15 text-zentrix-navy lg:hidden"
              >
                ☰
              </button>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-blue">
                  ZENTRIX ADMIN CONSOLE
                </p>
                <h1 className="font-display text-xl font-bold text-zentrix-navy sm:text-2xl">
                  {navLinks.find((n) => n.id === activeTab)?.label}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  isEn
                    ? "Search companies or projects..."
                    : "Buscar empresas o proyectos..."
                }
                className="w-52 rounded-lg border border-zentrix-navy/15 bg-zentrix-light/60 px-3.5 py-2 text-xs text-zentrix-navy placeholder:text-zentrix-slate/50 focus:border-zentrix-blue focus:bg-white focus:outline-none sm:w-64"
              />

              <button
                type="button"
                onClick={() => openModal("personal")}
                className="rounded-lg bg-zentrix-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zentrix-blue"
              >
                + {isEn ? "New project" : "Nuevo proyecto"}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {mobileNavOpen ? (
            <div className="mt-4 space-y-2 border-t border-zentrix-navy/10 pt-4 lg:hidden">
              <div className="grid grid-cols-2 gap-2">
                {navLinks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileNavOpen(false);
                    }}
                    className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold ${
                      activeTab === item.id
                        ? "border-zentrix-navy bg-zentrix-navy text-white"
                        : "border-zentrix-navy/15 bg-white text-zentrix-navy"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between pt-2">
                <Link
                  href="/"
                  className="font-mono text-xs text-zentrix-blue underline"
                >
                  ← {isEn ? "Public site" : "Sitio público"}
                </Link>
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  className="font-mono text-xs text-red-600"
                >
                  {isEn ? "Sign out" : "Cerrar sesión"}
                </button>
              </div>
            </div>
          ) : null}
        </header>

        {/* Live Feedback Toast */}
        {toast ? (
          <div className="mx-5 mt-5 rounded-xl border border-zentrix-gold/60 bg-zentrix-navy px-4 py-3 text-xs font-medium text-white shadow-lg sm:mx-8">
            <span className="mr-2 text-zentrix-gold">✓</span>
            {toast}
          </div>
        ) : null}

        {/* Workspace Body */}
        <main className="flex-1 space-y-8 p-5 sm:p-8">
          {/* Executive KPI Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: isEn ? "Registered Companies" : "Empresas registradas",
                value: String(data.companies.length),
                accent: "border-zentrix-navy",
                sub: isEn ? "Active & onboarding" : "Activas y en onboarding",
              },
              {
                label: isEn ? "Software Requests" : "Pidieron software",
                value: String(data.softwareRequests.length),
                accent: "border-zentrix-electric",
                sub: isEn ? "Commercial pipeline" : "En evaluación y desarrollo",
              },
              {
                label: isEn ? "Personal Projects" : "Proyectos personales",
                value: String(data.personalProjects.length),
                accent: "border-zentrix-gold",
                sub: isEn ? "Internal builds" : "En realización interna",
              },
              {
                label: isEn ? "Avg. Internal Progress" : "Avance promedio",
                value: `${avgPersonalProgress}%`,
                accent: "border-emerald-500",
                sub: isEn ? "Across internal projects" : "Proyectos personales",
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className={`rounded-2xl border-l-4 ${kpi.accent} bg-white p-5 shadow-sm`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zentrix-slate/65">
                  {kpi.label}
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-zentrix-navy">
                  {kpi.value}
                </p>
                <p className="mt-1 text-xs text-zentrix-slate/65">{kpi.sub}</p>
              </div>
            ))}
          </div>

          {/* Active Workspace Views */}
          {activeTab === "overview" ? (
            <div className="space-y-8">
              {renderCompaniesBlock()}
              {renderSoftwareRequestsBlock()}
              {renderPersonalProjectsBlock()}
            </div>
          ) : null}
          {activeTab === "companies" ? renderCompaniesBlock() : null}
          {activeTab === "requests" ? renderSoftwareRequestsBlock() : null}
          {activeTab === "personal" ? renderPersonalProjectsBlock() : null}
        </main>
      </div>

      {/* Add Project / Request / Company Modal */}
      <NewProjectModal
        key={`${modalMode}-${modalOpen ? "open" : "closed"}`}
        open={modalOpen}
        initialMode={modalMode}
        companySuggestions={data.companies.map((c) => c.name)}
        onClose={() => setModalOpen(false)}
        onSuccess={(updated, feedback) => {
          setData(updated);
          showToast(feedback);
        }}
      />
    </div>
  );
}
