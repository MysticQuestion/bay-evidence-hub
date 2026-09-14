# SAGA APEX

## Evidence intelligence infrastructure for Bay Evidence

**Status:** architecture foundation · August 2026  
**First deployment:** Bay Evidence  
**Owner:** Saga Solutions  
**Public-interest posture:** AI assists discovery, organization, comparison, and synthesis. Human editors determine what is verified, what is publishable, and what conclusions Bay Evidence will stand behind.

---

## 1. Purpose

SAGA APEX is the intelligence and orchestration layer beneath Bay Evidence.

Its job is to convert a continuous stream of heterogeneous public-interest material into structured institutional knowledge while preserving provenance and editorial control.

APEX should continuously help Bay Evidence answer six questions:

1. **What arrived?**
2. **What is it about?**
3. **What people, institutions, places, programs, money, claims, and events does it concern?**
4. **What existing Bay Evidence records does it connect to?**
5. **What materially changed, conflicts, or deserves investigation?**
6. **What requires a human editor before it can enter the public record?**

APEX is not an autonomous reporter and is never an autonomous adjudicator of guilt, corruption, fraud, criminality, intent, or credibility.

---

## 2. Relationship to Bay Evidence

Bay Evidence has five public zones:

- **Coverage** — subject knowledge
- **Transparency** — public access and investigative method
- **Newsroom** — current developments
- **Archive** — institutional memory
- **Investigations** — sustained accountability case files

APEX operates underneath all five.

```text
Sources + records + feeds + tips + datasets
                  |
                  v
            SAGA APEX INTAKE
                  |
        normalize / fingerprint
                  |
                  v
            SAGA APEX CATALOG
                  |
 classify / tag / date / geolocate / deduplicate
                  |
                  v
           SAGA APEX IDENTITY
                  |
 people / agencies / companies / nonprofits / places / programs
                  |
                  v
            SAGA APEX MEMORY
                  |
      chunks / embeddings / retrieval
                  |
                  v
           SAGA APEX ANALYSIS
                  |
 compare / chronology / changes / contradictions / money / leads
                  |
                  v
          SAGA APEX SYNTHESIS
                  |
       briefs / questions / priority signals
                  |
                  v
             HUMAN EDITOR
                  |
       verify / report / approve / publish
                  |
      +-----------+-----------+-----------+
      |           |           |           |
   Coverage    Newsroom     Archive   Investigations
                      |
                Transparency / CTI
```

---

## 3. The non-negotiable rule: provenance before synthesis

Every machine-derived observation must be traceable to source material.

For every ingested item APEX should preserve, when available:

- canonical URL
- source organization
- source type
- retrieval timestamp
- publication timestamp
- content checksum
- original title
- author/byline
- jurisdiction
- access status
- rights/republication notes
- raw content or protected source reference
- prior version/checksum when content changes
- parser/extractor version
- AI task, model, and prompt version used downstream

A summary without provenance is disposable. A conclusion without provenance is not Bay Evidence.

---

## 4. APEX worker model

APEX should be implemented as small, auditable workers rather than one giant autonomous agent.

### 4.1 Intake Worker

Receives material from approved connectors and manual submissions.

Responsibilities:

- normalize URLs
- record source identity
- calculate checksums
- identify duplicates
- retain retrieval metadata
- enqueue new or changed items for processing

### 4.2 Classification Worker

Assigns structured metadata.

Suggested fields:

- Bay Evidence zone
- coverage topic
- county
- city
- jurisdiction
- source class
- document type
- evidence tier candidate
- sensitivity
- temporal scope
- monetary relevance
- investigation relevance

AI classification is advisory until accepted by editorial rules or human review.

### 4.3 Entity Worker

Extracts and resolves:

- people
- agencies
- elected bodies
- companies
- nonprofits
- LLCs
- programs
- properties
- courts
- campaigns
- contracts

Entity resolution must carry confidence and resolution state. A matching name is not enough to merge two people or organizations.

### 4.4 Archive Worker

Prepares material for durable retrieval.

Responsibilities:

- create searchable text
- chunk long documents
- assign provenance to every chunk
- generate embeddings
- update semantic index
- attach the item to related entities and investigations

### 4.5 Change Worker

Compares the newest item or source version to prior material.

Examples:

- contract amount changed
- executive changed
- program capacity changed
- report removed or replaced
- budget line increased or disappeared
- agency language materially changed
- officer or official changed role
- case status changed

A detected change is a signal, not automatically a story.

### 4.6 Contradiction Worker

Surfaces potentially incompatible claims across time or sources.

It must return:

- statement A
- statement B
- their sources
- relevant dates
- reason they may conflict
- confidence that the statements are actually comparable
- editorial status

The worker must not silently collapse differences in time period, geography, definitions, or denominator.

### 4.7 Money Worker

Extracts and normalizes monetary facts such as:

- appropriations
- grants
- contracts
- amendments
- invoices
- settlements
- executive compensation
- nonprofit revenue
- property transactions
- campaign contributions

Its central output is reconciliation, not accusation.

Preferred language:

- identified
- reconciled
- unmatched in indexed records
- reported
- appropriated
- contracted
- invoiced
- paid

Avoid machine-generated language such as "missing money" unless reporting and evidence establish that characterization.

### 4.8 Chronology Worker

Extracts dated events and builds entity- and investigation-specific timelines.

Every event requires at least one source reference and a date precision marker such as exact, month, year, or inferred.

### 4.9 Investigation Scout

Ranks unusual or consequential signals for human review.

Useful factors include:

- public money at stake
- public-safety implications
- mortality or serious harm
- repeated institutional failure
- novelty
- contradiction strength
- number and quality of independent sources
- connection to an active investigation
- time sensitivity
- availability of primary records

The Scout produces a **lead score**, never a truth score.

### 4.10 Synthesis Worker

Produces internal briefs from verified and clearly labeled unverified inputs.

Examples:

- morning desk brief
- entity update brief
- investigation update
- new-record digest
- unanswered-question list
- records-request suggestions
- source-gap analysis

Every synthesis must retain citations or internal source IDs.

---

## 5. Human editorial states

Machine output must move through explicit states.

```text
DISCOVERED
   |
PROCESSED
   |
AI_FLAGGED
   |
EDITOR_REVIEW
   |
+-------------------+
|         |         |
ACCEPTED  REJECTED  NEEDS_REPORTING
|                   |
VERIFIED             |
|                    |
PUBLISHED <----------+
```

Recommended statuses:

- `unreviewed`
- `accepted`
- `rejected`
- `needs_reporting`
- `verified`
- `published`
- `superseded`

No AI annotation should become a public factual assertion merely because its confidence score is high.

---

## 6. Claim states

Bay Evidence should use evidentiary states rather than a generalized "truth score."

- **documented** — direct primary evidence establishes the claim
- **corroborated** — multiple independent sources materially support it
- **attributed** — a source makes the claim, but Bay Evidence has not independently established it
- **disputed** — material evidence or testimony conflicts
- **unresolved** — available evidence is insufficient
- **contradicted** — reliable evidence materially contradicts the claim

These are editorial findings. APEX may recommend a state but cannot publish one without human approval.

---

## 7. Relationship states

A relationship between two entities must specify:

- relationship type
- start/end dates when known
- evidence source(s)
- confidence
- human verification status
- notes on ambiguity

Examples:

- employed_by
- contracted_with
- funded_by
- owns
- manages
- supervises
- donated_to
- litigated_against
- investigated_by
- located_at
- member_of

A relationship does not imply misconduct.

---

## 8. Search and memory

APEX should support hybrid retrieval:

1. **Structured filtering** — county, entity, source type, date, topic, investigation, evidence tier.
2. **Keyword/full-text search** — exact names, contract numbers, phrases, statutes.
3. **Semantic search** — concept-level retrieval using embeddings.
4. **Graph traversal** — entity and relationship exploration.

The first Supabase implementation should use Postgres full-text search plus `pgvector`. Current Supabase guidance supports `vector`, HNSW indexes, asynchronous embedding generation, queues, Edge Functions, and cron-driven retries.

Embeddings should be regenerated when the source text used to produce them changes. The embedding model and dimensionality must be recorded so incompatible vectors are never mixed silently.

---

## 9. Source classes

APEX should distinguish source class before it reasons over content.

Suggested classes:

- primary-government
- primary-court
- primary-corporate
- primary-nonprofit
- primary-financial
- audit-oversight
- academic-research
- investigative-journalism
- local-journalism
- advocacy
- press-release
- testimony
- community-submission
- social-media
- unknown

Source class is not a universal credibility ranking. It describes provenance and helps determine what a source can establish.

---

## 10. Security and sensitive material

The APEX database should separate:

### Public schema

Material approved for public retrieval.

Examples:

- published entities
- published relationships
- public case files
- public claims
- public archive metadata

### Private `apex` schema

Machine processing and non-public editorial material.

Examples:

- raw intake
- unreviewed annotations
- entity candidates
- contradiction signals
- unpublished leads
- processing logs
- private notes

`anon` and ordinary public users should receive no access to the private APEX schema.

Service credentials must never enter browser code.

Tips, confidential source material, authentication data, and sensitive personal data require a separate threat model before ingestion is enabled.

---

## 11. Automation cadence

Not every source needs the same polling frequency.

Suggested initial policy:

- breaking/local news feeds: every 15–60 minutes
- government agendas and notices: every 1–6 hours
- procurement/contract sources: daily
- court/public filing sources: daily where lawful and technically supported
- nonprofit filings: weekly/monthly
- annual reports and audits: source-specific
- static research collections: monthly freshness checks

APEX should favor event-driven intake and source-specific cadence over repeatedly crawling the entire web.

---

## 12. Cost controls

The economic model depends on routing work to the cheapest adequate process.

### No model required

Use deterministic code for:

- hashing
- URL normalization
- duplicate detection
- date parsing when explicit
- schema validation
- known-source classification
- exact identifiers

### Low-cost model

Use for:

- topic classification
- metadata extraction
- summarization
- entity mention extraction
- first-pass tagging

### Stronger model

Reserve for:

- difficult entity resolution
- contradiction analysis
- multi-document synthesis
- investigation lead evaluation
- methodology-aware comparison

### Human

Required for:

- publication
- allegations of misconduct
- criminal characterization
- sensitive-source decisions
- corrections
- major investigative findings

Every processing run should record token usage and estimated cost so monthly cost by worker, source, and investigation can be audited.

---

## 13. Bay Evidence morning desk

A mature APEX deployment should be able to produce an internal daily brief similar to:

```text
BAY EVIDENCE MORNING DESK

New items: 184
Material developments: 21
High-priority review: 6
Potential contradictions: 3
Money changes: 4
Records-request updates: 7
Investigation matches: 11
Entity-resolution conflicts: 2

HIGH PRIORITY
- Alameda County: proposed homelessness-services contract amendment
- Oakland: revised public-works expenditure figure conflicts with prior report
- San Francisco: new oversight report linked to active supportive-housing file

REVIEW BEFORE USE
- Three entity matches below confidence threshold
- One source page changed without a new publication date
```

This is an editorial queue, not an automated front page.

---

## 14. Implementation stages

### Stage 0 — current branch

- encode the five-zone Bay Evidence architecture
- define APEX contracts and guardrails
- define proposed Supabase schema
- add a public methodology page explaining APEX

### Stage 1 — dedicated Supabase project

- create Bay Evidence project
- apply reviewed schema
- enable vector support
- import existing corpus/news/source data
- verify RLS and security advisors

### Stage 2 — deterministic intake

- register approved sources
- ingest RSS/current feeds and existing research-discovery output
- normalize URLs and checksums
- deduplicate
- create editorial intake queue

### Stage 3 — AI cataloging

- structured metadata extraction
- entity candidates
- topic/jurisdiction classification
- source summaries
- embeddings

### Stage 4 — analysis

- change detection
- contradiction candidates
- timeline extraction
- money extraction/reconciliation
- investigation matching

### Stage 5 — editorial console

- queue by priority
- compare source and AI output side by side
- accept/reject/edit annotations
- promote verified records to public tables
- maintain investigation files and impact ledgers

### Stage 6 — external productization

After Bay Evidence proves reliability, APEX can become a Saga Solutions product for investigative newsrooms, civic organizations, researchers, and institutional clients that need continuously maintained evidence systems.

---

## 15. Definition of success

APEX succeeds when it reduces the amount of human time spent on repetitive intake and organization **without reducing evidentiary discipline**.

Useful measures:

- percentage of new material deduplicated automatically
- classification precision after human review
- entity-resolution precision
- median time from source publication to indexed intake
- percentage of AI annotations accepted without correction
- number of useful contradiction/change leads generated
- number of investigations materially assisted
- citation/provenance completeness
- monthly model cost per accepted record
- false-positive rate for high-priority investigation signals

The system should optimize for **editorial usefulness per dollar and per minute**, not for the number of AI outputs generated.
