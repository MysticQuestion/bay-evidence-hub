# Cycle 3 — Institutional and production readiness

Baseline commit: `4911d500c13bed92d160f1304b125973a99c333f`

Cycle commit parent: `a1c55fa`

## Findings and root causes

| Severity | Symptom                                                     | Root cause                                                             | Correction                                                                                                               | Prevention                                                     |
| -------- | ----------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| High     | Evidence section did not support public-records work        | Records links were scattered resources rather than a task model        | Added a Public Records Desk, nine-county coverage register, request templates, and ledger schema                         | Versioned directory with per-entry verification date and state |
| High     | A database was requested without a verified project or need | Platform capability had been mistaken for an architectural requirement | Accepted an ADR keeping Git canonical and prohibiting Supabase changes until a project and private workflow are approved | ADR threshold and security checklist                           |
| High     | Sitemap omitted new stable publication routes               | Metadata and route creation were maintained separately                 | Added developments, records, and research-agenda entries plus page metadata                                              | Route manifest comparison                                      |
| Medium   | A footer policy link had no runtime route                   | Markdown governance existed without a compatibility page               | Added `/moderation-policy` backed by the governing Markdown file                                                         | Internal-link validator                                        |
| Medium   | Source monitoring reported one broken authoritative source  | External source state changed independently of the application         | Recorded the result without silently rewriting the source or treating it as a release-safe link                          | Existing source-freshness workflow                             |

## Public-records scope

All nine counties appear in the directory. Four official starting points were
verified on 2026-07-29: Oakland/Alameda, Contra Costa County, Marin County, and
San Francisco. Napa, San Mateo, Santa Clara, Solano, and Sonoma remain visibly
marked pending. No guessed portal URL is published for those five gaps.

Templates cover a focused CPRA request, contracts and performance, and
encampment operations. The ledger schema tracks custodian, dates, agency number,
correspondence, fees, exemptions, productions, completeness, appeal/mediation,
related publication, release URL, and update time. It does not treat a request
as evidence before records are received and reviewed.

## Verification

- Production build: pass.
- TypeScript: pass.
- PIT data validation: 36 records matched HUD provenance; sheltered-only
  methodology warning retained.
- Historical corpus: 127/127; hash verified.
- Local downloads: all three required PDFs pass existence, size, and signature
  checks.
- Final inventory before compatibility route: 59 routes, 127 corpus records,
  31 development IDs, 27 news IDs, nine asset registers.
- Source check: two authoritative sources checked; one broken, not newly broken.
- Targeted lint: zero errors.
- Responsive records-desk checks at 390, 768, 1440, and 1920 pixels: nine rows,
  table caption, four verified and five pending entries, one H1, no page-level
  horizontal overflow.

Screenshots:

- `docs/audits/screenshots/cycle-3-mobile.png`
- `docs/audits/screenshots/cycle-3-tablet.png`
- `docs/audits/screenshots/cycle-3-laptop.png`
- `docs/audits/screenshots/cycle-3-wide.png`

## Supabase decision

No dependency, environment reference, project configuration, or owner-confirmed
project identifies a Bay Evidence Supabase instance. No Supabase change was
made. Git remains canonical; a future private workflow must satisfy the ADR's
project-identification, export, RLS, least-privilege, and rollback requirements.

## What did not improve

Five countywide portal instructions remain unverified and are labeled pending.
The local Playwright headless-shell install did not complete, so axe results
must run in CI. No Vercel project linkage exists in this clean worktree, and the
repository's own deployment document describes Cloudflare/Lovable rather than a
verified Vercel production target. Production promotion is therefore not
claimed.
