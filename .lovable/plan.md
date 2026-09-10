# Bay Evidence asset-led visual refresh

## Goal
Refresh brand and editorial imagery using only assets already in the repository, without changing the site’s editorial design or content architecture.

## Implementation
1. **Standardize the current emblem**
   - Treat `public/brand/bay-evidence-mark.webp` as the current standalone Bay Evidence mark.
   - Replace the obsolete footer full-lockup treatment with the standalone mark while retaining visible, accessible “Bay Evidence” text in both header and footer.
   - Use an actual image element rather than decorative CSS so the mark has explicit alternative text, stable dimensions, and predictable loading.
   - Update publication structured data, favicon/app-manifest contexts, and share-image metadata where the square emblem is technically appropriate. Preserve the existing editorial share artwork where it is the stronger social-preview format.

2. **Rebuild the typed editorial image registry around existing assets**
   - Add the larger BART and Bay Bridge photographs as distinct, context-specific registry entries.
   - Preserve the five publisher-supplied documentary photographs with neutral attribution and no invented photographer identity.
   - Remove duplicate semantic assignments where the same image currently fills unrelated roles.
   - Improve captions, alt text, focal positions, intrinsic dimensions, and loading hints.

3. **Correct image placement without redesigning routes**
   - Keep the dog/belongings photograph on housing-crisis reporting where its human context is editorially relevant.
   - Reserve the moon, industrial street, WAKE UP cabinet, and Union Machine Works photographs for matching place, records, accountability, or land-use contexts.
   - Use the higher-resolution Bay Bridge and BART photographs for regional, transportation, data, or institutional surfaces where appropriate.
   - Replace the repeated homepage image usage and refine crops while leaving route structure and copy unchanged.

4. **Responsive delivery and styling**
   - Update the shared image component to provide intrinsic sizing, responsive `sizes`, eager loading only for first-viewport imagery, and consistent neutral presentation.
   - Remove dulling filters that unnecessarily suppress supplied photographs while retaining restrained editorial treatment.
   - Keep all changes within the existing Civic Editorial Modernism system.

5. **Asset condition ledger**
   - Record which compressed documentary derivatives lack recoverable full-resolution originals and should be replaced when source files become available.
   - Do not upscale, synthesize, or imply improved resolution.

6. **Verification and release**
   - Run lint, TypeScript validation, available data/tests, and the production build.
   - Inspect affected pages at desktop and mobile sizes, including header/footer and representative home, reports, data, documents, counties, and journalism pages.
   - Publish the verified revision through the project’s normal production workflow. Repository commit state is platform-managed; no manual Git commit command will be run.

## Expected files
- `src/components/site-chrome.tsx`
- `src/components/editorial-image.tsx`
- `src/lib/editorial-images.ts`
- `src/lib/seo.ts`
- `src/routes/__root.tsx`
- `src/routes/index.tsx`
- `src/trust-hardening.css`
- `public/site.webmanifest`
- Existing icon asset files only if a repository-derived app icon is required
- A concise image-source ledger document

## Constraints
- No new or generated documentary imagery.
- No redesign and no unrelated editorial changes.
- No invented photographer credit.
- Existing compressed photographs remain explicitly identified as derivatives needing originals where applicable.
