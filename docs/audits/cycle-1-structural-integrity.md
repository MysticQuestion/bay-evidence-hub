# Cycle 1 — Structural integrity

Baseline commit: `4911d500c13bed92d160f1304b125973a99c333f`

Preview: local production-equivalent development preview at `http://127.0.0.1:8080`

## Findings and root causes

| Severity | Visible symptom                                                      | Immediate cause                                                    | Root cause                                                             | Correction                                                                                                      | Regression prevention                             |
| -------- | -------------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Blocker  | Clean install failed                                                 | Package and lockfile named different Lovable build-config versions | Dependency updates were not committed atomically                       | Regenerated the npm lockfile                                                                                    | CI should use clean install                       |
| High     | Every route opened with a large animated desk                        | The root rendered the complete interactive desk before `main`      | A front-page module had been placed in global chrome                   | Moved a compact four-item desk after `main`; retained the full archive separately                               | Structural browser check asserts `main + section` |
| High     | Planned work resembled published research and carried P1–P6 rankings | Reports page rendered the internal pipeline beside publications    | Publication state and editorial planning shared one presentation model | Moved every item to `RESEARCH_AGENDA.md` and a clearly labeled agenda route                                     | Content inventory and route manifest              |
| High     | Navigation had two competing horizontal bands                        | Seven primary and six research links were always visible           | Routes were mapped directly to global navigation                       | Reduced primary navigation to Research, Evidence, Data, Places, Money, Get Help; added utility/footer discovery | Responsive browser checks                         |
| High     | Development items lacked stable pages                                | The feed only selected items inside a global component             | Feed records had no route contract                                     | Added `/developments` and stable `/developments/:slug` pages                                                    | Route manifest and generated route graph          |
| Medium   | Mobile navigation depended on horizontal scrolling                   | Desktop navigation was reused at small widths                      | No distinct mobile information architecture                            | Added an accessible native disclosure menu with 44px rows                                                       | 390px and 768px checks                            |
| Medium   | Footer centered a 160px fundraising QR                               | QR presentation was embedded in institutional chrome               | Support had been treated as a dominant footer task                     | Preserved support as one understated text link                                                                  | Visual review                                     |

## Verification

- Corpus: 127 records; 127 unique legacy IDs; hash verified.
- Development IDs: 31 preserved; none duplicated.
- News archive IDs: 27 preserved.
- Downloads: all three required files exist, are non-zero, and have valid PDF signatures.
- Routes: baseline 55; after cycle 58. No route was removed.
- TypeScript: pass after route generation.
- Production build: pass.
- Targeted lint: zero errors; existing route-module refresh warnings remain.
- Repository-wide lint: baseline debt, 852 formatting errors in largely untouched files.
- Responsive checks: 390×844, 768×1024, 1440×1000, and 1920×1080; one H1, skip link present, six primary labels, no horizontal overflow, desk after main.

Screenshots:

- `docs/audits/screenshots/cycle-1-mobile.png`
- `docs/audits/screenshots/cycle-1-tablet.png`
- `docs/audits/screenshots/cycle-1-laptop.png`
- `docs/audits/screenshots/cycle-1-wide.png`

## Files and information moved

The six proposed investigations were not deleted. Their legacy P1–P6 labels,
scope text, and current workflow state now live in `RESEARCH_AGENDA.md`; the
public reports archive links to `/research-agenda`.

## What did not improve

The homepage remains too long and repetitive. Image metadata is incomplete for
publication-grade provenance. Automated axe coverage, the records desk,
deployed-link verification, and institutional production checks pass to later
cycles.
