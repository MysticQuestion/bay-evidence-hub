export const COMMUNITY_SUBMISSION_TYPES = [
  "SUGGEST_SOURCE",
  "REPORT_CHANGE",
  "ADD_CONTEXT",
  "REPORT_DATA_GAP",
  "LIVED_EXPERIENCE_NOTE",
  "COUNTY_SUBMISSION",
] as const;

export type CommunitySubmissionType = (typeof COMMUNITY_SUBMISSION_TYPES)[number];

export const COMMUNITY_EDITORIAL_STATES = [
  "PENDING_REVIEW",
  "NEEDS_CLARIFICATION",
  "DUPLICATE",
  "REJECTED_SAFETY",
  "REJECTED_OUT_OF_SCOPE",
  "ACCEPTED_AS_LEAD",
  "ACCEPTED_AS_CONTEXT",
  "CORROBORATION_REQUIRED",
  "ELIGIBLE_FOR_EVIDENCE_REVIEW",
  "PUBLISHED_CONTEXT",
] as const;

export type CommunityEditorialState = (typeof COMMUNITY_EDITORIAL_STATES)[number];

export interface CommunitySubmissionDraft {
  submissionType: CommunitySubmissionType;
  title: string;
  url?: string;
  description: string;
  county: string;
  cityOrJurisdiction?: string;
  relatedQuestion?: string;
  relatedRecordId?: string;
  suggestedEvidenceType?: string;
  contactEmail?: string;
  permissionToFollowUp: boolean;
  language: string;
  safetyAcknowledged: boolean;
}

export interface CommunitySubmissionRecord extends CommunitySubmissionDraft {
  submissionId: string;
  submittedAt: string;
  sourceChannel: "WEB_FORM" | "COUNTY_ROOM" | "WORKSHOP" | "PARTNER_REFERRAL" | "OFFLINE_INTAKE";
  provenanceTag: "COMMUNITY_SUBMITTED";
  editorialState: CommunityEditorialState;
  spamScore: number | null;
  possiblePii: boolean | null;
  possibleDoxxing: boolean | null;
  relevanceState: "UNASSESSED" | "PROBABLE_RELEVANCE" | "NEEDS_REVIEW" | "OUT_OF_SCOPE";
  duplicateOf: string | null;
  relatedRecordIds: string[];
  reviewer: string | null;
  reviewNotes: string | null;
  disposition: string | null;
  publishedAt: string | null;
  revisionHistory: Array<{
    at: string;
    action: string;
    actorRole: "SUBMITTER" | "SYSTEM" | "REVIEWER" | "EDITOR";
    note?: string;
  }>;
}

export const COMMUNITY_INPUT_PRINCIPLES = [
  "Community submissions never write directly into the authoritative evidence corpus.",
  "Personal experience is welcome in designated context channels and is not represented as an administrative dataset.",
  "No doxxing, harassment, threats, or publication of sensitive personal locations.",
  "Submissions may become leads, context, correction requests, or source candidates only after moderation.",
  "A human editorial review is required before any community-submitted material is publicly elevated or connected to authoritative evidence.",
  "Contact information is optional and should not be displayed publicly.",
] as const;

export const COMMUNITY_FIREWALL_STEPS = [
  "Public submission",
  "Validation",
  "Spam and rate-limit checks",
  "PII and doxxing screening",
  "Duplicate detection",
  "Relevance triage",
  "Moderation queue",
  "Human editorial review",
  "Corroboration when required",
  "Lead, context, correction, or evidence-review disposition",
] as const;

export function createCommunitySubmissionId(now = new Date()): string {
  const date = now.toISOString().slice(0, 10).replaceAll("-", "");
  const entropy = Math.random().toString(36).slice(2, 10).toUpperCase();
  return `BE-COMM-${date}-${entropy}`;
}

export function validateCommunityDraft(draft: CommunitySubmissionDraft): string[] {
  const errors: string[] = [];
  if (!COMMUNITY_SUBMISSION_TYPES.includes(draft.submissionType)) errors.push("Choose a valid submission type.");
  if (draft.title.trim().length < 4) errors.push("Add a short, descriptive title.");
  if (draft.description.trim().length < 30) errors.push("Describe the evidence, change, context, or gap in at least 30 characters.");
  if (!draft.county.trim()) errors.push("Choose a county or regional scope.");
  if (draft.url) {
    try {
      const parsed = new URL(draft.url);
      if (!['http:', 'https:'].includes(parsed.protocol)) errors.push("Use an http or https URL.");
    } catch {
      errors.push("Enter a valid URL or leave the URL field blank.");
    }
  }
  if (draft.contactEmail && !/^\S+@\S+\.\S+$/.test(draft.contactEmail)) errors.push("Enter a valid email address or leave the field blank.");
  if (!draft.safetyAcknowledged) errors.push("Acknowledge the privacy and safety rules before continuing.");
  return errors;
}
