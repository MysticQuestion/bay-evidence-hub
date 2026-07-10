# Bay Evidence — Accessibility

**Last reviewed:** 2026-07-10  
**Target:** WCAG 2.2 Level AA  
**Status:** PARTIAL — ongoing improvement  

---

## Standards and target

Bay Evidence targets **WCAG 2.2 Level AA** compliance across all public routes.

The design system in `DESIGN_CONSTITUTION.md` establishes accessibility as a
first-class concern:
- Accessible floor: WCAG 2.2 AA
- Visible focus rings on brick/dark surfaces
- Tap targets ≥ 44×44 for primary interactive elements
- Motion budget ≤ 150ms; respects `prefers-reduced-motion`
- Status conveyed by text + icon + pattern, not color alone

---

## Current implementation

### Implemented

| Feature | Status | Notes |
|---|---|---|
| `prefers-reduced-motion` media query | ✓ | `src/styles.css` — all transitions disabled |
| Semantic `<header>`, `<main>`, `<footer>` landmarks | ✓ | `src/components/site-chrome.tsx` |
| `<nav aria-label>` on all navigation regions | ✓ | Primary nav, research index nav, filter nav |
| `rel="noopener noreferrer"` on external links | ✓ | All external links in site chrome |
| Focus-visible ring (`:focus-visible`) | ✓ | `focus-visible:ring-2 focus-visible:ring-brick` on all interactive elements |
| Form field labels | ✓ | `/contribute` — all fields have `<label htmlFor>` |
| ARIA descriptions (`aria-describedby`) | ✓ | `/contribute` — all form fields with hints |
| Required field indicator | ✓ | Visible asterisk with `aria-label="required"` |
| Accessible error announcements (`role="alert"`) | ✓ | `/contribute` error states |
| Success announcement (`role="status"`, `aria-live`) | ✓ | `/contribute` success panel |
| Search result count announcement | ✓ | Global search: `aria-live="polite"` |
| Search dialog (`role="dialog"`, `aria-modal`) | ✓ | `GlobalSearch` component |
| Honeypot hidden from assistive technology | ✓ | `aria-hidden="true"`, `tabIndex={-1}` |
| Skip-to-content link | ✗ | TODO |
| One logical H1 per page | Partial | Most pages have one H1; review all routes |
| Heading order (H1 → H2 → H3) | Partial | Most pages follow; confirm on all routes |
| Table headers and captions | Partial | Tables in data routes need review |
| Mobile table alternatives | Partial | Some tables scroll; consider responsive alternatives |
| Color contrast (AA: 4.5:1 body, 3:1 large) | Partial | Brick accent on paper: needs audit |
| Meaningful link text | Partial | Some "Open →" links could be more descriptive |
| Screen reader announcements for filter updates | Partial | County rooms need `aria-live` on result counts |

### Not yet implemented

| Feature | Priority | Notes |
|---|---|---|
| Skip-to-content link | High | Add to `<SiteHeader>` |
| Automated accessibility testing (axe/Playwright) | High | Add to CI |
| Full contrast audit | Medium | Run WCAG color contrast checker on all token combinations |
| Keyboard trap check on all dialogs | Medium | Global search dialog needs audit |
| `<caption>` on data tables | Medium | PIT counts, spending, program tables |
| Accessible mobile table alternatives | Medium | Long tables need horizontal scroll or card view |
| ARIA live region for filter result counts | Medium | Counties, collections, library filters |
| "Currently viewing" landmark on paginated results | Low | |

---

## Known issues

1. **Global search dialog keyboard trap**: The `cmdk` dialog manages focus within the
   command list, but the focus-trap behavior when tabbing out of the input has not
   been fully tested across screen readers (NVDA, JAWS, VoiceOver).

2. **Brick contrast on paper background**: The `--brick` token is `oklch(0.48 0.13 35)`.
   On the `--paper` background (`oklch(0.972 0.012 85)`), the contrast ratio should
   be checked against WCAG AA (4.5:1 for normal text, 3:1 for large text). If it
   fails, darken the brick token slightly.

3. **Small-caps utility**: The `.small-caps` utility uses `font-variant-caps: all-small-caps`,
   which is visually distinctive but may be read awkwardly by some screen readers.
   Evaluate whether `aria-label` overrides are needed for critical labels.

4. **`"Open →"` link text**: Many Evidence Library entries use generic "Open →" text.
   Consider adding `aria-label` with the document title.

---

## How to run an accessibility check

### Automated (browser)

1. Install the [axe DevTools browser extension](https://www.deque.com/axe/)
2. Navigate to any Bay Evidence page
3. Open DevTools → axe tab → Scan page

### Screen reader testing

- **macOS/iOS**: VoiceOver (built-in)
- **Windows**: NVDA (free) or JAWS
- **ChromeOS**: ChromeVox

Key flows to test:
1. Navigate from homepage to Evidence Library using keyboard only
2. Use global search (`/` key) to find and navigate to a result
3. Submit community input form with keyboard only, including error handling
4. Navigate Get Help page filters

### Automated CI (TODO)

Add `@axe-core/playwright` to the test pipeline to catch regressions.

---

## Document history

| Date | Author | Change |
|---|---|---|
| 2026-07-10 | Bay Evidence engineering | Initial accessibility audit and documentation |
