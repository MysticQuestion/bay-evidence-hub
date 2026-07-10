# Bay Evidence — Privacy and PII Policy

**Last reviewed:** 2026-07-10  
**Scope:** bayevidence.org and all Bay Evidence data systems  

---

## Who this applies to

This policy applies to:

1. People who visit the Bay Evidence website
2. People who submit community input via the `/contribute` form
3. People mentioned in the evidence corpus (public figures, officials, researchers)
4. People whose data appears in source records (in aggregate, anonymized form)

---

## What we do not collect (visitors)

Bay Evidence does not currently:

- Use tracking cookies
- Collect analytics (no Google Analytics, Mixpanel, or equivalent)
- Sell or share visitor data
- Require account creation to access any content
- Track individual browsing behavior

The site loads fonts from Google Fonts (fonts.googleapis.com). This means
Google's servers see font requests from browsers. If you prefer to avoid this,
you may use a browser extension to block Google Fonts — the site will fall back
to system fonts.

---

## Community input submissions

If you submit via the `/contribute` form, we collect:

| Field | What we do with it |
|---|---|
| Submission type | Used for routing and triage |
| Title and description | Reviewed by Bay Evidence editorial team |
| URL (optional) | Used to evaluate the source |
| County | Used for geographic routing |
| Contact email (optional) | Stored securely; used only for editorial follow-up |
| Permission to follow up | Respected |

We do **not** collect:
- Full names (unless voluntarily included in the description)
- Address or location
- Financial information
- Social security numbers or government IDs
- Medical information

### How submission data is stored

Submissions are currently logged server-side (console log) pending database
implementation. Future database storage will use row-level access controls
limiting access to authorized reviewers.

Contact emails:
- Are stored only in the moderation queue
- Are never displayed publicly
- Are used only for editorial follow-up with permission
- Are deleted from active storage if a submission is rejected for spam, PII, or
  doxxing violations

### PII screening

All submissions are automatically screened for patterns suggesting:
- Social Security Number format
- Credit card number format
- Password-like text
- Home addresses referencing private individuals

Flagged submissions are held for human review. We do not process or display
flagged submissions until a reviewer has assessed the safety concern.

### Doxxing prevention

Submissions that appear to contain location information about private
individuals (especially people experiencing homelessness) are flagged for
safety review. Bay Evidence will not publish information that could enable harm
to vulnerable individuals, even if that information is technically public.

---

## People mentioned in the evidence corpus

Bay Evidence's evidence records concern:

- **Public figures and officials** — elected officials, agency heads, program
  directors, and other public-role individuals. Information about their
  professional conduct and official responsibilities is within scope.
- **Researchers and journalists** — named as authors of sources. Standard
  academic and professional attribution.
- **Aggregate or anonymized population data** — PIT count totals, HMIS
  aggregate statistics, survey results. Never individual-level identifying data.

Bay Evidence does not:
- Publish home addresses of any individuals
- Publish financial details of private individuals
- Publish information that could be used to locate a specific person
  experiencing homelessness or in a shelter
- Intentionally identify specific individuals in data about vulnerable populations

---

## Confidential shelter locations

Bay Evidence follows established journalistic and social-service practice:
domestic violence shelter locations and other safety-sensitive service
locations are not published. The `Get Help` resource directory links to
organizations' own referral systems rather than publishing locations
that should remain confidential.

---

## Data retention

| Data type | Retention |
|---|---|
| Community submissions (approved) | Indefinite (part of the public record) |
| Community submissions (rejected) | 90 days (for audit/appeal), then deleted |
| Contact emails (editorial follow-up) | Deleted after case is closed or 1 year, whichever is sooner |
| Server logs | Per hosting provider default |

---

## Your rights

You may:
- Request deletion of your community submission (contact us via the method
  in `SECURITY.md`, using "Privacy request" in the subject)
- Request that your contact email be removed from our records
- Submit anonymously at any time

---

## Third-party services

| Service | Purpose | Data shared |
|---|---|---|
| Google Fonts | Typography | Font file requests (IP visible to Google) |
| Cloudflare | CDN and DDoS protection | All request traffic |
| SeeClickFix (OAK 311) | Server-to-server data fetch only | No visitor data |
| GitHub | Repository hosting and CI/CD | Repository metadata |

---

## Contact

Privacy questions: **privacy@bayevidence.org**  
*(Update this address before public deployment)*
