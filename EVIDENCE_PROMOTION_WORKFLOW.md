# Bay Evidence — Evidence Promotion Workflow

**Last reviewed:** 2026-07-10  
**Status:** OPERATIONAL  

This document describes the authorized workflow for moving content from
discovery through the editorial pipeline to the authoritative corpus.

---

## Governing rules

1. A community submission NEVER automatically becomes VERIFIED evidence.
2. Promotion requires human editorial review at every stage.
3. Historical records are never deleted — they are marked SUPERSEDED.
4. Methodology changes must be documented before they affect public displays.
5. When evidence is incomplete, show the incompleteness.
6. When sources conflict, show the conflict.

---

## Stage 0 — Discovery

Sources enter the pipeline through:

- **Automated daily discovery** (`scripts/discover-research.mjs`) → `data/candidates/review-queue.json`
- **Community input form** (`/contribute`) → moderation queue (server log / future: DB)
- **Direct editorial identification** (maintainer research, reader tips via email)
- **Source freshness monitor** (`scripts/check-source-freshness.mjs`)

Candidates in `data/candidates/review-queue.json` have status `PENDING_REVIEW`.
They are never displayed as verified content.

---

## Stage 1 — Triage

A human reviewer assesses:

- **Relevance:** Is this within Bay Evidence's scope (Bay Area housing instability,
  homelessness, displacement, public systems)?
- **Institutional position:** Who produced this? What is their stake?
- **Methodology:** Can the claimed evidence class be substantiated?
- **Tier:** Which evidence tier (A–E) is appropriate per `DATA_GOVERNANCE.md §4`?
- **Jurisdiction:** Which county/region does this cover?
- **Freshness:** When was it published? What is the update cadence?
- **Duplicates:** Does this supersede an existing record?

Candidates that fail triage are marked `REJECTED_IRRELEVANT` or
`REJECTED_DUPLICATE`. They are not deleted — the rejection is logged.

---

## Stage 2 — Source verification

Before promoting a candidate:

1. **Confirm the source URL is stable and reaches the claimed document.**
2. **Confirm publisher identity** (this is not a clone, mirror, or misattributed copy).
3. **Record the access date** (`retrievedAt` field).
4. **Confirm the methodology** supports the evidence tier assigned.
5. **Read the limitations section** — every tier-A–B source has one.
6. **Check for corroborating or conflicting records** already in the corpus.

Do not assign tier A to a source without reading the methodology section.

---

## Stage 3 — Record authoring

Create or update the typed record in `src/lib/sources.ts` or
`data/corpus/bahec-source-ledger.md`:

### For the typed library (`src/lib/sources.ts`)

Required fields:
- `id` — stable, unique, kebab-case
- `title` — exact title as published
- `publisher` — official publisher name
- `position` — institutional position (see `InstitutionalPosition` type)
- `year` — publication year
- `medium` — evidence medium (see `Medium` type)
- `tier` — evidence tier A–E
- `jurisdictions` — one or more from the `County` type
- `topics` — one or more from the `Topic` type
- `url` — canonical source URL
- `access` — access status
- `linkStatus` — link verification status
- `annotation` — what the source establishes and its limitations

Governance fields (required for new records after 2026-07-10):
- `publishedAt` — ISO date
- `retrievedAt` — ISO date of last retrieval
- `lastReviewedAt` — ISO date of editorial review
- `expectedCadence` — publication cadence
- `freshness` — freshness state
- `quality` — evidence quality state

### For the canonical corpus (`data/corpus/bahec-source-ledger.md`)

Follow the exact format of existing records. The corpus validator will fail if
the format doesn't match. Do not change the format.

After any change to the corpus:
1. Run `npm run corpus:validate` to confirm all 127 records are present
2. Run `npm run corpus:manifest` to regenerate the integrity manifest
3. Commit both `bahec-source-ledger.md` and `integrity-manifest.json`
   in the same PR with a note explaining the change

---

## Stage 4 — Review

All changes to evidence files require at least one reviewer other than the
author (when the team has sufficient members).

The reviewer checks:
- Source URL is live (or marked with correct audit status)
- Evidence tier is defensible
- Annotation is accurate and includes limitations
- No pre-existing record is silently overwritten
- If corpus: integrity manifest was regenerated

---

## Stage 5 — Corrections

When a published record is found to be incorrect:

1. **Do not silently delete or overwrite the record.**
2. Add a correction entry to `src/routes/corrections.tsx` (or the corrections
   data file) documenting:
   - What was wrong
   - What the correct value is
   - Source for the correction
   - Date of correction
3. Update the original record to reflect the correction, with a `correctedAt`
   note or by marking the quality state as `SUPERSEDED`/`RETRACTED`.
4. Notify any downstream uses (charts, comparisons, county rooms) that may
   display the stale value.

---

## Stage 6 — Community submissions

Community submissions flow through a separate pipeline that is firewalled from
the authoritative corpus:

```
PUBLIC SUBMISSION (/contribute)
  → server-side validation (Zod)
  → spam/rate-limit checks
  → PII and doxxing screening
  → spam auto-rejection if score ≥ 70
  → PENDING_REVIEW state
  → human editorial review
  → classified as one of:
      APPROVED_AS_LEAD           → enters Stage 0 discovery queue
      APPROVED_AS_CONTEXT        → added as context note to existing record
      APPROVED_AS_LIVED_EXPERIENCE → stored as lived-experience testimony
      CORROBORATED               → upgraded with corroborating source
      REJECTED_*                 → logged, not displayed, not deleted
```

A community submission may eventually lead to a corpus record, but only after
completing Stages 0–5 independently. The submission itself is never the
authoritative source.

---

## Freshness and supersession

When a new version of a recurring source is published:

1. Check whether the new version supersedes the previous record.
2. If yes: update `freshness` to `SUPERSEDED` on the old record.
3. Create a new record for the new version.
4. Do not delete the old record — it is needed for longitudinal analysis.
5. Link the records via `supersededBy` field if supported.

---

## What the public sees

The UI must display:
- `VERIFIED_HISTORICAL_CORPUS` — from the 127-record audited ledger
- `COMMUNITY_LEAD` — a submission cleared for public visibility as a lead
- `COMMUNITY_CONTEXT` — context note cleared for display
- `LIVED_EXPERIENCE_EVIDENCE` — testimony cleared for display
- `PENDING_REVIEW` — received but not yet reviewed (no content visible)
- `NOT_PUBLISHED` — never displayed publicly

The UI must never display a community submission as `VERIFIED` evidence.
