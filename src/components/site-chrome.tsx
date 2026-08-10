import { Link } from "@tanstack/react-router";
import { GlobalSearch } from "@/components/global-search";

const SUPPORT_URL = "https://buymeacoffee.com/ericmichael";

const PRIMARY_NAV = [
  { to: "/questions", label: "Questions" },
  { to: "/library", label: "Evidence" },
  { to: "/data", label: "Data" },
  { to: "/counties", label: "Places" },
  { to: "/follow-the-money", label: "Money" },
  { to: "/documents", label: "Documents" },
  { to: "/timeline", label: "Chronology" },
] as const;

const RESEARCH_NAV = [
  { to: "/reports", label: "Research Reports" },
  { to: "/corpus", label: "Research Review" },
  { to: "/collections", label: "Collections" },
  { to: "/changes", label: "Updates" },
  { to: "/watch-listen", label: "Watch & Listen" },
  { to: "/resources", label: "Resources" },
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
      <div className="stone-topline">
        <div className="stone-topline-inner mx-auto max-w-7xl px-6">
          <div className="font-mono text-[10px] uppercase tracking-wider">
            Bay Area · 2016–Present
          </div>
          <div className="stone-topline-center">
            Housing · homelessness · displacement · public systems
          </div>
          <nav
            aria-label="Public utility"
            className="flex items-center justify-end gap-4 text-xs"
          >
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
          <Link
            to="/"
            aria-label="Bay Evidence home"
            className={`block ${FOCUS_RING}`}
          >
            <div className="stone-masthead-title">BAY EVIDENCE</div>
            <div className="stone-masthead-subtitle">
              Housing · Displacement · Public Systems · Evidence
            </div>
          </Link>
        </div>
      </div>

      <div className="stone-primary-nav">
        <div className="mx-auto max-w-7xl px-6">
          <nav
            aria-label="Primary"
            className="flex items-center justify-center gap-x-6 gap-y-2 overflow-x-auto py-3 text-xs font-semibold uppercase tracking-[0.08em] [scrollbar-width:none]"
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

      <div className="stone-research-band">
        <div className="mx-auto max-w-7xl px-6 py-2">
          <nav
            aria-label="More from Bay Evidence"
            className="flex justify-center gap-x-4 overflow-x-auto whitespace-nowrap pb-1 text-[11px] [scrollbar-width:thin]"
          >
            {RESEARCH_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-olive-dark)]"
                activeProps={{ className: "font-semibold text-foreground" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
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
            Independent research and public information about housing,
            homelessness, displacement, and public systems in the Bay Area.
          </p>
        </div>

        <div className="grid gap-10 py-10 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">
              About
            </div>
            <p className="max-w-sm leading-relaxed">
              Bay Evidence brings together research, public data, audits,
              official records, and accountability reporting across the
              nine-county San Francisco Bay Area.
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wide">
              Eric-Michael Wilson II · Citizens Transparency Institute
            </p>
          </div>

          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">
              Counties Covered
            </div>
            <p>
              Alameda · Contra Costa · Marin · Napa · San Francisco · San Mateo
              · Santa Clara · Solano · Sonoma.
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

        <div className="flex flex-col items-center gap-3 border-t border-[rgb(250_247_239_/_0.22)] pt-8 pb-4">
          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Support Bay Evidence through the project support account"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-paper-light)]"
          >
            <img
              src="/support-qr.svg"
              alt="Scan to open the Bay Evidence project support page"
              width={160}
              height={160}
              loading="lazy"
              className="h-[160px] w-[160px] rounded-md bg-white p-2"
            />
          </a>
          <div className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">
            Project support account · administered by Eric-Michael Wilson II
          </div>
          <div className="max-w-xl text-center text-xs leading-relaxed text-[rgb(250_247_239_/_0.68)]">
            Contributions support research, reporting, data work, publishing
            infrastructure, and related operating costs. They are not represented
            as tax-deductible charitable donations.
          </div>
          <Link
            to="/about-contact"
            className={`text-xs font-semibold text-[var(--stone-paper-light)] hover:underline ${FOCUS_RING}`}
          >
            Funding and institutional disclosure →
          </Link>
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
