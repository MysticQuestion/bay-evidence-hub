# Production-origin verification

Last verified: 2026-10-24

`bayevidence.com` is the canonical public reader surface. GitHub `main`, Vercel,
and Lovable can each report a successful synchronization or deployment while
the custom domain still serves an older snapshot. Deployment status alone is
therefore not evidence that editorial publication is complete.

## Automated assertion

`.github/workflows/production-origin-check.yml` runs after every push to
`main` and can also be started manually. It:

1. reads the exact `GITHUB_SHA` that triggered the workflow;
2. requests the custom-domain `/news` page with cache-bypass headers and a
   unique query value;
3. requires the response's `x-bay-evidence-release` header to equal that exact
   commit SHA;
4. also derives the first stable `NA-*` identifier from
   `src/lib/news-archive.ts` and requires it in the response body; and
5. retries during ordinary propagation.

The workflow deliberately checks the canonical domain instead of a Vercel or
Lovable preview URL. A green deployment whose newest public archive record is
absent from `bayevidence.com` remains an incomplete release.

Run the same assertion locally with:

```bash
node scripts/check-production-origin.mjs
```

`BAY_EVIDENCE_PRODUCTION_URL`, `PRODUCTION_CHECK_ATTEMPTS`,
`PRODUCTION_CHECK_DELAY_MS`, and `PRODUCTION_CHECK_TIMEOUT_MS` are optional.

## Failure response

1. Do not describe the item as live on Bay Evidence.
2. Record the expected stable ID, custom-domain result, current Git SHA, and
   deployment IDs in the production incident.
3. Confirm which host currently answers for the custom domain.
4. Synchronize and redeploy the existing canonical origin. Do not change DNS
   during a routine editorial run.
5. Re-run the assertion after propagation.
6. If the canonical origin cannot be made current safely, keep the issue open
   and report the publication as pending.

## Known limitation

The release header proves that the HTML response came from the expected Git
commit, and the archive sentinel proves that the newest newsroom record is
present. It does not hash every static asset or prove that a third-party CDN has
invalidated every cached object. Issue #224 remains the authority for production
origin consolidation and removal of host-injected Lovable badge markup from the
raw production response.
