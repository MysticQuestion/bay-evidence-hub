// Deterministic evidence / freshness helpers. Pure functions — no I/O, no
// framework imports. Safe on the server, in the browser, and in Node scripts.

export type FreshnessState =
  | "CURRENT"
  | "DUE_SOON"
  | "OVERDUE"
  | "SUPERSEDED"
  | "HISTORICAL"
  | "UNKNOWN_CADENCE";

export type QualityState =
  | "VERIFIED"
  | "PARTIALLY_SUBSTANTIATED"
  | "CONTESTED"
  | "INCOMPLETE"
  | "RETRACTED"
  | "PENDING_REVIEW";

export type ExpectedCadence =
  | "daily"
  | "weekly"
  | "monthly"
  | "quarterly"
  | "annual"
  | "biennial"
  | "event-driven"
  | "irregular";

/** Approximate cadence in days. `null` means "no scheduled cadence". */
export const CADENCE_DAYS: Record<ExpectedCadence, number | null> = {
  daily: 1,
  weekly: 7,
  monthly: 31,
  quarterly: 92,
  annual: 366,
  biennial: 732,
  "event-driven": null,
  irregular: null,
};

export function daysBetween(a: Date, b: Date): number {
  return Math.round((a.getTime() - b.getTime()) / (1000 * 60 * 60 * 24));
}

export interface FreshnessInput {
  publishedAt?: string; // ISO date
  expectedCadence?: ExpectedCadence;
  supersededBy?: string;
  isHistorical?: boolean;
}

/**
 * Compute freshness state deterministically. Never invents a date — if
 * publishedAt or cadence is missing, returns `UNKNOWN_CADENCE`.
 *
 * Bands relative to expected cadence:
 *   - < 1.0 × cadence  → CURRENT
 *   - < 1.25 × cadence → DUE_SOON
 *   - ≥ 1.25 × cadence → OVERDUE
 */
export function computeFreshness(
  input: FreshnessInput,
  now: Date = new Date(),
): FreshnessState {
  if (input.supersededBy) return "SUPERSEDED";
  if (input.isHistorical) return "HISTORICAL";
  if (!input.publishedAt || !input.expectedCadence) return "UNKNOWN_CADENCE";

  const cadenceDays = CADENCE_DAYS[input.expectedCadence];
  if (cadenceDays == null) return "UNKNOWN_CADENCE";

  const published = new Date(input.publishedAt);
  if (Number.isNaN(published.getTime())) return "UNKNOWN_CADENCE";

  const ageDays = daysBetween(now, published);
  if (ageDays < cadenceDays) return "CURRENT";
  if (ageDays < cadenceDays * 1.25) return "DUE_SOON";
  return "OVERDUE";
}

export function freshnessRatio(
  input: FreshnessInput,
  now: Date = new Date(),
): number | null {
  if (!input.publishedAt || !input.expectedCadence) return null;
  const cadence = CADENCE_DAYS[input.expectedCadence];
  if (cadence == null) return null;
  const age = daysBetween(now, new Date(input.publishedAt));
  return age / cadence;
}

export function isStale(input: FreshnessInput, now: Date = new Date()): boolean {
  const s = computeFreshness(input, now);
  return s === "OVERDUE" || s === "SUPERSEDED";
}

export const FRESHNESS_LABEL: Record<FreshnessState, string> = {
  CURRENT: "Current",
  DUE_SOON: "Due soon",
  OVERDUE: "Overdue",
  SUPERSEDED: "Superseded",
  HISTORICAL: "Historical",
  UNKNOWN_CADENCE: "Unknown cadence",
};

export const FRESHNESS_DESCRIPTION: Record<FreshnessState, string> = {
  CURRENT: "Within the expected publication cycle.",
  DUE_SOON: "Next expected release is approaching.",
  OVERDUE: "Expected release date has passed; no replacement verified.",
  SUPERSEDED: "A newer authoritative version exists.",
  HISTORICAL: "Retained for longitudinal analysis.",
  UNKNOWN_CADENCE: "Publication pattern irregular or undocumented.",
};

/** Non-color glyph so status is legible without color. */
export const FRESHNESS_GLYPH: Record<FreshnessState, string> = {
  CURRENT: "●",
  DUE_SOON: "◐",
  OVERDUE: "◑",
  SUPERSEDED: "↻",
  HISTORICAL: "◇",
  UNKNOWN_CADENCE: "?",
};

export const QUALITY_LABEL: Record<QualityState, string> = {
  VERIFIED: "Verified",
  PARTIALLY_SUBSTANTIATED: "Partially substantiated",
  CONTESTED: "Contested",
  INCOMPLETE: "Incomplete",
  RETRACTED: "Retracted",
  PENDING_REVIEW: "Pending review",
};

export const QUALITY_DESCRIPTION: Record<QualityState, string> = {
  VERIFIED: "Source and extraction checked; methodology adequate.",
  PARTIALLY_SUBSTANTIATED: "Some elements supported; material caveats remain.",
  CONTESTED: "Credible sources or methodologies materially conflict.",
  INCOMPLETE: "Source is partial or required fields are missing.",
  RETRACTED: "Formally withdrawn or invalidated.",
  PENDING_REVIEW: "Ingested but not cleared for authoritative display.",
};

export const QUALITY_GLYPH: Record<QualityState, string> = {
  VERIFIED: "✓",
  PARTIALLY_SUBSTANTIATED: "◐",
  CONTESTED: "≠",
  INCOMPLETE: "…",
  RETRACTED: "✕",
  PENDING_REVIEW: "?",
};
