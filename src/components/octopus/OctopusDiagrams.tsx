import type { OctopusDiagramKey } from "@/src/types/octopus";

interface OctopusDiagramProps {
  diagramKey: OctopusDiagramKey;
  accentColor: string;
  caption: string;
}

export function OctopusDiagram({
  diagramKey,
  accentColor,
  caption,
}: OctopusDiagramProps) {
  return (
    <figure className="border border-white/12 bg-[#071524] p-4">
      <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
          Esquema de Arquitectura
        </span>
        <span
          className="h-2 w-2 rotate-45"
          style={{ backgroundColor: accentColor }}
          aria-hidden="true"
        />
      </div>

      {diagramKey === "overview-convergence" ? (
        <svg viewBox="0 0 540 220" className="h-auto w-full" fill="none" aria-hidden="true">
          <circle cx="270" cy="110" r="76" stroke="#C6A45C" strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle cx="270" cy="110" r="46" fill="#102B46" stroke="#C6A45C" strokeWidth="1.6" />
          <text x="270" y="106" textAnchor="middle" fill="#C6A45C" fontSize="14" fontWeight="700" fontFamily="monospace">
            Z CORE
          </text>
          <text x="270" y="122" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.7" fontSize="8.5" fontFamily="monospace">
            ARQUITECTURA
          </text>

          {[
            { x: 64, y: 42, label: "PROPÓSITO" },
            { x: 64, y: 110, label: "FILOSOFÍA" },
            { x: 64, y: 178, label: "PRINCIPIOS" },
            { x: 476, y: 42, label: "PRODUCTO" },
            { x: 476, y: 110, label: "SISTEMAS" },
            { x: 476, y: 178, label: "EVOLUCIÓN" },
          ].map((node) => (
            <g key={node.label}>
              <path
                d={`M ${node.x < 270 ? node.x + 54 : node.x - 54} ${node.y} L ${node.x < 270 ? 224 : 316} 110`}
                stroke={node.x < 270 ? "#C6A45C" : "#318CE7"}
                strokeOpacity="0.55"
                strokeWidth="1.2"
                className="animate-dash-flow"
              />
              <rect
                x={node.x - 54}
                y={node.y - 16}
                width="108"
                height="32"
                fill="#0D2339"
                stroke={node.x < 270 ? "#C6A45C" : "#318CE7"}
                strokeOpacity="0.7"
                strokeWidth="1.1"
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="9.5"
                fontFamily="monospace"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      ) : null}

      {diagramKey === "layered-product" ? (
        <svg viewBox="0 0 540 220" className="h-auto w-full" fill="none" aria-hidden="true">
          {[
            { y: 20, title: "EXPERIENCIA WEB & MÓVIL", sub: "Interfaces rápidas · WCAG · Multi-dispositivo", stroke: "#318CE7" },
            { y: 72, title: "CAPA DE APLICACIÓN & APIs", sub: "Contratos tipados · Seguridad · Orquestación", stroke: "#38BDF8" },
            { y: 124, title: "NÚCLEO DE DOMINIO", sub: "Reglas de negocio puras · Modularidad · SOLID", stroke: "#C6A45C" },
            { y: 176, title: "PERSISTENCIA & SINCRONIZACIÓN", sub: "Bases de datos · Caché · Integridad transaccional", stroke: "#1769AA" },
          ].map((layer, idx) => (
            <g key={layer.title}>
              <rect
                x="44"
                y={layer.y}
                width="452"
                height="36"
                fill="#0E2640"
                stroke={layer.stroke}
                strokeWidth="1.2"
              />
              <text x="62" y={layer.y + 16} fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="monospace">
                0{idx + 1} · {layer.title}
              </text>
              <text x="62" y={layer.y + 29} fill="#FFFFFF" fillOpacity="0.62" fontSize="8.5" fontFamily="monospace">
                {layer.sub}
              </text>
              {idx < 3 ? (
                <line
                  x1="270"
                  y1={layer.y + 36}
                  x2="270"
                  y2={layer.y + 52}
                  stroke="#C6A45C"
                  strokeWidth="1.5"
                />
              ) : null}
            </g>
          ))}
        </svg>
      ) : null}

      {diagramKey === "enterprise-rbac" ? (
        <svg viewBox="0 0 540 220" className="h-auto w-full" fill="none" aria-hidden="true">
          {[
            { x: 24, w: 112, title: "ROLES RBAC", sub: "Permisos granulares", color: "#318CE7" },
            { x: 158, w: 120, title: "APROBACIÓN", sub: "Estados deterministas", color: "#C6A45C" },
            { x: 300, w: 108, title: "AUDITORÍA", sub: "Log inmutable", color: "#38BDF8" },
            { x: 430, w: 90, title: "CONSOLA", sub: "Control KPI", color: "#60A5FA" },
          ].map((box, idx) => (
            <g key={box.title}>
              <rect x={box.x} y="56" width={box.w} height="96" fill="#0E2640" stroke={box.color} strokeWidth="1.3" />
              <text x={box.x + box.w / 2} y="96" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="monospace">
                {box.title}
              </text>
              <text x={box.x + box.w / 2} y="116" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.65" fontSize="8.5" fontFamily="monospace">
                {box.sub}
              </text>
              {idx < 3 ? (
                <line
                  x1={box.x + box.w}
                  y1="104"
                  x2={box.x + box.w + 22}
                  y2="104"
                  stroke="#C6A45C"
                  strokeWidth="1.6"
                  className="animate-dash-flow"
                />
              ) : null}
            </g>
          ))}
          <rect x="24" y="174" width="496" height="26" fill="#102B46" stroke="rgba(255,255,255,0.16)" />
          <text x="272" y="191" textAnchor="middle" fill="#C6A45C" fontSize="9.5" fontFamily="monospace">
            BASE DE DATOS RELACIONAL NORMALIZADA · MULTI-SEDE · TRAZABILIDAD 100%
          </text>
        </svg>
      ) : null}

      {diagramKey === "modernization-bridge" ? (
        <svg viewBox="0 0 540 220" className="h-auto w-full" fill="none" aria-hidden="true">
          <rect x="24" y="48" width="128" height="122" fill="#0D1F33" stroke="rgba(255,255,255,0.28)" strokeDasharray="4 4" />
          <text x="88" y="98" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.7" fontSize="10.5" fontFamily="monospace">
            SISTEMA
          </text>
          <text x="88" y="114" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.7" fontSize="10.5" fontFamily="monospace">
            LEGADO
          </text>
          <text x="88" y="138" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.42" fontSize="8.5" fontFamily="monospace">
            Operación activa
          </text>

          <rect x="202" y="34" width="136" height="150" fill="#133556" stroke="#C6A45C" strokeWidth="1.5" />
          <text x="270" y="72" textAnchor="middle" fill="#C6A45C" fontSize="10" fontWeight="700" fontFamily="monospace">
            CAPA ADAPTADORA
          </text>
          <text x="270" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">
            Contratos Estables
          </text>
          <text x="270" y="118" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.75" fontSize="9" fontFamily="monospace">
            Migración Gradual
          </text>
          <text x="270" y="140" textAnchor="middle" fill="#38BDF8" fontSize="9" fontFamily="monospace">
            Cero Interrupción
          </text>

          {[
            { y: 36, label: "MÓDULO DOMINIO A" },
            { y: 92, label: "MÓDULO DOMINIO B" },
            { y: 148, label: "MÓDULO DOMINIO C" },
          ].map((mod) => (
            <g key={mod.label}>
              <rect x="388" y={mod.y} width="130" height="36" fill="#0E2844" stroke="#318CE7" strokeWidth="1.2" />
              <text x="453" y={mod.y + 22} textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">
                {mod.label}
              </text>
              <line x1="338" y1="109" x2="388" y2={mod.y + 18} stroke="#38BDF8" strokeWidth="1.3" className="animate-dash-flow" />
            </g>
          ))}

          <line x1="152" y1="109" x2="202" y2="109" stroke="#C6A45C" strokeWidth="1.8" className="animate-dash-flow" />
        </svg>
      ) : null}

      {diagramKey === "event-api-mesh" ? (
        <svg viewBox="0 0 540 220" className="h-auto w-full" fill="none" aria-hidden="true">
          {[
            { y: 36, label: "ERP / CORE" },
            { y: 94, label: "CRM / WEB" },
            { y: 152, label: "SERVICIOS EXT." },
          ].map((src) => (
            <g key={src.label}>
              <rect x="22" y={src.y} width="108" height="34" fill="#0D2339" stroke="rgba(255,255,255,0.22)" />
              <text x="76" y={src.y + 21} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">
                {src.label}
              </text>
              <line x1="130" y1={src.y + 17} x2="188" y2="110" stroke="#318CE7" strokeWidth="1.3" className="animate-dash-flow" />
            </g>
          ))}

          <rect x="188" y="54" width="144" height="112" fill="#133556" stroke="#C6A45C" strokeWidth="1.5" />
          <text x="260" y="88" textAnchor="middle" fill="#C6A45C" fontSize="10" fontWeight="700" fontFamily="monospace">
            API & EVENT HUB
          </text>
          <text x="260" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">
            Auth · Idempotencia
          </text>
          <text x="260" y="130" textAnchor="middle" fill="#38BDF8" fontSize="9" fontFamily="monospace">
            Retry & Webhooks
          </text>

          {[
            { y: 48, label: "WORKERS & COLAS" },
            { y: 130, label: "OBSERVABILIDAD" },
          ].map((dst) => (
            <g key={dst.label}>
              <line x1="332" y1="110" x2="386" y2={dst.y + 22} stroke="#C6A45C" strokeWidth="1.4" className="animate-dash-flow" />
              <rect x="386" y={dst.y} width="132" height="44" fill="#0E2844" stroke="#38BDF8" strokeWidth="1.2" />
              <text x="452" y={dst.y + 26} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace">
                {dst.label}
              </text>
            </g>
          ))}
        </svg>
      ) : null}

      {diagramKey === "stack-topology" ? (
        <svg viewBox="0 0 540 220" className="h-auto w-full" fill="none" aria-hidden="true">
          {[
            { x: 18, title: "FRONTEND", items: ["React", "Next.js", "Angular", "Vue"], color: "#318CE7" },
            { x: 148, title: "BACKEND", items: ["Node.js", "Python", "Java", "PHP / Laravel"], color: "#38BDF8" },
            { x: 278, title: "DATOS", items: ["PostgreSQL", "MySQL", "MongoDB", "SQL Server"], color: "#C6A45C" },
            { x: 408, title: "CLOUD", items: ["Docker", "AWS", "Azure", "CI/CD"], color: "#60A5FA" },
          ].map((col, idx) => (
            <g key={col.title}>
              <rect x={col.x} y="16" width="114" height="188" fill="#0D2339" stroke={col.color} strokeOpacity="0.6" strokeWidth="1.1" />
              <text x={col.x + 57} y="36" textAnchor="middle" fill={col.color} fontSize="9.5" fontWeight="700" fontFamily="monospace">
                {col.title}
              </text>
              {col.items.map((tech, tIdx) => (
                <g key={tech}>
                  <rect x={col.x + 10} y={50 + tIdx * 36} width="94" height="26" fill="#102B46" stroke="rgba(255,255,255,0.14)" />
                  <text x={col.x + 57} y={67 + tIdx * 36} textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">
                    {tech}
                  </text>
                </g>
              ))}
              {idx < 3 ? (
                <line x1={col.x + 114} y1="110" x2={col.x + 130} y2="110" stroke="#C6A45C" strokeWidth="1.5" />
              ) : null}
            </g>
          ))}
        </svg>
      ) : null}

      {diagramKey === "engine-pipeline" ? (
        <svg viewBox="0 0 540 220" className="h-auto w-full" fill="none" aria-hidden="true">
          <line x1="56" y1="110" x2="484" y2="110" stroke="#318CE7" strokeWidth="2" />
          <line x1="56" y1="110" x2="484" y2="110" stroke="#C6A45C" strokeWidth="1.8" className="animate-dash-flow" />
          {[
            { x: 60, code: "01", label: "DISCOVERY" },
            { x: 165, code: "02", label: "ARCH" },
            { x: 270, code: "03", label: "ENGINEER" },
            { x: 375, code: "04", label: "VALIDATE" },
            { x: 480, code: "05", label: "DEPLOY" },
          ].map((stage, i) => (
            <g key={stage.code} transform={`translate(${stage.x}, 110)`}>
              <rect
                x="-34"
                y="-34"
                width="68"
                height="68"
                fill={i === 2 ? "#1769AA" : "#0E2640"}
                stroke={i === 4 ? "#C6A45C" : "#38BDF8"}
                strokeWidth="1.4"
              />
              <text y="-6" textAnchor="middle" fill="#C6A45C" fontSize="10" fontWeight="700" fontFamily="monospace">
                {stage.code}
              </text>
              <text y="14" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600" fontFamily="monospace">
                {stage.label}
              </text>
            </g>
          ))}
        </svg>
      ) : null}

      {diagramKey === "lifecycle-orbit" ? (
        <svg viewBox="0 0 540 220" className="h-auto w-full" fill="none" aria-hidden="true">
          <ellipse cx="270" cy="112" rx="205" ry="74" stroke="#318CE7" strokeOpacity="0.45" strokeWidth="1.4" />
          <ellipse cx="270" cy="112" rx="205" ry="74" stroke="#C6A45C" strokeOpacity="0.7" strokeWidth="1.4" className="animate-dash-flow" />
          <text x="270" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">
            CICLO DE 7 FASES
          </text>
          <text x="270" y="124" textAnchor="middle" fill="#C6A45C" fontSize="9" fontFamily="monospace">
            ENTREGA PREDECIBLE
          </text>
          {[
            { x: 112, y: 66, label: "01 ANÁLISIS" },
            { x: 270, y: 38, label: "02 PLAN" },
            { x: 428, y: 66, label: "03 ARQ." },
            { x: 454, y: 138, label: "04 BUILD" },
            { x: 344, y: 184, label: "05 QA" },
            { x: 196, y: 184, label: "06 DEPLOY" },
            { x: 86, y: 138, label: "07 EVOL." },
          ].map((p) => (
            <g key={p.label} transform={`translate(${p.x}, ${p.y})`}>
              <rect x="-42" y="-13" width="84" height="26" fill="#0D2339" stroke="#C6A45C" strokeOpacity="0.7" strokeWidth="1" />
              <text y="4" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace">
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      ) : null}

      <figcaption className="mt-3 text-xs leading-relaxed text-white/60">
        {caption}
      </figcaption>
    </figure>
  );
}
