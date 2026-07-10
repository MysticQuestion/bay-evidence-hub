# Contributing to Bay Evidence

Bay Evidence is a public-interest evidence observatory. Contributions must preserve provenance, uncertainty, privacy, and the separation between source discovery and authoritative publication.

## Before changing code

Read:

- `DATA_GOVERNANCE.md`
- `SECURITY.md`
- `THREAT_MODEL.md`
- `EVIDENCE_PROMOTION_WORKFLOW.md`
- `COMMUNITY_INPUT_POLICY.md` when touching community contribution features
- `PRIVACY_AND_PII_POLICY.md` when touching person-level, location, or submission data

## Development setup

Use the repository Codespaces configuration when working in GitHub Codespaces, or install a compatible Node version locally.

```text
npm install --legacy-peer-deps --no-audit --no-fund
npm run dev
```

Before opening a pull request:

```text
npm run corpus:validate
npm run build
npx tsc --noEmit
```

Run `npm run lint` and fix new lint failures in files you change.

## Evidence changes

Do not:

- change stable historical IDs casually;
- replace source URLs silently;
- infer claims from titles alone;
- promote intake candidates automatically;
- treat community submissions as verified;
- remove a conflicting source because it complicates the narrative.

Evidence-related pull requests should explain:

- what changed;
- why;
- source authority;
- date and geography;
- method implications;
- whether the record supersedes or conflicts with another record.

## Design contributions

Bay Evidence uses the Civic Signal Editorial visual system.

Prefer:

- editorial hierarchy;
- tabular alignment;
- documentary stamps;
- thin rules;
- evidence-state visibility;
- strong typography;
- restrained color;
- accessible mobile layouts.

Avoid:

- glassmorphism;
- decorative gradients;
- pill-heavy SaaS UI;
- icon grids used as information architecture;
- generic testimonials;
- fake dashboard completeness;
- stock imagery that aestheticizes homelessness.

## Accessibility

New interactive controls must be keyboard usable and visibly focusable. Form inputs require labels. State must not be conveyed by color alone. Complex tables need mobile alternatives or scroll behavior that does not hide context.

## Pull request description

Include:

- purpose;
- affected routes and data files;
- evidence/privacy implications;
- screenshots for visual changes;
- commands run and results;
- known limitations;
- deployment or migration requirements.
