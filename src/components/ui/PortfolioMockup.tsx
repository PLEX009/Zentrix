import type { PortfolioMockupType } from "@/src/types/zentrix";

interface PortfolioMockupProps {
  type: PortfolioMockupType;
  title: string;
}

/**
 * Mockups técnicos de alta precisión diseñados a medida para las
 * demostraciones conceptuales de arquitectura ZENTRIX.
 */
export function PortfolioMockup({ type, title }: PortfolioMockupProps) {
  return (
    <div
      className="relative overflow-hidden border border-zentrix-navy/15 bg-zentrix-navy-deep text-white shadow-[0_24px_60px_rgba(16,43,70,0.16)]"
      role="img"
      aria-label={`Mockup conceptual de interfaz para ${title}`}
    >
      {/* Window chrome bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#071524] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-zentrix-gold/80" />
          <span className="ml-2 font-mono text-[10px] tracking-[0.16em] text-white/50 uppercase">
            {type === "erp-console"
              ? "nexus.core // operations-console"
              : type === "logistics-mesh"
                ? "vector.flow // dispatch-orchestrator"
                : "bridge.hub // api-gateway-control"}
          </span>
        </div>
        <span className="border border-zentrix-gold/50 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-zentrix-gold">
          DEMO CONCEPTUAL
        </span>
      </div>

      {type === "erp-console" ? (
        <div className="grid grid-cols-12 gap-3 p-4 sm:p-5">
          {/* Sidebar */}
          <div className="col-span-3 hidden space-y-2 border-r border-white/10 pr-3 sm:block">
            {["Resumen", "Inventario", "Aprobaciones", "Auditoría", "Permisos RBAC"].map(
              (item, idx) => (
                <div
                  key={item}
                  className={`px-2.5 py-2 font-mono text-[10px] ${
                    idx === 2
                      ? "border-l-2 border-zentrix-gold bg-white/[0.06] text-white"
                      : "text-white/50"
                  }`}
                >
                  {item}
                </div>
              )
            )}
          </div>

          {/* Main Dashboard */}
          <div className="col-span-12 space-y-3 sm:col-span-9">
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: "UNIDADES", val: "MODULAR" },
                { label: "AUDITORÍA", val: "TRAZABLE" },
                { label: "ACCESO", val: "RBAC-STRICT" },
              ].map((tile) => (
                <div
                  key={tile.label}
                  className="border border-white/10 bg-zentrix-navy/70 p-2.5"
                >
                  <p className="font-mono text-[9px] tracking-[0.14em] text-white/45">
                    {tile.label}
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold text-zentrix-electric">
                    {tile.val}
                  </p>
                </div>
              ))}
            </div>

            {/* Workflow approval table */}
            <div className="border border-white/10 bg-zentrix-navy/45 p-3">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/75">
                  Flujo de Aprobación Multi-Nivel
                </span>
                <span className="font-mono text-[9px] text-zentrix-gold">
                  ESTADO DETERMINISTA
                </span>
              </div>
              <div className="space-y-2 font-mono text-[10px]">
                {[
                  { id: "REQ-401", dept: "Compras", state: "VALIDADO", ok: true },
                  { id: "REQ-402", dept: "Logística", state: "EN REVISIÓN", ok: false },
                  { id: "REQ-403", dept: "Finanzas", state: "AUDITADO", ok: true },
                ].map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between border border-white/[0.07] bg-black/20 px-2.5 py-2"
                  >
                    <span className="text-white/80">{row.id}</span>
                    <span className="text-white/55">{row.dept}</span>
                    <span
                      className={
                        row.ok ? "text-zentrix-electric" : "text-zentrix-gold"
                      }
                    >
                      {row.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {type === "logistics-mesh" ? (
        <div className="p-4 sm:p-5">
          <svg
            viewBox="0 0 540 215"
            className="h-auto w-full"
            fill="none"
            aria-hidden="true"
          >
            {/* Background route grid */}
            <rect width="540" height="215" fill="#0B1E32" />
            {[42, 84, 126, 168].map((y) => (
              <line key={y} x1="0" y1={y} x2="540" y2={y} stroke="#FFFFFF" strokeOpacity="0.05" />
            ))}
            {[90, 180, 270, 360, 450].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="215" stroke="#FFFFFF" strokeOpacity="0.05" />
            ))}

            {/* Event-driven route state flow */}
            <path
              d="M 55 110 C 125 110, 145 55, 220 55 C 295 55, 315 145, 385 145 L 485 95"
              stroke="#318CE7"
              strokeWidth="2"
            />
            <path
              d="M 55 110 C 130 110, 155 162, 235 162 C 305 162, 330 145, 385 145"
              stroke="#C6A45C"
              strokeWidth="1.4"
              strokeDasharray="5 5"
            />

            {[
              { x: 55, y: 110, label: "ORDEN", active: true },
              { x: 220, y: 55, label: "DESPACHO", active: true },
              { x: 235, y: 162, label: "ALERTA", active: false },
              { x: 385, y: 145, label: "TRÁNSITO", active: true },
              { x: 485, y: 95, label: "ENTREGA", active: true },
            ].map((node) => (
              <g key={node.label} transform={`translate(${node.x}, ${node.y})`}>
                <circle
                  r="11"
                  fill="#102B46"
                  stroke={node.active ? "#318CE7" : "#C6A45C"}
                  strokeWidth="1.8"
                />
                <circle r="3.5" fill={node.active ? "#FFFFFF" : "#C6A45C"} />
                <text
                  y="25"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fillOpacity="0.78"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>

          <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
            <div className="border border-white/10 bg-zentrix-navy/70 px-3 py-2 text-white/75">
              SYNC: <span className="text-zentrix-electric">EVENT-DRIVEN</span>
            </div>
            <div className="border border-white/10 bg-zentrix-navy/70 px-3 py-2 text-white/75">
              MÓVIL: <span className="text-white">OFFLINE-SAFE</span>
            </div>
            <div className="border border-white/10 bg-zentrix-navy/70 px-3 py-2 text-white/75">
              REGLAS: <span className="text-zentrix-gold">AUTOMATIZADAS</span>
            </div>
          </div>
        </div>
      ) : null}

      {type === "api-gateway" ? (
        <div className="space-y-3 p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="border border-white/12 bg-zentrix-navy/70 p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/50">
                SISTEMA LEGADO
              </p>
              <p className="mt-1.5 font-mono text-xs text-white">ERP Core / SQL</p>
              <p className="mt-1 font-mono text-[10px] text-white/45">
                Aislado tras adaptador
              </p>
            </div>

            <div className="border border-zentrix-gold/65 bg-zentrix-blue/25 p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zentrix-gold">
                BRIDGE GATEWAY
              </p>
              <p className="mt-1.5 font-mono text-xs font-semibold text-white">
                Contratos v2 + Cola
              </p>
              <p className="mt-1 font-mono text-[10px] text-white/70">
                Auth · Retry · Idempotencia
              </p>
            </div>

            <div className="border border-white/12 bg-zentrix-navy/70 p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/50">
                SERVICIOS MODERNOS
              </p>
              <p className="mt-1.5 font-mono text-xs text-zentrix-electric">
                CRM · Billing · BI
              </p>
              <p className="mt-1 font-mono text-[10px] text-white/45">
                REST / Webhooks seguros
              </p>
            </div>
          </div>

          <div className="border border-white/10 bg-black/30 p-3 font-mono text-[10px] leading-relaxed text-white/75">
            <div className="flex items-center justify-between text-white/45">
              <span>CONTRACT // POST /v2/orders/sync</span>
              <span className="text-zentrix-gold">IDEMPOTENCY-KEY VERIFIED</span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 border-t border-white/10 pt-2">
              <span>SCHEMA: VALID</span>
              <span className="text-zentrix-electric">RETRY POLICY: EXP</span>
              <span className="text-right text-white/85">TRACE: ACTIVE</span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
