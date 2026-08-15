export const APEX_VERSION = "0.1.0" as const;

export const APEX_EDITORIAL_STATES = [
  "unreviewed",
  "accepted",
  "rejected",
  "needs_reporting",
  "verified",
  "published",
  "superseded",
] as const;

export type ApexEditorialState = (typeof APEX_EDITORIAL_STATES)[number];

export const APEX_CLAIM_STATES = [
  "documented",
  "corroborated",
  "attributed",
  "disputed",
  "unresolved",
  "contradicted",
] as const;

export type ApexClaimState = (typeof APEX_CLAIM_STATES)[number];

export const APEX_ENTITY_TYPES = [
  "person",
  "government_agency",
  "government_body",
  "nonprofit",
  "company",
  "llc",
  "program",
  "property",
  "court",
  "campaign",
  "union",
  "foundation",
  "other",
] as const;

export type ApexEntityType = (typeof APEX_ENTITY_TYPES)[number];

export const APEX_SOURCE_CLASSES = [
  "primary_government",
  "primary_court",
  "primary_corporate",
  "primary_nonprofit",
  "primary_financial",
  "audit_oversight",
  "academic_research",
  "investigative_journalism",
  "local_journalism",
  "advocacy",
  "press_release",
  "testimony",
  "community_submission",
  "social_media",
  "unknown",
] as const;

export type ApexSourceClass = (typeof APEX_SOURCE_CLASSES)[number];

export const APEX_RELATIONSHIP_TYPES = [
  "employed_by",
  "contracted_with",
  "funded_by",
  "owns",
  "manages",
  "supervises",
  "donated_to",
  "litigated_against",
  "investigated_by",
  "located_at",
  "member_of",
  "operates",
  "administers",
  "subcontracts_with",
  "other",
] as const;

export type ApexRelationshipType = (typeof APEX_RELATIONSHIP_TYPES)[number];

export const APEX_SIGNAL_TYPES = [
  "change",
  "contradiction",
  "money",
  "entity_resolution",
  "investigation_match",
  "records_update",
  "source_gap",
  "other",
] as const;

export type ApexSignalType = (typeof APEX_SIGNAL_TYPES)[number];

export const APEX_PROCESSING_TASKS = [
  "classify",
  "summarize",
  "extract_entities",
  "resolve_entity",
  "extract_money",
  "extract_timeline",
  "detect_change",
  "detect_contradiction",
  "match_investigation",
  "embed",
  "synthesize",
] as const;

export type ApexProcessingTask = (typeof APEX_PROCESSING_TASKS)[number];

export interface ApexProvenance {
  canonicalUrl?: string;
  sourceOrganization: string;
  sourceClass: ApexSourceClass;
  retrievedAt: string;
  publishedAt?: string;
  contentChecksum: string;
  title?: string;
  author?: string;
  parserVersion?: string;
  rightsNote?: string;
}

export interface ApexModelTrace {
  provider: string;
  model: string;
  task: ApexProcessingTask;
  promptVersion: string;
  createdAt: string;
  inputTokens?: number;
  outputTokens?: number;
  estimatedCostUsd?: number;
}

export interface ApexAnnotation<TPayload = Record<string, unknown>> {
  id: string;
  intakeItemId: string;
  task: ApexProcessingTask;
  payload: TPayload;
  confidence: number;
  editorialState: ApexEditorialState;
  modelTrace: ApexModelTrace;
  humanNote?: string;
}

export interface ApexEntityCandidate {
  id: string;
  intakeItemId: string;
  mention: string;
  entityType: ApexEntityType;
  canonicalNameHint?: string;
  confidence: number;
  editorialState: ApexEditorialState;
  resolvedEntityId?: string;
  sourceOffset?: {
    start?: number;
    end?: number;
    page?: number;
  };
}

export interface ApexRelationshipCandidate {
  id: string;
  subjectEntityId?: string;
  subjectLabel: string;
  relationship: ApexRelationshipType;
  objectEntityId?: string;
  objectLabel: string;
  intakeItemId: string;
  confidence: number;
  editorialState: ApexEditorialState;
  startDate?: string;
  endDate?: string;
  ambiguityNote?: string;
}

export interface ApexClaimCandidate {
  id: string;
  intakeItemId: string;
  claimText: string;
  subjectEntityId?: string;
  recommendedState: ApexClaimState;
  confidence: number;
  editorialState: ApexEditorialState;
  supportingIntakeItemIds: string[];
  contradictingIntakeItemIds: string[];
  comparabilityNote?: string;
}

export interface ApexMoneyObservation {
  amount: number;
  currency: string;
  moneyType:
    | "appropriation"
    | "grant"
    | "contract"
    | "amendment"
    | "invoice"
    | "payment"
    | "settlement"
    | "compensation"
    | "revenue"
    | "property_transaction"
    | "campaign_contribution"
    | "other";
  payerEntityId?: string;
  payeeEntityId?: string;
  effectiveDate?: string;
  intakeItemId: string;
  confidence: number;
  editorialState: ApexEditorialState;
}

export interface ApexSignal {
  id: string;
  signalType: ApexSignalType;
  headline: string;
  summary: string;
  intakeItemIds: string[];
  entityIds: string[];
  investigationIds: string[];
  confidence: number;
  impactScore: number;
  noveltyScore: number;
  urgencyScore: number;
  editorialState: ApexEditorialState;
  createdAt: string;
}

export interface ApexLeadScoreInput {
  publicMoneyScore?: number;
  publicSafetyScore?: number;
  seriousHarmScore?: number;
  repeatedFailureScore?: number;
  noveltyScore?: number;
  contradictionScore?: number;
  sourceStrengthScore?: number;
  activeInvestigationScore?: number;
  timeSensitivityScore?: number;
  primaryRecordsAvailableScore?: number;
}

const clamp01 = (value: number | undefined) =>
  Math.max(0, Math.min(1, value ?? 0));

/**
 * Produces an editorial lead-priority score, never a truth or guilt score.
 * The weighting is intentionally explicit so it can be audited and changed.
 */
export function calculateApexLeadScore(input: ApexLeadScoreInput): number {
  const weighted =
    clamp01(input.publicMoneyScore) * 0.1 +
    clamp01(input.publicSafetyScore) * 0.1 +
    clamp01(input.seriousHarmScore) * 0.14 +
    clamp01(input.repeatedFailureScore) * 0.1 +
    clamp01(input.noveltyScore) * 0.08 +
    clamp01(input.contradictionScore) * 0.12 +
    clamp01(input.sourceStrengthScore) * 0.14 +
    clamp01(input.activeInvestigationScore) * 0.08 +
    clamp01(input.timeSensitivityScore) * 0.07 +
    clamp01(input.primaryRecordsAvailableScore) * 0.07;

  return Math.round(weighted * 100);
}

export function isPublicEditorialState(state: ApexEditorialState): boolean {
  return state === "published";
}

/**
 * Hard publication guardrail for machine-produced annotations.
 * Callers must promote the annotation through human editorial workflow first.
 */
export function assertApexPubliclyPublishable(annotation: ApexAnnotation): void {
  if (!isPublicEditorialState(annotation.editorialState)) {
    throw new Error(
      `APEX annotation ${annotation.id} is ${annotation.editorialState}; only human-approved published annotations may enter public output.`,
    );
  }
}
