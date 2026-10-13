# Vercel protected preview automation

## Required GitHub secret

Configure the repository secret named `VERCEL_AUTOMATION_BYPASS_SECRET`.
Do not commit the value to the repository, store it in source files, or pass it in a URL.

## Required Vercel configuration

Enable Vercel Deployment Protection for preview deployments and configure the same bypass secret value in Vercel's automation access setting.
The GitHub Actions workflow sends that value only in the `x-vercel-protection-bypass` request header.

## How the bypass secret is used

`/.github/workflows/vercel-preview-smoke.yml` waits for a successful `deployment_status` event, resolves the preview deployment URL from the event payload, and runs `scripts/vercel-preview-smoke-test.mjs`.
The smoke test checks the homepage plus a focused set of public routes (`/data`, `/library`, `/counties`, `/documents`, `/contribute`, and the `/sources` redirect), preserves any cookies that Vercel sets after the bypass handshake, follows redirects manually, and retries briefly while the preview finishes propagating.
The workflow masks the secret before any step uses it and never passes it by query string, artifact, cache key, screenshot, workflow output, or log message.

## Rotate the bypass secret

1. Generate a new random secret.
2. Update the preview protection automation bypass value in Vercel.
3. Update the GitHub repository secret `VERCEL_AUTOMATION_BYPASS_SECRET` to the same new value.
4. Re-run a preview deployment to confirm the workflow still passes.

## Run the smoke test locally

Use environment variables instead of checked-in credentials:

```bash
export VERCEL_PREVIEW_URL="https://your-preview-host.example"
export VERCEL_AUTOMATION_BYPASS_SECRET="<set locally only>"
node scripts/vercel-preview-smoke-test.mjs
```

Optional tuning knobs:

- `VERCEL_PREVIEW_ROUTES` — JSON array of `{ "path", "label", "expectText" }` objects
- `VERCEL_SMOKE_MAX_ATTEMPTS`
- `VERCEL_SMOKE_RETRY_DELAY_MS`
- `VERCEL_SMOKE_REQUEST_TIMEOUT_MS`
- `VERCEL_SMOKE_MAX_REDIRECTS`

Do not save these exports in a committed `.env` file.

## Common failures

- **Missing secret** — `VERCEL_AUTOMATION_BYPASS_SECRET` is not configured in GitHub Actions, or Vercel and GitHub are using different values.
- **401 / 403** — the bypass secret does not match Vercel's automation bypass configuration, deployment protection is still propagating, or the workflow was correctly blocked from using secrets on a fork-based pull request.
- **Unexpected redirect** — preview protection or application routing redirected the request somewhere other than the expected public route target; confirm the deployment URL from the `deployment_status` payload and the route map.
- **Missing deployment URL** — the deployment provider did not include a usable preview URL in `deployment_status.environment_url` (or another deployment URL field consumed by `scripts/resolve-vercel-preview-context.mjs`); manual provider-side configuration is still required.

## Security tradeoffs

This repository is still built for Cloudflare Workers, so the GitHub workflow only verifies Vercel previews after an external Vercel integration creates a GitHub deployment event.
To avoid exposing repository secrets to untrusted forks, the workflow verifies `refs/pull/*` deployments against the pull request head repository before it ever references `VERCEL_AUTOMATION_BYPASS_SECRET`.
