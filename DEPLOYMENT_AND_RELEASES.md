# Bay Evidence — Deployment and Releases

**Last reviewed:** 2026-07-10  
**Stack:** TanStack Start + React 19 + Vite + Tailwind CSS v4 + Nitro (Cloudflare Workers)  

---

## Deployment architecture

Bay Evidence is a TanStack Start application built for deployment to
**Cloudflare Workers** via Nitro (configured in `@lovable.dev/vite-tanstack-config`).

The application is **connected to Lovable**. Commits to the `main` branch sync
back to Lovable automatically. See the `AGENTS.md` warning: do not rewrite
published git history.

### Build pipeline

```
npm run build
```

Produces a `dist/` directory with:
- `dist/public/` — static assets (JS, CSS, fonts)
- `dist/server/` — Cloudflare Worker entry point

### Server entry

```
src/server.ts  →  Cloudflare Worker handler
src/start.ts   →  TanStack Start middleware (security headers, error handling)
```

---

## Environment configuration

### Required environment variables

None. Bay Evidence does not require any environment variables to serve
the public site. The OAK 311 server function uses the SeeClickFix public API
without authentication.

### Optional environment variables

| Variable | Purpose | Where to configure |
|---|---|---|
| `GITLEAKS_LICENSE` | Enables full gitleaks secret scanning | GitHub Codespaces/Actions secrets |
| `VERCEL_AUTOMATION_BYPASS_SECRET` | Authenticates GitHub Actions against Vercel protected preview deployments | GitHub Actions repository secrets |
| `VERCEL_AUTOMATION_BYPASS_SECRET` | Authenticates GitHub Actions against Vercel protected preview deployments | GitHub Actions repository secrets |

### Development secrets

Document optional development secrets in GitHub Codespaces secrets or
repository/organization secret systems. Do not commit any credentials to
the repository.

---

## CI/CD workflow

### Automated on every PR (quality-gate.yml)

1. `npm run corpus:validate` — verifies 127-record corpus completeness and integrity manifest
2. `npm run build` — verifies production build
3. `npx tsc --noEmit` — verifies TypeScript

### Automated on every PR (data-integrity.yml, when data files change)

1. `node scripts/validate-pit-counts.mjs`
2. `node scripts/validate-corpus-ledger.mjs`
3. `node scripts/validate-evidence-schema.mjs`

### Automated on PRs and pushes to main (security-scan.yml)

1. `npm audit --audit-level=high` — dependency vulnerability audit
2. `gitleaks` — secret scanning

### Automated on successful Vercel preview deployments (vercel-preview-smoke.yml)

1. Resolves the deployment URL from the GitHub `deployment_status` event
2. Uses `VERCEL_AUTOMATION_BYPASS_SECRET` only in the `x-vercel-protection-bypass` header
3. Verifies the homepage plus critical public routes with retry, redirect, and cookie handling

See `VERCEL_PREVIEW_AUTOMATION.md` for setup and failure handling.

### Automated on successful Vercel preview deployments (vercel-preview-smoke.yml)

1. Resolves the deployment URL from the GitHub `deployment_status` event
2. Uses `VERCEL_AUTOMATION_BYPASS_SECRET` only in the `x-vercel-protection-bypass` header
3. Verifies the homepage plus critical public routes with retry, redirect, and cookie handling

See `VERCEL_PREVIEW_AUTOMATION.md` for setup and failure handling.

### Automated weekly (codeql.yml)

1. GitHub CodeQL JavaScript/TypeScript analysis

### Automated daily (source-freshness.yml)

1. `node scripts/check-source-freshness.mjs` — checks authoritative source URLs
2. Commits updated fingerprints if sources have changed
3. Opens GitHub issues for changed or broken sources

### Automated daily (daily-research-discovery.yml)

1. `node scripts/discover-research.mjs` — finds new research candidates
2. Commits updated `data/candidates/review-queue.json`

---

## Hosting-layer security configuration (Cloudflare)

The following security controls are set at the application layer (`src/start.ts`)
but should also be configured at the Cloudflare layer for defense in depth:

| Control | Application layer | Cloudflare layer |
|---|---|---|
| HSTS | ✓ (max-age=31536000) | Configure via SSL/TLS settings |
| CSP | ✓ | — |
| X-Content-Type-Options | ✓ | — |
| X-Frame-Options | ✓ | — |
| Referrer-Policy | ✓ | — |
| Permissions-Policy | ✓ | — |
| DDoS protection | — | Enable Cloudflare DDoS |
| Bot management | — | Enable Cloudflare Bot Management |
| Rate limiting (community input) | ✓ (in-memory) | Add Cloudflare Rate Limiting on `/contribute` |
| WAF rules | — | Consider custom WAF for `/contribute` |

### HSTS preload

Before enrolling in the HSTS preload list:
1. Verify HTTPS is working correctly on all subdomains
2. Confirm `Strict-Transport-Security` header is being sent
3. Submit at https://hstspreload.org

---

## Correction and rollback

### Evidence correction

See `EVIDENCE_PROMOTION_WORKFLOW.md §5`.

### Application rollback

Cloudflare Workers deployments support rollback via the Cloudflare dashboard
or `wrangler rollback`. Because Lovable syncs from `main`, application rollbacks
should be done by reverting the specific commit in `main` (not force-push) and
allowing the deployment pipeline to re-run.

---

## Branch strategy

- `main` — production. All commits sync to Lovable and deploy.
- Feature branches — for all development. PR into `main` with CI passing.
- Do not rebase or force-push any commit that has already been pushed to `main`.

---

## What requires human review before deployment

Any change to:
- `data/corpus/bahec-source-ledger.md` — must include regenerated integrity manifest
- `src/lib/sources.ts` — requires evidence tier and methodology review
- `data/source-registry.json` — authoritative source governance
- `.github/workflows/` — workflow permissions and security controls
- `src/start.ts` — security headers middleware
- `src/lib/oak311.functions.ts` — upstream API security controls
- `src/lib/community/` — editorial firewall implementation

---

## First deployment checklist

Before the first public deployment:

- [ ] Configure `security@bayevidence.org` (referenced in `SECURITY.md`)
- [ ] Configure `privacy@bayevidence.org` (referenced in `PRIVACY_AND_PII_POLICY.md`)
- [ ] Enable Cloudflare HSTS and verify HTTPS
- [ ] Configure Cloudflare rate limiting on `/contribute`
- [ ] Configure Cloudflare bot management
- [ ] Upgrade in-memory rate limiter to Cloudflare KV or Durable Objects
- [ ] Enroll in HSTS preload when confident in HTTPS stability
- [ ] Set up gitleaks license if using full scan mode
- [ ] Review and update all resource records in `src/lib/help/resources.ts`
- [ ] Verify all Get Help phone numbers, websites, and hours are current
- [ ] Set up a database for community submission moderation queue (optional, see `src/lib/community/submission.functions.ts`)
