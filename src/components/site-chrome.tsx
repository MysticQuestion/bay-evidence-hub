import { Link } from "@tanstack/react-router";
import { GlobalSearch } from "@/components/global-search";

const SUPPORT_URL = "https://buymeacoffee.com/ericmichael";

const PRIMARY_NAV = [
  { to: "/reports", label: "Research" },
  { to: "/library", label: "Evidence" },
  { to: "/data", label: "Data" },
  { to: "/counties", label: "Places" },
  { to: "/follow-the-money", label: "Money" },
  { to: "/get-help", label: "Get Help" },
] as const;

const PARTNER_SITES = [
  {
    href: "https://oaklandstreets.live",
    name: "oaklandstreets.live",
    role: "Street conditions, environmental hazards, and civic response in Oakland.",
  },
  {
    href: "https://www.oaklandca.gov/services/oak-311",
    name: "OAK 311",
    role: "City of Oakland service requests.",
  },
] as const;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

export function SiteHeader() {
  return (
    <header>
      <a
        href="#main-content"
        className="sr-only z-50 bg-background px-4 py-3 text-sm font-semibold text-foreground focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to main content
      </a>
      <div className="stone-topline">
        <div className="stone-topline-inner mx-auto max-w-7xl px-6">
          <div className="font-mono text-[10px] uppercase tracking-wider">
            Bay Area · 2016–Present
          </div>
          <div className="stone-topline-center">
            Housing · homelessness · displacement · public systems
          </div>
          <nav aria-label="Public utility" className="flex items-center justify-end gap-4 text-xs">
            <GlobalSearch />
            <Link
              to="/contribute"
              className={`hidden hover:text-foreground sm:inline ${FOCUS_RING}`}
            >
              Contribute
            </Link>
            <Link
              to="/get-help"
              className={`border border-[var(--stone-olive-dark)] px-2.5 py-1 font-semibold text-[var(--stone-olive-dark)] hover:bg-[var(--stone-olive-dark)] hover:text-[var(--stone-paper-light)] ${FOCUS_RING}`}
            >
              Get Help
            </Link>
          </nav>
        </div>
      </div>

      <div className="stone-masthead">
        <div className="mx-auto max-w-7xl px-6">
          <Link to="/" aria-label="Bay Evidence home" className={`block ${FOCUS_RING}`}>
            <div className="stone-masthead-title">BAY EVIDENCE</div>
            <div className="stone-masthead-subtitle">
              Housing · Displacement · Public Systems · Evidence
            </div>
          </Link>
        </div>
      </div>

      <div className="stone-primary-nav hidden md:block">
        <div className="mx-auto max-w-7xl px-6">
          <nav
            aria-label="Primary"
            className="flex items-center justify-center gap-x-8 py-3 text-xs font-semibold uppercase tracking-[0.08em]"
          >
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="whitespace-nowrap hover:text-[var(--stone-olive-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-olive-dark)]"
                activeProps={{
                  className:
                    "text-[var(--stone-olive-dark)] underline decoration-2 underline-offset-4",
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="stone-primary-nav md:hidden">
        <div className="mx-auto max-w-7xl px-6 py-2">
          <details>
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-semibold uppercase tracking-[0.08em]">
              Sections <span aria-hidden="true">＋</span>
            </summary>
            <nav aria-label="Mobile primary" className="grid border-t border-border py-2">
              {PRIMARY_NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex min-h-11 items-center border-b border-border py-2 text-sm"
                  activeProps={{ className: "font-semibold text-[var(--stone-olive-dark)]" }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t-4 border-[var(--stone-ink)] bg-[var(--stone-olive-dark)] text-[var(--stone-paper-light)]">
      <div className="mx-auto max-w-7xl px-6 py-12 text-sm text-[rgb(250_247_239_/_0.74)]">
        <div className="border-b border-[rgb(250_247_239_/_0.28)] pb-7 text-center">
          <div className="font-serif text-4xl font-semibold tracking-[-0.05em] text-[var(--stone-paper-light)]">
            BAY EVIDENCE
          </div>
          <p className="mt-2 font-serif italic">
            Independent research and public information about housing, homelessness, displacement,
            and public systems in the Bay Area.
          </p>
        </div>

        <div className="grid gap-10 py-10 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">
              About
            </div>
            <p className="max-w-sm leading-relaxed">
              Bay Evidence brings together research, public data, audits, official records, and
              accountability reporting across the nine-county San Francisco Bay Area.
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wide">
              Citizens Transparency Institute
            </p>
          </div>

          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">
              Counties Covered
            </div>
            <p>
              Alameda · Contra Costa · Marin · Napa · San Francisco · San Mateo · Santa Clara ·
              Solano · Sonoma.
            </p>
          </div>

          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">
              Explore
            </div>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/reports"
                  className={`font-semibold text-[var(--stone-paper-light)] hover:underline ${FOCUS_RING}`}
                >
                  Research Reports →
                </Link>
              </li>
              <li>
                <a
                  href="/downloads/bay-evidence-vision-statement.pdf"
                  download
                  aria-label="Download the Bay Evidence Vision Statement PDF"
                  className={`font-semibold text-[var(--stone-paper-light)] hover:underline ${FOCUS_RING}`}
                >
                  Vision Statement (PDF) ↓
                </a>
              </li>
              <li>
                <Link
                  to="/library"
                  className={`font-semibold text-[var(--stone-paper-light)] hover:underline ${FOCUS_RING}`}
                >
                  Evidence Library →
                </Link>
              </li>
              <li>
                <Link
                  to="/records"
                  className={`font-semibold text-[var(--stone-paper-light)] hover:underline ${FOCUS_RING}`}
                >
                  Public Records Desk →
                </Link>
              </li>
              <li>
                <Link
                  to="/get-help"
                  className={`font-semibold text-[var(--stone-paper-light)] hover:underline ${FOCUS_RING}`}
                >
                  Get Help →
                </Link>
              </li>
              <li>
                <Link
                  to="/contribute"
                  className={`font-semibold text-[var(--stone-paper-light)] hover:underline ${FOCUS_RING}`}
                >
                  Contribute Information →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">
              Related Sites
            </div>
            <ul className="space-y-3">
              {PARTNER_SITES.map((partner) => (
                <li key={partner.href}>
                  <a
                    href={partner.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-semibold text-[var(--stone-paper-light)] hover:underline ${FOCUS_RING}`}
                  >
                    {partner.name} ↗
                  </a>
                  <div className="mt-1 text-xs">{partner.role}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[rgb(250_247_239_/_0.22)] py-5 text-center text-xs">
          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[var(--stone-paper-light)] underline underline-offset-4 ${FOCUS_RING}`}
          >
            Support the publication
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgb(250_247_239_/_0.22)] pt-5 font-mono text-[10px] uppercase tracking-wide text-[rgb(250_247_239_/_0.52)]">
          <span>© {new Date().getFullYear()} Bay Evidence</span>
          <nav
            aria-label="Publication policies"
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <Link
              to="/about-contact"
              className={`hover:text-[var(--stone-paper-light)] hover:underline ${FOCUS_RING}`}
            >
              About & Contact
            </Link>
            <Link
              to="/privacy"
              className={`hover:text-[var(--stone-paper-light)] hover:underline ${FOCUS_RING}`}
            >
              Privacy
            </Link>
            <Link
              to="/corrections"
              className={`hover:text-[var(--stone-paper-light)] hover:underline ${FOCUS_RING}`}
            >
              Corrections
            </Link>
          </nav>
          <span>Citizens Transparency Institute</span>
        </div>
      </div>
    </footer>
  );
}
