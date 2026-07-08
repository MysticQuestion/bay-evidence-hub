
# Plan: Turn BAHEC into a working, useful site

## 1. Strip editorial-stance language everywhere

- Delete `/about` and `/methodology` routes entirely. Remove nav links.
- Remove `MethodCallout` usage that explains tiers or "who we are."
- Rewrite the home page hero: no "research infrastructure" mission copy. Instead a one-line description ("Homelessness data, programs, and reporting for the nine Bay Area counties, 2016–present.") and jump straight into current data.
- Remove tier badges (`TIER A/B/C...`) and "institutional position" labels from source cards. Keep: title, publisher, year, jurisdiction, topics, link. Drop `TIER_DESCRIPTION`, `POSITION_LABEL` UI.
- Rename `/library` to `/sources` (plain).

## 2. New data-driven pages (the practical core)

### `/counts` — PIT counts by county, 2017–2024
- Typed dataset in `src/lib/data/pit-counts.ts` seeded from HUD CoC PIT tables for the 9 Bay Area CoCs (SF, Alameda, Santa Clara, San Mateo, Contra Costa, Marin, Sonoma, Napa, Solano).
- Recharts: multi-line chart (total by county, toggleable) + stacked bar (sheltered vs unsheltered, latest year).
- Sortable table below with every cell citing its HUD row (link column).
- Footer "Sources" block: HUD AHAR/PIT dashboard link per county.

### `/housing-gap` — Housing production vs RHNA need
- Typed dataset `src/lib/data/rhna.ts`: RHNA 5th & 6th cycle allocations per county + permits issued (HCD APR data), broken by income tier.
- Grouped bar chart (allocated vs permitted) + shortfall table.
- Every row links to HCD APR dashboard or county housing element.

### `/spending` — Program spending & outcomes
- Typed dataset `src/lib/data/programs.ts`: HHAP rounds 1–5, Homekey rounds 1–3, county general-fund homelessness budgets where public.
- Table: program, jurisdiction, $ allocated, units/beds produced, people served, reporting date, source link.
- Small bar chart of $ per PEH by county (spending ÷ latest PIT).

### `/sweeps` — Encampment sweeps tracker
- Typed dataset `src/lib/data/sweeps.ts`: dated entries for SF, Oakland, San Jose sweeps 2022–present with location, agencies involved, displaced count (when reported), and 1–3 news links per entry.
- Filterable table + a simple timeline grouped by year.

## 3. Program profile pages

Route: `/programs/$slug` + `/programs` index. Slugs:
- `homekey`
- `destination-home` (Santa Clara / All the Way Home)
- `community-cabins` (Oakland Community Cabins + Safe Parking)
- `sf-hrt` (SF Homelessness Response Team / SIP hotels)

Each profile page structure:
- Header: program name, operator, jurisdiction, years active, one-sentence description, official website link.
- Public-domain / Creative Commons photo where obtainable (Wikimedia Commons; credit line beneath). If no CC image, skip — no stock filler.
- Key numbers table (funding, units, people served) with per-row citations.
- "Coverage" section: chronological list of every article, good or bad, with date, outlet, headline (linked), and a 1-line neutral summary. Labeled "reporting" — no "positive/negative" scoring.
- "Primary documents" section: audits, MOUs, staff reports, court filings — direct PDF links.

## 4. Citations — hybrid rule

- Inline superscript links (`<sup><a href=…>1</a></sup>`) after any number, dollar figure, count, or direct quote. Small `<Cite/>` component takes `href` + optional short label.
- Section-level "Sources" block (bulleted, numbered to match superscripts) at the bottom of every page carrying claims: `/counts`, `/housing-gap`, `/spending`, `/sweeps`, each `/programs/*`, and the home page's stat strip.
- Narrative-only pages (e.g. collection intros) get only the Sources block.

## 5. Home page rework

- One-line site description.
- 4 headline stat tiles (latest total PIT, % change since 2017, RHNA shortfall %, $ spent on HHAP+Homekey to date) — each superscript-linked.
- 3-column grid linking to `/counts`, `/housing-gap`, `/spending` with the latest chart as a thumbnail.
- "Programs" strip: 4 program cards linking to `/programs/*`.
- "Recent reporting" list pulled from `sources.ts` filtered to `medium: journalism`, sorted desc.
- No mission statement, no tier legend, no methodology callout.

## 6. Navigation & chrome

New nav order: Counts · Housing gap · Spending · Sweeps · Programs · Sources · Timeline.
Remove: About, Methodology, Watch/Listen (fold notable items into Sources with a `medium` filter chip), Research/Journalism/Data (redundant now that `/sources` filters cover them), Collections (keep dataset but expose only as topic filter on `/sources`).

## 7. Images

- Use Wikimedia Commons + government public-domain sources only. For each: download to `src/assets/programs/*.jpg`, add credit metadata in the program record (`imageCredit`, `imageSource`, `imageLicense`), render credit under every image.
- Zero decorative stock. If no PD/CC image exists for a program, ship the page without one.

## Technical section

- Recharts already available via shadcn `chart` primitive (add if missing: `bun add recharts`).
- New data modules are plain typed `.ts` exports. Same shape discipline as `sources.ts` so future Supabase migration stays clean.
- `Cite` component: `src/components/cite.tsx`, renders `<sup><a target="_blank" rel="noopener">n</a></sup>` and registers into a page-level `SourcesProvider` context so the `<SourcesList/>` at the bottom auto-numbers and dedupes.
- Route file additions:
  - `src/routes/counts.tsx`
  - `src/routes/housing-gap.tsx`
  - `src/routes/spending.tsx`
  - `src/routes/sweeps.tsx`
  - `src/routes/programs.index.tsx`
  - `src/routes/programs.$slug.tsx`
  - Rename `library.tsx` → `sources.tsx`.
  - Delete `about.tsx`, `methodology.tsx`, `watch-listen.tsx`, `research.tsx`, `journalism.tsx`, `data.tsx`, `collections.index.tsx`, `collections.$slug.tsx`.
- Data files: `src/lib/data/{pit-counts,rhna,programs,sweeps,program-profiles}.ts`.
- Update `SourceCard` to drop tier/position UI; `sources.ts` fields stay (unused fields hidden, not deleted, to keep the model migration-safe).
- Head metadata per new route (title, description, og:title/description).
- No changes to auth, server functions, or backend — everything stays local typed data.

## Out of scope for this pass

- Supabase migration.
- Charts on the home page beyond static thumbnails.
- User submissions / newsletter.
