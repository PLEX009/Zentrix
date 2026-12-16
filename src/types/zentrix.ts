export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly index: string;
}

export interface PhilosophyPillar {
  readonly index: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly principle: string;
}

export type ServiceIconKey =
  | "custom-software"
  | "web-apps"
  | "mobile-apps"
  | "enterprise-systems"
  | "architecture-modernization"
  | "process-automation"
  | "api-integration"
  | "tech-consulting";

export type ServiceLayoutVariant = "feature" | "wide" | "tall" | "compact" | "split";

export interface ServiceItem {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly shortTag: string;
  readonly description: string;
  readonly businessBenefit: string;
  readonly technicalFocus: readonly string[];
  readonly icon: ServiceIconKey;
  readonly variant: ServiceLayoutVariant;
}

export type TechCategoryId = "frontend" | "backend" | "databases" | "infrastructure";

export interface TechCategory {
  readonly id: TechCategoryId;
  readonly index: string;
  readonly label: string;
  readonly summary: string;
  readonly accent: string;
}

export interface TechNode {
  readonly id: string;
  readonly name: string;
  readonly category: TechCategoryId;
  readonly role: string;
  readonly x: number;
  readonly y: number;
  readonly connectsTo: readonly string[];
}

export interface EngineStage {
  readonly id: string;
  readonly index: string;
  readonly code: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly deliverables: readonly string[];
  readonly activeModules: readonly string[];
  readonly telemetryLabel: string;
  readonly signalPath: string;
}

export interface MethodologyStep {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly summary: string;
  readonly focus: string;
  readonly outputs: readonly string[];
}

export type PortfolioMockupType = "erp-console" | "logistics-mesh" | "api-gateway";

export interface PortfolioProject {
  readonly id: string;
  readonly index: string;
  readonly name: string;
  readonly classification: string;
  readonly isConceptualDemo: true;
  readonly domain: string;
  readonly description: string;
  readonly problemSolved: string;
  readonly solutionImplemented: string;
  readonly technologies: readonly string[];
  readonly verifiableOutcomes: readonly string[];
  readonly mockupType: PortfolioMockupType;
}
