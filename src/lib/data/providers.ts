// Provider Performance Registry — schema-first. This is a documented
// comparative record, NOT a scorecard or blacklist. No score published
// until methodology and source data support one.

export type ProviderCoverage = "schema-only" | "coverage-developing" | "documented";

export interface Provider {
  slug: string;
  name: string;
  kind: "psh-operator" | "shelter-operator" | "outreach" | "prevention" | "rrh" | "system-lead";
  jurisdiction: string;
  coverage: ProviderCoverage;
  notes?: string;
}

// The performance framework fields exist in the schema; values remain
// unpublished until source data supports them.
export interface ProviderPerformanceRecord {
  providerSlug: string;
  fiscalYear: number;
  costPerPersonServed?: number;
  costPerShelterNight?: number;
  costPerPlacement?: number;
  costPerRetainedPlacement12mo?: number;
  referralToPlacementDays?: number;
  negativeExitRate?: number;
  occupancyRate?: number;
  staffVacancyRate?: number;
  medianCaseload?: number;
  complaintResolutionDays?: number;
  contractComplianceState?: "compliant" | "corrective-action" | "unknown";
  dataCompleteness?: "complete" | "partial" | "unknown";
}

export const PROVIDERS: Provider[] = [];
export const PROVIDER_PERFORMANCE: ProviderPerformanceRecord[] = [];
