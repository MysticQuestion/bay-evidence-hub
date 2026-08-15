/**
 * Bay Evidence — Community Input Schema
 *
 * All community submissions enter a SEPARATE moderation queue. They are
 * never written directly to the authoritative corpus.
 *
 * EDITORIAL FIREWALL:
 *   PUBLIC SUBMISSION
 *   → server-side validation (Zod)
 *   → spam / rate-limit checks
 *   → PII and doxxing screening
 *   → duplicate detection
 *   → relevance triage
 *   → moderation queue (PENDING_REVIEW)
 *   → human editorial review
 *   → optional corroboration
 *   → approved as COMMUNITY_LEAD | COMMUNITY_CONTEXT | LIVED_EXPERIENCE
 *   → only then eligible for display
 *
 * A community submission NEVER automatically becomes VERIFIED evidence.
 * See COMMUNITY_INPUT_POLICY.md and EVIDENCE_PROMOTION_WORKFLOW.md.
 */

export const SUBMISSION_TYPES = [
  "suggest-source",
  "report-change",
  "add-context",
  "report-gap",
  "lived-experience",
  "county-specific",
] as const;

export type SubmissionType = (typeof SUBMISSION_TYPES)[number];

export const SUBMISSION_TYPE_LABELS: Record<SubmissionType, string> = {
  "suggest-source": "Suggest a source",
  "report-change": "Report a change",
  "add-context": "Add context",
  "report-gap": "Report a data gap",
  "lived-experience": "Lived experience note",
  "county-specific": "County-specific information",
};

export const SUBMISSION_TYPE_DESCRIPTIONS: Record<SubmissionType, string> = {
  "suggest-source":
    "A published report, dataset, audit, article, documentary, or other evidence source that Bay Evidence should evaluate.",
  "report-change":
    "A data revision, policy change, program closure, or updated number that affects an existing Bay Evidence record.",
  "add-context":
    "Background, local knowledge, historical context, or information that would help interpret an existing source or topic.",
  "report-gap":
    "Something Bay Evidence should cover but doesn't yet — a missing county, program, topic, or data question.",
  "lived-experience":
    "A first-person account or direct community knowledge that adds human dimension to this research area.",
  "county-specific":
    "Information specific to one of the nine Bay Area counties — especially sources, programs, or data that may be hard to find.",
};

export const BAY_AREA_COUNTIES = [
  "Alameda",
  "Contra Costa",
  "Marin",
  "Napa",
  "San Francisco",
  "San Mateo",
  "Santa Clara",
  "Solano",
  "Sonoma",
  "Regional (Bay Area)",
  "Not county-specific",
] as const;

export type BayAreaCounty = (typeof BAY_AREA_COUNTIES)[number];

/** Fields collected from the public submission form. */
export interface PublicSubmission {
  submissionType: SubmissionType;
  title: string;
  description: string;
  url?: string;
  county: BayAreaCounty;
  city?: string;
  relatedQuestion?: string;
  relatedSourceId?: string;
  contactEmail?: string;
  permissionToFollowUp: boolean;
  language?: string;
  /** Honeypot field — must be empty on legitimate submissions. */
  _pot?: string;
}

// ---------------------------------------------------------------------------
// Moderation record — populated by the editorial intake pipeline.
// ---------------------------------------------------------------------------

export type ModerationState =
  | "PENDING_REVIEW"
  | "IN_REVIEW"
  | "APPROVED_AS_LEAD"
  | "APPROVED_AS_CONTEXT"
  | "APPROVED_AS_LIVED_EXPERIENCE"
  | "CORROBORATED"
  | "REJECTED_SPAM"
  | "REJECTED_IRRELEVANT"
  | "REJECTED_DUPLICATE"
  | "REJECTED_POLICY"
  | "REDACTED";

export type PublicDisplayState =
  | "NOT_PUBLISHED"
  | "COMMUNITY_LEAD"
  | "COMMUNITY_CONTEXT"
  | "LIVED_EXPERIENCE_EVIDENCE"
  | "CORROBORATED"
  | "PENDING_REVIEW";

export interface ModerationRecord {
  /** Stable submission ID. Format: SUB-YYYYMMDD-XXXXX */
  submissionId: string;
  /** ISO timestamp of receipt. */
  submittedAt: string;
  /** Channel: "web-form" | "email" | "api" */
  sourceChannel: "web-form" | "email" | "api";
  /** Always "COMMUNITY_SUBMITTED" — never "VERIFIED". */
  submissionClass: "COMMUNITY_SUBMITTED";
  /** Current moderation state. */
  state: ModerationState;
  /** Spam score 0–100 (higher = more likely spam). */
  spamScore: number;
  /** Whether a possible PII risk was flagged during intake. */
  possiblePii: boolean;
  /** Whether a possible doxxing risk was flagged. */
  possibleDoxxing: boolean;
  /** Relevance assessment. */
  relevance: "RELEVANT" | "POSSIBLY_RELEVANT" | "NOT_RELEVANT" | "PENDING";
  /** Duplicate detection result. */
  duplicate: "NOT_DUPLICATE" | "POSSIBLE_DUPLICATE" | "CONFIRMED_DUPLICATE" | "PENDING";
  county: BayAreaCounty;
  relatedSourceIds: string[];
  /** Bay Evidence staff reviewer. */
  reviewer?: string;
  reviewNotes?: string;
  /** Final editorial disposition. */
  disposition?: string;
  /** ISO date if approved for public display. */
  publishedAt?: string;
  publicDisplayState: PublicDisplayState;
  /** Immutable history of state transitions. */
  revisionHistory: Array<{
    timestamp: string;
    fromState: ModerationState;
    toState: ModerationState;
    actor: string;
    note?: string;
  }>;
  /** The sanitized submission payload (PII removed if redacted). */
  payload: Omit<PublicSubmission, "_pot">;
}

// ---------------------------------------------------------------------------
// Validation helpers (field-level, not Zod — avoids a runtime dependency
// for this schema-definition file; validation is in the server function).
// ---------------------------------------------------------------------------

export const FIELD_LIMITS = {
  title: 200,
  description: 3000,
  url: 2048,
  city: 100,
  relatedQuestion: 300,
  relatedSourceId: 50,
  contactEmail: 254,
  language: 50,
} as const;

export const ALLOWED_URL_SCHEMES = ["https://", "http://"] as const;

export function isValidUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export function isValidEmail(raw: string): boolean {
  // Basic RFC-5321 surface check — not exhaustive.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw) && raw.length <= 254;
}
