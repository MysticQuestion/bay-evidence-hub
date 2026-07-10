# Bay Evidence — Threat Model

**Last reviewed:** 2026-07-10  
**Scope:** bayevidence.org public deployment, GitHub repository, CI/CD pipeline  
**Classification:** Public  

---

## Governing principle

The primary security concern at Bay Evidence is not account theft. It is
**evidence corruption, provenance loss, unnoticed methodological distortion,
editorial pipeline compromise, and unauthorized production deployment.**

---

## Assets

| Asset | Confidentiality | Integrity | Availability |
|---|---|---|---|
| 127-record canonical corpus | Low (public) | **Critical** | High |
| Evidence source URLs and IDs | Low (public) | High | Medium |
| Methodology definitions | Low (public) | High | Medium |
| Correction records | Low (public) | High | Medium |
| Community submission queue | **High** (contains PII) | High | Medium |
| Submitter contact emails | **Critical** (PII) | High | Low |
| GitHub Actions secrets | **Critical** | Critical | High |
| Deployment credentials | **Critical** | Critical | High |
| Source fingerprints / integrity manifest | Low (public) | High | Medium |

---

## Threat actors

### T1 — Automated bots and spammers
**Goal:** Inject spam or disinformation into community submissions or the evidence record.  
**Capability:** Low-to-medium automation. High volume.  
**Mitigations:** Honeypot, rate limiting, spam scoring, editorial firewall.

### T2 — Vandal or harasser
**Goal:** Deface the site, corrupt evidence records, or publish PII.  
**Capability:** Low technical; high persistence.  
**Mitigations:** GitHub branch protection, corpus integrity gate, CI verification, no direct public writes to corpus.

### T3 — Motivated disinformation actor
**Goal:** Subtly alter evidence records (counts, methodology notes, source URLs) to mislead research conclusions.  
**Capability:** Medium. May have GitHub access or supply-chain access.  
**Mitigations:** Corpus integrity manifest, corpus completeness gate, code review requirements, Dependabot, CodeQL, no direct database writes from public surface.

### T4 — Upstream data source compromise (SeeClickFix / OAK 311)
**Goal:** Inject malicious content through the OAK 311 server function.  
**Capability:** Medium (requires compromise of SeeClickFix API or DNS).  
**Mitigations:** Server-side schema validation, response size limits, text sanitization, error body non-disclosure, CSP.

### T5 — Supply chain attacker
**Goal:** Compromise npm packages or GitHub Actions to inject malicious code.  
**Capability:** Medium (public npm supply chain).  
**Mitigations:** Dependabot weekly updates, CodeQL, npm audit, pinned Actions versions, minimal workflow permissions.

### T6 — Credential theft
**Goal:** Steal GitHub tokens, deployment secrets, or admin credentials.  
**Capability:** Phishing, CI secret exfiltration via malicious workflow.  
**Mitigations:** Minimal GitHub Actions permissions (`contents: read`), secret scanning, no secrets committed to repository, Dependabot for Actions.

### T7 — Accidental evidence corruption by maintainer
**Goal:** N/A — unintentional.  
**Risk:** High probability over time.  
**Mitigations:** Corpus integrity manifest with CI verification, corpus completeness gate, mandatory PR review, no direct main branch pushes, git history preservation.

---

## Attack surfaces

### 1. Public community input form (`/contribute`)
- Receives unauthenticated POST submissions
- **Risk:** Spam, PII submission, doxxing attempts, XSS via description fields
- **Controls:** Honeypot, rate limiting (in-memory; upgrade to edge KV for production), spam scoring, PII/doxxing detection, HTML/script stripping, max field lengths, server-side validation
- **Residual risk:** In-memory rate limiter resets on process restart; a coordinated burst attack could exhaust storage. **Upgrade to edge-backed rate limiting for production.**

### 2. OAK 311 server function (`/oak-311`)
- Fetches from the SeeClickFix public API
- **Risk:** Malformed upstream data, upstream error body leakage, response flooding, redirect loops
- **Controls:** 10-second timeout, 2 MB response size limit, JSON schema validation, error body non-disclosure, URL scheme validation on html_url field
- **Residual risk:** Timeout does not prevent slow-read attacks. AbortController is used — verify Cloudflare Workers honor it correctly.

### 3. GitHub Actions CI/CD pipeline
- Runs on pull requests and pushes
- **Risk:** Malicious workflow injection, secret exfiltration, supply chain via Actions
- **Controls:** `permissions: contents: read` on all workflows, pinned Actions versions (use SHA pinning for higher assurance), Dependabot for Actions, no write permissions except where explicitly required
- **Residual risk:** Actions do use write permissions for `source-freshness.yml` (to commit fingerprints). Review carefully.

### 4. Canonical corpus (`data/corpus/bahec-source-ledger.md`)
- The authoritative 127-record historical evidence record
- **Risk:** Silent modification via accidental or authorized-but-unreviewed commit
- **Controls:** SHA-256 integrity manifest, corpus completeness gate (ID count + uniqueness), CI hash verification on every PR
- **Residual risk:** An attacker with push access who also regenerates the manifest can bypass the hash check. The manifest is a detection mechanism for accidental/unauthorized changes, not a cryptographic guarantee against all insiders.

### 5. External link rendering
- The site renders URLs from corpus records, source library, and help resources
- **Risk:** Open redirect, phishing, malicious link injection
- **Controls:** `rel="noopener noreferrer"` on all external links, `target="_blank"`, no `javascript:` URL rendering, URL scheme validation in server functions
- **Residual risk:** Library source URLs are not re-validated at render time. A compromised source URL in the corpus could point to malicious content until caught by the link health system.

### 6. Content Security Policy
- **Current state:** CSP is set server-side via middleware
- **Risk:** `'unsafe-inline'` for scripts is required by TanStack Start's SSR hydration model
- **Controls:** CSP blocks `connect-src` to untrusted origins, `frame-ancestors 'none'`, `base-uri 'self'`
- **Residual risk:** `'unsafe-inline'` for scripts weakens XSS protection. Migrate to nonce-based CSP when TanStack Start supports it.

---

## Not in scope

- Physical access to maintainer devices
- Social engineering of maintainers
- Vulnerabilities in third-party infrastructure (Cloudflare, SeeClickFix, Google Fonts)
- Denial of service via legitimate high-traffic
- Issues reproducible only in non-production environments with no exploitation path

---

## Residual risks summary

| Risk | Likelihood | Impact | Current control | Recommended action |
|---|---|---|---|---|
| In-memory rate limit bypass (burst attack on `/contribute`) | Medium | Medium | In-memory rate limiter | Upgrade to Cloudflare KV or Durable Objects rate limiting |
| `unsafe-inline` script CSP weakens XSS protection | Low (no untrusted user content rendered) | High | CSP blocks connect-src | Migrate to nonce-based CSP when TanStack supports it |
| Insider corpus modification (manifest + hash regenerated together) | Very low | Critical | PR review + git history | Implement required review + CODEOWNERS protection |
| Slow-read attack on OAK 311 fetch | Very low | Low | AbortController timeout | Verify Cloudflare Workers AbortController behavior |
| Stale source URL pointing to malicious redirect | Low | Medium | Link health monitor | Run link health checker weekly; review redirected destinations |

---

## Document history

| Date | Author | Change |
|---|---|---|
| 2026-07-10 | Bay Evidence engineering | Initial threat model |
