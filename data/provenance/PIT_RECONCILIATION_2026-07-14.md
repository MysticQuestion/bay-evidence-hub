# Bay Evidence PIT Reconciliation Record

**Decision date:** July 14, 2026  
**Branch:** `launch/prelaunch-seo-a11y`  
**Related pull request:** #42  
**Related issue:** #43

## Scope

This correction covers the 36 Point-in-Time person-count observations used by the Bay Evidence `/counts` route:

- nine Bay Area Continuums of Care;
- comparison years 2017, 2019, 2022, and 2024;
- emergency shelter, transitional housing, Safe Haven, sheltered total, unsheltered, overall total, and HUD count-coverage fields.

## Root cause

The prior table paired some sheltered and unsheltered components taken from local county publications with overall totals taken from HUD Continuum of Care reports. Those figures were not always based on the same reporting geography, shelter-category definitions, revision cycle, or count convention. As a result, the components could not be added meaningfully to the stored total.

The discrepancies were therefore not resolved by forcing totals to equal the existing component sums. The full comparison series was rebuilt from one official federal source.

## Source of record

The standardized series is extracted directly from HUD's **2007–2024 Point-in-Time Estimates by Continuum of Care** workbook:

`https://www.huduser.gov/portal/sites/default/files/xls/2007-2024-PIT-Counts-by-CoC.xlsb`

The retained machine-readable extraction is:

`data/provenance/hud-pit-2007-2024-bay-area.json`

County names remain reader-facing labels. The federal CoC code and official CoC name identify the actual reporting geography.

## Resolution

All 36 observations—not only the 20 rows that initially failed arithmetic—were replaced with the corresponding HUD workbook fields. The data model now retains:

- CoC code and official CoC name;
- HUD count type;
- emergency-shelter count;
- transitional-housing count;
- Safe Haven count;
- sheltered total;
- unsheltered count;
- overall total;
- direct HUD CoC report URL.

The principal 2024 corrections include:

| Reader label | HUD CoC | Sheltered | Unsheltered | Total | Count coverage |
|---|---|---:|---:|---:|---|
| Santa Clara | CA-500 | 2,993 | 7,401 | 10,394 | Sheltered-Only Count |
| San Francisco | CA-501 | 3,969 | 4,354 | 8,323 | Sheltered and Unsheltered Count |
| Alameda | CA-502 | 3,107 | 6,343 | 9,450 | Sheltered and Unsheltered Count |
| Sonoma | CA-504 | 945 | 1,577 | 2,522 | Sheltered and Unsheltered Count |
| Contra Costa | CA-505 | 884 | 1,959 | 2,843 | Sheltered and Unsheltered Count |
| Marin | CA-507 | 302 | 788 | 1,090 | Sheltered and Unsheltered Count |
| San Mateo | CA-512 | 985 | 1,145 | 2,130 | Sheltered and Unsheltered Count |
| Napa | CA-517 | 211 | 203 | 414 | Sheltered and Unsheltered Count |
| Solano | CA-518 | 289 | 1,436 | 1,725 | Sheltered and Unsheltered Count |

## Santa Clara 2024 limitation

HUD marks CA-500's 2024 row as a **Sheltered-Only Count**. The workbook carries an unsheltered value and an overall total, but Bay Evidence must not describe that unsheltered field as a newly enumerated full unsheltered count. The limitation is retained in the data model, validator, and public methodology note.

## 2025 boundary

HUD released the national **2025 Annual Homelessness Assessment Report: Part 1** on May 29, 2026. The 2025 national and state findings are not inserted into this 2017–2024 CoC table because this correction is tied to the retained 2007–2024 CoC workbook. A future 2025 CoC update must preserve a separate row-level source and pass the same provenance checks; statewide or national summaries must not be used to backfill local CoC records.

Official release notice:

`https://www.hud.gov/news/hud-no-26-037`

Official report:

`https://www.huduser.gov/portal/sites/default/files/pdf/2025-AHAR-Part-1.pdf`

## Automated controls

`scripts/validate-pit-counts.mjs` now requires:

1. exactly 36 expected CoC-year records;
2. the correct county-label-to-CoC mapping;
3. emergency shelter + transitional housing + Safe Haven = sheltered total;
4. sheltered + unsheltered = overall total;
5. exact equality with every retained HUD provenance field;
6. preservation of the HUD count-type flag;
7. all nine CoCs for all four comparison years;
8. official HUD source URLs.

The reconciliation passed formatting, ESLint, PIT provenance validation, the 127-record corpus check, production build, route generation, and TypeScript validation.
