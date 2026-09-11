# Bay Evidence image asset ledger

Updated September 11, 2026.

The machine-readable registry is maintained in `data/editorial-intelligence/2026-09.json`. Public attribution for every listed photograph is **Bay Evidence**. The production build runs `scripts/validate-editorial-integrity.mjs` and fails when a registered editorial photograph is rendered on more than one route.

## Current brand assets

| Asset | Status | Public use | Verification note |
| --- | --- | --- | --- |
| `public/brand/bay-evidence-mark.webp` | Current emblem | Header, footer and app identity | Use with accessible “Bay Evidence” text. The repository does not contain a confirmed transparent SVG source, so destructive background removal or vector reconstruction is deferred rather than altering the approved mark. |
| `public/brand/bay-evidence-logo-full.webp` | Retired from visible chrome | None | The standalone emblem supersedes this treatment. |
| `public/og-bay-evidence.svg` | Current social-preview artwork | Page metadata | Brand artwork replaces documentary photographs in social metadata so photographs retain one public editorial use. |

## Public documentary-photo registry

| Stable ID | Registry key | File | Dimensions | Current public use | Duplicate flag |
| --- | --- | --- | ---: | --- | --- |
| PHOTO-REGION | `region` | `bay-bridge-view-night.jpg` | 1536 × 1030 | `src/routes/index.tsx` | false |
| PHOTO-BAY | `bay` | `bay-bridge-night.jpg` | 1025 × 1536 | `src/routes/watch-listen.tsx` | false |
| PHOTO-HOUSING | `housing` | `west-oakland-sunset-dog.webp` | 640 × 480 | `src/routes/reports.2026-pit-demographic-divergence.tsx` | false |
| PHOTO-CITY | `city` | `bart-19th-street-oakland.jpg` | 1536 × 749 | `src/routes/data.tsx` | false |
| PHOTO-CONSTRUCTION | `construction` | `oakland-wake-mural.webp` | 640 × 480 | `src/routes/reports.tsx` | false |
| PHOTO-CIVIC | `civic` | `union-machine-works.webp` | 640 × 480 | `src/routes/follow-the-money.tsx` | false |
| PHOTO-RECORDS | `records` | `west-oakland-night-street.webp` | 640 × 480 | `src/routes/documents.tsx` | false |
| PHOTO-STREET | `street` | `oakland-night-moon.webp` | 640 × 480 | `src/routes/journalism.tsx` | false |

## Provenance and quality limits

The five 640 × 480 WebP files are compressed publication derivatives of Bay Evidence-owned original photographs. Higher-resolution originals are not present in this repository. They have not been upscaled or represented as higher-resolution source files. Replace a derivative in place only when its corresponding original is supplied and visually verified.

The BART and Bay Bridge files are higher-resolution Bay Evidence archive photographs. Captions and alt text describe visible or documented context only. They must not imply that a depicted person, animal, property or set of belongings establishes homelessness, criminality, ownership, intent or another unverified condition.
