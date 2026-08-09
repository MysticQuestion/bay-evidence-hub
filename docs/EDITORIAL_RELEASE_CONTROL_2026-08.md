# Editorial and Release Control — August 2026

Status: proposed policy for editorial approval  
Decision owner: Eric-Michael  
Applies to: Live Evidence Desk, news archive, research reports, datasets, and automated intake

## Current release finding

As checked on August 9, 2026, `main` contains developments BE-2026-08-07-032 and BE-2026-08-07-033, while the public Lovable deployment renders through BE-2026-07-24-031. Treat this as an environment/version mismatch. Do not describe either newer item as live on Lovable until the production deployment is verified.

The August 8 editorial review found no recorded approval for developments 032–033. Their presence in source control does not constitute editorial approval.

## Publication state machine

`DISCOVERY -> INTAKE -> CORROBORATED -> VERIFIED -> APPROVED -> PUBLISHED -> UPDATED/SUPERSEDED`

Only `APPROVED` records may enter a public-content branch. Only `PUBLISHED` records may appear on a production URL. Automation may create or update records through `CORROBORATED`; it may never set `APPROVED` or `PUBLISHED`.

Each public item must carry:

- immutable development or report ID;
- canonical source URL;
- source class and evidence tier;
- geography;
- event/publication date;
- last verified timestamp;
- named editorial approver;
- approval timestamp;
- verification note;
- limitations;
- public revision history.

## Merge and deployment gate

A public-content pull request must include:

- editorial approval ID;
- duplicate-key result;
- geography validation result;
- primary-record status;
- claim-to-source matrix;
- screenshot or route-level preview;
- production rollback note.

Required checks:

1. Reject false Bay geography (for example Oakland County, Michigan; Richmond Hill, Ontario; Guangdong-Hong Kong-Macao).
2. Collapse syndication and repeated headlines by canonical URL and normalized title.
3. Treat books, chapters, front matter, notes, contributors, and indexes as one parent source until chapter-level review.
4. Prevent units, beds, households, placements, and people served from being substituted for one another.
5. Require adopted minutes, signed resolutions, roll-call votes, or equivalent primary records for claims about official decisions.
6. Require the approved commit SHA to equal the deployed production SHA.
7. Run accessibility, link, mobile, and metadata checks before promotion.

## IFTTT and Notion intake rule

IFTTT email digests are discovery inputs, not evidence. Every parsed article belongs in the Notion intake database with its IFTTT message ID and duplicate key. New records default to `DISCOVERY`, `Unreviewed`, and `Not Assessed`.

Feed eligibility requires:

- canonical article URL;
- correct nine-county or explicit California-comparative relevance;
- materiality to housing, homelessness, displacement, public systems, funding, civil rights, or service delivery;
- corroboration or a primary record where the claim concerns government action;
- a one-sentence limitation;
- editorial approval.

## Report product standard

Report IDs use `BE-YYYY-SERIES-NNN-vN`. Each release package contains:

- PDF report;
- HTML reading version;
- executive summary;
- methodology and limitations;
- claim/source table;
- machine-readable CSV or JSON;
- data dictionary;
- bibliography with live canonical links;
- changelog;
- checksum and as-of date.

Recommended series codes: `PIT`, `HMIS`, `MONEY`, `PLACE`, `LAW`, `METHOD`.

## Visual system

Retain cream and deep charcoal. Use one muted accent for interactive states, tier badges, and verified/live indicators.

Use civic buildings, transit, completed housing, infrastructure, regional landscapes, documents, maps, and original charts. Do not use identifiable people experiencing housing instability, encampments, tents, or debris as atmosphere.

Every image requires creator, source URL, license, retrieval date, location, alt text, crop/focal point, and release restrictions. Never copy a reference image merely because it appears in a search result.

Data pages prioritize accessible tables and small-multiple charts. Minimum first chart set:

1. sheltered and unsheltered PIT estimates by county and year;
2. inflow, exits, returns, and retention where comparable HMIS data exist;
3. funding award, obligation, expenditure, delivery, and outcome status;
4. methodology-change ledger by county and count year.

## Research prompt set

### PIT and method effects

Compare 2024 and 2026 county PIT estimates only after constructing a county-by-county method-change ledger. Which observed changes remain after separating shelter inventory, enumeration procedure, weather, coverage, and timing effects?

### Housing-system flow

For each county, quantify inflow, exits to permanent housing, returns to homelessness, and retention at 6/12/24 months. Where do apparent PIT declines conflict with HMIS flow measures?

### Funding accountability

Trace each major state or federal award from announcement through contract, obligation, expenditure, unit/service delivery, occupancy, exits, retention, audit findings, and clawbacks. Which jurisdictions publish enough information to verify results?

### Encampment displacement

For each major closure, document notice, offered placements, accepted placements, destination, property storage, citations/tows, shelter exits, housing exits, and reappearance at nearby sites. What is known, unknown, and legally contested?

### Production and loss

Measure affordable units created, preserved, converted, delayed, and lost alongside eviction, rent burden, expiring covenants, demolition, and displacement. Does new production exceed documented loss for the populations most at risk?

### Contract performance

For large service providers, compare contracted capacity, staffing, occupancy, service delivery, permanent-housing exits, retention, complaints, corrective actions, audits, and payment status. Separate allegations from adjudicated findings.

### Geographic integrity

Test every automated candidate against an authoritative place dictionary and exclusion list. Why was it classified as Bay Area evidence, and what explicit local nexus supports inclusion?

## Immediate implementation order

1. Record Eric-Michael's disposition for developments 032–033.
2. Correct the Antioch item unless adopted records substantiate the rejection and exact unit/person claims.
3. Reconcile Lovable production with the approved GitHub commit.
4. Add approval metadata to the content schema and CI checks.
5. Add `last verified` and the evidence-tier legend to public cards.
6. Build the report manifest and first machine-readable companion table.
7. Add county/year/source/tier/status filters to the library.
8. Produce the four-chart starter set from verified data only.
