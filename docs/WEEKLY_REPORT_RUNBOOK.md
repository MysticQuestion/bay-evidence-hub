# Weekly featured report

One report a week on homelessness and housing insecurity in Alameda, Contra Costa and San Francisco counties. It is the homepage feature. It covers the seven days ending on its publication date (Saturday through Friday).

## Steps

1. Start from the latest `main`. Read the previous report's open questions and dates to watch, and follow up on each.
2. Collect leads from `data/newsroom/automated-news.json` and `src/lib/news-archive.ts`, then search for each county, for state and federal policy, and for evictions, shelters, encampments and funding. The intake is a list of leads, not of facts: confirm that each story is about the Bay Area.
3. Open and read every source you cite. If only a headline or search result was readable, do not cite it as a source. Use the original publisher, and the public record when there is one.
4. Append the report to `reports` in `data/reports/weekly-syntheses.json`. Use the newest report with `"method": "authored"` as the model, take the next number, and update `totalSyntheses`.
5. Run `npm run synthesis:validate`, `npm run build` and `npx tsc --noEmit`. Look at the homepage and the report page at desktop and phone widths.
6. Open a pull request. The report goes live when it is merged.

## Rules

- Cite only outlets in `data/reports/reputable-sources.json`. Adding an outlet needs a reason in the pull request.
- End each factual paragraph with its source numbers, such as `[3]`. Label Bay Evidence's own calculations and analysis.
- Attribute claims made by a party to a dispute. Do not call a proposal a decision, or an agenda item a vote.
- Use `VERIFIED` only when the public record itself was read.
- Say what could not be read or confirmed. If a county had little coverage, say so instead of padding.
- Plain language, about 900 to 1,200 words.
- Write a neutral headline that a reader on either side would call accurate.
- If a published report was wrong, fix it and add an entry to `src/routes/corrections.tsx`.
