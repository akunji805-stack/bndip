export type PortalMode = "pmo" | "audit" | "citizen";
export type Lang = "bn" | "en";
export type ScreenId =
  | "overview"
  | "commitments"
  | "sectors"
  | "brief"
  | "scenario"
  | "actions"
  | "transparency";

export interface BiText {
  bn: string;
  en: string;
}

export interface SectorMetric {
  id: string;
  name: BiText;
  shortName: BiText;
  leadMinistry: BiText;
  score: number; // 0-100 health/performance index
  trend: "up" | "down" | "stable";
  delta: string;
  headlineMetric: {
    label: BiText;
    value: string;
    target: string;
  };
  confidence: number; // % data confidence
  sourceTag: string;
  dataConflictFlag?: BiText;
  sparkline: number[];
  subIndicators: {
    label: BiText;
    value: string;
    status: "good" | "warn" | "critical";
    source: string;
    updatedAt: string;
  }[];
}

export interface DivisionRisk {
  id: string;
  name: BiText;
  riskScore: number; // 0-100 (higher = more urgent)
  foodInflation: string;
  healthReadiness: number;
  schoolRetention: number;
  activeProjects: number;
  topAlert: BiText;
  // SVG anchor coordinates in a 360x440 Bangladesh schematic canvas
  cx: number;
  cy: number;
  path: string;
}

export interface NationalIssue {
  id: string;
  title: BiText;
  sectorIds: string[];
  category: "urgent" | "long_term";
  severity: number; // 0-100
  urgency: number; // 0-100
  deteriorationRate: BiText;
  affectedPopulation: BiText;
  confidence: number;
  summary: BiText;
}

export interface CommitmentItem {
  id: string;
  title: BiText;
  sectorId: string;
  ministry: BiText;
  budgetAllocatedCr: number;
  budgetUtilizedCr: number;
  progress: number;
  status: "on_track" | "needs_coordination" | "delayed";
  evidenceStatus: "verified" | "partial" | "pending_audit";
  sourceRef: string;
  lastUpdated: string;
  outcomeNote: BiText;
  publicVisible: boolean;
}

export interface MilestoneItem {
  id: string;
  title: BiText;
  dueDate: string;
  completed: boolean;
  delayed?: boolean;
}

export interface DecisionAction {
  id: string;
  issueId: string;
  title: BiText;
  selectedOption: BiText;
  approvedBy: string;
  approvedAt: string;
  leadMinistry: BiText;
  supportingMinistries: BiText[];
  budgetCr: number;
  deadline: string;
  progress: number;
  status: "active" | "delayed" | "completed";
  delayReason?: BiText;
  expectedOutcome: BiText;
  actualOutcome: BiText;
  publicVisible: boolean;
  isNew?: boolean;
  milestones: MilestoneItem[];
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  zone: "PMO" | "AUDIT" | "SYSTEM";
  action: BiText;
  targetId: string;
}

export interface DecisionBrief {
  issueId: string;
  generatedAt: string;
  title: BiText;
  disclaimer: BiText;
  problemStatement: BiText;
  confidenceScore: number;
  dataGaps: BiText[];
  evidenceMetrics: {
    label: BiText;
    value: string;
    sourceId: string;
    publishedDate: string;
    period: string;
    reliability: "high" | "medium";
  }[];
  rootCauses: {
    cause: BiText;
    sector: string;
    evidenceFor: BiText;
    evidenceAgainst: BiText;
    weightPct: number;
  }[];
  frameworkChecks: {
    key: string;
    label: BiText;
    status: "ready" | "attention" | "verified";
    note: BiText;
  }[];
  policyOptions: {
    id: string;
    title: BiText;
    estimatedCostCr: number;
    timeToImpactDays: number;
    projectedRelief: BiText;
    socialImpact: BiText;
    riskLevel: "low" | "medium" | "high";
    recommended?: boolean;
  }[];
  proposedNextSteps: BiText[];
}

export interface SimulationInput {
  issueId: string;
  omsExpansionPct: number; // 0-100
  fuelDutyCutPct: number; // 0-50
  importTariffCutPct: number; // 0-100
  marketMonitoringPct: number; // 0-100
}

export interface SimulationResult {
  fiscalCostCr: number;
  priceReliefPct: number;
  householdsProtectedLakhs: number;
  leadTimeDays: number;
  riskIndexAfter: number;
  baselineRiskIndex: number;
  monthlyProjection: {
    month: BiText;
    baselinePriceIndex: number;
    simulatedPriceIndex: number;
  }[];
  crossSectorImpact: {
    sector: BiText;
    deltaLabel: BiText;
    effect: "positive" | "neutral" | "fiscal_load";
  }[];
  summary: BiText;
}
