## Goal

Make BAHEC the evidence layer that sits under the STREETS / oaklandstreets.live civic-intelligence site, and pull live Oakland 311 encampment reports in as first-class data alongside the audits, PIT counts, and journalism already indexed.

## The three things being linked

1. **BAHEC** (this project) — the evidence hub: sources, counts, spending, sweeps, programs.
2. **STREETS ESN / oaklandstreets.live** — [STREETS (Environmental Sentinel Network by Pure Street)](/projects/872ed083-87d1-474e-8326-0b4afac2e9d9), published at `https://oaklandstreets.lovable.app` (custom domain `oaklandstreets.live`). The operational / civic-intelligence surface.
3. **Oakland OAK 311** — the real city service-request system (powered by SeeClickFix). Category "Illegal Encampment" is the encampment-report feed.

The link between them should be one-way *and* bidirectional at the UI level, but the data flow is one direction only: 311 → BAHEC (indexed as evidence) and BAHEC ↔ STREETS (cross-linking, shared framing).

## Part 1 — Link BAHEC ↔ oaklandstreets.live

Two lightweight surfaces, no backend needed:

- Add a **"Partner sites" strip** in the footer of BAHEC (`src/components/site-chrome.tsx`) with:
  - `oaklandstreets.live` — described as "operational civic-intelligence platform for Oakland streets"
  - (room for future siblings: STREETS Berkeley, STREETS Emeryville)
- On BAHEC's `/sweeps` and Oakland-scoped `/programs/community-cabins` pages, add a "See live conditions" callout linking to the matching STREETS view (city-level report map).
- On the STREETS side (separate future task in that project), add a reciprocal "Evidence & sources" link into BAHEC's `/sources?county=Alameda` and `/counts`.

No cross-project code sharing. Each project stays independently deployable; the link is content-level.

## Part 2 — Pull Oakland 311 encampment reports into BAHEC

Oakland 311 runs on **SeeClickFix**, which has a documented public JSON API (no key needed for public read). Endpoint pattern:

```
https://seeclickfix.com/api/v2/issues?place_url=oakland&request_types=<ILLEGAL_ENCAMPMENT_ID>&status=open,acknowledged,closed&page=1&per_page=100
```

There is also `data.oaklandca.gov` (Socrata) which mirrors OAK 311 as a dataset; useful as a fallback / for historical bulk pulls.

Add a new **`/311`** route to BAHEC: "Live 311 reports — Illegal encampments (Oakland)".

Data flow:

```text
SeeClickFix API  ──► TanStack server fn (cached)  ──► /311 page + /sweeps sidebar
       │
       └── Socrata (data.oaklandca.gov) as historical backfill
```

- **Server function** `src/lib/oak311.functions.ts` — `getOak311Encampments({ days, status })`, fetches SeeClickFix JSON, normalizes to a typed `Oak311Report` (id, opened_at, closed_at, status, lat/lng, address, description, url), returns `{ reports, fetchedAt, source }`.
- **Caching** — in-memory per-request; add a `stale-while-revalidate` header on the server route so Lovable's edge caches for ~15 min. No DB required at first.
- **Types & module** `src/lib/data/oak311.ts` — `Oak311Report`, `Oak311Status`, plus a small aggregator (`countsByWeek`, `openBacklog`).
- **/311 page** (`src/routes/311.tsx`):
  - Headline stats: open reports right now, opened in last 7 days, median age of open reports.
  - Bar chart of new reports per week for the last 26 weeks (recharts, matches existing pages).
  - Table of the 50 most recent reports with address, opened date, status, and "Open on SeeClickFix ↗".
  - Filter chips: status (open / acknowledged / closed), timeframe (7 / 30 / 90 days).
  - Sources block: SeeClickFix API + OAK 311 landing page + `data.oaklandca.gov` dataset.
- **/sweeps integration** — small "Live 311 context" panel showing open-encampment count for Oakland with a link to `/311`.
- **Homepage** — one extra stat tile: "Open Oakland 311 encampment reports" with `[Cite]` to `/311`.
- **Nav** — add "311 live" between "Sweeps" and "Programs".

## Part 3 — Cross-links back into the ecosystem

- Every `/311` report row shows a small "View on oaklandstreets.live" link when the lat/lng falls inside Oakland — deep-links into the STREETS map if that side supports URL params (or falls back to the site root).
- The BAHEC footer gains a "Related projects" block listing oaklandstreets.live and the sibling STREETS deployments; the STREETS project can mirror with a "Research & evidence: BAHEC" block on its own footer.

## Deliberate non-goals for this first pass

- **No auth, no submit-a-report**. BAHEC stays read-only; report submission lives on OAK 311 / STREETS.
- **No shared database.** If we later want joined analytics we can migrate to Supabase without redesigning the UI (the data modules already follow that pattern).
- **No scraping.** SeeClickFix's documented JSON API + Socrata only.
- **No editorial framing changes** to STREETS from inside BAHEC — that's a separate task in that project.

## Files that will change (Part 2, the substantive work)

- new `src/lib/data/oak311.ts` — types + aggregators
- new `src/lib/oak311.functions.ts` — `getOak311Encampments` server fn
- new `src/routes/311.tsx` — live page with chart, table, filters, cite block
- edit `src/components/site-chrome.tsx` — add "311 live" nav link + partner-sites footer
- edit `src/routes/sweeps.tsx` — live-context panel
- edit `src/routes/index.tsx` — one extra homepage stat tile + partner-site mention

## Open questions before I build

1. **Scope of the 311 pull** — start with Oakland only (single city, single request-type), or scaffold multi-city (Oakland + Berkeley + Emeryville) from day one so it mirrors the STREETS deployments?
2. **STREETS deep-link contract** — do you want me to just link to `https://oaklandstreets.live/` for now, or should I look at that project first to see if it accepts `?lat=&lng=` params for map deep-links?
3. **Historical depth** — SeeClickFix API is fine for the last few months; for a multi-year encampment trend chart we'd need Socrata (`data.oaklandca.gov`). Include the Socrata backfill in the first build, or ship "live + last 6 months" first and add historical later?
