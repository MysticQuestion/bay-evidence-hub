# Monthly newsletter

A free PDF made for print and sharing: news briefs, memos, dates and deadlines, sources, and a
three-county help directory on the last pages. It is separate from the Monthly Evidence Digest,
which is a record-by-record ledger.

## Files

| File                                      | Purpose                                                                |
| ----------------------------------------- | ---------------------------------------------------------------------- |
| `data/newsletters/YYYY-MM.json`           | Everything written in one issue. The month is the one the dates cover. |
| `data/newsletters/index.json`             | List of issues the site reads. Written by the build script.            |
| `scripts/newsletter/build-newsletter.mjs` | Checks the issue and builds the PDF and cover image.                   |
| `public/newsletters/`                     | Published PDFs and covers.                                             |

The site footer always offers the newest issue. `/newsletters` lists them all.

## Make an issue

1. Copy the last issue file to the new month. Set `period`, `periodLabel`, `issueNumber`,
   `publishedDate` and `reviewedThrough`.
2. Replace the briefs, memos, figures and reports. Start from the newsroom, the month's
   editorial ledger and the weekly syntheses, then open the original source for each item.
3. Replace the calendar. Confirm every date on the host's page. Leave out a date you cannot confirm.
4. Recheck the directory. Mark a listing `"checked": "current"` only if you read the provider's or
   agency's page this month, and cite that page. Otherwise mark it `"carried"`. Update `reviewNote`.
5. Run `npm run newsletter:build -- --period=YYYY-MM --check`, then without `--check`.
6. Look at every page of the PDF, then open a pull request.

The build needs Playwright with Chromium and poppler (`pdftoppm`, `pdfinfo`). Neither is a site
dependency, so a normal site build is not affected. If Playwright is installed elsewhere, set
`PLAYWRIGHT_MODULE` to its path.

## Rules

- Say how far each item has gone: proposed, approved, paid, in court. An approval is not spending.
- Newsroom intake dates from Google News can be wrong. Check the article's own date.
- Do not name private individuals, including people who were hurt.
- Do not print addresses for domestic violence shelters.
- Leave out a listing whose address or number conflicts between official pages.
- Legal aid lines often close over holidays. Check the hours for the month ahead.
- Keep the editor's personal name out of the text and the PDF metadata.

## Header and footer photographs

The cover, header and footer are photographs, cropped in `scripts/newsletter/photos/` (8.5in wide; 2.3in, .7in and .6in tall). Rights and credit are in `docs/IMAGE_ASSET_LEDGER.md`. Keep the photo credit on the cover page. To change a photograph, use one with recorded permission and replace the crop at the same size.
