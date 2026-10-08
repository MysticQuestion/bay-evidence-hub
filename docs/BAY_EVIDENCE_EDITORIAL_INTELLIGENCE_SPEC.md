# Bay Evidence Editorial Intelligence & Monthly Digest Specification

Updated: 2026-09-10
Status: Canonical operating specification

## Mission
Bay Evidence maintains a continuously updated, evidence-led record of consequential developments pertaining to homelessness and housing insecurity across the San Francisco Bay Area, California, and the United States. The system must preserve provenance, distinguish claims from verified facts, identify what materially changed, connect related decisions and records, and publish a durable monthly synthesis.

## Geographic priority
1. Bay Area: Alameda, Contra Costa, Marin, Napa, San Francisco, San Mateo, Santa Clara, Solano, Sonoma; major cities and regional agencies.
2. California.
3. United States when federal/national developments materially affect Bay Area or California conditions.

## Core subject scope
- Homelessness systems, PIT/HMIS/HIC, inflow/outflow, shelter, encampments, supportive housing
- Affordable housing, rental policy, eviction, displacement, zoning/production policy with material homelessness implications
- Public spending, grants, contracts, appropriations, allocations, expenditures, audits
- Benefits, behavioral health, public safety/enforcement, civil rights, judicial decisions
- Agency rulemaking, executive actions, ballot measures, legislation, budgets
- Mortality, health, environmental conditions, sanitation, public records and accountability
- Major peer-reviewed, university, institutional and governmental research
- Major journalism that materially advances the factual record

## Epistemic standard
Every consequential item must preserve:
- stable_id
- title
- source_url
- publisher_or_institution
- author_or_responsible_entity when available
- publication_date
- event_date
- effective_date when applicable
- verified_at
- jurisdiction
- geography
- source_class
- evidence_tier
- affected_population
- topics
- status
- confidence
- claimed_facts
- verified_facts
- unresolved_questions
- previous_state
- new_state
- why_it_matters_analysis
- related_record_ids

Allowed verification states:
- VERIFIED
- DOCUMENTED_CLAIM
- PARTIALLY_VERIFIED
- DISPUTED
- UNVERIFIED
- OUTDATED
- SUPERSEDED

Do not infer causation from correlation. Distinguish:
- proposed vs enacted
- enacted vs effective
- effective vs implemented
- implementation vs outcome
- authorization vs appropriation
- appropriation vs allocation
- allocation vs contract award
- contract award vs expenditure
- expenditure vs output
- output vs durable outcome
- holding/text vs interpretation

For research preserve study design, sample, geography, period, measures, limitations, funding/conflicts, and evidentiary character (causal, correlational, descriptive, qualitative, cross-sectional, longitudinal, experimental, quasi-experimental, administrative-data based).

For quantitative claims preserve unit, denominator, geography, period, revision status, source table/page when available, and verification date.

## Canonical linked schemas

### 1. Developments Ledger
Tracks consequential events and changes.

### 2. Laws / Policies / Initiatives Tracker
Tracks proposal, passage, signing, operative text, effective date, implementation, repeal/sunset, litigation and amendments.

### 3. Funding & Contracts Ledger
Tracks authorization, appropriation, allocation, award, subcontracting, expenditure, outputs, outcomes and cost per durable outcome where defensible.

### 4. Litigation / Judicial Tracker
Tracks case, court, docket/citation, filing type, holding/order, procedural posture, effect, later developments and related policies.

### 5. Research & Literature Corpus
Tracks peer-reviewed, university, governmental and institutional research with methodology fields.

### 6. Data Releases & Metrics Ledger
Tracks datasets, releases, revisions, measures, geography, denominator, units, comparability and methodology changes.

### 7. Programs / Interventions Tracker
Tracks program design, eligibility, operator, funding, capacity, utilization, outcomes, evaluation and durability.

### 8. Claims & Verification Ledger
Tracks notable claims, who made them, evidence supporting or contradicting them, status and supersession.

### 9. Organizations / Agencies Registry
Tracks agencies, departments, operators, contractors, funders and institutions.

### 10. Journalists & Contributors Directory
Public professional information only: name, outlet, role/title if public, geography, beats/topics, indexed relevant articles, publication dates, public profile/source URL and last verified date.

### 11. Photo / Media Asset Registry
Fields: asset_id/path, caption, alt_text, credit, dimensions, resolution, first_use, current_use, duplicate_use_flag, article/page associations.
Rule: no photograph may be used more than once across the public site at the same time.
Credit Bay Evidence-owned original photography as `Bay Evidence`.

### 12. Monthly Digest Registry
Tracks month, version, publication date, page URL, download URL, source count, correction status and chart/table manifest.

### 13. Corrections / Supersessions Log
Tracks previous statement/record, corrected/superseding record, reason, date and public correction note when material.

## Relationship vocabulary
Use explicit relationship edges where appropriate:
- responds_to
- implements
- funds
- litigates
- evaluates
- supersedes
- contradicts
- corroborates
- follows_from
- associated_with
- affects

## Monthly Evidence Digest
On the first suitable run of each new month, finalize the prior month. Each digest must include:
1. Executive summary
2. Bay Area developments
3. California developments
4. Federal/national developments
5. Laws and policies table
6. Funding and contracts table
7. Judicial/legal developments
8. Major research literature review
9. Data releases and revised metrics
10. Notable journalism
11. Contradictions, uncertainty and unresolved questions
12. What changed since the prior month
13. What to watch next
14. Full bibliography
15. Source ledger
16. Methodology
17. Corrections/supersessions
18. Verified charts/tables

Every chart/table must include source note, period, geography, unit, denominator where relevant, and last verification date. Arithmetic, labels and comparability must be independently checked before publication.

Publish each month as:
- durable web page
- archive entry
- permanent footer-linked Monthly Evidence Digest index
- downloadable branded artifact

## Download publication standard
All Bay Evidence downloadable reports, digests, literature reviews, bibliography packets and chart packs must:
- use the approved Bay Evidence logo as a subtle watermark
- include publication date and version
- include source/bibliography information
- preserve readability and accessibility

## Visual and brand requirements
- Dark mode is the default; retain a functional light-mode option.
- Use the approved Bay Evidence logo in appropriate header, navigation, footer, report, favicon/app and social-preview contexts without overuse.
- The logo asset should render transparently; remove black rectangular/background excess around the mark where technically possible without distorting the logo.
- Public Bay Evidence pages should not display Lovable badges/branding where removal is permitted.
- Add a regression check for `Lovable` branding in production-rendered source/content.

## Photography requirements
- Prefer Bay Evidence-owned original photography.
- Never reuse the same photo more than once across the public site at one time.
- Use descriptive, non-speculative alt text.
- Maintain high-resolution variants where available.
- For `Beyond Visibility`, use the newer high-resolution image showing a dog and bags on the sidewalk at sunset as the primary/hero image when present in the project assets.

## Journalist Directory requirements
Create a cohesive permanent page linked in the footer. Support filters for:
- geography
- outlet
- topic/beat
- year

Avoid private contact data. Link journalists to relevant indexed articles and source/profile pages.

## Validation requirements
Build checks that fail or warn on:
- duplicate stable IDs
- duplicate public image use
- missing source URL
- missing verification date
- missing evidence tier
- missing alt text
- missing chart/table source note
- placeholder or unsupported links
- stale/superseded facts presented as current
- public `Lovable` branding text

## Editorial publication rule
Do not autonomously publish serious accusations about identifiable individuals from unverified information. Do not manufacture quotes, numbers or documents. Do not expose credentials/private admin data. Preserve substantive historical reporting and use archive/correction/supersession instead of silent deletion.

## Operating principle
Success is measured by stronger provenance, clearer distinctions between claims and facts, more current records, better temporal/jurisdictional comparison, fewer errors, better investigation continuity, more reproducible monthly publications, and a public record that makes consequential policy change intelligible.
