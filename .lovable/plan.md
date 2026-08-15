# Pre-Launch Audit — Bay Evidence

## Current status (good news first)

- Already published at `https://bay-evidence-hub.lovable.app`, visibility **public**.
- **Security scan**: 0 findings (Supabase, connectors, MCP, supply chain).
- **Dependencies**: 0 high/critical vulnerabilities.
- **No placeholder content** left in `src/routes/index.tsx`.
- 46 of 52 routes have per-route `<title>`.
- Custom favicon present, root `og:image` set, Twitter card configured.

## Blockers / must-fix before public launch

1. **No `public/robots.txt`** — crawlers get a 404 and may deprioritize the site. Add a permissive robots that points at the sitemap.
2. **No sitemap** — nothing at `/sitemap.xml`. Create a TanStack server route `src/routes/sitemap[.]xml.ts` that enumerates every public page (static routes + dynamic county, program, collection, and report slugs from their loaders).
3. **6 routes missing any `head()` metadata** — inherit the root title/description, which is bad for share previews and search:
   - `dashboards.tsx`, `organizations.tsx`, `people.tsx`, `properties.tsx`, `providers.tsx`, `sources.tsx`
   Add page-specific `title`, `description`, `og:title`, `og:description`.
4. **Only 2 routes set `og:url`, 0 routes set `canonical`** — social shares and search will attribute deep-linked pages to the homepage. Add `<link rel="canonical">` (leaf routes only) and matching `og:url` to every public route.

## Recommended before launch

5. **Route descriptions** — most routes with `head()` set only `title`; add a per-route `description` (SEO snippet) and matching `og:description` for share cards.
6. **Leaf `og:image`** — the root `og:image` currently overrides every share. For hero pages (index, marquee reports like `reports.2026-pit-demographic-divergence`, `reports.california-at-edge-of-the-american-housing-crisis`, county pages), set a leaf-specific `og:image` so social previews match the page.
7. **JSON-LD** — add `Organization` schema in `__root.tsx` (Citizens Transparency Institute) and `Article` schema on the two published reports for richer Google surfacing.
8. **Accessibility sweep** — run an a11y pass on the header/footer nav and forms (Contribute, Get Help) for alt text, aria-labels on icon-only controls, focus-visible states, and heading order. No known blockers but not yet audited.
9. **404 route sanity** — verify the custom `NotFoundComponent` renders for unknown deep links on the published site (occasional regression when `notFoundComponent` isn't set on leaf routes with loaders).

## Nice-to-have (not blocking)

10. **SEO scan** — trigger a fresh `seo_chat` scan after fixes to catch anything else.
11. **Analytics** — no analytics/telemetry snippet detected. Decide whether to add before launch.
12. **Legal footer** — no Privacy, Terms, or Contact route linked from the footer. Consider adding a lightweight `/privacy` and `/about-contact` given the site publishes research and accepts community submissions.
13. **Hide "Edit with Lovable" badge** if on a paid plan and you want a clean public presentation.

## Technical notes

- Sitemap should read `FileRoutesByTo` implicitly (i.e. list static paths by hand + fetch dynamic slugs from the same sources the `$slug` loaders use: counties, programs, collections, reports).
- Canonical/`og:url` base: `https://bay-evidence-hub.lovable.app`.
- Do NOT put canonical in `__root.tsx` (TanStack concatenates `links` — duplicates).
- Robots: `User-agent: *` / `Allow: /` / `Sitemap: https://bay-evidence-hub.lovable.app/sitemap.xml`.

## Suggested execution order once approved

1. Add `robots.txt` + sitemap server route.
2. Add `head()` to the 6 missing routes.
3. Backfill `description`, `og:url`, `canonical` across all public routes.
4. Leaf `og:image` on hero pages + JSON-LD.
5. A11y sweep + fixes.
6. Re-run SEO scan and security scan; then re-publish.

Reply with which items you want in the launch pass — I'd recommend items **1–4 minimum** before flipping the "go public" switch in your head, plus **5** if you want it truly polished.
