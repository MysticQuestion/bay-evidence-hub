# Bay Evidence Data Governance & Freshness Protocol

Bay Evidence is designed to distinguish **freshness** from **evidence quality**. A newly published number is not automatically authoritative, and an older measure may remain the latest valid estimate for a specific concept.

## 1. Every public metric requires provenance

No numeric claim may appear in a headline, chart, map, county dossier, or comparison table unless the underlying record includes:

- stable Bay Evidence record ID;
- source institution;
- source title;
- canonical source URL;
- source type;
- geography and geographic unit;
- reference period (what time the data describes);
- publication date;
- retrieval date;
- expected update cadence;
- methodology version or notes;
- last human review date;
- current freshness state;
- current evidence-quality state;
- known limitations;
- citation text.

## 2. Freshness states

Freshness is evaluated relative to the source's expected publication cadence, not a universal number of days.

- `CURRENT` — within the expected source cycle.
- `DUE_SOON` — next expected release is approaching.
- `OVERDUE` — expected release date has passed and no replacement has been verified.
- `SUPERSEDED` — a newer authoritative version exists.
- `HISTORICAL` — intentionally retained for longitudinal analysis.
- `UNKNOWN_CADENCE` — publication pattern is irregular or not documented.

## 3. Evidence-quality states

Quality is evaluated independently of freshness.

- `VERIFIED` — source and extraction checked; methodology adequate for the displayed claim.
- `PARTIALLY_SUBSTANTIATED` — some elements supported; material caveats remain.
- `CONTESTED` — credible sources or methodological interpretations materially conflict.
- `INCOMPLETE` — source is partial or required fields/data are missing.
- `RETRACTED` — source or claim has been formally withdrawn or invalidated.
- `PENDING_REVIEW` — ingested but not cleared for authoritative display.

## 4. Source hierarchy

Bay Evidence uses a source hierarchy, but does not confuse institutional authority with methodological perfection.

### Tier A — Primary administrative and statutory records

Official datasets, audited financial statements, adopted budgets, contracts, ordinances, court filings, legislative records, PIT/HIC files, HMIS/HDIS aggregates, official program reports.

### Tier B — High-quality independent research

Peer-reviewed scholarship, university research centers, methodologically transparent evaluations, inspector general and auditor reports.

### Tier C — Accountability journalism and documentary evidence

Original reporting with document trails, named data sources, reproducible calculations, or direct records.

### Tier D — Advocacy, provider, and stakeholder reports

Useful for interpretation, field context, qualitative evidence, and claims requiring corroboration.

### Tier E — Discovery-only material

Search results, social posts, unattributed summaries, AI-generated summaries, and unsourced graphics. These may identify leads but may not support authoritative public claims without verification.

## 5. The official-source spine

The research pipeline should continuously monitor at minimum:

- HUD AHAR, PIT and HIC files;
- HUD System Performance Measures and Longitudinal Systems Analysis releases where public;
- California HDIS and California Open Data releases;
- each Bay Area Continuum of Care and county homelessness system;
- county and city adopted budgets and budget revisions;
- controller, auditor, inspector general, civil grand jury, and legislative analyst reports;
- housing-element annual progress reports and state housing dashboards;
- public contract, procurement, and grant records;
- court decisions and statutory/regulatory changes affecting housing, shelter, encampment policy, behavioral health, and public benefits;
- peer-reviewed and university research feeds;
- selected accountability-newsroom feeds.

## 6. Update cadences

Different records require different schedules.

| Record class | Check cadence | Typical publication cadence |
|---|---:|---|
| Breaking policy / court / executive action | Daily | Event-driven |
| Budgets, contracts, procurement | Weekly | Event-driven / monthly |
| County dashboards | Weekly | Daily to quarterly |
| HDIS | Monthly check | Quarterly collection cycle; release schedule may vary |
| PIT/HIC | Monthly release check | Annual data release cycle |
| System performance measures | Monthly release check | Annual |
| Research literature | Weekly | Continuous |
| Housing production / APR data | Monthly check | Annual |
| Census ACS | Monthly release check | Annual |

## 7. Ingestion workflow

1. **Discover** — automated source check identifies new or changed material.
2. **Capture** — source metadata and immutable snapshot/hash are recorded where legally and technically appropriate.
3. **Parse** — structured fields are extracted into staging tables.
4. **Validate** — schema, units, geography, date range, duplicates, and outliers are tested.
5. **Reconcile** — conflicts with prior versions or parallel sources are flagged.
6. **Review** — a human reviewer clears high-impact metrics and methodological changes.
7. **Publish** — approved records become visible with provenance and freshness labels.
8. **Monitor** — source is checked on its expected cadence and records are superseded rather than silently overwritten.

## 8. No silent overwrites

Bay Evidence uses append-only version history for source records and derived metrics. New releases create new versions. Public interfaces may default to the latest approved version, but historical versions remain accessible for longitudinal work and auditability.

## 9. Methodology-break detection

A newer count must not automatically be displayed as directly comparable with earlier counts. Each series must record methodology changes, including changes to:

- field-count timing;
- enumeration method;
- sampling strategy;
- geographic coverage;
- shelter inventory definitions;
- deduplication;
- demographic classification;
- data-system participation;
- missing-data treatment;
- estimation or imputation rules.

When a break is material, charts must show a visible comparability warning and the analytical layer must avoid percent-change claims across the break unless a defensible bridge method exists.

## 10. Derived metrics

Every derived metric must store:

- formula;
- source record IDs;
- transformation code or query version;
- units;
- aggregation logic;
- geography mapping logic;
- analyst/reviewer;
- created and last-validated timestamps.

## 11. Freshness score

A freshness score may be used for triage, never as a substitute for judgment.

Suggested model:

`freshness_ratio = age_since_reference_end / expected_update_interval`

Interpretation:

- `< 1.0` — current within expected cycle;
- `1.0–1.25` — due soon / monitor;
- `> 1.25` — overdue unless source cadence is irregular.

Public-facing language should use understandable states rather than raw scores.

## 12. Public trust features

Every evidence page should expose:

- Source
- Published
- Describes period
- Retrieved
- Last reviewed
- Freshness state
- Evidence-quality state
- Methodology note
- Limitations
- Related records
- Citation export
- Revision history

## 13. Automation principle

Automation may discover, fetch, parse, compare, and flag. It may not silently convert unreviewed material into authoritative public claims. High-impact figures and methodological changes require review before publication.

## 14. Editorial principle

Bay Evidence should say **"latest available"** only when the pipeline has checked the relevant authoritative source registry and confirmed that no newer approved release exists. The interface should state the reference period and publication date so users can see the difference between when data was measured and when it was published.
