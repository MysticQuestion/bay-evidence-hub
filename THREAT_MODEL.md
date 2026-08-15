# Bay Evidence Threat Model

## Purpose

Bay Evidence is a public-interest research, data, document, and accountability platform. Its threat model differs from that of a conventional consumer app because credibility and provenance are core assets.

The system must protect:

1. the integrity of evidence records;
2. the separation between discovery, community input, editorial review, and verified publication;
3. production deployment authority;
4. privacy and safety for vulnerable people;
5. availability of public evidence and help-resource information.

## Assets

### High-value integrity assets

- canonical historical corpus;
- stable source IDs;
- source URLs and publishers;
- evidence tiers;
- methodology definitions;
- correction records;
- data-quality states;
- indicator definitions;
- county methodology cautions;
- public change ledger;
- approved community context;
- production deployment configuration.

### Sensitive or potentially sensitive assets

- reviewer identities;
- unpublished community submissions;
- optional submitter contact information;
- moderation notes;
- abuse signals;
- future private records obtained through public-records requests before publication review;
- future backend credentials and webhook secrets.

## Trust boundaries

### Trusted with review

- reviewed commits on the canonical repository;
- approved corpus records;
- primary official documents after source verification;
- human editorial state transitions.

### Untrusted by default

- automated discovery results;
- community submissions;
- external APIs;
- scraped metadata;
- public posts;
- redirects from external sources;
- AI-generated classification or synthesis;
- third-party embeds;
- user-supplied URLs and text.

## Principal adversarial scenarios

### 1. Evidence poisoning

**Scenario:** A false, altered, or irrelevant source enters the authoritative corpus through automated discovery, compromised moderation, or misleading metadata.

**Impact:** High credibility damage; downstream errors in journalism, grants, advocacy, or policy analysis.

**Controls:**

- separate intake queues;
- `PENDING_REVIEW` default;
- stable source records;
- deduplication;
- source-class assignment;
- human review;
- corroboration requirements;
- immutable history and public corrections.

### 2. Subtle record tampering

**Scenario:** A source URL, date, methodology note, or jurisdiction label is changed without proper review.

**Impact:** High evidence-integrity risk.

**Controls:**

- Git history;
- corpus validator;
- review requirements;
- future manifest/hash monitoring for canonical records;
- correction ledger.

### 3. Deployment compromise

**Scenario:** Production deploys from an unauthorized branch, preview, or compromised token.

**Impact:** High integrity and availability risk.

**Controls:**

- canonical deployment source documented;
- least-privilege deployment tokens;
- protected branch and review process;
- CI gates;
- release provenance.

### 4. Community-input abuse

**Scenario:** Spam, harassment, doxxing, malicious links, fabricated evidence, coordinated brigading, or attempts to publish personal information.

**Impact:** Moderate to high safety and moderation risk.

**Controls:**

- server-side validation when persistence is enabled;
- length limits;
- URL validation;
- rate limiting;
- honeypot and CAPTCHA-ready abuse controls;
- PII/doxxing screening;
- moderation queue;
- no direct corpus writes;
- audit trail;
- redaction and deletion workflow.

### 5. Location-based harm

**Scenario:** Public data are republished in a way that makes vulnerable individuals or private sleeping locations easier to target.

**Impact:** High personal safety risk.

**Controls:**

- privacy review for exact coordinates and addresses;
- aggregation or rounding where appropriate;
- no person-level live tracking;
- no facial recognition;
- no license-plate tracking;
- no confidential shelter locations.

### 6. Upstream API failure or manipulation

**Scenario:** A third-party API returns malformed, oversized, malicious, or misleading data; upstream errors leak through public responses.

**Impact:** Availability, integrity, or information-disclosure risk.

**Controls:**

- timeouts;
- response-size limits;
- schema validation;
- safe error messages;
- bounded pagination;
- cached last-known-good data where appropriate;
- source labeling.

### 7. Link substitution and source drift

**Scenario:** A previously valid URL redirects to unrelated or compromised content, or a government redesign moves the authoritative source.

**Impact:** Moderate integrity and user-safety risk.

**Controls:**

- scheduled link checks;
- redirect tracking;
- final-URL review;
- content fingerprinting;
- archive metadata;
- human review before canonical URL replacement.

### 8. AI overreach

**Scenario:** AI classification, summarization, or synthesis is treated as authoritative evidence or silently rewrites source interpretation.

**Impact:** High epistemic risk.

**Controls:**

- AI output is advisory;
- source citations remain primary;
- structured review queues;
- no automatic promotion to VERIFIED;
- limitations and method notes preserved;
- model-generated text visibly separated from source evidence when published.

## Risk priorities

1. Evidence and editorial pipeline integrity.
2. Deployment authority and repository governance.
3. Privacy and geolocation safety.
4. Runtime input/upstream API hardening.
5. Availability and dependency resilience.
6. Conventional confidentiality risks as private workflows are introduced.

## Review trigger

Update this threat model whenever the project adds:

- authentication;
- persistent public submissions;
- a database;
- private reviewer dashboards;
- file uploads;
- personally identifiable information;
- new third-party APIs;
- payments;
- user profiles;
- geolocation reporting;
- automated AI publication.
