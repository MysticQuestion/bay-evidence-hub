
## Goal

Use the 8 attached photos as the site's editorial imagery instead of the current Unsplash URLs. All pages that already render `EDITORIAL_IMAGES.*` (home, data, reports, watch-listen, counties, etc.) will pick up the new photos automatically — no route-by-route rewiring needed.

## Mapping (photo → editorial slot)

The `EDITORIAL_IMAGES` registry in `src/lib/editorial-images.ts` has 8 slots. One photo per slot, chosen so caption + image stay coherent:

| Slot | Photo | Rationale |
|---|---|---|
| `region` | Berkeley-hills sunset over SF + Bay Bridge (`photo-1576848444197`) | Regional overview |
| `bay` | Golden Gate panorama (`360_F_295998559`) | "Bay" hero |
| `housing` | Homeless man under umbrella, SoMa rain (`2PG5CWD`) | Housing instability, human subject |
| `city` | Transamerica pyramid at dusk (`images_12`) | Dense urban neighborhood |
| `construction` | Bay Bridge + SF skyline dusk (`istockphoto-1136437406`) | Built environment / development |
| `civic` | Bay Bridge alt angle (`istockphoto-1136437406_1`) | Institutional/infrastructure stand-in |
| `records` | Oakland encampment, B&W (`2C0XPTY`) | Archival/documentary tone matches "records" caption |
| `street` | Golden Gate at sunset (`istockphoto-1571494714`) | Street/landscape closer |

The unused duplicate (`istockphoto-476881195` — near-duplicate of the 1136437406 dusk shot) will be skipped; the two `1136437406` files are byte-identical variants used for `construction`/`civic`.

## Implementation

1. Upload each `/mnt/user-uploads/*.jpg|jpeg` via `lovable-assets create --file … --filename bay-<slot>.jpg > src/assets/bay-<slot>.jpg.asset.json` (8 pointer files, no binaries committed).
2. Rewrite `src/lib/editorial-images.ts`:
   - Drop the `unsplash()` helper.
   - Import the 8 `.asset.json` pointers.
   - Set each slot's `src` to the pointer's `url`; keep existing `alt`, `caption`, `credit`, `position` copy but update `credit` to "Photograph · Stock" (or keep "Editorial image") — captions still describe the concept, not the specific photo.
   - Tune `position` per photo where the subject sits off-center (e.g. umbrella figure → `"center 65%"`, encampment → `"center"`).
3. Leave `src/components/editorial-image.tsx` unchanged — the grayscale/contrast/saturate treatment already unifies mixed sources into the paper aesthetic.
4. No route files change. Verify by loading `/`, `/data`, `/reports`, `/watch-listen`, `/counties` in the preview.

## Out of scope

- No new image slots or new placements on routes that don't currently render editorial images.
- No changes to captions' meaning, layout, ratios, or the stone-paper visual treatment.
- No edits to OG/social preview image.
