export type TentacleId =
  | "z-overview"
  | "custom-product"
  | "enterprise-platforms"
  | "architecture-modernization"
  | "automation-integration"
  | "tech-ecosystem"
  | "zentrix-engine"
  | "methodology-references";

export type OctopusDiagramKey =
  | "overview-convergence"
  | "layered-product"
  | "enterprise-rbac"
  | "modernization-bridge"
  | "event-api-mesh"
  | "stack-topology"
  | "engine-pipeline"
  | "lifecycle-orbit";

export type DetailTabId = "vision" | "diagram" | "components" | "resources";

export interface TentacleSubCard {
  readonly code: string;
  readonly title: string;
  readonly summary: string;
  readonly tags?: readonly string[];
}

export interface TentacleFlowStep {
  readonly step: string;
  readonly label: string;
  readonly detail: string;
}

export interface TentacleRelation {
  readonly targetId: TentacleId;
  readonly reason: string;
}

export interface TentacleResourceNote {
  readonly kind: "diagrama-interactivo" | "especificacion-tecnica" | "caso-conceptual" | "espacio-multimedia";
  readonly title: string;
  readonly description: string;
  readonly status: "Disponible" | "Demostración conceptual" | "Configurable";
}

export interface OctopusTentacle {
  readonly id: TentacleId;
  readonly index: string;
  readonly badgeCode: string;
  readonly isZSpecial?: boolean;
  readonly name: string;
  readonly shortLabel: string;
  readonly tagline: string;
  readonly accentColor: string;
  readonly glowColor: string;
  readonly description: string;
  readonly coreConnectionSummary: string;
  readonly diagramKey: OctopusDiagramKey;
  readonly diagramCaption: string;
  readonly pillars: readonly TentacleSubCard[];
  readonly processFlow: readonly TentacleFlowStep[];
  readonly capabilities: readonly string[];
  readonly relations: readonly TentacleRelation[];
  readonly resources: readonly TentacleResourceNote[];
  readonly targetSectionAnchor?: string;
}
