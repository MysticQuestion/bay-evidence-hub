# Bay Evidence Promotion Workflow

## Purpose

This workflow defines how material moves from discovery into published evidence without erasing uncertainty or provenance.

## Lanes

### 1. Historical canonical corpus

Reviewed source records with stable IDs. Changes require explicit review and must preserve history.

### 2. Automated discovery queue

API, feed, search, and monitoring results. Default state: `PENDING_REVIEW`.

### 3. Community input queue

Suggestions, context, corrections, lived-experience notes, and gap reports. Default state: `COMMUNITY_SUBMITTED` + `PENDING_REVIEW`.

### 4. Published context

Reviewed explanatory or lived-experience material that is useful to the public but is not represented as an administrative dataset or peer-reviewed finding.

## Promotion stages

### Discover

Capture original URL, title, publisher, discovery method, retrieval date, and provisional ID.

### Validate

Check:

- URL format and destination;
- publication identity;
- date;
- geography;
- source class;
- duplicate status;
- relevance.

### Read

Metadata alone is not sufficient for claim synthesis. Review the actual document, methods, sample, definitions, limitations, and relevant appendices.

### Grade

Assign evidence role and quality state. Evidence tier and evidence quality are separate concepts.

### Reconcile

Compare with related records and identify:

- supersession;
- conflicting definitions;
- method breaks;
- corroboration;
- disagreement.

### Review

A human reviewer records disposition and notes.

### Publish

Publication must preserve:

- source URL;
- source date;
- publication date;
- retrieval date;
- geography;
- evidence class;
- method note;
- limitations;
- review state;
- related records.

### Monitor

Re-check link health, superseding editions, corrections, retractions, and method changes.

## Prohibited shortcuts

- automatic promotion from Crossref/OpenAlex/RSS/search into VERIFIED;
- treating a social post as authoritative evidence without corroboration;
- replacing a historical record silently;
- inferring study findings from title metadata;
- merging conflicting numbers without documenting definitions;
- presenting preliminary values as final without a provisional state.
