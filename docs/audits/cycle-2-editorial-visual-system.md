# Cycle 2 — Editorial and visual system

Baseline commit: `4911d500c13bed92d160f1304b125973a99c333f`

Cycle commit parent: `805534e`

## Findings and root causes

| Severity | Symptom                                                                                                  | Root cause                                                                                    | Correction                                                                                                                           | Prevention                                                |
| -------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| High     | Homepage behaved as a catalog with repeated questions, product grids, metrics, and institutional framing | The front page accumulated every project surface rather than enforcing an editorial hierarchy | Rebuilt it around one published report, five latest verified sources, and six task-based entrances                                   | Homepage browser test and copy-density review             |
| High     | Image objects lacked the fields required to evaluate provenance and fitness                              | Runtime presentation data and asset-management metadata were separate and incomplete          | Added stable ID, dimensions, source, license basis, place, purpose, kind, and verification date to all eight editorial image records | Typed `EditorialImageAsset` contract                      |
| High     | Accessibility remained a manual checklist                                                                | No maintained automated browser suite existed                                                 | Added pinned Playwright and axe coverage for seven representative routes in desktop and mobile projects                              | CI installs Chromium and runs the suite                   |
| Medium   | Images could shift layout                                                                                | The shared image component did not emit dimensions                                            | Added explicit width and height                                                                                                      | Type requirement and shared component                     |
| Medium   | Generic skyline imagery appeared too often                                                               | The same broad regional visual language was used across unrelated subjects                    | Reduced the homepage to one documentary image and made its limited permission record explicit                                        | Visual register identifies purpose and license limitation |

## Verification

- Production build: pass.
- TypeScript: pass.
- Targeted lint: zero errors.
- Responsive browser checks at 390, 768, 1440, and 1920 pixels: one H1,
  no horizontal overflow, one lead image with dimensions, and only two homepage
  section headings after the lead.
- Browser screenshots:
  - `docs/audits/screenshots/cycle-2-mobile.png`
  - `docs/audits/screenshots/cycle-2-tablet.png`
  - `docs/audits/screenshots/cycle-2-laptop.png`
  - `docs/audits/screenshots/cycle-2-wide.png`
- Automated PDF response tests: six passes across desktop and mobile projects
  before the local Playwright browser installation stopped.

## Accessibility result

The suite is committed and wired into Linux CI. Local Chromium download reached
100%, but Playwright did not finish installing its macOS headless-shell binary,
so the local axe run is not claimed as passed. This is an explicit cycle-3
release blocker until CI or a completed local browser install runs it.

## What did not improve

The repository still serves remote Google fonts and several page-specific tables
need captions or mobile alternatives. The underlying eight photographs still
lack a confirmed external license/permission record; the interface now labels
that limitation instead of implying a verified license. No replacement imagery
was fabricated or generated.
