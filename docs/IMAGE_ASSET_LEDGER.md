# Bay Evidence image asset ledger

Updated September 26, 2026.

The machine-readable registry is maintained in `data/editorial-intelligence/2026-09.json`. Public editorial photography is individually credited and licensed in the registry. The homepage regional image is by **Naveen Ketterer / Unsplash** under the Unsplash License; the remaining supplied photography is by **Stu Berman / @stuinsf** and is used with permission. The production build runs `scripts/validate-editorial-integrity.mjs` and fails when a registered editorial photograph is rendered on more than one route, or when a photograph marked `held` is rendered at all.

## Current brand assets

| Asset                                            | Status                         | Public use                          | Verification note                                                                                                                           |
| ------------------------------------------------ | ------------------------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/brand/bay-evidence-mark-transparent.svg` | Current visible emblem         | Header, footer and app identity     | Approved emblem with the dark rectangular background removed by a deterministic transparency mask; use with accessible “Bay Evidence” text. |
| `public/brand/bay-evidence-mark.webp`            | Source raster retained         | Embedded in the transparent wrapper | Preserve as the approved source artwork.                                                                                                    |
| `public/brand/bay-evidence-logo-full.webp`       | Retired from visible chrome    | None                                | The standalone emblem supersedes this treatment.                                                                                            |
| `public/og-bay-evidence.svg`                     | Current social-preview artwork | Page metadata                       | Brand artwork remains separate from editorial photography.                                                                                  |

## Public editorial-photo registry

Evidence first. Atmosphere second. A photograph is published only when the page needs that place. Held photographs stay in the registry with rights metadata and are not rendered.

| Stable ID          | Registry key   | File                                | State     | Current public use                                       |
| ------------------ | -------------- | ----------------------------------- | --------- | -------------------------------------------------------- |
| PHOTO-REGION       | `region`       | Unsplash · `QbBquvqjZgc`             | Published | `src/routes/counties.tsx`                                |
| PHOTO-HOUSING      | `housing`      | `san-francisco-fog-skyline.jpg`     | Published | `src/routes/reports.2026-pit-demographic-divergence.tsx` |
| PHOTO-BAY          | `bay`          | `bay-bridge-solar-alignment.jpg`    | Held      | none                                                     |
| PHOTO-CITY         | `city`         | `san-francisco-crimson-skyline.jpg` | Held      | none                                                     |
| PHOTO-CONSTRUCTION | `construction` | `golden-gate-west-tower.jpg`        | Held      | none                                                     |
| PHOTO-CIVIC        | `civic`        | `alcatraz-rainbow-aerial.jpg`       | Held      | none                                                     |
| PHOTO-RECORDS      | `records`      | `golden-gate-fog-study.jpg`         | Held      | none                                                     |
| PHOTO-STREET       | `street`       | `golden-gate-moonrise.jpg`          | Held      | none                                                     |
| PHOTO-INTERLUDE    | `interlude`    | `golden-gate-moon-clouds.jpg`       | Held      | none                                                     |

Registry fields now include `asset_id`, `subject`, `location`, `date_taken`, `photographer`, `rights_basis`, `source_url`, `editorial_relevance`, `allowed_crops`, `current_route`, `first_publication`, `alt`, and `caption`. `date_taken`, `source_url`, and `first_publication` stay null where the supplied record does not document them. Do not invent those values.

## Additional supplied photographs

The source collection also includes `san-francisco-crimson-skyline-reddit.jpg`, which retains a visible Reddit attribution strip and must not be referenced by production routes while that strip remains. The validator fails if a route file names that derivative.

The requested newer high-resolution photograph showing a dog and bags on a sidewalk at sunset is not present in the current repository. The older 640 × 480 derivative is not restored as a report hero because it would reduce image quality and does not establish the depicted context. `Beyond Visibility` continues to use one unique, higher-resolution licensed photograph until the documented original is available.

## Rights and editorial use

Credit public uses as “Photograph by Stu Berman / @stuinsf. Used with permission.” Permission documented in the supplied Reddit correspondence supports attributed reuse. It does not, by itself, establish a transferable stock license, merchandise rights, or unrestricted permission for substantial alteration. Article-specific charts, maps, records, video thumbnails, and evidentiary images remain unchanged because they carry factual meaning that scenic photography cannot replace.
