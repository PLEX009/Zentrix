import type { OctopusTentacle, TentacleId } from "@/src/types/octopus";

export const OCTOPUS_CORE_META = {
  title: "ZENTRIX Core Architecture",
  concept: "The Octopus Concept",
  subtitle:
    "Un núcleo arquitectónico común del que emergen ocho dimensiones interconectadas: la Z como puerta de entrada organizacional y siete capacidades de ingeniería integradas en un solo ecosistema.",
  corePrinciples: [
    "Cohesión arquitectónica: ninguna dimensión opera como un silo aislado.",
    "Evolución continua: cada módulo puede escalar sin fracturar el núcleo.",
    "Trazabilidad e interoperabilidad: contratos claros entre negocio, software e infraestructura.",
  ],
} as const;

export const OCTOPUS_TENTACLES: readonly OctopusTentacle[] = [
  {
    id: "z-overview",
    index: "01",
    badgeCode: "Z",
    isZSpecial: true,
    name: "Z | ZENTRIX Overview",
    shortLabel: "ZENTRIX Overview",
    tagline: "Identidad, propósito, modelo y principios del Core Architecture",
    accentColor: "#C6A45C",
    glowColor: "rgba(198, 164, 92, 0.55)",
    description:
      "La Z es el punto de entrada al conocimiento integral de ZENTRIX. Sintetiza quiénes somos, por qué construimos tecnología con criterio de ingeniería y cómo articulamos negocio, arquitectura y ejecución bajo el concepto 'Engineering Beyond Limits.'",
    coreConnectionSummary:
      "Define el propósito estratégico, los principios de diseño y los estándares de calidad que gobiernan a las siete dimensiones operativas del ecosistema.",
    diagramKey: "overview-convergence",
    diagramCaption:
      "Convergencia de propósito estratégico, filosofía técnica y principios arquitectónicos hacia el núcleo ZENTRIX.",
    pillars: [
      {
        code: "ID-01",
        title: "Identidad corporativa y propósito",
        summary:
          "ZENTRIX es una firma de ingeniería de software enfocada en construir tecnología que resuelve problemas reales, optimiza procesos críticos y habilita la evolución digital de las empresas.",
        tags: ["Engineering Beyond Limits", "Autoridad técnica", "Orientación a resultados"],
      },
      {
        code: "ID-02",
        title: "Visión, misión y valores de ingeniería",
        summary:
          "Misión: transformar desafíos complejos en plataformas inteligentes, escalables y mantenibles. Visión: ser el socio de arquitectura e ingeniería que respalda decisiones tecnológicas críticas. Valores: precisión, transparencia, criterio técnico y rigor constructivo.",
        tags: ["Claridad estructural", "Rigor técnico", "Confiabilidad"],
      },
      {
        code: "ID-03",
        title: "Propuesta de valor y modelo de negocio",
        summary:
          "No entregamos código aislado ni plantillas genéricas. Operamos mediante consultoría arquitectónica, desarrollo a medida, modernización progresiva y acompañamiento evolutivo adaptado a la operación de cada organización.",
        tags: ["Software propietario", "Consultoría estratégica", "Evolución continua"],
      },
      {
        code: "ID-04",
        title: "Evolución y principios del Core Architecture",
        summary:
          "Nuestra filosofía parte de una premisa central: 'No escribimos código por escribir. Diseñamos soluciones que perduran.' Cada sistema nace con modularidad, tipado estricto, seguridad desde el diseño y trazabilidad completa.",
        tags: ["Clean Code", "Modularidad", "Seguridad by Design"],
      },
    ],
    processFlow: [
      {
        step: "01",
        label: "Propósito",
        detail: "Entender el desafío empresarial real antes de definir la solución técnica.",
      },
      {
        step: "02",
        label: "Principios",
        detail: "Aplicar estándares arquitectónicos de escalabilidad, limpieza y mantenibilidad.",
      },
      {
        step: "03",
        label: "Ecosistema",
        detail: "Orquestar las 7 dimensiones técnicas alrededor de un núcleo coherente.",
      },
      {
        step: "04",
        label: "Impacto",
        detail: "Entregar activos digitales duraderos que fortalecen la ventaja competitiva.",
      },
    ],
    capabilities: [
      "Identidad estratégica y gobierno técnico",
      "Alineación entre objetivos de negocio y arquitectura",
      "Principios de código limpio, seguridad y accesibilidad",
      "Visión integral del ecosistema ZENTRIX",
    ],
    relations: [
      {
        targetId: "architecture-modernization",
        reason: "Traduce los principios corporativos en decisiones concretas de arquitectura.",
      },
      {
        targetId: "zentrix-engine",
        reason: "Establece el estándar de rigor que rige cada etapa del ZENTRIX Engine.",
      },
      {
        targetId: "methodology-references",
        reason: "Gobierna el proceso de trabajo y la transparencia frente a cada organización.",
      },
    ],
    resources: [
      {
        kind: "diagrama-interactivo",
        title: "Mapa de Convergencia del Ecosistema ZENTRIX",
        description: "Diagrama vivo que muestra cómo la Z articula las siete dimensiones alrededor del núcleo.",
        status: "Disponible",
      },
      {
        kind: "especificacion-tecnica",
        title: "Manifiesto de Ingeniería ZENTRIX",
        description: "Principios rectores: criterio arquitectónico, precisión constructiva e impacto operativo.",
        status: "Disponible",
      },
      {
        kind: "espacio-multimedia",
        title: "Reel Corporativo y Línea Histórica Oficial",
        description: "Espacio reservado para integrar video institucional e hitos oficiales verificados por ZENTRIX.",
        status: "Configurable",
      },
    ],
    targetSectionAnchor: "#filosofia",
  },
  {
    id: "custom-product",
    index: "02",
    badgeCode: "02",
    name: "Software a Medida & Producto Digital",
    shortLabel: "Software & Producto",
    tagline: "Desarrollo a medida, aplicaciones web de alto rendimiento y soluciones móviles",
    accentColor: "#318CE7",
    glowColor: "rgba(49, 140, 231, 0.55)",
    description:
      "Dimensión constructiva enfocada en crear software propietario, aplicaciones web rápidas y aplicaciones móviles conectadas, modeladas alrededor de las reglas reales de cada organización.",
    coreConnectionSummary:
      "Materializa el núcleo arquitectónico en interfaces y productos tangibles que operan en escritorio, web y dispositivos móviles con máxima fluidez.",
    diagramKey: "layered-product",
    diagramCaption:
      "Arquitectura multicapa desacoplada: experiencia Web/Móvil conectada al núcleo de dominio y persistencia.",
    pillars: [
      {
        code: "SW-01",
        title: "Desarrollo de software a medida",
        summary:
          "Sistemas propietarios diseñados para capturar procesos diferenciales sin las limitaciones ni fricciones del software empaquetado.",
        tags: ["Dominio modelado", "Escalabilidad modular", "Activo propio"],
      },
      {
        code: "SW-02",
        title: "Aplicaciones web empresariales",
        summary:
          "Plataformas SSR/SPA optimizadas para operación intensiva, accesibilidad WCAG, velocidad de respuesta y SEO técnico.",
        tags: ["Alto rendimiento", "Interfaces reactivas", "WCAG"],
      },
      {
        code: "SW-03",
        title: "Aplicaciones móviles conectadas",
        summary:
          "Soluciones móviles fluidas con sincronización segura hacia el backend corporativo, preparadas para equipos en campo y clientes.",
        tags: ["UX fluida", "Sincronización fiable", "Seguridad móvil"],
      },
    ],
    processFlow: [
      {
        step: "01",
        label: "Modelado de Dominio",
        detail: "Definición exacta de entidades, reglas operativas y flujos de usuario.",
      },
      {
        step: "02",
        label: "Diseño de Interfaz",
        detail: "Sistemas de componentes coherentes, accesibles y adaptados a cada dispositivo.",
      },
      {
        step: "03",
        label: "Ingeniería Full-Stack",
        detail: "Implementación modular con tipado estricto y contratos API verificables.",
      },
      {
        step: "04",
        label: "Optimización",
        detail: "Medición de rendimiento, seguridad perimetral y experiencia fluida.",
      },
    ],
    capabilities: [
      "Desarrollo de software a medida",
      "Desarrollo de aplicaciones web",
      "Desarrollo de aplicaciones móviles",
      "Arquitectura orientada a componentes reutilizables",
    ],
    relations: [
      {
        targetId: "enterprise-platforms",
        reason: "Comparte bases modulares para portales administrativos y operación multirol.",
      },
      {
        targetId: "tech-ecosystem",
        reason: "Se apoya en el stack Frontend, Backend y Bases de datos de ZENTRIX.",
      },
      {
        targetId: "zentrix-engine",
        reason: "Sigue el ciclo completo de ingeniería, validación y despliegue del motor.",
      },
    ],
    resources: [
      {
        kind: "diagrama-interactivo",
        title: "Esquema de Arquitectura de Producto Multicapa",
        description: "Separación limpia entre presentación, capa de aplicación, dominio e infraestructura.",
        status: "Disponible",
      },
      {
        kind: "caso-conceptual",
        title: "VECTOR Flow Orchestrator (Web + Móvil)",
        description: "Demostración conceptual de coordinación operativa sincronizada entre consola y campo.",
        status: "Demostración conceptual",
      },
    ],
    targetSectionAnchor: "#servicios",
  },
  {
    id: "enterprise-platforms",
    index: "03",
    badgeCode: "03",
    name: "Plataformas Empresariales",
    shortLabel: "Plataformas ERP",
    tagline: "Sistemas administrativos, control RBAC, auditoría y visibilidad operativa",
    accentColor: "#2563EB",
    glowColor: "rgba(37, 99, 235, 0.55)",
    description:
      "Construimos consolas administrativas, plataformas de gestión multi-sede y sistemas empresariales que consolidan información crítica, permisos granulares y trazabilidad completa.",
    coreConnectionSummary:
      "Conecta el corazón de datos y reglas de negocio de la organización con tableros de gobierno y control auditable en tiempo real.",
    diagramKey: "enterprise-rbac",
    diagramCaption:
      "Gobierno operativo: identidad y roles (RBAC), flujos de aprobación y registro inmutable de auditoría.",
    pillars: [
      {
        code: "EP-01",
        title: "Sistemas administrativos y ERPs a medida",
        summary:
          "Unificación de inventario, aprobaciones, operaciones y reportería gerencial en una sola fuente de verdad.",
        tags: ["Fuente única", "Multi-sede", "Modular"],
      },
      {
        code: "EP-02",
        title: "Control de acceso y trazabilidad (RBAC)",
        summary:
          "Permisos granulares por rol y unidad de negocio acompañados de auditoría estructurada sobre cada acción crítica.",
        tags: ["RBAC estricto", "Auditoría", "Cumplimiento"],
      },
      {
        code: "EP-03",
        title: "Visibilidad ejecutiva estructurada",
        summary:
          "Paneles claros que eliminan consolidaciones manuales en hojas de cálculo y reducen errores administrativos.",
        tags: ["Reportería", "Control operativo", "Decisiones"],
      },
    ],
    processFlow: [
      {
        step: "01",
        label: "Identidad & Roles",
        detail: "Autenticación segura y matriz granular de permisos por perfil.",
      },
      {
        step: "02",
        label: "Flujos de Aprobación",
        detail: "Reglas deterministas que validan cada transición operativa.",
      },
      {
        step: "03",
        label: "Auditoría Inmutable",
        detail: "Registro completo de eventos, responsables y marcas temporales.",
      },
      {
        step: "04",
        label: "Consolidación",
        detail: "Vistas gerenciales y exportaciones confiables sin reproceso manual.",
      },
    ],
    capabilities: [
      "Sistemas empresariales y plataformas administrativas",
      "Gestión de roles, permisos y políticas de acceso",
      "Auditoría y trazabilidad de operaciones críticas",
      "Reportería operativa y tableros de control",
    ],
    relations: [
      {
        targetId: "automation-integration",
        reason: "Automatiza aprobaciones y conecta el núcleo administrativo con servicios externos.",
      },
      {
        targetId: "architecture-modernization",
        reason: "Evoluciona plataformas internas antiguas hacia arquitecturas limpias.",
      },
      {
        targetId: "custom-product",
        reason: "Comparte la capa de experiencia web de alta respuesta.",
      },
    ],
    resources: [
      {
        kind: "diagrama-interactivo",
        title: "Modelo de Gobierno RBAC y Flujo Auditable",
        description: "Visualización de control de acceso, validaciones y registro de eventos.",
        status: "Disponible",
      },
      {
        kind: "caso-conceptual",
        title: "NEXUS Core Operations",
        description: "Demostración conceptual de plataforma administrativa multi-sede con auditoría.",
        status: "Demostración conceptual",
      },
    ],
    targetSectionAnchor: "#portafolio",
  },
  {
    id: "architecture-modernization",
    index: "04",
    badgeCode: "04",
    name: "Arquitectura & Modernización",
    shortLabel: "Arquitectura",
    tagline: "Diseño estructural, evolución de sistemas legados y consultoría tecnológica",
    accentColor: "#38BDF8",
    glowColor: "rgba(56, 189, 248, 0.52)",
    description:
      "Acompañamos decisiones técnicas de alto impacto: diseñamos arquitecturas limpias desde cero, auditamos bases de código y modernizamos sistemas legados sin detener la operación.",
    coreConnectionSummary:
      "Actúa como el esqueleto estructural del Core: asegura que el crecimiento técnico nunca comprometa estabilidad, seguridad ni velocidad de cambio.",
    diagramKey: "modernization-bridge",
    diagramCaption:
      "Migración progresiva desde monolitos rígidos hacia módulos desacoplados manteniendo continuidad operativa.",
    pillars: [
      {
        code: "AR-01",
        title: "Arquitectura de software escalable",
        summary:
          "Definición de límites de dominio, separación de responsabilidades, patrones de resiliencia y estrategia de datos.",
        tags: ["SOLID", "Clean Architecture", "Resiliencia"],
      },
      {
        code: "AR-02",
        title: "Modernización progresiva de legados",
        summary:
          "Desacoplamiento gradual y refactorización controlada que reducen riesgo operativo sin reescrituras traumáticas.",
        tags: ["Migración gradual", "Cero interrupción", "Deuda técnica"],
      },
      {
        code: "AR-03",
        title: "Consultoría tecnológica estratégica",
        summary:
          "Auditoría de arquitectura, selección de stack, gobierno de ingeniería y definición de roadmaps evolutivos.",
        tags: ["Auditoría", "Roadmap técnico", "Selección de stack"],
      },
    ],
    processFlow: [
      {
        step: "01",
        label: "Auditoría Estructural",
        detail: "Mapeo de cuellos de botella, acoplamientos y riesgos de seguridad.",
      },
      {
        step: "02",
        label: "Blueprint Objetivo",
        detail: "Diseño de arquitectura modular y contratos de transición.",
      },
      {
        step: "03",
        label: "Desacoplamiento",
        detail: "Extracción progresiva de capacidades detrás de interfaces estables.",
      },
      {
        step: "04",
        label: "Gobierno Técnico",
        detail: "Estándares de código, métricas de salud y transferencia al equipo.",
      },
    ],
    capabilities: [
      "Arquitectura y modernización de software",
      "Consultoría tecnológica y auditoría de código",
      "Reducción controlada de deuda técnica",
      "Diseño de seguridad y escalabilidad",
    ],
    relations: [
      {
        targetId: "z-overview",
        reason: "Convierte la filosofía de durabilidad de ZENTRIX en decisiones arquitectónicas.",
      },
      {
        targetId: "automation-integration",
        reason: "Utiliza gateways e interfaces versionadas para aislar sistemas legados.",
      },
      {
        targetId: "tech-ecosystem",
        reason: "Selecciona el stack óptimo para cada carga y restricción operativa.",
      },
    ],
    resources: [
      {
        kind: "diagrama-interactivo",
        title: "Transición Progresiva Legado → Núcleo Modular",
        description: "Esquema visual de convivencia controlada durante la modernización.",
        status: "Disponible",
      },
      {
        kind: "caso-conceptual",
        title: "BRIDGE Integration Hub",
        description: "Demostración conceptual de aislamiento y conectividad sobre un núcleo legado.",
        status: "Demostración conceptual",
      },
    ],
    targetSectionAnchor: "#servicios",
  },
  {
    id: "automation-integration",
    index: "05",
    badgeCode: "05",
    name: "Automatización & Integración",
    shortLabel: "APIs & Flujos",
    tagline: "Orquestación de procesos, integración de APIs y conectividad resiliente",
    accentColor: "#60A5FA",
    glowColor: "rgba(96, 165, 250, 0.55)",
    description:
      "Conectamos ecosistemas heterogéneos y automatizamos flujos operativos críticos mediante APIs versionadas, colas de procesamiento, webhooks confiables e idempotencia.",
    coreConnectionSummary:
      "Es el sistema nervioso de conectividad del pulpo: garantiza que los datos circulen de forma consistente, segura y observable entre plataformas.",
    diagramKey: "event-api-mesh",
    diagramCaption:
      "Capa de interoperabilidad con contratos versionados, colas con reintento controlado y observabilidad.",
    pillars: [
      {
        code: "AI-01",
        title: "Automatización de procesos",
        summary:
          "Eliminación de tareas manuales repetitivas mediante motores de reglas, workers asíncronos y notificaciones trazables.",
        tags: ["Orquestación", "Colas & Workers", "Reglas auditables"],
      },
      {
        code: "AI-02",
        title: "Integración de APIs y servicios",
        summary:
          "Interconexión segura entre ERPs, CRMs, pasarelas y microservicios internos mediante contratos REST / GraphQL claros.",
        tags: ["REST / GraphQL", "Webhooks", "Contratos v2"],
      },
      {
        code: "AI-03",
        title: "Resiliencia e idempotencia",
        summary:
          "Políticas de reintento exponencial, claves de idempotencia y monitoreo de latencia para evitar pérdida o duplicación de datos.",
        tags: ["Idempotencia", "Retry Policy", "Observabilidad"],
      },
    ],
    processFlow: [
      {
        step: "01",
        label: "Contrato",
        detail: "Especificación estricta de esquemas, autenticación y versionado.",
      },
      {
        step: "02",
        label: "Validación",
        detail: "Verificación de integridad y control de idempotencia en el borde.",
      },
      {
        step: "03",
        label: "Orquestación",
        detail: "Ejecución asíncrona, enrutamiento de eventos y manejo de reintentos.",
      },
      {
        step: "04",
        label: "Observabilidad",
        detail: "Logs estructurados, alertas tempranas y trazabilidad extremo a extremo.",
      },
    ],
    capabilities: [
      "Automatización de procesos operativos",
      "Integración de APIs y servicios externos/internos",
      "Arquitectura orientada a eventos y webhooks resilientes",
      "Autenticación perimetral y control de idempotencia",
    ],
    relations: [
      {
        targetId: "enterprise-platforms",
        reason: "Conecta ERPs y consolas administrativas rompiendo silos de información.",
      },
      {
        targetId: "architecture-modernization",
        reason: "Habilita capas de adaptación seguras sobre infraestructura heredada.",
      },
      {
        targetId: "tech-ecosystem",
        reason: "Opera sobre Node.js, Python, Java, bases de datos y cloud CI/CD.",
      },
    ],
    resources: [
      {
        kind: "diagrama-interactivo",
        title: "Flujo de Interoperabilidad y Gateway Resiliente",
        description: "Diagrama animado de contratos, cola de reintentos y sincronización segura.",
        status: "Disponible",
      },
      {
        kind: "caso-conceptual",
        title: "BRIDGE Integration Hub & VECTOR Orchestrator",
        description: "Referencias conceptuales de integración API y eventos en tiempo real.",
        status: "Demostración conceptual",
      },
    ],
    targetSectionAnchor: "#servicios",
  },
  {
    id: "tech-ecosystem",
    index: "06",
    badgeCode: "06",
    name: "Ecosistema Tecnológico",
    shortLabel: "Stack Técnico",
    tagline: "Frontend, Backend, Bases de datos e Infraestructura conectados por criterio",
    accentColor: "#1769AA",
    glowColor: "rgba(23, 105, 170, 0.65)",
    description:
      "Dominio transversal sobre cuatro capas tecnológicas complementarias, combinadas según la naturaleza de cada sistema sin casarnos con modas pasajeras.",
    coreConnectionSummary:
      "Provee los cimientos de ejecución, persistencia y despliegue sobre los cuales cobran vida todos los productos y plataformas de ZENTRIX.",
    diagramKey: "stack-topology",
    diagramCaption:
      "Matriz real de cuatro capas: Frontend, Backend, Bases de datos e Infraestructura cloud/CI-CD.",
    pillars: [
      {
        code: "TX-01",
        title: "Frontend",
        summary:
          "React, Next.js, Angular y Vue para construir interfaces de alta respuesta, arquitectura modular y renderizado optimizado.",
        tags: ["React", "Next.js", "Angular", "Vue"],
      },
      {
        code: "TX-02",
        title: "Backend",
        summary:
          "Node.js, Python, Java, PHP y Laravel orientados a APIs seguras, servicios transaccionales y lógica de dominio mantenible.",
        tags: ["Node.js", "Python", "Java", "PHP", "Laravel"],
      },
      {
        code: "TX-03",
        title: "Bases de datos",
        summary:
          "PostgreSQL, MySQL, MongoDB y SQL Server seleccionados según exigencias de integridad relacional o flexibilidad documental.",
        tags: ["PostgreSQL", "MySQL", "MongoDB", "SQL Server"],
      },
      {
        code: "TX-04",
        title: "Infraestructura",
        summary:
          "Docker, AWS, Azure y pipelines CI/CD para entornos reproducibles, escalabilidad controlada y entregas confiables.",
        tags: ["Docker", "AWS", "Azure", "CI/CD"],
      },
    ],
    processFlow: [
      {
        step: "01",
        label: "Frontend",
        detail: "React, Next.js, Angular, Vue — experiencia y rendimiento.",
      },
      {
        step: "02",
        label: "Backend",
        detail: "Node.js, Python, Java, PHP, Laravel — dominio y APIs.",
      },
      {
        step: "03",
        label: "Persistencia",
        detail: "PostgreSQL, MySQL, MongoDB, SQL Server — integridad de datos.",
      },
      {
        step: "04",
        label: "Cloud & CI/CD",
        detail: "Docker, AWS, Azure, CI/CD — despliegue reproducible.",
      },
    ],
    capabilities: [
      "Selección tecnológica basada en carga, equipo y ciclo de vida",
      "Paridad de entornos con contenedores Docker",
      "Arquitecturas híbridas relacionales y documentales",
      "Automatización de pruebas y entregas mediante CI/CD",
    ],
    relations: [
      {
        targetId: "custom-product",
        reason: "Sostiene las aplicaciones web, móviles y software a medida.",
      },
      {
        targetId: "zentrix-engine",
        reason: "Se integra con las fases de Engineering, Validation y Deployment.",
      },
      {
        targetId: "architecture-modernization",
        reason: "Permite elegir el stack de modernización más coherente con el entorno actual.",
      },
    ],
    resources: [
      {
        kind: "diagrama-interactivo",
        title: "Topología de Capas Tecnológicas Conectadas",
        description: "Mapa completo de relaciones entre Frontend, Backend, Datos e Infraestructura.",
        status: "Disponible",
      },
      {
        kind: "especificacion-tecnica",
        title: "Explorador Completo de Tecnología",
        description: "Acceso directo al grafo interactivo detallado en la sección de Capacidad Técnica.",
        status: "Disponible",
      },
    ],
    targetSectionAnchor: "#capacidad-tecnica",
  },
  {
    id: "zentrix-engine",
    index: "07",
    badgeCode: "07",
    name: "ZENTRIX Engine",
    shortLabel: "ZENTRIX Engine",
    tagline: "Pipeline de transformación: Discovery, Architecture, Engineering, Validation y Deployment",
    accentColor: "#0EA5E9",
    glowColor: "rgba(14, 165, 233, 0.55)",
    description:
      "El motor de ingeniería que convierte una idea o reto complejo en un sistema productivo resiliente mediante cinco etapas progresivas y verificables.",
    coreConnectionSummary:
      "Es el ciclo de propulsión del núcleo: asegura que cada iniciativa pase por análisis, arquitectura, construcción, validación y evolución sin atajos.",
    diagramKey: "engine-pipeline",
    diagramCaption:
      "Flujo continuo de 5 etapas desde el descubrimiento del problema hasta la evolución en producción.",
    pillars: [
      {
        code: "EN-01",
        title: "01 Discovery & 02 Architecture",
        summary:
          "Entendimiento profundo del problema, mapeo de dominio, diseño de topología, modelo de datos y contratos antes de programar.",
        tags: ["Discovery", "Architecture", "Blueprints"],
      },
      {
        code: "EN-03",
        title: "03 Engineering",
        summary:
          "Desarrollo modular con tipado estricto, revisiones de código, integración continua y entregas incrementales observables.",
        tags: ["Clean Code", "Modularidad", "Peer Review"],
      },
      {
        code: "EN-04",
        title: "04 Validation & 05 Deployment",
        summary:
          "Pruebas funcionales, seguridad, rendimiento y despliegue automatizado con observabilidad y ciclo de evolución continua.",
        tags: ["QA Shield", "CI/CD", "Observabilidad"],
      },
    ],
    processFlow: [
      {
        step: "01",
        label: "Discovery",
        detail: "Entendimiento del problema y criterios de éxito.",
      },
      {
        step: "02",
        label: "Architecture",
        detail: "Diseño estructural, datos y contratos.",
      },
      {
        step: "03",
        label: "Engineering",
        detail: "Construcción modular con calidad sostenida.",
      },
      {
        step: "04",
        label: "Validation",
        detail: "Pruebas, seguridad y aseguramiento integral.",
      },
      {
        step: "05",
        label: "Deployment",
        detail: "Implementación reproducible y evolución.",
      },
    ],
    capabilities: [
      "Discovery — Entendimiento del problema",
      "Architecture — Diseño de la solución",
      "Engineering — Desarrollo del software",
      "Validation — Pruebas y calidad",
      "Deployment — Implementación y evolución",
    ],
    relations: [
      {
        targetId: "methodology-references",
        reason: "Se despliega operativamente mediante la metodología de 7 fases.",
      },
      {
        targetId: "tech-ecosystem",
        reason: "Ejecuta pipelines CI/CD y despliegues sobre Docker, AWS y Azure.",
      },
      {
        targetId: "z-overview",
        reason: "Operacionaliza los principios fundacionales del Core Architecture.",
      },
    ],
    resources: [
      {
        kind: "diagrama-interactivo",
        title: "Pipeline Animado Inside the ZENTRIX Engine",
        description: "Esquema progresivo de los 5 módulos de transformación tecnológica.",
        status: "Disponible",
      },
      {
        kind: "especificacion-tecnica",
        title: "Engineering Lab Completo",
        description: "Experiencia sincronizada con scroll disponible en la sección #engineering-lab.",
        status: "Disponible",
      },
    ],
    targetSectionAnchor: "#engineering-lab",
  },
  {
    id: "methodology-references",
    index: "08",
    badgeCode: "08",
    name: "Metodología & Referencias",
    shortLabel: "Metodología",
    tagline: "Proceso disciplinado de 7 fases y demostraciones conceptuales verificables",
    accentColor: "#D4AF37",
    glowColor: "rgba(212, 175, 55, 0.48)",
    description:
      "Integramos un proceso de trabajo transparente de siete fases con demostraciones conceptuales que muestran cómo aplicamos nuestra arquitectura a problemas operativos reales.",
    coreConnectionSummary:
      "Cierra el circuito entre estrategia y entrega sostenida, asegurando previsibilidad, acompañamiento continuo y evolución ordenada.",
    diagramKey: "lifecycle-orbit",
    diagramCaption:
      "Ciclo de 7 fases desde Análisis y descubrimiento hasta Mantenimiento y evolución continua.",
    pillars: [
      {
        code: "MT-01",
        title: "Planificación y arquitectura previa",
        summary:
          "Análisis y descubrimiento, Planificación estratégica y Diseño de arquitectura para reducir incertidumbre desde el inicio.",
        tags: ["Alcance claro", "Roadmap", "Diseño previo"],
      },
      {
        code: "MT-02",
        title: "Ejecución iterativa y calidad",
        summary:
          "Desarrollo iterativo con visibilidad continua seguido de Pruebas y aseguramiento de calidad antes de cada liberación.",
        tags: ["Iteraciones", "QA integral", "Cero sorpresas"],
      },
      {
        code: "MT-03",
        title: "Puesta en marcha y evolución",
        summary:
          "Implementación controlada en producción y Mantenimiento y evolución preventiva alineados al crecimiento del negocio.",
        tags: ["Implementación", "Monitoreo", "Mejora continua"],
      },
    ],
    processFlow: [
      {
        step: "01-02",
        label: "Análisis & Planificación",
        detail: "Diagnóstico, priorización estratégica y definición de hitos.",
      },
      {
        step: "03-04",
        label: "Arquitectura & Desarrollo",
        detail: "Blueprint técnico y construcción iterativa auditable.",
      },
      {
        step: "05-06",
        label: "QA & Implementación",
        detail: "Validación exhaustiva y despliegue controlado a producción.",
      },
      {
        step: "07",
        label: "Evolución Continua",
        detail: "Observabilidad, optimización y nuevas capacidades.",
      },
    ],
    capabilities: [
      "Análisis y descubrimiento + Planificación estratégica",
      "Diseño de arquitectura + Desarrollo iterativo",
      "Pruebas y aseguramiento de calidad + Implementación",
      "Mantenimiento y evolución sostenida",
    ],
    relations: [
      {
        targetId: "zentrix-engine",
        reason: "Traduce el motor conceptual en entregables concretos por fase.",
      },
      {
        targetId: "enterprise-platforms",
        reason: "Documenta patrones de referencia como NEXUS Core Operations.",
      },
      {
        targetId: "z-overview",
        reason: "Refleja el compromiso de transparencia sin métricas ni clientes inventados.",
      },
    ],
    resources: [
      {
        kind: "diagrama-interactivo",
        title: "Órbita del Ciclo de Vida de 7 Fases",
        description: "Visualización secuencial del método de trabajo ZENTRIX.",
        status: "Disponible",
      },
      {
        kind: "caso-conceptual",
        title: "Portafolio de Demostraciones Conceptuales",
        description: "NEXUS Core Operations, VECTOR Flow Orchestrator y BRIDGE Integration Hub.",
        status: "Demostración conceptual",
      },
      {
        kind: "espacio-multimedia",
        title: "Casos Oficiales & Documentación de Clientes",
        description: "Preparado para incorporar casos reales autorizados y videos demostrativos oficiales.",
        status: "Configurable",
      },
    ],
    targetSectionAnchor: "#metodologia",
  },
];

export const TENTACLE_MAP = new Map<TentacleId, OctopusTentacle>(
  OCTOPUS_TENTACLES.map((item) => [item.id, item])
);
