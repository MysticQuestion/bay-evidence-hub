import { Link } from "@tanstack/react-router";

const PRIMARY_NAV = [
  { to: "/questions", label: "Questions" },
  { to: "/library", label: "Evidence Library" },
  { to: "/data", label: "Data" },
  { to: "/counties", label: "Places" },
  { to: "/follow-the-money", label: "Follow the Money" },
  { to: "/documents", label: "Documents" },
  { to: "/timeline", label: "Timeline" },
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
    <header className="rule-bottom bg-background/95 backdrop-blur-sm">
      <div className="border-b border-border bg-ink text-paper">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-wide text-paper/75">
            <span>9-county evidence observatory</span>
            <span className="hidden sm:inline">127 historical records · integrity protected</span>
          </div>
          <nav aria-label="Public utility" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/community-input" className="font-semibold text-paper hover:text-brick-soft">Contribute context</Link>
            <Link to="/get-help" className="border border-paper/45 px-3 py-1 font-semibold text-paper hover:border-paper hover:bg-paper hover:text-ink">Get Help</Link>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-5">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <Link to="/" className="group flex max-w-xl flex-col gap-1">
            <span className="small-caps text-xs text-brick">Bay Evidence</span>
            <span className="font-serif text-xl leading-tight text-foreground sm:text-2xl">
              Housing · Displacement · Public Systems · Evidence
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
              Citizens Transparency Institute · Bay Area public-interest infrastructure
            </span>
          </Link>
          <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
            {PRIMARY_NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="border-b border-transparent pb-1 text-muted-foreground hover:border-brick hover:text-brick focus-visible:outline-none"
                activeProps={{ className: "border-brick text-brick font-semibold" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-border bg-muted/35">
        <div className="mx-auto max-w-7xl px-6 py-2">
          <nav aria-label="Research index" className="flex gap-x-4 gap-y-2 overflow-x-auto whitespace-nowrap pb-1 text-xs [scrollbar-width:thin]">
            <span className="sticky left-0 z-10 bg-muted/95 pr-3 font-mono text-[10px] font-semibold uppercase tracking-wide text-brick">Research index</span>
            {RESEARCH_NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-muted-foreground hover:text-brick focus-visible:outline-none"
                activeProps={{ className: "text-brick font-semibold" }}
              >
                {n.label}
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
    <footer className="rule-top mt-24 bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-6 py-12 text-sm text-paper/70">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <div className="small-caps mb-3 text-xs text-brick-soft">Bay Evidence</div>
            <p className="max-w-sm leading-relaxed">
              A regional evidence observatory for housing instability, homelessness,
              displacement, and public systems across the nine-county Bay Area.
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wide">A program of the Citizens Transparency Institute.</p>
          </div>

          <div>
            <div className="small-caps mb-3 text-xs text-brick-soft">Public access</div>
            <ul className="space-y-3">
              <li><Link to="/get-help" className="font-semibold text-paper hover:text-brick-soft">Get Help →</Link><div className="mt-1 text-xs">Verified and clearly dated starting points for direct assistance.</div></li>
              <li><Link to="/community-input" className="font-semibold text-paper hover:text-brick-soft">Contribute Context →</Link><div className="mt-1 text-xs">Suggest sources, report changes, or identify evidence gaps.</div></li>
            </ul>
          </div>

          <div>
            <div className="small-caps mb-3 text-xs text-brick-soft">Evidence governance</div>
            <ul className="space-y-2">
              <li><Link to="/methodology" className="text-paper hover:text-brick-soft">Methodology</Link></li>
              <li><Link to="/corrections" className="text-paper hover:text-brick-soft">Corrections</Link></li>
              <li><Link to="/data-quality" className="text-paper hover:text-brick-soft">Data Quality</Link></li>
              <li><Link to="/unknowns" className="text-paper hover:text-brick-soft">Unknowns Registry</Link></li>
            </ul>
          </div>

          <div>
            <div className="small-caps mb-3 text-xs text-brick-soft">Related public systems</div>
            <ul className="space-y-3">
              {PARTNER_SITES.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-paper hover:text-brick-soft"
                  >
                    {p.name} ↗
                  </a>
                  <div className="mt-1 text-xs">{p.role}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-paper/20 pt-5 font-mono text-[10px] uppercase tracking-wide text-paper/50">
          <span>© {new Date().getFullYear()} Bay Evidence · Citizens Transparency Institute</span>
          <span>Evidence is not decoration. Evidence is the product.</span>
        </div>
      </div>
    </footer>
  );
}
