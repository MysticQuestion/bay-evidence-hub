import { Link } from "@tanstack/react-router";

import { GlobalSearch } from "@/components/global-search";

const SUPPORT_URL = "https://buymeacoffee.com/ericmichael";

const PRIMARY_NAV = [
  { to: "/questions", label: "Questions" },
  { to: "/library", label: "Evidence" },
  { to: "/data", label: "Data" },
  { to: "/data/comparisons", label: "Compare" },
  { to: "/counties", label: "Places" },
  { to: "/follow-the-money", label: "Money" },
  { to: "/documents", label: "Documents" },
  { to: "/timeline", label: "Chronology" },
  { to: "/reports", label: "Reports" },
  { to: "/citizens-transparency", label: "CTI" },
  { to: "/changes", label: "Updates" },
] as const;

const RESEARCH_NAV = [
  { to: "/corpus", label: "Research Corpus" },
  { to: "/collections", label: "Collections" },
  { to: "/research-domains", label: "Research Universe" },
  { to: "/dashboards", label: "Dashboards" },
  { to: "/changes", label: "What Changed?" },
  { to: "/evidence-brief", label: "Evidence Brief" },
  { to: "/systems-review", label: "Systems Review" },
  { to: "/week-in-evidence", label: "Week in Evidence" },
  { to: "/resources", label: "Resources" },
  { to: "/data-quality", label: "Data Quality" },
  { to: "/methodology", label: "Methodology" },
  { to: "/corrections", label: "Corrections" },
  { to: "/unknowns", label: "Unknowns" },
  { to: "/claims-evidence", label: "Claims vs Evidence" },
  { to: "/latest-intake", label: "Latest Intake" },
  { to: "/organizations", label: "Organizations" },
  { to: "/people", label: "People" },
  { to: "/providers", label: "Providers" },
  { to: "/properties", label: "Properties" },
  { to: "/graph", label: "Evidence Graph" },
  { to: "/publishers", label: "Institutions" },
  { to: "/journalism", label: "Journalism" },
  { to: "/watch-listen", label: "Watch & Listen" },
] as const;

const PARTNER_SITES = [
  {
    href: "https://oaklandstreets.live",
    name: "oaklandstreets.live",
    role: "Operational civic-intelligence platform for Oakland streets (STREETS ESN, Pure Street).",
  },
  {
    href: "https://www.oaklandca.gov/services/oak-311",
    name: "OAK 311",
    role: "City of Oakland service-request system.",
  },
] as const;

export function SiteHeader() {
  return (
    <header>
      <div className="stone-topline">
        <div className="stone-topline-inner mx-auto max-w-7xl px-6">
          <div className="font-mono text-[10px] uppercase tracking-wider">Vol. I · 2016–Present</div>
          <div className="stone-topline-center">Independent Bay Area evidence observatory</div>
          <nav aria-label="Public utility" className="flex items-center justify-end gap-4 text-xs">
            <GlobalSearch />
            <Link to="/community-input" className="hidden hover:text-foreground sm:inline">Contribute</Link>
            <Link to="/get-help" className="border border-[var(--stone-olive-dark)] px-2.5 py-1 font-semibold text-[var(--stone-olive-dark)] hover:bg-[var(--stone-olive-dark)] hover:text-[var(--stone-paper-light)]">Get Help</Link>
          </nav>
        </div>
      </div>

      <div className="stone-masthead">
        <div className="mx-auto max-w-7xl px-6">
          <Link to="/" className="block">
            <div className="stone-masthead-title">BAY EVIDENCE</div>
            <div className="stone-masthead-subtitle">Housing · Displacement · Public Systems · Evidence</div>
          </Link>
        </div>
      </div>

      <div className="stone-primary-nav">
        <div className="mx-auto max-w-7xl px-6">
          <nav aria-label="Primary" className="flex items-center justify-center gap-x-6 gap-y-2 overflow-x-auto py-3 text-xs font-semibold uppercase tracking-[0.08em] [scrollbar-width:none]">
            {PRIMARY_NAV.map((navItem) => (
              <Link
                key={navItem.to}
                to={navItem.to}
                className="whitespace-nowrap hover:text-[var(--stone-olive-dark)]"
                activeProps={{ className: "text-[var(--stone-olive-dark)] underline decoration-2 underline-offset-4" }}
              >
                {navItem.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="stone-research-band">
        <div className="mx-auto max-w-7xl px-6 py-2">
          <nav aria-label="Research index" className="flex gap-x-4 overflow-x-auto whitespace-nowrap pb-1 text-[11px] [scrollbar-width:thin]">
            <span className="sticky left-0 z-10 bg-[var(--stone-olive-soft)] pr-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--stone-olive-dark)]">Research Index</span>
            {RESEARCH_NAV.map((navItem) => (
              <Link
                key={navItem.to}
                to={navItem.to}
                className="text-muted-foreground hover:text-foreground"
                activeProps={{ className: "font-semibold text-foreground" }}
              >
                {navItem.label}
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
          <div className="font-serif text-4xl font-semibold tracking-[-0.05em] text-[var(--stone-paper-light)]">BAY EVIDENCE</div>
          <p className="mt-2 font-serif italic">The Bay Area observatory for housing, displacement, public systems, and evidence.</p>
        </div>

        <div className="grid gap-10 py-10 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">The Publication</div>
            <p className="max-w-sm leading-relaxed">
              A research library, data observatory, document archive, chronology, accountability desk, and continuously updated public-interest intelligence system across the nine-county Bay Area.
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wide">Eric-Michael Wilson II · Citizens Transparency Institute</p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed">
              Coverage: Alameda · Contra Costa · Marin · Napa · San Francisco · San Mateo · Santa Clara · Solano · Sonoma
            </p>
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-semibold text-[var(--stone-paper-light)] hover:underline"
            >
              Project support ↗
            </a>
            <span className="ml-2 text-xs">(not tax-deductible)</span>
          </div>

          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">Public Access</div>
            <ul className="space-y-3">
              <li><Link to="/search" className="font-semibold text-[var(--stone-paper-light)] hover:underline">Search Bay Evidence →</Link></li>
              <li><Link to="/get-help" className="font-semibold text-[var(--stone-paper-light)] hover:underline">Get Help →</Link></li>
              <li><Link to="/community-input" className="font-semibold text-[var(--stone-paper-light)] hover:underline">Contribute Context →</Link></li>
              <li><Link to="/citizens-transparency" className="font-semibold text-[var(--stone-paper-light)] hover:underline">Citizens Transparency Institute →</Link></li>
              <li><Link to="/about-contact" className="hover:text-[var(--stone-paper-light)]">About & contact</Link></li>
              <li><Link to="/privacy" className="hover:text-[var(--stone-paper-light)]">Privacy</Link></li>
            </ul>
          </div>

          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">Evidence Desk</div>
            <ul className="space-y-2">
              <li><Link to="/methodology" className="hover:text-[var(--stone-paper-light)]">Methodology</Link></li>
              <li><Link to="/corrections" className="hover:text-[var(--stone-paper-light)]">Corrections</Link></li>
              <li><Link to="/data-quality" className="hover:text-[var(--stone-paper-light)]">Data Quality</Link></li>
              <li><Link to="/unknowns" className="hover:text-[var(--stone-paper-light)]">Unknowns Registry</Link></li>
              <li><Link to="/contribute" className="hover:text-[var(--stone-paper-light)]">Contribute information</Link></li>
            </ul>
          </div>

          <div>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--stone-olive-soft)]">Related Systems</div>
            <ul className="space-y-3">
              {PARTNER_SITES.map((partner) => (
                <li key={partner.href}>
                  <a href={partner.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--stone-paper-light)] hover:underline">{partner.name} ↗</a>
                  <div className="mt-1 text-xs">{partner.role}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgb(250_247_239_/_0.22)] pt-5 font-mono text-[10px] uppercase tracking-wide text-[rgb(250_247_239_/_0.52)]">
          <span>© {new Date().getFullYear()} Bay Evidence</span>
          <span>Evidence is not decoration. Evidence is the product.</span>
        </div>
      </div>
    </footer>
  );
}
