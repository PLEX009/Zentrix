"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/src/context/LanguageContext";
import {
  createAdminProject,
  registerCompany,
} from "@/src/services/adminService";
import type {
  AdminWorkspaceData,
  CompanyStatus,
  PersonalProjectStatus,
  PriorityLevel,
  RequestStage,
} from "@/src/types/admin";

export type AdminModalMode = "personal" | "software-request" | "company";

interface NewProjectModalProps {
  readonly open: boolean;
  readonly initialMode: AdminModalMode;
  readonly companySuggestions: readonly string[];
  readonly onClose: () => void;
  readonly onSuccess: (updated: AdminWorkspaceData, feedback: string) => void;
}

export function NewProjectModal({
  open,
  initialMode,
  companySuggestions,
  onClose,
  onSuccess,
}: NewProjectModalProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const [mode, setMode] = useState<AdminModalMode>(initialMode);
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [categoryOrType, setCategoryOrType] = useState("");
  const [priority, setPriority] = useState<PriorityLevel>("media");
  const [stage, setStage] = useState<RequestStage>("nuevo");
  const [status, setStatus] = useState<PersonalProjectStatus>("en-desarrollo");
  const [progress, setProgress] = useState(15);
  const [techInput, setTechInput] = useState("Next.js, TypeScript, PostgreSQL");
  const [summary, setSummary] = useState("");

  // Company registration fields
  const [sector, setSector] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [companyStatus, setCompanyStatus] = useState<CompanyStatus>("activa");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      if (mode === "company") {
        const res = await registerCompany({
          name,
          sector,
          contactName,
          email: contactEmail,
          status: companyStatus,
        });
        if (!res.ok || !res.data) {
          setError(res.message || "No se pudo registrar la empresa.");
          return;
        }
        onSuccess(
          res.data,
          isEn
            ? `Company "${name.trim()}" registered.`
            : `Empresa "${name.trim()}" registrada correctamente.`
        );
        onClose();
        return;
      }

      const technologies = techInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const res = await createAdminProject({
        kind: mode,
        name,
        companyName: mode === "software-request" ? companyName : undefined,
        categoryOrType:
          categoryOrType.trim() ||
          (mode === "software-request"
            ? "Desarrollo de software a medida"
            : "Proyecto interno ZENTRIX"),
        priority,
        stage,
        status,
        progress,
        summary,
        technologies,
      });

      if (!res.ok || !res.data) {
        setError(res.message || "No se pudo guardar el proyecto.");
        return;
      }

      onSuccess(
        res.data,
        isEn
          ? `Project "${name.trim()}" added successfully.`
          : `Proyecto "${name.trim()}" agregado correctamente.`
      );
      onClose();
    } catch {
      setError(
        isEn
          ? "Network error while saving record."
          : "Error de conexión al guardar el registro."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-zentrix-navy-deep/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zentrix-navy/15 bg-white text-zentrix-navy shadow-[0_28px_80px_rgba(9,27,45,0.4)]"
      >
        <span
          aria-hidden="true"
          className="block h-[3px] w-full bg-gradient-to-r from-zentrix-navy via-zentrix-electric to-zentrix-gold"
        />

        <div className="flex items-center justify-between border-b border-zentrix-navy/10 px-6 py-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zentrix-gold">
              ZENTRIX ADMIN // REGISTRO
            </p>
            <h2
              id="admin-modal-title"
              className="mt-1 font-display text-xl font-bold text-zentrix-navy"
            >
              {mode === "company"
                ? isEn
                  ? "Register New Company"
                  : "Registrar nueva empresa"
                : mode === "software-request"
                  ? isEn
                    ? "New Client Software Request"
                    : "Nuevo pedido de software empresarial"
                  : isEn
                    ? "New Personal / Internal Project"
                    : "Nuevo proyecto personal en curso"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? "Close modal" : "Cerrar ventana"}
            className="rounded-lg border border-zentrix-navy/15 px-3 py-1.5 font-mono text-xs text-zentrix-slate hover:border-zentrix-navy hover:text-zentrix-navy"
          >
            ESC ×
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-3 gap-2 border-b border-zentrix-navy/10 bg-zentrix-light/60 px-6 py-3">
          {[
            {
              id: "personal" as const,
              label: isEn ? "Personal Project" : "Proyecto personal",
            },
            {
              id: "software-request" as const,
              label: isEn ? "Client Software" : "Pedido de empresa",
            },
            {
              id: "company" as const,
              label: isEn ? "Company" : "Registrar empresa",
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMode(tab.id);
                setError("");
              }}
              className={`rounded-lg border px-3 py-2 font-mono text-[11px] font-semibold transition-colors ${
                mode === tab.id
                  ? "border-zentrix-navy bg-zentrix-navy text-white"
                  : "border-zentrix-navy/12 bg-white text-zentrix-navy/75 hover:border-zentrix-blue"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {mode === "company" ? (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                    {isEn ? "Company name *" : "Nombre de la empresa *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. TechNova S.A.S."
                    className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-zentrix-light/40 px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                    {isEn ? "Industry / Sector *" : "Sector / Industria *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    placeholder="Ej. Logística, Salud, Fintech"
                    className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-zentrix-light/40 px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                    {isEn ? "Primary Contact" : "Contacto principal"}
                  </label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Ej. Dirección TI"
                    className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-zentrix-light/40 px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                    {isEn ? "Corporate Email *" : "Correo corporativo *"}
                  </label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="contacto@empresa.com"
                    className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-zentrix-light/40 px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                    {isEn ? "Status" : "Estado"}
                  </label>
                  <select
                    value={companyStatus}
                    onChange={(e) =>
                      setCompanyStatus(e.target.value as CompanyStatus)
                    }
                    className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-white px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:outline-none"
                  >
                    <option value="activa">Activa</option>
                    <option value="onboarding">En onboarding</option>
                    <option value="inactiva">Inactiva</option>
                  </select>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                    {isEn ? "Project name *" : "Nombre del proyecto *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={
                      mode === "software-request"
                        ? "Ej. Plataforma de Gestión ERP"
                        : "Ej. ZENTRIX Analytics Core"
                    }
                    className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-zentrix-light/40 px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:bg-white focus:outline-none"
                  />
                </div>

                {mode === "software-request" ? (
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                      {isEn ? "Requesting Company *" : "Empresa solicitante *"}
                    </label>
                    <input
                      type="text"
                      required
                      list="zentrix-companies-list"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Selecciona o escribe la empresa"
                      className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-zentrix-light/40 px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:bg-white focus:outline-none"
                    />
                    <datalist id="zentrix-companies-list">
                      {companySuggestions.map((c) => (
                        <option key={c} value={c} />
                      ))}
                    </datalist>
                  </div>
                ) : (
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                      {isEn ? "Category" : "Categoría"}
                    </label>
                    <input
                      type="text"
                      value={categoryOrType}
                      onChange={(e) => setCategoryOrType(e.target.value)}
                      placeholder="Ej. Producto Propio / I+D / DevOps"
                      className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-zentrix-light/40 px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:bg-white focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {mode === "software-request" ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                      {isEn ? "Software Type" : "Tipo de software"}
                    </label>
                    <input
                      type="text"
                      value={categoryOrType}
                      onChange={(e) => setCategoryOrType(e.target.value)}
                      placeholder="Ej. Software a medida, App web"
                      className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-zentrix-light/40 px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                      {isEn ? "Priority" : "Prioridad"}
                    </label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                      className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-white px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:outline-none"
                    >
                      <option value="alta">Alta</option>
                      <option value="media">Media</option>
                      <option value="baja">Baja</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                      {isEn ? "Stage" : "Etapa"}
                    </label>
                    <select
                      value={stage}
                      onChange={(e) => setStage(e.target.value as RequestStage)}
                      className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-white px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:outline-none"
                    >
                      <option value="nuevo">Nuevo</option>
                      <option value="en-analisis">En análisis</option>
                      <option value="propuesta">Propuesta enviada</option>
                      <option value="aprobado">Aprobado</option>
                      <option value="en-desarrollo">En desarrollo</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                      {isEn ? "Status" : "Estado actual"}
                    </label>
                    <select
                      value={status}
                      onChange={(e) =>
                        setStatus(e.target.value as PersonalProjectStatus)
                      }
                      className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-white px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:outline-none"
                    >
                      <option value="arquitectura">Arquitectura</option>
                      <option value="en-desarrollo">En desarrollo</option>
                      <option value="pruebas">En pruebas</option>
                      <option value="pausado">Pausado</option>
                      <option value="completado">Completado</option>
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                      <span>{isEn ? "Initial Progress" : "Avance inicial"}</span>
                      <span className="font-bold text-zentrix-blue">{progress}%</span>
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={progress}
                      onChange={(e) => setProgress(Number(e.target.value))}
                      className="mt-3 w-full accent-zentrix-blue"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                  {isEn ? "Technologies (comma-separated)" : "Tecnologías (separadas por coma)"}
                </label>
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  placeholder="Next.js, Node.js, PostgreSQL, Docker"
                  className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-zentrix-light/40 px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-zentrix-slate/75">
                  {isEn ? "Description / Scope *" : "Descripción / Alcance *"}
                </label>
                <textarea
                  rows={3}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder={
                    isEn
                      ? "Describe key goals, architecture scope, or deliverables..."
                      : "Describe los objetivos clave, alcance técnico o entregables..."
                  }
                  className="mt-1.5 w-full rounded-lg border border-zentrix-navy/15 bg-zentrix-light/40 px-3.5 py-2.5 text-sm text-zentrix-navy focus:border-zentrix-blue focus:bg-white focus:outline-none"
                />
              </div>
            </>
          )}

          {error ? (
            <div
              role="alert"
              className="rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-700"
            >
              {error}
            </div>
          ) : null}

          <div className="flex items-center justify-end gap-3 border-t border-zentrix-navy/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zentrix-navy/15 px-4 py-2.5 text-xs font-semibold text-zentrix-slate hover:border-zentrix-navy hover:text-zentrix-navy"
            >
              {isEn ? "Cancel" : "Cancelar"}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-zentrix-navy px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zentrix-blue disabled:opacity-50"
            >
              {saving
                ? isEn
                  ? "Saving..."
                  : "Guardando..."
                : mode === "company"
                  ? isEn
                    ? "Save Company"
                    : "Guardar empresa"
                  : isEn
                    ? "Create Project"
                    : "Agregar proyecto"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
