# Bay Evidence — Contributing Guide

Bay Evidence is a public-interest evidence observatory for housing instability,
homelessness, displacement, and public systems in the nine-county San Francisco
Bay Area.

The governing principle: **Bay Evidence reduces the distance between a question
and a defensible answer.**

---

## Before you contribute

Read these documents first:

- `DATA_GOVERNANCE.md` — evidence quality standards, freshness protocol, source hierarchy
- `DESIGN_CONSTITUTION.md` — visual and interaction design principles
- `EVIDENCE_PROMOTION_WORKFLOW.md` — how evidence enters the authoritative corpus
- `THREAT_MODEL.md` — what security threats the project guards against
- `SECURITY.md` — how to report vulnerabilities

---

## Types of contributions

### Evidence contributions (highest standards)

Any change to:

- `data/corpus/bahec-source-ledger.md` — the canonical 127-record historical corpus
- `src/lib/sources.ts` — the typed evidence library
- `data/source-registry.json` — authoritative source governance metadata
- `src/lib/data/pit-counts.ts`, `spending.ts`, `sweeps.ts`, etc.

**These require:**
1. A source with a stable URL, publication date, and institutional affiliation
2. An annotation explaining what the source establishes and what it cannot
3. Evidence tier assignment (A–E) per `DATA_GOVERNANCE.md §4`
4. Freshness and quality state fields
5. If the corpus changes: regenerate the integrity manifest with
   `npm run corpus:manifest` and include it in the same PR
6. All CI gates must pass

**Never:**
- Promote a candidate to VERIFIED automatically
- Assign a higher evidence tier than the source methodology supports
- Delete or overwrite historical records (mark superseded instead)
- Infer a relationship between people, organizations, or programs from name
  similarity alone

### Corrections

See `EVIDENCE_PROMOTION_WORKFLOW.md §5` for the correction workflow.

Corrections must:
- Identify the specific record(s) affected
- Provide the corrected value with source
- Explain what was wrong and why
- Add a correction entry (do not silently overwrite)

### Application code contributions

1. Fork the repository and create a feature branch
2. Run `npm install --legacy-peer-deps`
3. Make your change
4. Run `npm run corpus:validate` if you touched any data files
5. Run `npm run build` to verify the build succeeds
6. Run `npx tsc --noEmit` to verify TypeScript
7. Run `npm run lint` to check lint
8. Open a pull request against `main`

### Community input (public)

If you want to suggest a source, report a change, or add context without
making a code change, use the public community input form at `/contribute`.

Community submissions enter a moderated review process and never directly
modify the authoritative corpus.

---

## Development setup

### GitHub Codespaces (recommended)

Open the repository in GitHub Codespaces. The `.devcontainer/devcontainer.json`
configuration will install Node 24, install dependencies, and forward port 3000.

### Local setup

Requirements: Node 24+, npm 10+

```bash
git clone https://github.com/MysticQuestion/bay-evidence-hub.git
cd bay-evidence-hub
npm install --legacy-peer-deps
npm run dev
```

The development server will start at `http://localhost:3000`.

### Environment variables

Bay Evidence does not require any environment variables to run in development.
The OAK 311 server function fetches from the public SeeClickFix API directly.

If you need to test with a different API endpoint, use a `.env.local` file
(which is git-ignored).

---

## CI quality gates

All pull requests run the following checks automatically:

| Check | Command | What it verifies |
|---|---|---|
| Corpus completeness | `npm run corpus:validate` | All 127 records present, unique IDs, integrity manifest hash |
| Production build | `npm run build` | No TypeScript errors at compile time, all routes generate |
| TypeScript | `npx tsc --noEmit` | Type safety across the codebase |
| Data integrity | `node scripts/validate-pit-counts.mjs` | PIT count arithmetic and record integrity |
| Evidence schema | `node scripts/validate-evidence-schema.mjs` | Freshness/quality field coverage |
| CodeQL | `.github/workflows/codeql.yml` | Security vulnerability scan |

PRs will not be merged if any gate fails.

---

## Architecture overview

See `ARCHITECTURE.md` for a full description of the file structure, data flow,
and the distinction between source-of-truth files, derived files, and
review-required files.

---

## Code style

- TypeScript strict mode
- ESLint with the project's eslint.config.js
- Prettier with the project's .prettierrc
- Tailwind CSS v4 using the semantic tokens in `src/styles.css`
- Never use `text-white`, `bg-black`, or arbitrary `bg-[#…]` — use semantic tokens
- See `DESIGN_CONSTITUTION.md` for the full visual system

---

## Governance

Bay Evidence follows these non-negotiable editorial rules:

- No doxxing
- No harassment or targeting of individuals
- No precise sensitive location publication without a public-interest and safety review
- Personal stories belong in designated community evidence channels, not in the
  administrative dataset
- Advocacy research is not discarded, but its institutional position is visible
- Public criticism of agencies or providers must be evidence-linked
- Correction requests are auditable
- Rejected submissions are not publicly identified or shamed

---

## Getting help

Open a GitHub Discussion for questions about the codebase or data.

For security issues, see `SECURITY.md`.

For evidence questions, open a GitHub Issue with the `evidence` label.
