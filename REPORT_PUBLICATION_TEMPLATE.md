# Bay Evidence Published Report Template

## Canonical model

All newly published Bay Evidence reports, evidence briefs, literature reviews, and investigative reports must use the visual and editorial system demonstrated by:

- `public/reports/beyond-visibility-july-2026.pdf`
- Title: **Beyond Visibility**
- Subtitle: **Reconciling San Francisco's 2026 Point-in-Time Reductions with Longitudinal Housing Retention**
- Publisher line: **Citizens Transparency Institute · Saga Solutions Research**

Do not publish a report PDF that materially departs from this system without explicit editorial approval.

## Document format

- US Letter: 8.5 × 11 inches (`612 × 792 pt`).
- Searchable, selectable text; do not flatten the entire report into page images.
- Embedded fonts and working hyperlinks.
- Report metadata must include title, subject/subtitle, institutional author, keywords, creation date, and producer.
- Use version numbering on the title page, beginning with `Version 1.0`.

## Brand architecture

### Repeating header

Every page uses the dark Bay Evidence green panoramic header band containing the Bay Area skyline, bridge, and housing line-art motif.

### Title-page lockup

The first page must include:

1. Bay Evidence identity block at upper left.
2. Large uppercase report title in Bay Evidence green.
3. Black serif subtitle beneath the title, separated by editorial rules.
4. Month and year at the right edge of the title block.
5. Document class, such as `EVIDENCE BRIEF`, `RESEARCH REPORT`, or `LITERATURE REVIEW`.
6. Institutional credit: `CITIZENS TRANSPARENCY INSTITUTE · SAGA SOLUTIONS RESEARCH`.
7. Geography and version line.

## Typography

Use the Beyond Visibility hierarchy as the standard:

- Display title: uppercase sans serif, wide tracking, Bay Evidence green.
- Major subtitle: bold editorial serif.
- Section headings: bold serif.
- Body copy: readable serif at publication scale.
- Labels, metadata, chart titles, and source classes: sans serif.
- Accent or lead-in text may use serif italic in Bay Evidence green, but body readability takes priority.

Preferred type families represented in the canonical PDF are Merriweather, Montserrat, and Playfair Display. Equivalent licensed or system-safe substitutions require editorial approval.

## Color and rules

- Primary accent: dark Bay Evidence green.
- Body text: near-black.
- Background: white or very light neutral gray.
- Use black table headers, restrained gray borders, and thin editorial rules.
- Maintain strong contrast; green text must remain readable in print and on screen.

## Page-one composition

The first page should establish the report argument immediately. Use one of the following approved structures:

- Lead narrative beside a key evidence table.
- Lead narrative beside a compact chart or map.
- Executive thesis beside a small set of headline metrics.

Every table, chart, map, and figure must include:

- A descriptive title.
- Source attribution.
- Period and geography.
- A methodology or comparability note when required.

## Interior pages

- Repeat the panoramic header on every page.
- Use a clear single-column reading flow for primary narrative sections.
- Use bordered figures and charts with source notes directly underneath.
- Keep section headings attached to the first paragraph that follows.
- Avoid widows, orphan headings, clipped charts, or excessive blank pages.

## Evidence and citation treatment

- Use numbered note markers consistently.
- Classify bibliography entries where useful, including `OFFICIAL EVIDENCE`, `ACADEMIC RESEARCH`, `LEGAL`, and `JOURNALISM`.
- Preserve complete titles, institutional authors, publication dates, direct URLs, and access dates.
- Distinguish preliminary data, verified findings, interpretations, and unresolved methodological limitations.
- Do not present a news article as primary evidence when the underlying official record is available.

## Recommendations and findings

Policy implications or recommendations should use the canonical boxed-callout treatment shown in Beyond Visibility:

- Short uppercase green heading.
- Concise supporting text.
- Light neutral background.
- Thin gray border.
- Balanced two-column grid where space allows.

## Repeating footer

Every page must include a ruled footer with:

- `Bay Evidence`
- `A Citizens Transparency Institute publication`
- `Research and production by Saga Solutions Research`
- Publication month and year
- `Page X of Y`

## Website alignment

Before publication, the report archive and detail page must match the PDF exactly on:

- Public title and subtitle.
- Document class.
- Publication month and year.
- Institutional credit.
- PDF filename and download URL.
- Citation metadata and structured-data title.

Use a stable, descriptive lowercase filename, for example:

`beyond-visibility-july-2026.pdf`

Do not reuse an older PDF filename for a substantially different publication because CDN and browser caches can serve stale files.

## Accessibility and quality assurance

Before release:

1. Render every page to images and visually inspect the title page, all figures, the bibliography, and the final page.
2. Confirm no clipping, overlap, broken glyphs, or black boxes.
3. Confirm all URLs work and are legible.
4. Confirm tables have clear headers and are understandable without color alone.
5. Confirm the PDF opens, downloads, and displays in the browser from the production report page.
6. Confirm the report detail route and archive card use the same title and PDF URL.
7. Run the TypeScript check and production build after updating website links.

## Publication rule

A report is not considered published until both conditions are satisfied:

1. The final PDF follows this template and has passed visual and source review.
2. The report has a functioning online detail page and a direct PDF download from `/reports`.
