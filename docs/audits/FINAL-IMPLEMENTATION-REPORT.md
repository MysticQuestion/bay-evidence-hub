# Final implementation report

Baseline commit: `4911d500c13bed92d160f1304b125973a99c333f`

Branch: `codex/bay-evidence-editorial-system`

## Outcome

The site now uses six primary destinations, a distinct mobile menu, a skip link,
a compact post-content developments desk, stable development pages, a
publication-first homepage, a separated research agenda, verified local
download gates, a typed image-provenance contract, automated accessibility and
route tests, and a public-records workflow.

## Three-cycle correction

1. Structural integrity removed the global ticker, restored page-first reading
   order, separated proposed work from publications, and established machine
   inventories.
2. Editorial and visual work replaced the catalog homepage with one lead report,
   a latest list, and six task entrances; image dimensions and provenance fields
   became typed requirements.
3. Institutional readiness added the records desk, nine-county coverage
   register, request templates, ledger schema, sitemap/metadata changes, and a
   Supabase decision.

## Root causes and recurrence controls

Global chrome had absorbed page modules; publication and planning lacked
separate content states; navigation mirrored the route graph; and important
release checks were manual. The new route placement, agenda boundary,
six-destination model, manifests, download verifier, Playwright/axe suite, typed
asset model, and ADR establish enforceable seams.

## Information moved

All P1–P6 investigation scopes and legacy labels moved from the public reports
presentation to `RESEARCH_AGENDA.md` and `/research-agenda`. The support QR asset
remains in the repository, while the dominant footer presentation became a
restrained support link. No route, record, source, report, or download was
deleted.

## Preservation

- Corpus records: 127 before; 127 after.
- Development IDs: 31 before; 31 after.
- News archive IDs: 27 before; 27 after.
- Routes: 55 baseline; increased after new archive, detail, agenda, records, and
  policy routes.
- Published PDFs and the vision statement remain present.

## Download verification

The following exist, are non-zero, and begin with the PDF signature:

- `/reports/california-poverty-homelessness-literature-review-2026.pdf`
- `/reports/beyond-visibility-july-2026.pdf`
- `/downloads/bay-evidence-vision-statement.pdf`

## Developments

No current feed claim was invented or silently upgraded. Existing stable IDs and
topic states remain. The interface derives a separate editorial status and
exposes source class, limits, timestamps, and stable detail URLs. No new feed
item was added because a complete current-source review was not finished.

## Images and charts

No image was replaced without confirmed provenance and no generated image was
used. The homepage now uses one documentary image rather than repeated skyline
scenes. Eight runtime image records gained stable ID, dimensions, source,
license-basis limitation, location, purpose, kind, and verification date. No new
chart was added because the task did not establish a stronger versioned dataset
than the existing report figures.

## Accessibility and performance

Four viewport checks per cycle found no page-level horizontal overflow and
confirmed one H1 on representative pages. The new Playwright/axe suite covers
seven routes in desktop and mobile projects; CI is configured to run it. Local
axe execution remains blocked by an incomplete macOS Playwright headless-shell
install. Production build passes, but Lighthouse scores are not claimed.

## Supabase

No verified Bay Evidence project or database need was found. The accepted ADR
keeps Git canonical and prohibits adding a client or changing a connected
project without explicit project identification and workflow approval.

## Remaining blockers

- Run Playwright/axe and Lighthouse in CI or a working preview environment.
- Verify the five county portal gaps.
- Confirm external image permission records.
- Resolve the pre-existing repository-wide formatting debt.
- Investigate the one currently broken authoritative source.
- Complete the two still-running GitHub checks (`verify` and CodeQL).
- Obtain explicit approval before production promotion.

## Release artifacts

- Draft pull request:
  <https://github.com/MysticQuestion/bay-evidence-hub/pull/74>
- Verified Vercel preview:
  <https://bay-evidence-6x6rfgfcb-mysticquestions-projects.vercel.app>
- Preview verification: Vercel deployment and protected-preview smoke checks
  passed. Direct anonymous access redirects to Vercel authentication.
- Production: not promoted.
