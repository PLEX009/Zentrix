import type {
  EngineStage,
  MethodologyStep,
  NavItem,
  PhilosophyPillar,
  PortfolioProject,
  ServiceItem,
  TechCategory,
  TechNode,
} from "@/src/types/zentrix";

export const BRAND = {
  name: "ZENTRIX",
  tagline: "Engineering Beyond Limits.",
  heroTitle: "Construimos el software que impulsa el futuro de tu negocio.",
  heroSubtitle:
    "Transformamos desafíos complejos en soluciones digitales inteligentes, escalables y diseñadas para generar resultados.",
  philosophyTitle:
    "No escribimos código por escribir. Diseñamos soluciones que perduran.",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "filosofia", label: "Filosofía", index: "01" },
  { id: "servicios", label: "Servicios", index: "02" },
  { id: "capacidad-tecnica", label: "Tecnología", index: "03" },
  { id: "engineering-lab", label: "ZENTRIX Engine", index: "04" },
  { id: "metodologia", label: "Metodología", index: "05" },
  { id: "portafolio", label: "Portafolio", index: "06" },
  { id: "contactanos", label: "Contáctanos", index: "07" },
];

export const PHILOSOPHY_PILLARS: readonly PhilosophyPillar[] = [
  {
    index: "01",
    title: "Criterio Arquitectónico",
    subtitle: "Fundamentos antes de la primera línea",
    description:
      "Cada decisión técnica —desde el modelo de datos hasta los límites de dominio— responde a objetivos de negocio medibles. Diseñamos sistemas capaces de absorber crecimiento operativo sin acumular deuda técnica paralizante.",
    principle: "CLARIDAD ESTRUCTURAL",
  },
  {
    index: "02",
    title: "Ingeniería de Precisión",
    subtitle: "Código limpio, auditable y mantenible",
    description:
      "Aplicamos estándares rigurosos de tipado, modularidad, seguridad desde el diseño y cobertura automatizada. El software que entregamos está pensado para operar en producción crítica y ser entendido por cualquier equipo futuro.",
    principle: "RIGOR TÉCNICO",
  },
  {
    index: "03",
    title: "Visión Estratégica de Negocio",
    subtitle: "Tecnología al servicio de la operación",
    description:
      "No aislamos la ingeniería del contexto comercial. Traducimos procesos complejos, reglas operativas y cuellos de botella reales en plataformas fluidas que generan ventaja competitiva sostenible.",
    principle: "IMPACTO OPERATIVO",
  },
];

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "software-a-medida",
    index: "01",
    title: "Desarrollo de software a medida",
    shortTag: "CORE ENGINEERING",
    description:
      "Diseñamos y construimos sistemas propietarios alineados exactamente con las reglas operativas, flujos críticos y objetivos estratégicos de tu organización.",
    businessBenefit:
      "Elimina fricciones de herramientas genéricas y convierte tus procesos diferenciales en un activo tecnológico propio.",
    technicalFocus: ["Arquitectura limpia", "Dominio modelado", "Escalabilidad modular"],
    icon: "custom-software",
    variant: "feature",
  },
  {
    id: "aplicaciones-web",
    index: "02",
    title: "Desarrollo de aplicaciones web",
    shortTag: "WEB PLATFORMS",
    description:
      "Aplicaciones web de alto rendimiento, arquitecturas SSR/SPA optimizadas e interfaces rápidas concebidas para operación intensiva y experiencia impecable.",
    businessBenefit:
      "Acelera la adopción de usuarios, reduce latencia operativa y garantiza acceso seguro desde cualquier entorno.",
    technicalFocus: ["Rendimiento Core Web Vitals", "Accesibilidad WCAG", "Interfaces reactivas"],
    icon: "web-apps",
    variant: "tall",
  },
  {
    id: "aplicaciones-moviles",
    index: "03",
    title: "Desarrollo de aplicaciones móviles",
    shortTag: "MOBILE SYSTEMS",
    description:
      "Experiencias móviles sólidas y fluidas conectadas con tu ecosistema backend, preparadas para operación en campo, sincronización fiable y seguridad avanzada.",
    businessBenefit:
      "Extiende la capacidad operativa de tu empresa directamente al dispositivo de clientes, equipos y tomadores de decisión.",
    technicalFocus: ["UX nativa y fluida", "Sincronización segura", "Arquitectura desacoplada"],
    icon: "mobile-apps",
    variant: "compact",
  },
  {
    id: "sistemas-empresariales",
    index: "04",
    title: "Sistemas empresariales y plataformas administrativas",
    shortTag: "ENTERPRISE CORE",
    description:
      "Consolas administrativas, ERPs a medida, portales multirol y tableros de control que unifican datos críticos, permisos granulares y trazabilidad completa.",
    businessBenefit:
      "Centraliza la visibilidad de la operación, reduce errores manuales y otorga control auditable en tiempo real.",
    technicalFocus: ["Control RBAC", "Auditoría y trazabilidad", "Reportería estructurada"],
    icon: "enterprise-systems",
    variant: "wide",
  },
  {
    id: "arquitectura-modernizacion",
    index: "05",
    title: "Arquitectura y modernización de software",
    shortTag: "MODERNIZATION",
    description:
      "Evolucionamos sistemas legados hacia arquitecturas modulares, resilientes y mantenibles mediante migraciones progresivas sin detener la continuidad del negocio.",
    businessBenefit:
      "Disminuye el riesgo operativo y el costo de mantenimiento mientras habilita lanzamientos más rápidos y seguros.",
    technicalFocus: ["Desacoplamiento gradual", "Refactorización guiada", "Resiliencia operativa"],
    icon: "architecture-modernization",
    variant: "split",
  },
  {
    id: "automatizacion-procesos",
    index: "06",
    title: "Automatización de procesos",
    shortTag: "ORCHESTRATION",
    description:
      "Orquestamos flujos de trabajo repetitivos, validaciones de negocio, procesamiento de datos y tareas programadas mediante motores confiables y observables.",
    businessBenefit:
      "Libera horas de tu equipo técnico y operativo, eliminando cuellos de botella e inconsistencias humanas.",
    technicalFocus: ["Colas y workers", "Reglas auditables", "Observabilidad de flujos"],
    icon: "process-automation",
    variant: "compact",
  },
  {
    id: "integracion-apis",
    index: "07",
    title: "Integración de APIs y servicios",
    shortTag: "INTEROPERABILITY",
    description:
      "Conectamos ERPs, pasarelas de pago, CRMs, servicios externos y microservicios internos mediante contratos claros, manejo de reintentos y seguridad perimetral.",
    businessBenefit:
      "Rompe silos de información y crea un flujo de datos consistente entre todas las herramientas clave de tu negocio.",
    technicalFocus: ["Contratos REST / GraphQL", "Webhooks resilientes", "Autenticación robusta"],
    icon: "api-integration",
    variant: "compact",
  },
  {
    id: "consultoria-tecnologica",
    index: "08",
    title: "Consultoría tecnológica",
    shortTag: "ADVISORY",
    description:
      "Acompañamiento estratégico en evaluación de arquitectura, selección de stack, auditoría de código, definición de roadmap técnico y gobierno de ingeniería.",
    businessBenefit:
      "Permite tomar decisiones de inversión tecnológica con criterio experto y evitar errores costosos en etapas tempranas.",
    technicalFocus: ["Auditoría arquitectónica", "Roadmap evolutivo", "Selección de stack"],
    icon: "tech-consulting",
    variant: "wide",
  },
];

export const TECH_CATEGORIES: readonly TechCategory[] = [
  {
    id: "frontend",
    index: "01",
    label: "Frontend",
    summary:
      "Interfaces de alta respuesta, arquitectura orientada a componentes y renderizado optimizado.",
    accent: "#318CE7",
  },
  {
    id: "backend",
    index: "02",
    label: "Backend",
    summary:
      "Lógica de dominio sólida, APIs seguras, servicios concurrentes y procesamiento distribuido.",
    accent: "#1769AA",
  },
  {
    id: "databases",
    index: "03",
    label: "Bases de datos",
    summary:
      "Modelado relacional y documental enfocado en integridad, consultas eficientes y alta disponibilidad.",
    accent: "#C6A45C",
  },
  {
    id: "infrastructure",
    index: "04",
    label: "Infraestructura",
    summary:
      "Contenedores, despliegue automatizado, arquitectura cloud y pipelines reproducibles.",
    accent: "#60A5FA",
  },
];

export const TECH_NODES: readonly TechNode[] = [
  // Frontend (x: 110 - 205)
  {
    id: "react",
    name: "React",
    category: "frontend",
    role: "Interfaces reactivas y sistemas de diseño modulares para aplicaciones complejas.",
    x: 135,
    y: 95,
    connectsTo: ["nextjs", "nodejs", "python", "java"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    role: "Renderizado híbrido SSR/SSG, optimización SEO técnico y enrutamiento de alto rendimiento.",
    x: 195,
    y: 195,
    connectsTo: ["react", "nodejs", "postgresql", "aws", "cicd"],
  },
  {
    id: "angular",
    name: "Angular",
    category: "frontend",
    role: "Plataformas empresariales estructuradas con tipado estricto y arquitectura escalable.",
    x: 118,
    y: 305,
    connectsTo: ["java", "nodejs", "sqlserver", "azure"],
  },
  {
    id: "vue",
    name: "Vue",
    category: "frontend",
    role: "Experiencias progresivas, paneles ágiles e integración incremental en sistemas existentes.",
    x: 185,
    y: 410,
    connectsTo: ["laravel", "php", "nodejs", "mysql"],
  },

  // Backend (x: 375 - 465)
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    role: "Servicios I/O intensivos, APIs en tiempo real y capas BFF de baja latencia.",
    x: 410,
    y: 80,
    connectsTo: ["react", "nextjs", "angular", "vue", "postgresql", "mongodb", "docker", "aws"],
  },
  {
    id: "python",
    name: "Python",
    category: "backend",
    role: "Servicios analíticos, automatización avanzada, procesamiento de datos y APIs limpias.",
    x: 458,
    y: 175,
    connectsTo: ["react", "postgresql", "mongodb", "docker", "aws"],
  },
  {
    id: "java",
    name: "Java",
    category: "backend",
    role: "Núcleos transaccionales robustos y ecosistemas empresariales de misión crítica.",
    x: 392,
    y: 268,
    connectsTo: ["react", "angular", "postgresql", "sqlserver", "docker", "azure"],
  },
  {
    id: "php",
    name: "PHP",
    category: "backend",
    role: "Mantenimiento evolutivo, modernización de plataformas web y servicios empresariales.",
    x: 458,
    y: 356,
    connectsTo: ["vue", "laravel", "mysql", "docker"],
  },
  {
    id: "laravel",
    name: "Laravel",
    category: "backend",
    role: "Desarrollo estructurado de plataformas administrativas, APIs y ecosistemas web ágiles.",
    x: 398,
    y: 438,
    connectsTo: ["vue", "php", "mysql", "postgresql", "cicd"],
  },

  // Databases (x: 645 - 730)
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "databases",
    role: "Integridad transaccional avanzada, consultas analíticas y extensibilidad relacional.",
    x: 685,
    y: 105,
    connectsTo: ["nextjs", "nodejs", "python", "java", "laravel", "aws", "docker"],
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "databases",
    role: "Persistencia relacional probada para plataformas web y sistemas de alto tráfico.",
    x: 725,
    y: 215,
    connectsTo: ["vue", "php", "laravel", "docker", "aws"],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "databases",
    role: "Almacenamiento documental flexible para esquemas dinámicos y catálogos distribuidos.",
    x: 660,
    y: 325,
    connectsTo: ["nodejs", "python", "aws", "docker"],
  },
  {
    id: "sqlserver",
    name: "SQL Server",
    category: "databases",
    role: "Integración nativa con ecosistemas corporativos, reportería y gobierno de datos.",
    x: 718,
    y: 420,
    connectsTo: ["angular", "java", "azure"],
  },

  // Infrastructure (x: 910 - 975)
  {
    id: "docker",
    name: "Docker",
    category: "infrastructure",
    role: "Empaquetado reproducible y paridad estricta entre desarrollo, pruebas y producción.",
    x: 935,
    y: 105,
    connectsTo: ["nodejs", "python", "java", "php", "postgresql", "mysql", "mongodb", "aws", "azure", "cicd"],
  },
  {
    id: "aws",
    name: "AWS",
    category: "infrastructure",
    role: "Infraestructura elástica, redes seguras, almacenamiento gestionado y alta disponibilidad.",
    x: 970,
    y: 218,
    connectsTo: ["nextjs", "nodejs", "python", "postgresql", "mysql", "mongodb", "docker", "cicd"],
  },
  {
    id: "azure",
    name: "Azure",
    category: "infrastructure",
    role: "Despliegue cloud corporativo, integración de identidades y servicios empresariales.",
    x: 928,
    y: 328,
    connectsTo: ["angular", "java", "sqlserver", "docker", "cicd"],
  },
  {
    id: "cicd",
    name: "CI/CD",
    category: "infrastructure",
    role: "Integración y entrega continua con validaciones automáticas, pruebas y despliegues seguros.",
    x: 965,
    y: 425,
    connectsTo: ["nextjs", "laravel", "docker", "aws", "azure"],
  },
];

export const ENGINE_STAGES: readonly EngineStage[] = [
  {
    id: "discovery",
    index: "01",
    code: "STAGE // 01",
    title: "Discovery",
    subtitle: "Entendimiento del problema",
    description:
      "Descomponemos la necesidad del negocio, mapeamos procesos existentes, identificamos restricciones reales y definimos criterios claros de éxito técnico y operativo.",
    deliverables: [
      "Mapa de dominio y actores",
      "Requisitos funcionales y no funcionales",
      "Evaluación de riesgos y dependencias",
    ],
    activeModules: ["input-signal", "domain-parser"],
    telemetryLabel: "INGESTA DE REQUISITOS & ANÁLISIS DE DOMINIO",
    signalPath: "M 76 190 L 210 190",
  },
  {
    id: "architecture",
    index: "02",
    code: "STAGE // 02",
    title: "Architecture",
    subtitle: "Diseño de la solución",
    description:
      "Trazamos la topología de servicios, el modelo de datos, los contratos de integración, la estrategia de seguridad y las decisiones de escalabilidad antes de construir.",
    deliverables: [
      "Diagramas de arquitectura y flujo de datos",
      "Diseño de esquema y contratos API",
      "Lineamientos de seguridad y observabilidad",
    ],
    activeModules: ["input-signal", "domain-parser", "blueprint-core"],
    telemetryLabel: "TOPOLOGÍA MODULAR & CONTRATOS DE INTERFAZ",
    signalPath: "M 76 190 L 210 190 L 380 120 L 380 260",
  },
  {
    id: "engineering",
    index: "03",
    code: "STAGE // 03",
    title: "Engineering",
    subtitle: "Desarrollo del software",
    description:
      "Construimos cada módulo con tipado estricto, código limpio, revisiones técnicas rigurosas e iteraciones transparentes donde el producto cobra forma con precisión.",
    deliverables: [
      "Código modular y desacoplado",
      "Revisiones técnicas y control de calidad",
      "Entregas incrementales demostrables",
    ],
    activeModules: [
      "input-signal",
      "domain-parser",
      "blueprint-core",
      "compute-mesh",
    ],
    telemetryLabel: "COMPILACIÓN MODULAR & INTEGRACIÓN CONTINUA",
    signalPath: "M 76 190 L 210 190 L 380 120 L 560 190",
  },
  {
    id: "validation",
    index: "04",
    code: "STAGE // 04",
    title: "Validation",
    subtitle: "Pruebas y calidad",
    description:
      "Sometemos la plataforma a pruebas funcionales, verificación de rendimiento, auditoría de seguridad, accesibilidad y validación de escenarios límite.",
    deliverables: [
      "Pruebas unitarias y de integración",
      "Validación de rendimiento y seguridad",
      "Aseguramiento de experiencia multi-dispositivo",
    ],
    activeModules: [
      "input-signal",
      "domain-parser",
      "blueprint-core",
      "compute-mesh",
      "qa-shield",
    ],
    telemetryLabel: "VERIFICACIÓN AUTOMATIZADA & HARDENING",
    signalPath: "M 76 190 L 210 190 L 380 120 L 560 190 L 725 190",
  },
  {
    id: "deployment",
    index: "05",
    code: "STAGE // 05",
    title: "Deployment",
    subtitle: "Implementación y evolución",
    description:
      "Desplegamos sobre infraestructura reproducible con monitoreo activo, documentación técnica clara y un ciclo ordenado de mejora continua junto a tu equipo.",
    deliverables: [
      "Pipelines CI/CD reproducibles",
      "Monitoreo, logs y trazabilidad",
      "Plan de evolución y soporte técnico",
    ],
    activeModules: [
      "input-signal",
      "domain-parser",
      "blueprint-core",
      "compute-mesh",
      "qa-shield",
      "prod-orbit",
    ],
    telemetryLabel: "PRODUCCIÓN RESILIENTE & EVOLUCIÓN CONTINUA",
    signalPath: "M 76 190 L 210 190 L 380 120 L 560 190 L 725 190 L 892 190",
  },
];

export const METHODOLOGY_STEPS: readonly MethodologyStep[] = [
  {
    id: "analisis-descubrimiento",
    index: "01",
    title: "Análisis y descubrimiento",
    summary:
      "Inmersión profunda en el modelo de negocio, procesos internos, usuarios clave y sistemas preexistentes para definir el problema con precisión quirúrgica.",
    focus: "Diagnóstico técnico y de negocio",
    outputs: ["Documento de alcance", "Mapa de procesos", "Matriz de riesgos"],
  },
  {
    id: "planificacion-estrategica",
    index: "02",
    title: "Planificación estratégica",
    summary:
      "Priorizamos funcionalidades de mayor impacto operativo, estructuramos hitos verificables y alineamos recursos, tiempos y criterios de aceptación.",
    focus: "Hoja de ruta y gobernanza",
    outputs: ["Roadmap por fases", "Backlog priorizado", "Criterios de entrega"],
  },
  {
    id: "diseno-arquitectura",
    index: "03",
    title: "Diseño de arquitectura",
    summary:
      "Definimos la estructura técnica, el modelo de persistencia, las integraciones externas, el diseño de interfaz y los controles de seguridad.",
    focus: "Blueprint técnico y UX",
    outputs: ["Arquitectura de referencia", "Modelo de datos", "Sistema de interfaz"],
  },
  {
    id: "desarrollo-iterativo",
    index: "04",
    title: "Desarrollo iterativo",
    summary:
      "Construimos en ciclos cortos con visibilidad continua, estándares de código limpios, revisión por pares y demostraciones funcionales frecuentes.",
    focus: "Construcción incremental controlada",
    outputs: ["Incrementos funcionales", "Código revisado", "Documentación técnica"],
  },
  {
    id: "pruebas-calidad",
    index: "05",
    title: "Pruebas y aseguramiento de calidad",
    summary:
      "Verificamos integridad lógica, comportamiento bajo carga, compatibilidad responsive, accesibilidad y seguridad antes de liberar cada versión.",
    focus: "Cero sorpresas en producción",
    outputs: ["Suite de pruebas", "Checklist de seguridad", "Reporte de validación"],
  },
  {
    id: "implementacion",
    index: "06",
    title: "Implementación",
    summary:
      "Ejecutamos el despliegue controlado mediante pipelines automatizados, migración segura de datos y acompañamiento en la puesta en marcha operativa.",
    focus: "Transición segura a producción",
    outputs: ["Entorno productivo", "Pipeline CI/CD", "Transferencia y capacitación"],
  },
  {
    id: "mantenimiento-evolucion",
    index: "07",
    title: "Mantenimiento y evolución",
    summary:
      "Aseguramos estabilidad a largo plazo mediante observabilidad, optimización continua, actualizaciones de seguridad y nuevas capacidades alineadas al crecimiento.",
    focus: "Continuidad y mejora sostenida",
    outputs: ["Monitoreo preventivo", "Optimización continua", "Evolución funcional"],
  },
];

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: "zentrix-nexus-erp",
    index: "01",
    name: "NEXUS Core Operations",
    classification: "Demostración conceptual",
    isConceptualDemo: true,
    domain: "Plataforma Empresarial & Gestión Multi-Sede",
    description:
      "Referencia arquitectónica de una plataforma administrativa modular diseñada para centralizar inventario, aprobaciones financieras y trazabilidad operativa en tiempo real.",
    problemSolved:
      "Operaciones distribuidas que dependen de hojas de cálculo fragmentadas, aprobaciones manuales sin trazabilidad y reportes que demoran días en consolidarse.",
    solutionImplemented:
      "Arquitectura modular basada en roles (RBAC), motor de flujos de aprobación auditables, base de datos relacional normalizada y tablero gerencial reactivo con exportación estructurada.",
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Docker", "AWS"],
    verifiableOutcomes: [
      "Trazabilidad completa de eventos por usuario y rol mediante registro inmutable de auditoría.",
      "Arquitectura preparada para consolidación de datos en tiempo real sin procesos manuales intermedios.",
      "Separación modular que permite incorporar nuevas unidades de negocio sin reescribir el núcleo.",
    ],
    mockupType: "erp-console",
  },
  {
    id: "zentrix-vector-logistics",
    index: "02",
    name: "VECTOR Flow Orchestrator",
    classification: "Demostración conceptual",
    isConceptualDemo: true,
    domain: "Automatización & Logística Distribuida",
    description:
      "Prototipo de sistema web y móvil orientado a coordinar órdenes de despacho, estados de ruta, alertas operativas y automatización de notificaciones entre almacenes.",
    problemSolved:
      "Falta de visibilidad entre despacho, transporte y atención al cliente, generando retrasos no detectados y reprocesos administrativos constantes.",
    solutionImplemented:
      "Motor de estados orientado a eventos, APIs de sincronización tolerantes a reconexiones intermitentes y panel operativo con priorización automática de incidencias.",
    technologies: ["React", "Python", "PostgreSQL", "MongoDB", "Docker", "CI/CD"],
    verifiableOutcomes: [
      "Modelo de estados determinista que impide transiciones inválidas en órdenes críticas.",
      "Pipeline automatizado de alertas tempranas ante desvíos en tiempos comprometidos.",
      "Sincronización consistente entre consola central y operación móvil en campo.",
    ],
    mockupType: "logistics-mesh",
  },
  {
    id: "zentrix-bridge-gateway",
    index: "03",
    name: "BRIDGE Integration Hub",
    classification: "Demostración conceptual",
    isConceptualDemo: true,
    domain: "Integración de APIs & Modernización",
    description:
      "Arquitectura de demostración para una capa de interoperabilidad que conecta sistemas legados internos con servicios modernos de facturación, CRM y analítica.",
    problemSolved:
      "Sistemas corporativos críticos que no pueden reemplazarse de golpe pero bloquean la innovación digital por falta de conectividad segura y estandarizada.",
    solutionImplemented:
      "Gateway de integración con contratos versionados, colas de reintento con idempotencia, autenticación federada y observabilidad centralizada de latencia y errores.",
    technologies: ["Java", "Node.js", "SQL Server", "Azure", "Docker", "CI/CD"],
    verifiableOutcomes: [
      "Desacoplamiento progresivo del sistema legado sin interrumpir la operación diaria.",
      "Contratos de API documentados y validados que reducen errores de integración entre equipos.",
      "Mecanismos de idempotencia y reintento controlado para evitar duplicidad de transacciones.",
    ],
    mockupType: "api-gateway",
  },
];
