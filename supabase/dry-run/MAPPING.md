# Supabase migration dry run — in-app model → Postgres schema

**Status: proposal only. Nothing has been applied, and no UI or runtime code
changed.** Lovable Cloud is not enabled on this project; the site continues to
read from the committed TypeScript modules and the markdown corpus ledger.

- Proposed DDL: `supabase/dry-run/0001_bay_evidence_schema.sql`
  (deliberately *outside* `supabase/migrations/`, so it cannot auto-apply)
- Parity report: `npx tsx scripts/supabase-dry-run.mts`

## Parity as of this dry run

| Proposed table | Source of truth | Rows | Key |
| --- | --- | ---: | --- |
| `public.sources` | `src/lib/sources.ts` | 44 | editorial `id` |
| `public.corpus_records` | `data/corpus/bahec-source-ledger.md` | 127 | `legacy_id` 1–127, no gaps |
| `public.breaking_developments` | `src/lib/breaking-developments.ts` | 31 | `BE-…` id, unique `rank` |
| `public.news_archive` | `src/lib/news-archive.ts` | 27 | `NA-…` id, unique `source_url` |
| `public.help_resources` | `src/lib/help/resources.ts` | 25 | `HELP-…` id |
| `public.featured_investigations` | `src/lib/data/featured-investigations.ts` | 6 | `source_id` → `sources.id` |

No duplicate primary keys, no orphaned foreign keys, no NOT NULL violations.

## Type mapping decisions

- **Every TS union becomes a Postgres enum** (`evidence_tier`, `source_medium`,
  `topic`, `help_category`, `freshness_state`, `quality_state`, …). This keeps
  the governance vocabulary enforced by the database rather than by convention,
  and a bad tier or audit status fails at write time.
- **Editorial string IDs stay primary keys.** They are cited publicly and
  referenced across modules; surrogate UUIDs would break stable citation.
  `breaking_developments.rank` gets a `UNIQUE` constraint to preserve the
  never-renumber rule.
- **`County[]` / `Topic[]` / `HelpCategory[]` become enum arrays with GIN
  indexes** instead of junction tables. The facet filters on `/sources` and
  `/get-help` are containment queries (`@>`), which arrays serve directly at
  this corpus size.
- **`referencePeriod: { start, end }` becomes a `daterange`**, so overlap
  queries for indicator comparability are native.
- **Governance columns stay nullable** through the documented 2027-01-01
  cutover, matching `scripts/validate-evidence-schema.mjs`. After cutover the
  promotion migration adds `NOT NULL` on `published_at`, `retrieved_at`,
  `last_reviewed_at`, `expected_cadence`, and `quality`.
- **`supersededBy` becomes a self-referencing FK** on `sources`; `supersedes`
  stays a `text[]` because historical entries may point at retired IDs.
- **`help_resources.last_verified` and `verification_source` are `NOT NULL`** —
  the directory must not be able to publish an unverifiable listing.
- **The 127-record floor is enforced twice**: `scripts/validate-corpus-ledger.mjs`
  in CI, plus `public.assert_corpus_minimum()` in the database.

## Security posture

Every table: `GRANT SELECT` to `anon` and `authenticated`, `GRANT ALL` to
`service_role`, RLS enabled, one public read-only SELECT policy. There are no
user-owned rows and no anon writes — all editorial ingest runs server-side with
the service role, mirroring today's commit-reviewed workflow.

## What is deliberately *not* in scope

- No migration is registered, so no schema exists yet.
- No data loader, no server functions, no route or component changes. The
  reading paths (`SOURCES`, `BREAKING_DEVELOPMENTS`, `parseCorpusLedger`, …)
  are untouched.
- The markdown ledger remains canonical; `corpus_records` is a projection of
  it, not a replacement.

## If you decide to promote this

1. Enable Lovable Cloud.
2. Move the DDL into a real migration and apply it.
3. Add a service-role seeding script that reads the same TS modules the dry-run
   report reads, so counts stay identical.
4. Introduce read paths behind server functions one surface at a time, keeping
   the TS modules as fallback until parity is proven in production.
