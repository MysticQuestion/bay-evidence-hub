# Bay Evidence image asset ledger

Updated September 13, 2026.

The machine-readable registry is maintained in `data/editorial-intelligence/2026-09.json`. Current public editorial photography in this registry is by **Stu Berman / @stuinsf** and is used with permission. The production build runs `scripts/validate-editorial-integrity.mjs` and fails when a registered editorial photograph is rendered on more than one route.

## Current brand assets

| Asset | Status | Public use | Verification note |
| --- | --- | --- | --- |
| `public/brand/bay-evidence-mark-transparent.svg` | Current visible emblem | Header, footer and app identity | Approved emblem with the dark rectangular background removed by a deterministic transparency mask; use with accessible “Bay Evidence” text. |
| `public/brand/bay-evidence-mark.webp` | Source raster retained | Embedded in the transparent wrapper | Preserve as the approved source artwork. |
| `public/brand/bay-evidence-logo-full.webp` | Retired from visible chrome | None | The standalone emblem supersedes this treatment. |
| `public/og-bay-evidence.svg` | Current social-preview artwork | Page metadata | Brand artwork remains separate from editorial photography. |

## Public editorial-photo registry

| Stable ID | Registry key | File | Dimensions | Current public use |
| --- | --- | --- | ---: | --- |
| PHOTO-REGION | `region` | `san-francisco-sunset-panorama.jpg` | 1228 × 1536 | `src/routes/index.tsx` |
| PHOTO-BAY | `bay` | `bay-bridge-solar-alignment.jpg` | 1229 × 1536 | `src/routes/watch-listen.tsx` |
| PHOTO-HOUSING | `housing` | `san-francisco-fog-skyline.jpg` | 1229 × 1536 | `src/routes/reports.2026-pit-demographic-divergence.tsx` |
| PHOTO-CITY | `city` | `san-francisco-crimson-skyline.jpg` | 1138 × 1536 | `src/routes/data.tsx` |
| PHOTO-CONSTRUCTION | `construction` | `golden-gate-west-tower.jpg` | 1229 × 1536 | `src/routes/reports.tsx` |
| PHOTO-CIVIC | `civic` | `alcatraz-rainbow-aerial.jpg` | 1536 × 1023 | `src/routes/follow-the-money.tsx` |
| PHOTO-RECORDS | `records` | `golden-gate-fog-study.jpg` | 1536 × 1229 | `src/routes/documents.tsx` |
| PHOTO-STREET | `street` | `golden-gate-moonrise.jpg` | 1229 × 1536 | `src/routes/journalism.tsx` |
| PHOTO-INTERLUDE | `interlude` | `golden-gate-moon-clouds.jpg` | 1536 × 1229 | `src/routes/index.tsx` |

## Additional supplied photographs

The source collection also includes `san-francisco-crimson-skyline-reddit.jpg`, which retains a visible Reddit attribution strip and is not used in production layouts while a clean original is unavailable.

The requested newer high-resolution photograph showing a dog and bags on a sidewalk at sunset is not present in the current repository. The older 640 × 480 derivative is not restored as a report hero because it would reduce image quality and does not establish the depicted context. `Beyond Visibility` continues to use one unique, higher-resolution licensed photograph until the documented original is available.

## Rights and editorial use

Credit public uses as “Photograph by Stu Berman / @stuinsf. Used with permission.” Permission documented in the supplied Reddit correspondence supports attributed reuse. It does not, by itself, establish a transferable stock license, merchandise rights, or unrestricted permission for substantial alteration. Article-specific charts, maps, records, video thumbnails, and evidentiary images remain unchanged because they carry factual meaning that scenic photography cannot replace.
