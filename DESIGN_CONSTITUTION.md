# Civic Editorial Modernism — Design Constitution

Bay Area Homelessness Evidence Center (BAHEC)

This document governs every visual and interaction decision on this site. It
is co-published with the runtime route `/about/design`. If the two disagree,
this file wins and the route must be updated.

The site's aesthetic is deliberately positioned at the intersection of four
reference traditions:

1. **Investigative newsroom** — hairline rules, small-caps eyebrows, byline +
   dateline chrome, mono provenance strings.
2. **Research institute** — footnoted claims, tiered evidence, methodology
   notes, restrained typography.
3. **Public-records reading room** — catalog cards, filterable indexes,
   stable record IDs, plain-language field labels.
4. **Urban data observatory** — dated metrics, source cadence surfaced next
   to the number, freshness state made visible.

## Principles

- **Evidence over ornament.** Every visible number links to its primary
  source. Nothing decorative competes with the citation.
- **Restraint is the aesthetic.** No gradients, no glassmorphism, no
  animated blobs, no generic SaaS feature cards, no purple/indigo tech
  palette, no startup CTA funnels ("Get started free").
- **Hairlines, not shadows.** Structure is expressed with 1px rules and
  generous vertical rhythm. Shadows appear only on hover, one step deep.
- **Type carries the voice.** Serif for claims and titles, sans for
  interface chrome, mono for provenance and record IDs.
- **Non-color status.** Every status pill carries an icon glyph and a text
  label. Color reinforces meaning; it never conveys it alone.
- **Motion budget ≤ 150ms.** Transitions on hover / focus only. Respect
  `prefers-reduced-motion`.
- **Accessibility floor: WCAG 2.2 AA.** Visible focus rings on brick /
  dark surfaces. Tap targets ≥ 44×44 for primary interactive elements.

## Palette

Warm paper, near-black ink, graphite. **Brick** is the only accent. **Slate
blue** is a secondary data color, used sparingly for second-series lines and
chart contrast — never for primary calls to action.

| Token             | Role                                 |
| ----------------- | ------------------------------------ |
| `--paper`         | Page background (warm off-white)     |
| `--ink`           | Body / heading text (near-black)     |
| `--rule`          | Hairline rules and borders           |
| `--brick`         | Accent, primary link, focus ring     |
| `--brick-soft`    | Callout background, method notes     |
| `--slate-blue`    | Secondary data series                |
| `--muted`         | Quiet surfaces                       |

Never author `text-white`, `bg-black`, or arbitrary `bg-[#…]` in
components — use the semantic tokens.

## Typography

- Serif — Source Serif 4 — headings, claims, metric figures.
- Sans — Inter — interface chrome, body copy.
- Mono — JetBrains Mono — record IDs, dates, provenance strings, tabular
  numbers.

Small-caps eyebrows (`.small-caps`) label every section. Metric figures use
`tabular-nums` so column alignment holds across values.

## Evidence tokens

Semantic tokens power the tier / freshness / quality badges everywhere
they appear. Muted-by-default styling keeps catalog density calm; the
richer provenance footer is reserved for detail contexts.

- `--tier-a … --tier-e`
- `--freshness-current`, `--freshness-due`, `--freshness-overdue`,
  `--freshness-superseded`, `--freshness-historical`, `--freshness-unknown`
- `--quality-verified`, `--quality-partial`, `--quality-contested`,
  `--quality-incomplete`, `--quality-retracted`, `--quality-pending`

## Governance rollout

New evidence / freshness governance fields on the `Source` type are
**optional** at first. The validator (`scripts/validate-evidence-schema.mjs`)
emits per-record warnings today and **hard-fails CI after 2027-01-01**.
Records lacking required governance metadata display a neutral
`Pending review` / `Unknown cadence` badge — never a fabricated value.

## Data integrity

If a record fails integrity checks (PIT arithmetic, source freshness, or
schema validation), surface the failure with a warning badge. Never
silently correct a value. Never invent a `publishedAt` or `quality` state.
