# Bay Evidence — Security Policy

## Supported versions

Bay Evidence is a public-interest evidence repository operated as a continuous
deployment from the `main` branch. There is no separate version matrix. The
current `main` branch is the only supported version.

---

## Reporting a vulnerability

**Please do not report security vulnerabilities as public GitHub issues.**

### How to report

1. Email: **security@bayevidence.org** *(configure this address before deploying)*
2. Or use GitHub's private security advisory system:
   **Repository → Security → Advisories → "Report a vulnerability"**

Include:
- A clear description of the vulnerability
- Steps to reproduce (proof of concept if available)
- Potential impact
- Affected component (OAK 311 server function, community input pipeline, search, etc.)
- Whether you believe it is being actively exploited

We do not require a minimum report format. A clear description is enough to
begin the process.

### What to expect

| Stage | Timeline |
|---|---|
| Acknowledgement | Within 72 hours |
| Initial assessment | Within 7 days |
| Status update | Within 14 days |
| Fix (critical) | Within 30 days |
| Fix (high) | Within 60 days |
| Disclosure | Coordinated with reporter |

---

## Threat model summary

See `THREAT_MODEL.md` for the full threat model.

The primary security concerns for Bay Evidence are:

1. **Evidence corruption** — unauthorized or unnoticed changes to the canonical
   historical corpus (`data/corpus/bahec-source-ledger.md`)
2. **Provenance loss** — removal of source attribution, methodology notes, or
   correction records
3. **Editorial pipeline compromise** — unauthorized publication of unreviewed
   community submissions as verified evidence
4. **Upstream data injection** — malformed or malicious data from the OAK 311
   SeeClickFix API injected into the UI
5. **PII exposure** — accidental publication of personally identifying
   information submitted via community input
6. **Dependency vulnerabilities** — supply chain compromise via npm dependencies

---

## What is in scope

- All routes and server functions in `src/`
- The community input pipeline (`src/lib/community/`)
- The OAK 311 server function (`src/lib/oak311.functions.ts`)
- The corpus integrity system (`data/corpus/`, `scripts/`)
- GitHub Actions workflows (`.github/workflows/`)
- The content delivery surface (any deployed URL serving `bayevidence.org`)

## What is out of scope

- Third-party services (SeeClickFix/OAK 311 API, Google Fonts, Cloudflare CDN)
- Issues affecting only development environments with no path to production
- Denial of service via legitimate high-traffic (not weaponized)
- Findings that require physical access to a maintainer device

---

## Security controls

### In-application

| Control | Location | Status |
|---|---|---|
| OAK 311 request timeout | `src/lib/oak311.functions.ts` | ✓ Implemented |
| OAK 311 response size limit | `src/lib/oak311.functions.ts` | ✓ Implemented |
| OAK 311 upstream schema validation | `src/lib/oak311.functions.ts` | ✓ Implemented |
| OAK 311 error sanitization | `src/lib/oak311.functions.ts` | ✓ Implemented |
| Community input rate limiting | `src/lib/community/submission.functions.ts` | ✓ In-memory |
| Community input honeypot | `src/lib/community/submission.functions.ts` | ✓ Implemented |
| Community input spam scoring | `src/lib/community/submission.functions.ts` | ✓ Implemented |
| Community input PII/doxxing detection | `src/lib/community/submission.functions.ts` | ✓ Implemented |
| Community input text sanitization | `src/lib/community/submission.functions.ts` | ✓ Implemented |
| Content Security Policy | `src/start.ts` | ✓ Implemented |
| X-Content-Type-Options | `src/start.ts` | ✓ Implemented |
| X-Frame-Options / frame-ancestors | `src/start.ts` | ✓ Implemented |
| Referrer-Policy | `src/start.ts` | ✓ Implemented |
| Permissions-Policy | `src/start.ts` | ✓ Implemented |
| HSTS | `src/start.ts` + Cloudflare | ✓ Implemented |
| Corpus integrity manifest | `data/corpus/integrity-manifest.json` | ✓ Implemented |
| External link `rel="noopener noreferrer"` | `src/components/site-chrome.tsx` | ✓ Implemented |

### CI/CD

| Control | Workflow | Status |
|---|---|---|
| Corpus completeness gate | `quality-gate.yml` | ✓ |
| Corpus integrity hash verification | `quality-gate.yml` | ✓ |
| TypeScript typecheck | `quality-gate.yml` | ✓ |
| Production build verification | `quality-gate.yml` | ✓ |
| CodeQL security scan | `codeql.yml` | ✓ |
| Dependency vulnerability audit | `security-scan.yml` | ✓ |
| Secret scanning (gitleaks) | `security-scan.yml` | ✓ |
| Dependabot (npm + Actions) | `dependabot.yml` | ✓ |
| Minimal GitHub Actions permissions | All workflows | ✓ |

### Hosting-layer (Cloudflare — must be configured separately)

- HSTS preload enrollment
- DDoS protection
- Bot management
- WAF rules for the community input endpoint
- Rate limiting at CDN layer (complements in-application rate limiting)
- Access controls for any admin interfaces

See `DEPLOYMENT_AND_RELEASES.md` for Cloudflare configuration requirements.

---

## Responsible disclosure

Bay Evidence commits to:

- Acknowledging reports promptly
- Keeping reporters informed of progress
- Coordinating disclosure timing
- Not taking legal action against good-faith security researchers

We currently do not operate a bug bounty program.

---

## Maintainer contact

For non-security inquiries, open a GitHub issue or discussion.

For security matters only: **security@bayevidence.org**
*(Update this address before public deployment)*
