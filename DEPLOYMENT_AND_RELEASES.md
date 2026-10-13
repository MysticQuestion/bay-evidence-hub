# Bay Evidence — Deployment and Releases

**Last reviewed:** 2026-07-30  
**Stack:** TanStack Start + React 19 + Vite + Tailwind CSS v4 + Nitro  
**Primary hosts:** Vercel (Git-integrated project `bay-evidence-hub`) and Lovable sync

---

## Deployment architecture

Bay Evidence is a TanStack Start application. The production build is produced by:

```
npm run build
```

Nitro emits serverless/worker output under `.output/` (and related Wrangler metadata used by the Lovable/Cloudflare path). Vercel builds the same `npm run build` pipeline via the connected GitHub repository and framework preset `tanstack-start-lovable`.

### Hosts

| Host                                                                    | Role                             | Notes                                                                                                                                              |
| ----------------------------------------------------------------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Vercel** project `bay-evidence-hub` (team `mysticquestions-projects`) | Git production + preview deploys | Previews work for human-authored branches. Recent `main` production deploys from `bay-evidence-bot` have been **BLOCKED** by Vercel author policy. |
| **Lovable** (`https://bay-evidence-hub.lovable.app`)                    | Still serves a public site       | Canonical SEO URLs currently point here (`src/lib/seo.ts`).                                                                                        |
| Custom domain `bayevidence.org`                                         | **Not ready**                    | DNS is NXDOMAIN as of 2026-07-30. Do not advertise until DNS + Vercel domain attachment succeed.                                                   |

See `AGENTS.md`: do not rewrite published git history on `main`.

### Server entry

```
src/server.ts  →  SSR / Nitro server entry
src/start.ts   →  TanStack Start middleware (security headers, error handling)
```

---

## Environment configuration

### Required environment variables

None to serve the public site. The OAK 311 server function uses the SeeClickFix public API without authentication.

### Optional / operational variables

| Variable                          | Purpose                                                                                  | Where to configure                                                                    |
| --------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `GITLEAKS_LICENSE`                | Enables full gitleaks secret scanning                                                    | GitHub Actions secrets                                                                |
| `VERCEL_AUTOMATION_BYPASS_SECRET` | Authenticates GitHub Actions against Vercel Authentication-protected preview deployments | GitHub Actions secret (must match Vercel project automation bypass)                   |
| `VITE_SITE_URL`                   | Future public canonical origin override                                                  | Vercel project env (not wired as sole source yet; code still defaults to Lovable URL) |

### Development secrets

Document optional development secrets in GitHub Codespaces secrets or repository/organization secret systems. Do not commit credentials.

---

## Vercel production readiness checklist

Use this before promoting a Vercel production cutover:

1. **Git author / bot deploys**  
   Production deployments authored only by `bay-evidence-bot` are currently **BLOCKED** on Vercel.  
   Fixes (pick one):
   - Redeploy latest `main` from the Vercel dashboard as a team member, or
   - Push a human-authored commit to `main` that triggers a production deploy, or
   - Add the bot identity to the Vercel team / relax “only team members can deploy production”.

2. **Smoke tests**
   - Workflow: `.github/workflows/vercel-preview-smoke.yml`
   - Secret: `VERCEL_AUTOMATION_BYPASS_SECRET` (present)
   - Trigger: successful preview `deployment_status`
   - Notes: fork-based pull request previews are intentionally blocked from secret-backed verification

3. **Quality gate**  
   Local/CI must pass:
   - `npm install --legacy-peer-deps` (or `npm ci --legacy-peer-deps` after lockfile sync)
   - `npm run corpus:validate`
   - `npm run data:validate`
   - `npm run build`
   - `npx tsc --noEmit`

4. **Custom domain**  
   Point DNS for the public hostname to Vercel, attach the domain on the project, then update `SITE_URL` / sitemap base URL away from `bay-evidence-hub.lovable.app`.

5. **Deployment protection**  
   Vercel Authentication is enabled for all non-custom-domain URLs (`all_except_custom_domains`). Public cutover requires either a custom domain or intentional protection disable for production.

6. **Editorial overhaul branch**  
   Draft PR #74 (`codex/bay-evidence-editorial-system`) has successful Vercel previews and green smoke tests. Merge only after product review; it is not yet production.

---

## CI/CD workflow

### Automated on every PR (quality-gate.yml)

1. `npm run corpus:validate` — 127-record corpus completeness and integrity manifest
2. `npm run build` — production build
3. `npx tsc --noEmit` — TypeScript
4. Targeted prettier/eslint on launch-critical paths
5. `npm run data:validate` — PIT/HUD provenance

### Automated on every PR (data-integrity.yml, when data files change)

1. `node scripts/validate-pit-counts.mjs`
2. `node scripts/validate-corpus-ledger.mjs`
3. `node scripts/validate-evidence-schema.mjs`

### Automated on PRs and pushes to main (security-scan.yml)

1. `npm audit --audit-level=high`
2. `gitleaks`

### Automated on successful Vercel preview deployments (vercel-preview-smoke.yml)

1. Resolves the deployment URL from the GitHub `deployment_status` event
2. Uses `VERCEL_AUTOMATION_BYPASS_SECRET` only in the `x-vercel-protection-bypass` header
3. Verifies the homepage plus critical public routes with retry, redirect, and cookie handling

See `VERCEL_PREVIEW_AUTOMATION.md` for setup and failure handling.

### Automated weekly (codeql.yml)

1. GitHub CodeQL JavaScript/TypeScript analysis

### Automated daily (source-freshness.yml / daily-research-discovery.yml)

1. Source fingerprint refresh
2. Research candidate discovery into `data/candidates/review-queue.json`  
   **Note:** these commits use `bay-evidence-bot` and currently fail to promote on Vercel production.

### Actions control plane versus Vercel (recorded September 26, 2026)

Production Vercel deployment `dpl_7peG5S26QzCxm8qRMfiRd7bVnXfN` at commit `c0bf18f70d78f851110db2b69a4c14f2ab48d3dc` was READY. That is a different system from GitHub Actions.

Scheduled and push workflows were failing in about three seconds with **zero steps** and no runner. The job annotation is:

> The job was not started because recent account payments have failed or your spending limit needs to be increased.

Repository Actions permissions were enabled (`allowed_actions: all`). The billing API is not readable with the available token (`403 Resource not accessible by integration`). This is an account billing or spending-limit block. It is not a simultaneous YAML failure, and it cannot be cleared by editing workflow files. Do not rerun the full suite until a one-step `ubuntu-latest` job shows “Set up job.” After that, rerun Source Freshness first, then one workflow at a time.

### Vercel smoke tests (vercel-preview-smoke.yml)

1. On successful preview deployment status
2. Hit key public routes with `x-vercel-protection-bypass`
3. Fail distinctly on protection (401/403) vs app-level non-2xx

---

## Hosting-layer security

Application headers are set in `src/start.ts` (HSTS, CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy). Configure equivalent controls on Vercel (and Cloudflare if still in path) for defense in depth.

### HSTS preload

Before enrolling in the HSTS preload list:

1. Verify HTTPS on all public hostnames
2. Confirm `Strict-Transport-Security` is sent
3. Submit at https://hstspreload.org

---

## Correction and rollback

### Evidence correction

See `EVIDENCE_PROMOTION_WORKFLOW.md §5`.

### Application rollback

- **Vercel:** promote a previous READY production deployment from the dashboard, or revert the commit on `main` (no force-push) and redeploy.
- **Lovable:** commits to `main` sync automatically; prefer git revert over history rewrite.

---

## Branch strategy

- `main` — production candidate. Bot data commits currently block Vercel production promotion.
- Feature / draft branches — preview deploys on Vercel when authored by team members.
- Do not rebase or force-push commits already on `main`.

---

## What requires human review before deployment

Any change to:

- `data/corpus/bahec-source-ledger.md` — regenerate integrity manifest
- `src/lib/sources.ts` — evidence tier and methodology review
- `data/source-registry.json` — authoritative source governance
- `.github/workflows/` — workflow permissions and security controls
- SEO base URL / custom domain cutover
- Merging the editorial overhaul (PR #74) to production
