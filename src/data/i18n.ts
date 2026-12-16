import type { Locale } from "@/src/context/LanguageContext";
import {
  BRAND,
  ENGINE_STAGES,
  METHODOLOGY_STEPS,
  NAV_ITEMS,
  PHILOSOPHY_PILLARS,
  PORTFOLIO_PROJECTS,
  SERVICES,
  TECH_CATEGORIES,
  TECH_NODES,
} from "@/src/data/zentrix";
import { OCTOPUS_CORE_META, OCTOPUS_TENTACLES } from "@/src/data/octopus";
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
import type { OctopusTentacle, TentacleId } from "@/src/types/octopus";

const EN_NAV_ITEMS: readonly NavItem[] = [
  { id: "filosofia", label: "Philosophy", index: "01" },
  { id: "servicios", label: "Services", index: "02" },
  { id: "capacidad-tecnica", label: "Technology", index: "03" },
  { id: "engineering-lab", label: "ZENTRIX Engine", index: "04" },
  { id: "metodologia", label: "Methodology", index: "05" },
  { id: "portafolio", label: "Portfolio", index: "06" },
  { id: "contactanos", label: "Contact Us", index: "07" },
];

const EN_PHILOSOPHY_PILLARS: readonly PhilosophyPillar[] = [
  {
    index: "01",
    title: "Architectural Judgment",
    subtitle: "Foundations before the first line of code",
    description:
      "Every technical decision —from data modeling to domain boundaries— serves measurable business goals. We design systems built to absorb operational growth without crippling technical debt.",
    principle: "STRUCTURAL CLARITY",
  },
  {
    index: "02",
    title: "Precision Engineering",
    subtitle: "Clean, auditable, maintainable code",
    description:
      "We enforce strict typing, modularity, security by design, and automated verification. The software we deliver is engineered for critical production environments and long-term team readability.",
    principle: "TECHNICAL RIGOR",
  },
  {
    index: "03",
    title: "Strategic Business Vision",
    subtitle: "Technology aligned to operations",
    description:
      "We never isolate engineering from commercial reality. We translate complex processes, operational rules, and real bottlenecks into fluid platforms that build sustainable competitive advantage.",
    principle: "OPERATIONAL IMPACT",
  },
];

const EN_SERVICES: readonly ServiceItem[] = [
  {
    id: "software-a-medida",
    index: "01",
    title: "Custom Software Development",
    shortTag: "CORE ENGINEERING",
    description:
      "We design and build proprietary systems aligned precisely with your organization's operational rules, critical workflows, and strategic goals.",
    businessBenefit:
      "Removes the friction of generic tools and turns your differentiating processes into a proprietary technology asset.",
    technicalFocus: ["Clean architecture", "Domain modeling", "Modular scalability"],
    icon: "custom-software",
    variant: "feature",
  },
  {
    id: "aplicaciones-web",
    index: "02",
    title: "Web Application Development",
    shortTag: "WEB PLATFORMS",
    description:
      "High-performance web applications, optimized SSR/SPA architectures, and fast interfaces engineered for intensive operations and seamless UX.",
    businessBenefit:
      "Accelerates user adoption, reduces operational latency, and ensures secure access across environments.",
    technicalFocus: ["Core Web Vitals", "WCAG accessibility", "Reactive interfaces"],
    icon: "web-apps",
    variant: "tall",
  },
  {
    id: "aplicaciones-moviles",
    index: "03",
    title: "Mobile Application Development",
    shortTag: "MOBILE SYSTEMS",
    description:
      "Robust, fluid mobile experiences connected to your backend ecosystem, ready for field operations, reliable synchronization, and strong security.",
    businessBenefit:
      "Extends your company's operational reach directly to the devices of customers, teams, and decision-makers.",
    technicalFocus: ["Fluid UX", "Secure sync", "Decoupled architecture"],
    icon: "mobile-apps",
    variant: "compact",
  },
  {
    id: "sistemas-empresariales",
    index: "04",
    title: "Enterprise Systems & Admin Platforms",
    shortTag: "ENTERPRISE CORE",
    description:
      "Administrative consoles, custom ERPs, multi-role portals, and control dashboards unifying critical data, granular permissions, and complete traceability.",
    businessBenefit:
      "Centralizes operational visibility, reduces manual errors, and provides real-time auditable control.",
    technicalFocus: ["RBAC control", "Audit & traceability", "Structured reporting"],
    icon: "enterprise-systems",
    variant: "wide",
  },
  {
    id: "arquitectura-modernizacion",
    index: "05",
    title: "Software Architecture & Modernization",
    shortTag: "MODERNIZATION",
    description:
      "We evolve legacy systems into modular, resilient, maintainable architectures through progressive migrations without disrupting business continuity.",
    businessBenefit:
      "Lowers operational risk and maintenance cost while enabling faster, safer releases.",
    technicalFocus: ["Gradual decoupling", "Guided refactoring", "Operational resilience"],
    icon: "architecture-modernization",
    variant: "split",
  },
  {
    id: "automatizacion-procesos",
    index: "06",
    title: "Process Automation",
    shortTag: "ORCHESTRATION",
    description:
      "We orchestrate repetitive workflows, business validations, data pipelines, and scheduled tasks through reliable, observable engines.",
    businessBenefit:
      "Frees engineering and operations teams from manual bottlenecks and human inconsistencies.",
    technicalFocus: ["Queues & workers", "Auditable rules", "Flow observability"],
    icon: "process-automation",
    variant: "compact",
  },
  {
    id: "integracion-apis",
    index: "07",
    title: "API & Service Integration",
    shortTag: "INTEROPERABILITY",
    description:
      "We connect ERPs, payment gateways, CRMs, external services, and internal microservices with clear contracts, retry strategies, and perimeter security.",
    businessBenefit:
      "Breaks data silos and establishes consistent information flow across every key business tool.",
    technicalFocus: ["REST / GraphQL contracts", "Resilient webhooks", "Strong auth"],
    icon: "api-integration",
    variant: "compact",
  },
  {
    id: "consultoria-tecnologica",
    index: "08",
    title: "Technology Consulting",
    shortTag: "ADVISORY",
    description:
      "Strategic guidance on architecture assessment, stack selection, code audits, technical roadmaps, and engineering governance.",
    businessBenefit:
      "Supports technology investment decisions with senior criteria and prevents costly early mistakes.",
    technicalFocus: ["Architecture audit", "Evolution roadmap", "Stack selection"],
    icon: "tech-consulting",
    variant: "wide",
  },
];

const EN_TECH_CATEGORIES: readonly TechCategory[] = [
  {
    id: "frontend",
    index: "01",
    label: "Frontend",
    summary:
      "High-responsiveness interfaces, component-driven architecture, and optimized rendering.",
    accent: "#318CE7",
  },
  {
    id: "backend",
    index: "02",
    label: "Backend",
    summary:
      "Solid domain logic, secure APIs, concurrent services, and distributed processing.",
    accent: "#1769AA",
  },
  {
    id: "databases",
    index: "03",
    label: "Databases",
    summary:
      "Relational and document modeling focused on integrity, query efficiency, and high availability.",
    accent: "#C6A45C",
  },
  {
    id: "infrastructure",
    index: "04",
    label: "Infrastructure",
    summary:
      "Containers, automated delivery, cloud architecture, and reproducible pipelines.",
    accent: "#60A5FA",
  },
];

const EN_TECH_ROLE_MAP: Record<string, string> = {
  react: "Reactive interfaces and modular design systems for complex web applications.",
  nextjs: "Hybrid SSR/SSG rendering, technical SEO optimization, and high-performance routing.",
  angular: "Structured enterprise platforms with strict typing and scalable architecture.",
  vue: "Progressive experiences, agile dashboards, and incremental integration in existing systems.",
  nodejs: "I/O-intensive services, real-time APIs, and low-latency BFF layers.",
  python: "Analytical services, advanced automation, data processing, and clean APIs.",
  java: "Robust transactional cores and mission-critical enterprise ecosystems.",
  php: "Evolutionary maintenance, web platform modernization, and business services.",
  laravel: "Structured development of administrative platforms, APIs, and agile web ecosystems.",
  postgresql: "Advanced transactional integrity, analytical queries, and relational extensibility.",
  mysql: "Proven relational persistence for web platforms and high-traffic systems.",
  mongodb: "Flexible document storage for dynamic schemas and distributed catalogs.",
  sqlserver: "Native integration with corporate ecosystems, reporting, and data governance.",
  docker: "Reproducible packaging and strict parity across dev, staging, and production.",
  aws: "Elastic infrastructure, secure networking, managed storage, and high availability.",
  azure: "Corporate cloud deployment, identity integration, and enterprise services.",
  cicd: "Continuous integration and delivery with automated checks, tests, and safe releases.",
};

const EN_TECH_NODES: readonly TechNode[] = TECH_NODES.map((node) => ({
  ...node,
  role: EN_TECH_ROLE_MAP[node.id] ?? node.role,
}));

const EN_ENGINE_STAGES: readonly EngineStage[] = [
  {
    ...ENGINE_STAGES[0],
    subtitle: "Understanding the problem",
    description:
      "We break down business needs, map existing workflows, identify real constraints, and define clear technical and operational success criteria.",
    deliverables: [
      "Domain and stakeholder map",
      "Functional & non-functional requirements",
      "Risk and dependency assessment",
    ],
    telemetryLabel: "REQUIREMENT INGESTION & DOMAIN ANALYSIS",
  },
  {
    ...ENGINE_STAGES[1],
    subtitle: "Designing the solution",
    description:
      "We craft service topology, data schemas, integration contracts, security strategy, and scalability foundations before writing production code.",
    deliverables: [
      "Architecture & data-flow blueprints",
      "Schema & API contract design",
      "Security & observability guidelines",
    ],
    telemetryLabel: "MODULAR TOPOLOGY & INTERFACE CONTRACTS",
  },
  {
    ...ENGINE_STAGES[2],
    subtitle: "Building the software",
    description:
      "We build each module with strict typing, clean code, rigorous technical reviews, and transparent iterations where the product takes shape cleanly.",
    deliverables: [
      "Modular, decoupled codebase",
      "Peer reviews & quality gates",
      "Demonstrable incremental releases",
    ],
    telemetryLabel: "MODULAR COMPILATION & CONTINUOUS INTEGRATION",
  },
  {
    ...ENGINE_STAGES[3],
    subtitle: "Testing & quality assurance",
    description:
      "We verify functional behavior, performance under load, security posture, accessibility, and edge-case resilience before shipping.",
    deliverables: [
      "Unit & integration test suites",
      "Performance & security validation",
      "Multi-device experience verification",
    ],
    telemetryLabel: "AUTOMATED VERIFICATION & HARDENING",
  },
  {
    ...ENGINE_STAGES[4],
    subtitle: "Deployment & evolution",
    description:
      "We deploy on reproducible infrastructure with active monitoring, clear technical documentation, and an orderly continuous improvement cycle.",
    deliverables: [
      "Reproducible CI/CD pipelines",
      "Monitoring, logs & traceability",
      "Evolution & technical support plan",
    ],
    telemetryLabel: "RESILIENT PRODUCTION & CONTINUOUS EVOLUTION",
  },
];

const EN_METHODOLOGY_STEPS: readonly MethodologyStep[] = [
  {
    id: "analisis-descubrimiento",
    index: "01",
    title: "Analysis & Discovery",
    summary:
      "Deep immersion into your business model, internal processes, key users, and existing systems to define the challenge with surgical clarity.",
    focus: "Technical & business diagnosis",
    outputs: ["Scope specification", "Process map", "Risk matrix"],
  },
  {
    id: "planificacion-estrategica",
    index: "02",
    title: "Strategic Planning",
    summary:
      "We prioritize highest-impact operational capabilities, structure verifiable milestones, and align timelines, resources, and acceptance criteria.",
    focus: "Roadmap & governance",
    outputs: ["Phased roadmap", "Prioritized backlog", "Delivery criteria"],
  },
  {
    id: "diseno-arquitectura",
    index: "03",
    title: "Architecture Design",
    summary:
      "We define the technical structure, persistence model, external integrations, interface design system, and security controls.",
    focus: "Technical & UX blueprint",
    outputs: ["Reference architecture", "Data model", "Interface system"],
  },
  {
    id: "desarrollo-iterativo",
    index: "04",
    title: "Iterative Development",
    summary:
      "We build in short cycles with continuous visibility, clean code standards, peer reviews, and frequent working demonstrations.",
    focus: "Controlled incremental build",
    outputs: ["Working increments", "Reviewed code", "Technical docs"],
  },
  {
    id: "pruebas-calidad",
    index: "05",
    title: "Testing & Quality Assurance",
    summary:
      "We validate logical integrity, load behavior, responsive compatibility, accessibility, and security prior to every release.",
    focus: "Zero production surprises",
    outputs: ["Test suite", "Security checklist", "Validation report"],
  },
  {
    id: "implementacion",
    index: "06",
    title: "Deployment",
    summary:
      "We execute controlled rollouts through automated pipelines, safe data migrations, and hands-on go-live accompaniment.",
    focus: "Safe transition to production",
    outputs: ["Production environment", "CI/CD pipeline", "Handover & training"],
  },
  {
    id: "mantenimiento-evolucion",
    index: "07",
    title: "Maintenance & Evolution",
    summary:
      "We ensure long-term stability through observability, continuous optimization, security updates, and new capabilities aligned to growth.",
    focus: "Sustained continuity & growth",
    outputs: ["Preventive monitoring", "Continuous optimization", "Functional evolution"],
  },
];

const EN_PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    ...PORTFOLIO_PROJECTS[0],
    classification: "Conceptual demonstration",
    domain: "Enterprise Platform & Multi-Site Management",
    description:
      "Architectural reference of a modular administrative platform built to centralize inventory, financial approvals, and real-time operational traceability.",
    problemSolved:
      "Distributed operations relying on fragmented spreadsheets, untracked manual approvals, and reports that take days to consolidate.",
    solutionImplemented:
      "Role-based modular architecture (RBAC), auditable approval workflow engine, normalized relational database, and reactive executive dashboard with structured exports.",
    verifiableOutcomes: [
      "Complete event traceability per user and role via an immutable audit trail.",
      "Architecture built for real-time data consolidation without manual intermediate steps.",
      "Modular boundaries enabling new business units without rewriting the core.",
    ],
  },
  {
    ...PORTFOLIO_PROJECTS[1],
    classification: "Conceptual demonstration",
    domain: "Automation & Distributed Logistics",
    description:
      "Web and mobile system prototype designed to coordinate dispatch orders, route states, operational alerts, and automated warehouse notifications.",
    problemSolved:
      "Lack of visibility across dispatch, transport, and customer support, causing undetected delays and recurring administrative rework.",
    solutionImplemented:
      "Event-driven state engine, sync APIs resilient to intermittent connectivity, and an operations console with automated incident prioritization.",
    verifiableOutcomes: [
      "Deterministic state model preventing invalid transitions on critical orders.",
      "Automated early-warning pipeline for SLA deviations.",
      "Consistent synchronization between central console and mobile field operations.",
    ],
  },
  {
    ...PORTFOLIO_PROJECTS[2],
    classification: "Conceptual demonstration",
    domain: "API Integration & Modernization",
    description:
      "Reference interoperability layer connecting internal legacy systems with modern billing, CRM, and analytics services.",
    problemSolved:
      "Critical legacy corporate systems that cannot be replaced overnight yet block digital innovation due to lack of standardized, secure connectivity.",
    solutionImplemented:
      "Integration gateway featuring versioned contracts, idempotent retry queues, federated authentication, and centralized latency/error observability.",
    verifiableOutcomes: [
      "Progressive legacy decoupling without halting daily business operations.",
      "Documented, validated API contracts reducing integration defects across teams.",
      "Idempotency and controlled retry mechanisms preventing duplicate transactions.",
    ],
  },
];

const EN_OCTOPUS_TENTACLES: readonly OctopusTentacle[] = [
  {
    ...OCTOPUS_TENTACLES[0],
    shortLabel: "ZENTRIX Overview",
    tagline: "Identity, purpose, business model & Core Architecture principles",
    description:
      "The Z is the entry point into ZENTRIX's organizational and engineering DNA — uniting purpose, technical philosophy, and architectural standards under 'Engineering Beyond Limits.'",
    coreConnectionSummary:
      "Defines the strategic purpose, design principles, and quality standards governing all seven operational dimensions.",
    diagramCaption:
      "Convergence of strategic purpose, technical philosophy, and architectural principles into the ZENTRIX Core.",
    pillars: [
      {
        code: "ID-01",
        title: "Corporate Identity & Purpose",
        summary:
          "ZENTRIX is a software engineering firm building technology that solves real business challenges, optimizes critical operations, and enables digital evolution.",
        tags: ["Engineering Beyond Limits", "Technical Authority", "Results-Driven"],
      },
      {
        code: "ID-02",
        title: "Vision, Mission & Values",
        summary:
          "Mission: transform complex challenges into scalable, maintainable digital platforms. Vision: be the engineering partner backing critical technology decisions. Values: precision, clarity, rigor, and reliability.",
        tags: ["Structural Clarity", "Engineering Rigor", "Reliability"],
      },
      {
        code: "ID-03",
        title: "Value Proposition & Model",
        summary:
          "We do not deliver isolated code or generic templates. We partner through architectural advisory, custom engineering, progressive modernization, and ongoing evolution.",
        tags: ["Proprietary Software", "Strategic Advisory", "Continuous Evolution"],
      },
      {
        code: "ID-04",
        title: "Core Architecture Principles",
        summary:
          "Guided by 'We don't write code for the sake of writing code. We design solutions that endure.' Every system is built with modularity, strict typing, security by design, and full traceability.",
        tags: ["Clean Code", "Modularity", "Security by Design"],
      },
    ],
    processFlow: [
      { step: "01", label: "Purpose", detail: "Understand the real business challenge before prescribing technology." },
      { step: "02", label: "Principles", detail: "Enforce architectural standards for scalability and maintainability." },
      { step: "03", label: "Ecosystem", detail: "Orchestrate all 7 technical dimensions around one coherent core." },
      { step: "04", label: "Impact", detail: "Deliver durable digital assets that strengthen competitive advantage." },
    ],
    capabilities: [
      "Strategic identity & technical governance",
      "Alignment between business goals and architecture",
      "Clean code, security, and WCAG accessibility standards",
      "Unified view of the ZENTRIX ecosystem",
    ],
    relations: [
      { targetId: "architecture-modernization", reason: "Translates corporate principles into concrete architectural decisions." },
      { targetId: "zentrix-engine", reason: "Sets the rigor standard governing every stage of the ZENTRIX Engine." },
      { targetId: "methodology-references", reason: "Governs the delivery workflow and transparency across engagements." },
    ],
    resources: [
      { kind: "diagrama-interactivo", title: "ZENTRIX Ecosystem Convergence Map", description: "Live blueprint showing how the Z connects all seven operational dimensions.", status: "Disponible" },
      { kind: "especificacion-tecnica", title: "ZENTRIX Engineering Manifesto", description: "Guiding principles: architectural judgment, precision, and operational impact.", status: "Disponible" },
      { kind: "espacio-multimedia", title: "Official Corporate Reel & Milestones", description: "Reserved slot for official company video and verified organizational history.", status: "Configurable" },
    ],
  },
  {
    ...OCTOPUS_TENTACLES[1],
    name: "Custom Software & Digital Products",
    shortLabel: "Custom & Web/App",
    tagline: "Custom software, high-performance web apps, and connected mobile solutions",
    description:
      "Constructive engineering dimension dedicated to proprietary software, fast web platforms, and connected mobile apps shaped around your exact operational rules.",
    coreConnectionSummary:
      "Materializes the architectural core into tangible, fluid digital products across desktop, web, and mobile.",
    diagramCaption:
      "Decoupled multi-layer architecture: Web/Mobile experience connected to domain logic and persistence.",
    pillars: [
      { code: "SW-01", title: "Custom Software Engineering", summary: "Proprietary platforms engineered to capture differentiating processes without off-the-shelf limitations.", tags: ["Domain Modeling", "Modular", "Proprietary Asset"] },
      { code: "SW-02", title: "Enterprise Web Applications", summary: "SSR/SPA platforms optimized for intensive operations, WCAG accessibility, speed, and technical SEO.", tags: ["High Performance", "Reactive UI", "WCAG"] },
      { code: "SW-03", title: "Connected Mobile Applications", summary: "Fluid mobile experiences with secure backend synchronization for field operations and customers.", tags: ["Fluid UX", "Reliable Sync", "Mobile Security"] },
    ],
    processFlow: [
      { step: "01", label: "Domain Modeling", detail: "Exact definition of entities, business rules, and user flows." },
      { step: "02", label: "Interface Design", detail: "Coherent, accessible component systems adapted to every screen." },
      { step: "03", label: "Full-Stack Build", detail: "Modular implementation with strict typing and verifiable APIs." },
      { step: "04", label: "Optimization", detail: "Performance profiling, perimeter security, and smooth UX." },
    ],
    capabilities: [
      "Custom software development",
      "Web application development",
      "Mobile application development",
      "Reusable component-driven architecture",
    ],
    relations: [
      { targetId: "enterprise-platforms", reason: "Shares modular foundations for multi-role administrative portals." },
      { targetId: "tech-ecosystem", reason: "Built upon ZENTRIX's Frontend, Backend, and Database stack." },
      { targetId: "zentrix-engine", reason: "Follows the full engine cycle from discovery to deployment." },
    ],
    resources: [
      { kind: "diagrama-interactivo", title: "Multi-Layer Product Architecture", description: "Clean separation across UI, application layer, domain, and data.", status: "Disponible" },
      { kind: "caso-conceptual", title: "VECTOR Flow Orchestrator (Web + Mobile)", description: "Conceptual reference of synchronized console and field operations.", status: "Demostración conceptual" },
    ],
  },
  {
    ...OCTOPUS_TENTACLES[2],
    name: "Enterprise Platforms",
    shortLabel: "Enterprise ERP",
    tagline: "Administrative systems, RBAC governance, audit trails & operational visibility",
    description:
      "We build administrative consoles, multi-site management platforms, and custom ERPs unifying critical data, granular permissions, and complete traceability.",
    coreConnectionSummary:
      "Connects corporate data and business rules with real-time auditable governance dashboards.",
    diagramCaption:
      "Operational governance: RBAC identity, deterministic approval flows, and immutable audit logging.",
    pillars: [
      { code: "EP-01", title: "Custom ERPs & Admin Consoles", summary: "Unifies inventory, approvals, operations, and executive reporting into one single source of truth.", tags: ["Single Source", "Multi-Site", "Modular"] },
      { code: "EP-02", title: "Access Control & Traceability (RBAC)", summary: "Granular role permissions backed by structured auditing on every critical action.", tags: ["Strict RBAC", "Audit Log", "Governance"] },
      { code: "EP-03", title: "Structured Executive Visibility", summary: "Clear dashboards eliminating manual spreadsheet consolidations and human error.", tags: ["Reporting", "Control", "Decisions"] },
    ],
    processFlow: [
      { step: "01", label: "Identity & Roles", detail: "Secure authentication and granular permission matrix." },
      { step: "02", label: "Approval Flows", detail: "Deterministic rules validating every state transition." },
      { step: "03", label: "Immutable Audit", detail: "Complete event logging with actor and timestamp." },
      { step: "04", label: "Consolidation", detail: "Reliable executive views and structured exports." },
    ],
    capabilities: [
      "Enterprise systems & administrative platforms",
      "Role, permission, and access policy governance",
      "Auditability and traceability for critical workflows",
      "Operational reporting & control dashboards",
    ],
    relations: [
      { targetId: "automation-integration", reason: "Automates approvals and connects the core ERP with external services." },
      { targetId: "architecture-modernization", reason: "Evolves older internal platforms into clean architectures." },
      { targetId: "custom-product", reason: "Shares high-responsiveness web interface engineering." },
    ],
    resources: [
      { kind: "diagrama-interactivo", title: "RBAC Governance & Audit Model", description: "Visual flow of access control, validations, and event logging.", status: "Disponible" },
      { kind: "caso-conceptual", title: "NEXUS Core Operations", description: "Conceptual reference of a multi-site auditable enterprise platform.", status: "Demostración conceptual" },
    ],
  },
  {
    ...OCTOPUS_TENTACLES[3],
    name: "Architecture & Modernization",
    shortLabel: "Architecture",
    tagline: "Structural design, legacy system evolution & technology consulting",
    description:
      "We guide high-stakes technical decisions: designing clean architectures from scratch, auditing codebases, and modernizing legacy systems without halting operations.",
    coreConnectionSummary:
      "Acts as the structural spine of the Core, ensuring growth never compromises stability, security, or agility.",
    diagramCaption:
      "Progressive migration from rigid monoliths to decoupled modules with uninterrupted continuity.",
    pillars: [
      { code: "AR-01", title: "Scalable Software Architecture", summary: "Domain boundaries, separation of concerns, resilience patterns, and data strategy.", tags: ["SOLID", "Clean Architecture", "Resilience"] },
      { code: "AR-02", title: "Progressive Legacy Modernization", summary: "Gradual decoupling and controlled refactoring lowering risk without disruptive rewrites.", tags: ["Gradual Migration", "Zero Downtime", "Tech Debt"] },
      { code: "AR-03", title: "Strategic Technology Consulting", summary: "Architecture audits, stack selection, engineering governance, and evolutionary roadmaps.", tags: ["Audits", "Roadmap", "Stack Criteria"] },
    ],
    processFlow: [
      { step: "01", label: "Structural Audit", detail: "Mapping bottlenecks, coupling, and security exposure." },
      { step: "02", label: "Target Blueprint", detail: "Modular architecture design and transition contracts." },
      { step: "03", label: "Decoupling", detail: "Gradual capability extraction behind stable interfaces." },
      { step: "04", label: "Governance", detail: "Coding standards, health metrics, and team enablement." },
    ],
    capabilities: [
      "Software architecture & modernization",
      "Technology consulting & code audits",
      "Controlled technical debt reduction",
      "Security and scalability engineering",
    ],
    relations: [
      { targetId: "z-overview", reason: "Turns ZENTRIX's durability philosophy into architectural action." },
      { targetId: "automation-integration", reason: "Uses versioned gateways to isolate legacy systems safely." },
      { targetId: "tech-ecosystem", reason: "Selects the optimal stack for each workload and constraint." },
    ],
    resources: [
      { kind: "diagrama-interactivo", title: "Legacy → Modular Core Transition", description: "Visual blueprint of controlled coexistence during modernization.", status: "Disponible" },
      { kind: "caso-conceptual", title: "BRIDGE Integration Hub", description: "Conceptual reference for isolating and connecting a legacy core.", status: "Demostración conceptual" },
    ],
  },
  {
    ...OCTOPUS_TENTACLES[4],
    name: "Automation & Integration",
    shortLabel: "APIs & Flows",
    tagline: "Process orchestration, API integration & resilient connectivity",
    description:
      "We connect heterogeneous ecosystems and automate critical workflows via versioned APIs, asynchronous queues, reliable webhooks, and idempotency.",
    coreConnectionSummary:
      "Serves as the nervous system of the octopus, keeping data consistent, secure, and observable across platforms.",
    diagramCaption:
      "Interoperability layer with versioned contracts, retry queues, and end-to-end observability.",
    pillars: [
      { code: "AI-01", title: "Process Automation", summary: "Eliminating repetitive manual work through rules engines, background workers, and traceable alerts.", tags: ["Orchestration", "Queues & Workers", "Auditable Rules"] },
      { code: "AI-02", title: "API & Service Integration", summary: "Secure interoperability across ERPs, CRMs, gateways, and microservices using clean REST/GraphQL contracts.", tags: ["REST / GraphQL", "Webhooks", "Versioned APIs"] },
      { code: "AI-03", title: "Resilience & Idempotency", summary: "Exponential retry policies, idempotency keys, and latency monitoring preventing lost or duplicate transactions.", tags: ["Idempotency", "Retry Policy", "Observability"] },
    ],
    processFlow: [
      { step: "01", label: "Contract", detail: "Strict schema, authentication, and versioning specification." },
      { step: "02", label: "Validation", detail: "Perimeter integrity and idempotency verification." },
      { step: "03", label: "Orchestration", detail: "Asynchronous routing, event handling, and retry logic." },
      { step: "04", label: "Observability", detail: "Structured logs, proactive alerts, and end-to-end tracing." },
    ],
    capabilities: [
      "Operational process automation",
      "Internal & external API and service integration",
      "Event-driven architecture & resilient webhooks",
      "Perimeter auth and idempotency guarantees",
    ],
    relations: [
      { targetId: "enterprise-platforms", reason: "Connects ERPs and consoles, breaking information silos." },
      { targetId: "architecture-modernization", reason: "Enables safe adapter layers over legacy infrastructure." },
      { targetId: "tech-ecosystem", reason: "Runs on Node.js, Python, Java, databases, and cloud CI/CD." },
    ],
    resources: [
      { kind: "diagrama-interactivo", title: "Resilient Gateway & Event Flow", description: "Animated blueprint of contracts, retry queues, and synchronization.", status: "Disponible" },
      { kind: "caso-conceptual", title: "BRIDGE Hub & VECTOR Orchestrator", description: "Conceptual references for API integration and real-time events.", status: "Demostración conceptual" },
    ],
  },
  {
    ...OCTOPUS_TENTACLES[5],
    name: "Technology Ecosystem",
    shortLabel: "Tech Stack",
    tagline: "Frontend, Backend, Databases & Infrastructure chosen by architectural fit",
    description:
      "Cross-layer mastery across four complementary technology domains, combined strictly by each system's real engineering requirements.",
    coreConnectionSummary:
      "Provides the execution, persistence, and cloud foundations powering every ZENTRIX product and platform.",
    diagramCaption:
      "Real four-layer matrix: Frontend, Backend, Databases, and Cloud/CI-CD Infrastructure.",
    pillars: [
      { code: "TX-01", title: "Frontend", summary: "React, Next.js, Angular, and Vue for responsive interfaces, modular systems, and optimized rendering.", tags: ["React", "Next.js", "Angular", "Vue"] },
      { code: "TX-02", title: "Backend", summary: "Node.js, Python, Java, PHP, and Laravel for secure APIs, transactional cores, and clean domain logic.", tags: ["Node.js", "Python", "Java", "PHP", "Laravel"] },
      { code: "TX-03", title: "Databases", summary: "PostgreSQL, MySQL, MongoDB, and SQL Server chosen for relational integrity or document flexibility.", tags: ["PostgreSQL", "MySQL", "MongoDB", "SQL Server"] },
      { code: "TX-04", title: "Infrastructure", summary: "Docker, AWS, Azure, and CI/CD pipelines for reproducible environments and safe delivery.", tags: ["Docker", "AWS", "Azure", "CI/CD"] },
    ],
    processFlow: [
      { step: "01", label: "Frontend", detail: "React, Next.js, Angular, Vue — experience & speed." },
      { step: "02", label: "Backend", detail: "Node.js, Python, Java, PHP, Laravel — domain & APIs." },
      { step: "03", label: "Persistence", detail: "PostgreSQL, MySQL, MongoDB, SQL Server — integrity." },
      { step: "04", label: "Cloud & CI/CD", detail: "Docker, AWS, Azure, CI/CD — reproducible delivery." },
    ],
    capabilities: [
      "Stack selection grounded in workload, team, and lifecycle",
      "Environment parity with Docker containers",
      "Hybrid relational and document data architectures",
      "Automated testing and releases via CI/CD",
    ],
    relations: [
      { targetId: "custom-product", reason: "Powers custom software, web apps, and mobile solutions." },
      { targetId: "zentrix-engine", reason: "Integrates with Engineering, Validation, and Deployment stages." },
      { targetId: "architecture-modernization", reason: "Enables selecting the ideal modernization stack." },
    ],
    resources: [
      { kind: "diagrama-interactivo", title: "Connected Tech Layer Topology", description: "Full relationship map across Frontend, Backend, Data, and Cloud.", status: "Disponible" },
      { kind: "especificacion-tecnica", title: "Full Technology Graph Explorer", description: "Interactive node explorer in the Technology section.", status: "Disponible" },
    ],
  },
  {
    ...OCTOPUS_TENTACLES[6],
    name: "ZENTRIX Engine",
    shortLabel: "ZENTRIX Engine",
    tagline: "Transformation pipeline: Discovery, Architecture, Engineering, Validation & Deployment",
    description:
      "The engineering engine that turns a complex business challenge into a resilient production platform across five progressive, verifiable stages.",
    coreConnectionSummary:
      "Drives core execution: ensures every initiative moves through discovery, design, build, validation, and evolution without shortcuts.",
    diagramCaption:
      "Continuous 5-stage pipeline from problem discovery through resilient production evolution.",
    pillars: [
      { code: "EN-01", title: "01 Discovery & 02 Architecture", summary: "Deep problem discovery, domain mapping, topology design, data schemas, and contracts before coding.", tags: ["Discovery", "Architecture", "Blueprints"] },
      { code: "EN-03", title: "03 Engineering", summary: "Modular builds with strict typing, peer reviews, continuous integration, and demonstrable increments.", tags: ["Clean Code", "Modularity", "Peer Review"] },
      { code: "EN-04", title: "04 Validation & 05 Deployment", summary: "Functional testing, security, performance hardening, and automated CI/CD rollout with monitoring.", tags: ["QA Shield", "CI/CD", "Observability"] },
    ],
    processFlow: [
      { step: "01", label: "Discovery", detail: "Understanding the problem & success criteria." },
      { step: "02", label: "Architecture", detail: "Structural design, schemas & contracts." },
      { step: "03", label: "Engineering", detail: "Modular construction with sustained quality." },
      { step: "04", label: "Validation", detail: "Testing, security & comprehensive QA." },
      { step: "05", label: "Deployment", detail: "Reproducible rollout & continuous evolution." },
    ],
    capabilities: [
      "Discovery — Understanding the problem",
      "Architecture — Designing the solution",
      "Engineering — Building the software",
      "Validation — Testing & quality assurance",
      "Deployment — Rollout & evolution",
    ],
    relations: [
      { targetId: "methodology-references", reason: "Operationalized through the 7-phase delivery methodology." },
      { targetId: "tech-ecosystem", reason: "Executes CI/CD pipelines across Docker, AWS, and Azure." },
      { targetId: "z-overview", reason: "Applies the foundational principles of ZENTRIX Core Architecture." },
    ],
    resources: [
      { kind: "diagrama-interactivo", title: "Inside the ZENTRIX Engine Pipeline", description: "Progressive 5-module transformation schematic.", status: "Disponible" },
      { kind: "especificacion-tecnica", title: "Full Engineering Lab", description: "Scroll-synchronized interactive lab in #engineering-lab.", status: "Disponible" },
    ],
  },
  {
    ...OCTOPUS_TENTACLES[7],
    name: "Methodology & References",
    shortLabel: "Methodology",
    tagline: "Disciplined 7-phase workflow & verifiable conceptual demonstrations",
    description:
      "Combines a transparent seven-phase delivery workflow with conceptual reference demonstrations illustrating how ZENTRIX solves real operational challenges.",
    coreConnectionSummary:
      "Closes the loop between strategy and sustained production evolution with predictable milestones.",
    diagramCaption:
      "7-phase lifecycle from Analysis & Discovery through Maintenance & Continuous Evolution.",
    pillars: [
      { code: "MT-01", title: "Upfront Planning & Architecture", summary: "Analysis & Discovery, Strategic Planning, and Architecture Design to eliminate early uncertainty.", tags: ["Clear Scope", "Roadmap", "Prior Design"] },
      { code: "MT-02", title: "Iterative Execution & QA", summary: "Iterative development with full visibility followed by thorough testing and quality assurance.", tags: ["Iterations", "Full QA", "Zero Surprises"] },
      { code: "MT-03", title: "Rollout & Evolution", summary: "Controlled production deployment paired with proactive maintenance and continuous evolution.", tags: ["Deployment", "Monitoring", "Growth"] },
    ],
    processFlow: [
      { step: "01-02", label: "Analysis & Planning", detail: "Diagnosis, strategic prioritization, and clear milestones." },
      { step: "03-04", label: "Architecture & Build", detail: "Technical blueprint and auditable iterative engineering." },
      { step: "05-06", label: "QA & Deployment", detail: "Thorough validation and controlled production launch." },
      { step: "07", label: "Evolution", detail: "Observability, optimization, and new capabilities." },
    ],
    capabilities: [
      "Analysis & discovery + Strategic planning",
      "Architecture design + Iterative development",
      "Testing & QA + Controlled deployment",
      "Sustained maintenance & evolution",
    ],
    relations: [
      { targetId: "zentrix-engine", reason: "Translates the conceptual engine into concrete phase deliverables." },
      { targetId: "enterprise-platforms", reason: "Documents reference patterns like NEXUS Core Operations." },
      { targetId: "z-overview", reason: "Upholds transparency with zero fabricated clients or metrics." },
    ],
    resources: [
      { kind: "diagrama-interactivo", title: "7-Phase Lifecycle Orbit", description: "Sequential view of the ZENTRIX engineering workflow.", status: "Disponible" },
      { kind: "caso-conceptual", title: "Conceptual Reference Portfolio", description: "NEXUS Core Operations, VECTOR Flow Orchestrator, and BRIDGE Hub.", status: "Demostración conceptual" },
      { kind: "espacio-multimedia", title: "Official Client Cases & Demos", description: "Ready for verified client showcases and official video demos.", status: "Configurable" },
    ],
  },
];

export function getSiteData(locale: Locale) {
  if (locale === "en") {
    return {
      brand: {
        name: BRAND.name,
        tagline: BRAND.tagline,
        heroTitle: "We build the software that powers the future of your business.",
        heroSubtitle:
          "We transform complex challenges into intelligent, scalable digital solutions engineered to deliver measurable results.",
        philosophyTitle:
          "We don't write code for the sake of writing code. We design solutions that endure.",
      },
      navItems: EN_NAV_ITEMS,
      philosophyPillars: EN_PHILOSOPHY_PILLARS,
      services: EN_SERVICES,
      techCategories: EN_TECH_CATEGORIES,
      techNodes: EN_TECH_NODES,
      engineStages: EN_ENGINE_STAGES,
      methodologySteps: EN_METHODOLOGY_STEPS,
      portfolioProjects: EN_PORTFOLIO_PROJECTS,
    };
  }

  return {
    brand: BRAND,
    navItems: NAV_ITEMS,
    philosophyPillars: PHILOSOPHY_PILLARS,
    services: SERVICES,
    techCategories: TECH_CATEGORIES,
    techNodes: TECH_NODES,
    engineStages: ENGINE_STAGES,
    methodologySteps: METHODOLOGY_STEPS,
    portfolioProjects: PORTFOLIO_PROJECTS,
  };
}

export function getOctopusData(locale: Locale) {
  if (locale === "en") {
    const map = new Map<TentacleId, OctopusTentacle>(
      EN_OCTOPUS_TENTACLES.map((item) => [item.id, item])
    );
    return {
      meta: {
        title: OCTOPUS_CORE_META.title,
        concept: OCTOPUS_CORE_META.concept,
        subtitle:
          "One shared architectural core radiating eight interconnected dimensions: the Z as the organizational gateway and seven integrated engineering capabilities.",
        corePrinciples: [
          "Architectural cohesion: no dimension operates as an isolated silo.",
          "Continuous evolution: every module scales without fracturing the core.",
          "Traceability & interoperability: clear contracts across business, software, and infrastructure.",
        ],
      },
      tentacles: EN_OCTOPUS_TENTACLES,
      map,
    };
  }

  const map = new Map<TentacleId, OctopusTentacle>(
    OCTOPUS_TENTACLES.map((item) => [item.id, item])
  );
  return {
    meta: OCTOPUS_CORE_META,
    tentacles: OCTOPUS_TENTACLES,
    map,
  };
}
