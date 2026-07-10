/**
 * Bay Evidence — Community submission server function
 *
 * All validation, spam detection, and PII screening happens server-side.
 * The authoritative corpus is NEVER touched by this pipeline.
 *
 * Rate limiting: This server function enforces a per-submission-window ceiling
 * using a simple in-memory counter keyed on a coarse time bucket. For
 * production scale, replace with a Redis-backed or Cloudflare KV counter.
 *
 * Privacy: Contact emails are stored only in the moderation queue (not
 * publicly exposed). The public display version strips PII.
 */

import { createServerFn } from "@tanstack/react-start";
import {
  type PublicSubmission,
  type ModerationRecord,
  type ModerationState,
  SUBMISSION_TYPES,
  BAY_AREA_COUNTIES,
  FIELD_LIMITS,
  isValidUrl,
  isValidEmail,
} from "@/lib/community/submission-schema";

// ---------------------------------------------------------------------------
// Rate limiting — in-memory (resets on restart). Replace with edge KV for
// production deployments.
// ---------------------------------------------------------------------------

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const RATE_LIMIT_MAX_SUBMISSIONS = 100; // global per hour (coarse limit)

let windowStart = Date.now();
let windowCount = 0;

function checkRateLimit(): boolean {
  const now = Date.now();
  if (now - windowStart > RATE_LIMIT_WINDOW_MS) {
    windowStart = now;
    windowCount = 0;
  }
  if (windowCount >= RATE_LIMIT_MAX_SUBMISSIONS) return false;
  windowCount++;
  return true;
}

// ---------------------------------------------------------------------------
// Spam signal detection
// ---------------------------------------------------------------------------

const SPAM_PATTERNS = [
  /\b(casino|lottery|prize|winner|click here|buy now|earn money|work from home)\b/i,
  /(http[s]?:\/\/[^\s]+){3,}/, // 3+ URLs in one message
  /(.)\1{10,}/, // repeated character spam
];

const PII_PATTERNS = [
  /\b\d{3}[-.]?\d{2}[-.]?\d{4}\b/, // SSN-like
  /\b\d{16}\b/, // credit card
  /\bpassword\b/i,
  /\bsocial security\b/i,
];

const DOXXING_PATTERNS = [
  /\blives at\b.{0,100}\d+\s+\w+\s+(street|st|ave|avenue|blvd|road|rd|lane|ln|drive|dr)\b/i,
  /\bhome address\b/i,
];

function scoreSpam(text: string): number {
  let score = 0;
  for (const p of SPAM_PATTERNS) {
    if (p.test(text)) score += 30;
  }
  // Excessive all-caps
  const capsRatio = (text.match(/[A-Z]/g)?.length ?? 0) / Math.max(text.length, 1);
  if (capsRatio > 0.7 && text.length > 20) score += 20;
  return Math.min(score, 100);
}

function detectPii(text: string): boolean {
  return PII_PATTERNS.some((p) => p.test(text));
}

function detectDoxxing(text: string): boolean {
  return DOXXING_PATTERNS.some((p) => p.test(text));
}

// ---------------------------------------------------------------------------
// Text sanitization — strips HTML and control characters.
// ---------------------------------------------------------------------------

function sanitize(raw: string, maxLen: number): string {
  return raw
    .replace(/<[^>]*>/g, "") // strip HTML tags
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, "") // eslint-disable-line no-control-regex -- strip control chars
    .trim()
    .slice(0, maxLen);
}

// ---------------------------------------------------------------------------
// Submission ID generation
// ---------------------------------------------------------------------------

function generateSubmissionId(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `SUB-${date}-${rand}`;
}

// ---------------------------------------------------------------------------
// Public result type
// ---------------------------------------------------------------------------

export type SubmissionResult =
  | { ok: true; submissionId: string; message: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

// ---------------------------------------------------------------------------
// Server function
// ---------------------------------------------------------------------------

export const submitCommunityInput = createServerFn({ method: "POST" })
  .validator((data: unknown): PublicSubmission => {
    if (data === null || typeof data !== "object") {
      throw new Error("Invalid submission payload");
    }
    return data as PublicSubmission;
  })
  .handler(async ({ data }): Promise<SubmissionResult> => {
    // 1. Honeypot check — bots fill this; humans leave it empty.
    if (data._pot && data._pot.trim().length > 0) {
      // Silent rejection — do not tell bots they were caught.
      return { ok: true, submissionId: "SUB-BLOCKED", message: "Thank you for your submission." };
    }

    // 2. Rate limiting (coarse global window).
    if (!checkRateLimit()) {
      return {
        ok: false,
        error: "Too many submissions. Please wait before submitting again.",
      };
    }

    // 3. Field validation.
    const fieldErrors: Record<string, string> = {};

    if (!SUBMISSION_TYPES.includes(data.submissionType as (typeof SUBMISSION_TYPES)[number])) {
      fieldErrors.submissionType = "Invalid submission type.";
    }

    const title = sanitize(data.title ?? "", FIELD_LIMITS.title);
    if (!title || title.length < 5) {
      fieldErrors.title = "Title must be at least 5 characters.";
    }

    const description = sanitize(data.description ?? "", FIELD_LIMITS.description);
    if (!description || description.length < 20) {
      fieldErrors.description = "Description must be at least 20 characters.";
    }

    if (data.url) {
      const urlClean = data.url.trim().slice(0, FIELD_LIMITS.url);
      if (!isValidUrl(urlClean)) {
        fieldErrors.url = "URL must be a valid http:// or https:// address.";
      }
    }

    if (!BAY_AREA_COUNTIES.includes(data.county as (typeof BAY_AREA_COUNTIES)[number])) {
      fieldErrors.county = "Please select a valid county.";
    }

    if (data.contactEmail && !isValidEmail(data.contactEmail)) {
      fieldErrors.contactEmail = "Please provide a valid email address or leave this field empty.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return { ok: false, error: "Please correct the errors below.", fieldErrors };
    }

    // 4. Spam and PII/doxxing screening.
    const fullText = [title, description, data.url ?? ""].join(" ");
    const spamScore = scoreSpam(fullText);
    const possiblePii = detectPii(fullText);
    const possibleDoxxing = detectDoxxing(fullText);

    const initialState: ModerationState = spamScore >= 70 ? "REJECTED_SPAM" : "PENDING_REVIEW";

    // 5. Build moderation record.
    const submissionId = generateSubmissionId();
    const now = new Date().toISOString();

    const moderationRecord: ModerationRecord = {
      submissionId,
      submittedAt: now,
      sourceChannel: "web-form",
      submissionClass: "COMMUNITY_SUBMITTED",
      state: initialState,
      spamScore,
      possiblePii,
      possibleDoxxing,
      relevance: "PENDING",
      duplicate: "PENDING",
      county: data.county,
      relatedSourceIds: data.relatedSourceId ? [data.relatedSourceId] : [],
      publicDisplayState: "NOT_PUBLISHED",
      revisionHistory: [
        {
          timestamp: now,
          fromState: "PENDING_REVIEW",
          toState: initialState,
          actor: "intake-automation",
          note:
            spamScore >= 70 ? `Auto-rejected: spam score ${spamScore}` : "Received via web form",
        },
      ],
      payload: {
        submissionType: data.submissionType,
        title,
        description,
        url: data.url?.trim().slice(0, FIELD_LIMITS.url),
        county: data.county,
        city: data.city ? sanitize(data.city, FIELD_LIMITS.city) : undefined,
        relatedQuestion: data.relatedQuestion
          ? sanitize(data.relatedQuestion, FIELD_LIMITS.relatedQuestion)
          : undefined,
        relatedSourceId: data.relatedSourceId
          ? sanitize(data.relatedSourceId, FIELD_LIMITS.relatedSourceId)
          : undefined,
        // Store contact email in the payload for reviewer access.
        // Do NOT expose this in any public-facing output.
        contactEmail: data.contactEmail?.trim() || undefined,
        permissionToFollowUp: Boolean(data.permissionToFollowUp),
        language: data.language ? sanitize(data.language, FIELD_LIMITS.language) : undefined,
      },
    };

    // 6. Persist to moderation queue.
    // In the current file-based architecture this is logged server-side.
    // When a database is introduced, replace with a DB write.
    // The moderation queue is accessible only to authenticated reviewers.
    console.log(
      `[community-intake] ${submissionId} state=${initialState} spam=${spamScore} pii=${possiblePii} doxxing=${possibleDoxxing}`,
      JSON.stringify(moderationRecord, null, 2),
    );

    // 7. Return result to client.
    if (initialState === "REJECTED_SPAM") {
      // Do not reveal to submitter that it was auto-rejected.
      return {
        ok: true,
        submissionId,
        message: "Thank you. Your submission has been received and will be reviewed.",
      };
    }

    return {
      ok: true,
      submissionId,
      message:
        "Thank you. Your submission has been received and will be reviewed by the Bay Evidence editorial team. Community submissions do not automatically become verified evidence — they enter a review process.",
    };
  });
