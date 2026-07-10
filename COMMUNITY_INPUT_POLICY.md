# Bay Evidence — Community Input Policy

**Last reviewed:** 2026-07-10  
**Status:** OPERATIONAL  
**Public page:** `/contribute`  

---

## Purpose

Bay Evidence welcomes community knowledge that improves the quality, coverage,
and integrity of the evidence record. This policy governs how community
submissions are received, reviewed, and (rarely) published.

---

## What we accept

Bay Evidence accepts the following submission types:

| Type | Description |
|---|---|
| **Suggest a source** | A published report, dataset, audit, article, or documentary that Bay Evidence should evaluate |
| **Report a change** | A data revision, policy change, program closure, or updated number affecting an existing record |
| **Add context** | Background, local knowledge, or information that helps interpret an existing source |
| **Report a data gap** | Something Bay Evidence should cover but doesn't yet |
| **Lived experience note** | A first-person account that adds human dimension to the research |
| **County-specific information** | Sources, programs, or data specific to one of the nine Bay Area counties |

---

## What we do not accept

- Personal identifying information about private individuals
- Allegations against individuals without published, sourced evidence
- Precise locations of people, especially those experiencing homelessness
- Information that could endanger someone's physical safety
- Commercial promotions or advertising
- Content that constitutes harassment or targeting
- Requests to publish doxxing information under any circumstances

---

## How submissions are handled

All submissions enter the following pipeline:

1. **Server-side validation** — field lengths, URL format, required fields
2. **Spam and rate-limit checks** — automated spam scoring; high-score submissions are silently rejected
3. **PII screening** — submissions flagged for possible PII are held for human review before any action
4. **Doxxing screening** — submissions that appear to contain location information about individuals are flagged
5. **Moderation queue** — valid submissions enter `PENDING_REVIEW` state
6. **Human editorial review** — a Bay Evidence staff member or trained reviewer assesses the submission
7. **Disposition** — the submission is classified and may lead to:
   - A source entering the discovery pipeline (Stage 0 of `EVIDENCE_PROMOTION_WORKFLOW.md`)
   - A context note added to an existing record
   - A lived-experience testimony (clearly labeled)
   - Rejection with a reason (not publicly disclosed)

---

## What submissions become

Community submissions may result in the following public states:

| State | Description |
|---|---|
| `COMMUNITY LEAD` | A source or data point the editorial team will investigate |
| `COMMUNITY CONTEXT` | Local knowledge added as context to an existing record |
| `LIVED EXPERIENCE EVIDENCE` | First-person testimony, distinguished from administrative data |
| `CORROBORATED` | A community-sourced item that has been independently verified |
| `PENDING REVIEW` | Received, not yet reviewed — no content is displayed publicly |
| `NOT PUBLISHED` | Rejected or not eligible for public display |

A community submission **never automatically becomes VERIFIED evidence.** See
`EVIDENCE_PROMOTION_WORKFLOW.md` for how evidence advances through the pipeline.

---

## Anonymity

You may submit anonymously. An email address is optional and used only for
editorial follow-up (never published or shared). You are never required to
create an account.

---

## Response time

Bay Evidence is a small team. We cannot guarantee a response time for community
submissions. Submissions that suggest a high-priority gap or a live source
update will be prioritized.

---

## Appeals

If you believe your submission was incorrectly rejected, you may:

1. Resubmit with additional context explaining why the submission is relevant
2. Open a GitHub issue (for public, non-sensitive matters)

Bay Evidence will not re-open submissions that were rejected for spam, doxxing,
or harassment violations.

---

## Transparency

Bay Evidence aims to maintain public transparency about the community input
system by:

- Displaying the submission states and their meanings at `/contribute`
- Publishing this policy publicly
- Maintaining the moderation workflow in `EVIDENCE_PROMOTION_WORKFLOW.md`
- Not publicly identifying or shaming rejected submitters

---

## What we do with your data

See `PRIVACY_AND_PII_POLICY.md` for the full privacy policy.

In summary:
- Contact emails are stored securely and used only for editorial follow-up
- Submission content is stored in the moderation queue
- PII-flagged submissions are held and not processed until a human reviews them
- Doxxing-flagged submissions are held and not acted upon until safety is confirmed
- Rejected submissions are logged for audit purposes but not displayed

---

## Governing principles

Community testimony is not the same as an administrative dataset. Lived
experience evidence is valuable and legitimate — it belongs in a clearly labeled
channel that distinguishes it from official counts and peer-reviewed research.

Bay Evidence does not discard advocacy research, but its institutional position
is visible. A submission from a housing advocacy organization is treated
differently from a peer-reviewed study or an official government audit — not
because advocacy is invalid, but because readers deserve to know the source's
institutional position.
