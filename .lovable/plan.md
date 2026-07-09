# Plan: Civic Editorial Modernism + Evidence/Freshness Architecture

Permission-test plan — no code changes made. Scoped against the current tree (`src/styles.css`, `src/lib/sources.ts`, `src/components/{source-card,cite,editorial}.tsx`, `DATA_GOVERNANCE.md`, `data/source-registry.json`, all `src/routes/*`).

## Assumptions
- "Civic Editorial Modernism" = the aesthetic already latent in the project (serif display, hairline rules, brick/slate palette, small-caps eyebrows, catalog cards). Goal is to codify it as a *constitution* and apply it consistently, not to redesign.
- "Evidence/freshness architecture" = operationalizing `DATA_GOVERNANCE.md` sections 1–4 (provenance, freshness state, quality state, tier) as first-class typed fields surfaced on every metric and source card.
- No backend migration in this pass — everything stays typed TS modules, shaped so a later Supabase move is a lift-and-shift.

## Part A — Design constitution

1. **Author `DESIGN_CONSTITUTION.md`** at repo root. One page: principles (evidence over ornament, hairline rules over shadows, serif for claims / sans for chrome / mono for provenance), palette rules (brick = accent only, slate-blue = secondary data, no gradients, no purple), typography scale, spacing rhythm, motion budget (≤150ms, no parallax), accessibility floor (WCAG 2.2 AA, visible focus rings on brick).
2. **Harden `src/styles.css` tokens** — add semantic aliases the constitution names: `--evidence-tier-a/b/c/d/e`, `--freshness-current/due/overdue/superseded`, `--quality-verified/partial/contested/incomplete`. Register them in `@theme inline` so Tailwind classes (`bg-freshness-overdue`, `text-tier-a`) resolve. Extend `.dark` with the same set.
3. **Add editorial utilities** to `styles.css`: `@utility eyebrow`, `@utility byline`, `@utility provenance-line` (mono, 11px), `@utility metric-figure` (serif, tabular-nums), `@utility rule-both`. Keep existing `catalog-card` / `small-caps`.
4. **Component primitives** in `src/components/editorial.tsx` (extend existing): `Figure`, `Byline`, `Dateline`, `PullQuote`, `DataCallout`. All consume tokens; none accept raw color props.
5. **Lint rail** — add an eslint rule (or a lightweight `scripts/check-design-tokens.mjs` in CI) that flags hardcoded color utilities (`text-white`, `bg-black`, `bg-[#…]`, `text-red-500`, etc.) in `src/**/*.tsx`.

## Part B — Evidence & freshness architecture

1. **Extend `src/lib/sources.ts` `Source` type** with the governance fields (all optional at first, required on new records):
   - `referencePeriod: { start: string; end: string }`
   - `publishedAt: string` (ISO)
   - `retrievedAt: string`
   - `lastReviewedAt: string`
   - `expectedCadence: 'daily'|'weekly'|'monthly'|'quarterly'|'annual'|'event-driven'|'irregular'`
   - `freshness: 'CURRENT'|'DUE_SOON'|'OVERDUE'|'SUPERSEDED'|'HISTORICAL'|'UNKNOWN_CADENCE'`
   - `quality: 'VERIFIED'|'PARTIALLY_SUBSTANTIATED'|'CONTESTED'|'INCOMPLETE'|'RETRACTED'|'PENDING_REVIEW'`
   - `methodologyNote?: string`, `limitations?: string`, `supersedes?: string[]`, `supersededBy?: string`
2. **New `src/lib/evidence/freshness.ts`** — pure functions: `computeFreshness(publishedAt, cadence, now)`, `freshnessRatio(...)`, `isStale(source)`. Deterministic; unit-testable.
3. **New `src/lib/evidence/registry.ts`** — typed loader that reads `data/source-registry.json` (already exists) and joins by `sourceId` to `Source` records, so registry + records share one truth.
4. **UI surfaces**:
   - `SourceCard` gains a provenance strip (Tier badge · Freshness pill · Quality pill · "Reviewed {date}") using new tokens. Existing `LinkStatusChip` stays but moves next to Freshness.
   - New `<EvidenceBadge tier freshness quality />` primitive in `src/components/evidence-badge.tsx`, reused by `SourceCard`, featured-investigations cards, and any homepage stat tile.
   - New `<ProvenanceFooter source={...} />` for detail contexts (sources page rows, program pages) exposing the 12 public-trust fields from governance §12.
5. **Cite integration** — `Cite`/`SourcesList` in `src/components/cite.tsx` render inline Freshness/Quality dots so a `[1]` visibly flags OVERDUE or CONTESTED.
6. **Homepage & routes** — thread `EvidenceBadge` into: `index.tsx` featured investigations, `counts.tsx` PIT metrics, `spending.tsx` figures, `oak-311.tsx` live tile, `journalism.tsx` / `watch-listen.tsx` cards. Purely additive rendering — no data shape breaks.

## Part C — CI & governance loop
1. Extend `scripts/check-source-freshness.mjs` to also compute freshness state for every record (not just registry entries) and write per-record status into `reports/source-freshness.json`.
2. Add `scripts/validate-evidence-schema.mjs` (new): fails CI if a `Source` record is missing the new required governance fields *after* a grace flag date.
3. Wire into `.github/workflows/data-integrity.yml`.

## Non-goals (this pass)
- No Supabase migration.
- No visual redesign of existing routes beyond token/badge additions.
- No new content or new curated records.
- No changes to `oak311` live-data pipeline.

## Files touched (preview)

```text
new   DESIGN_CONSTITUTION.md
new   src/lib/evidence/freshness.ts
new   src/lib/evidence/registry.ts
new   src/components/evidence-badge.tsx
new   src/components/provenance-footer.tsx
new   scripts/validate-evidence-schema.mjs
edit  src/styles.css                        (tokens + utilities)
edit  src/lib/sources.ts                    (Source type extension)
edit  src/components/source-card.tsx        (provenance strip)
edit  src/components/editorial.tsx          (new primitives)
edit  src/components/cite.tsx               (inline freshness/quality)
edit  src/routes/{index,counts,spending,sources,oak-311,journalism,watch-listen}.tsx
edit  scripts/check-source-freshness.mjs
edit  .github/workflows/data-integrity.yml
```

## Open questions
1. Should the new governance fields be **required immediately** (breaking build until every existing `Source` is backfilled) or **optional with a CI warning + hard-fail date**? Recommend the latter.
2. Freshness/Quality pills on **every** card, or only on detail views and sources page (keeping catalog cards quieter)? Recommend everywhere, muted styling.
3. Do you want the design constitution as a Markdown doc only, or also surfaced as a `/about/design` route on the site?
