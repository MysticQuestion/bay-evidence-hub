# Bay Evidence — Moderation Policy

**Last reviewed:** 2026-07-10  
**Scope:** Community input submissions, comment moderation, editorial decisions  

---

## Principles

Bay Evidence's moderation approach is grounded in:

1. **Evidence integrity** — the authoritative corpus must not be contaminated by
   unreviewed submissions
2. **Human dignity** — people experiencing housing instability are not data points;
   their experiences deserve respectful treatment
3. **Epistemic honesty** — advocacy and lived experience are valuable but distinct
   from peer-reviewed research; our labels must reflect those distinctions
4. **Non-retaliation** — rejected submissions are not publicly identified or shamed

---

## What moderators review

All community input submissions enter a `PENDING_REVIEW` state before any
editorial action is taken. Moderators assess:

1. **Spam check** — automated score ≥ 70 triggers silent rejection; borderline
   scores (40–69) are reviewed by a human
2. **PII assessment** — any submission flagged for possible PII is reviewed
   before any processing
3. **Doxxing assessment** — any submission containing apparent location
   information about private individuals is reviewed for safety
4. **Relevance** — is this within Bay Evidence's scope?
5. **Duplicate detection** — does this duplicate an existing record?
6. **Source quality** — if a source is suggested, does it meet minimum standards
   for entering the discovery pipeline?

---

## Moderation states

| State | Meaning |
|---|---|
| `PENDING_REVIEW` | Received; automated checks passed; awaiting human review |
| `IN_REVIEW` | A moderator is actively reviewing this submission |
| `APPROVED_AS_LEAD` | Cleared as a source lead for the discovery pipeline |
| `APPROVED_AS_CONTEXT` | Cleared to appear as context on an existing record |
| `APPROVED_AS_LIVED_EXPERIENCE` | Cleared as lived-experience testimony |
| `CORROBORATED` | Independently verified and upgraded |
| `REJECTED_SPAM` | Rejected as spam (automated or human) |
| `REJECTED_IRRELEVANT` | Rejected as outside Bay Evidence's scope |
| `REJECTED_DUPLICATE` | Rejected as a duplicate of an existing submission or record |
| `REJECTED_POLICY` | Rejected for violation of the community input policy |
| `REDACTED` | Approved but with PII redacted from the displayed version |

---

## What we will never publish

Regardless of the submission's other qualities, Bay Evidence will not publish:

- Personal identifying information (name, address, phone, email) of private individuals
- Precise locations of shelters, safe houses, or individuals experiencing homelessness
- Unsubstantiated allegations against named individuals
- Content designed to harass, target, or expose vulnerable people
- Information that could reasonably be used to locate or harm someone
- Political advocacy content without an evidence basis (advocacy research is
  labeled as such and its source's institutional position is visible)

---

## Escalation

Submissions that present safety concerns are escalated immediately to the
senior editorial staff. Examples:

- A submission appears to contain a threat against a named individual
- A submission appears to include a precise location for a domestic violence
  shelter
- A submission appears to be an attempt to identify a specific person's
  current location

Escalated submissions are not processed further until a safety review is
complete.

---

## Appeals

Submitters whose submissions were rejected may:

1. Resubmit with additional context (for relevance rejections)
2. Open a GitHub issue to request reconsideration (for source-quality rejections)

Bay Evidence will not reinstate submissions rejected for safety, spam, doxxing,
or harassment violations.

---

## Reviewer conduct

Moderators commit to:

- Reviewing submissions based on their merit relative to the policy, not
  based on whether they agree with the submitter's perspective
- Not publicly identifying or shaming rejected submitters
- Maintaining confidentiality of contact information
- Escalating safety concerns promptly
- Documenting decisions in the moderation record for audit purposes
- Recusing themselves from reviewing submissions about topics where they have
  a personal conflict

---

## Transparency

Bay Evidence will maintain public transparency about the moderation system by:

- Publishing this policy
- Publishing `COMMUNITY_INPUT_POLICY.md`
- Maintaining the moderation workflow in `EVIDENCE_PROMOTION_WORKFLOW.md`
- Making submission states visible to the submitter where feasible
- Reporting aggregate moderation statistics annually (e.g., total submissions,
  approval rates, rejection categories) without disclosing individual submissions

---

## Revision history

| Date | Change |
|---|---|
| 2026-07-10 | Initial policy created |
