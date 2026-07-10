import { Link } from "@tanstack/react-router";
import { GlobalSearch } from "@/components/global-search";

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
  { to: "/contribute", label: "Community Input" },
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
    <header className="rule-bottom bg-background">
      {/* Utility bar — Get Help prominent at top */}
      <div className="border-b border-border bg-brick px-6 py-1.5">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-xs">
          <span className="text-primary-foreground/80">
            Bay Evidence · Nine-county housing instability observatory
          </span>
          <Link
            to="/get-help"
            className="font-semibold text-primary-foreground underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
            aria-label="Get help with housing, shelter, food, and crisis resources"
          >
            Get Help ↗
          </Link>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <Link to="/" className="group flex max-w-xl flex-col gap-1">
            <span className="small-caps text-xs text-brick">Bay Evidence</span>
            <span className="font-serif text-lg leading-tight text-foreground">
              Housing · Displacement · Public Systems · Evidence
            </span>
            <span className="text-xs text-muted-foreground">
              A program of the Citizens Transparency Institute
            </span>
          </Link>
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            {PRIMARY_NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-muted-foreground hover:text-brick focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
                activeProps={{ className: "text-brick font-semibold" }}
              >
                {n.label}
              </Link>
            ))}
            <GlobalSearch />
          </nav>
        </div>
      </div>
      <div className="border-t border-border bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 py-2">
          <nav
            aria-label="Research index"
            className="flex gap-x-4 gap-y-2 overflow-x-auto whitespace-nowrap text-xs"
          >
            {RESEARCH_NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-muted-foreground hover:text-brick focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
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
    <footer className="rule-top mt-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-muted-foreground">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="small-caps mb-2 text-xs text-brick">Bay Evidence</div>
            <p className="max-w-sm">
              A regional evidence observatory for housing instability, homelessness, displacement,
              and public systems across the nine-county Bay Area.
            </p>
            <p className="mt-2 text-xs">A program of the Citizens Transparency Institute.</p>
          </div>
          <div>
            <div className="small-caps mb-2 text-xs text-brick">Counties covered</div>
            <p className="max-w-md">
              Alameda · Contra Costa · Marin · Napa · San Francisco · San Mateo · Santa Clara ·
              Solano · Sonoma.
            </p>
          </div>
          <div>
            <div className="small-caps mb-2 text-xs text-brick">Participate</div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/get-help"
                  className="font-semibold text-brick hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
                >
                  Get Help
                </Link>
                <div className="text-xs">Housing, food, health, and crisis resources.</div>
              </li>
              <li>
                <Link
                  to="/contribute"
                  className="font-semibold text-brick hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
                >
                  Community Input
                </Link>
                <div className="text-xs">Suggest sources, report changes, add context.</div>
              </li>
            </ul>
          </div>
          <div>
            <div className="small-caps mb-2 text-xs text-brick">Related public systems</div>
            <ul className="space-y-2">
              {PARTNER_SITES.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brick hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
                  >
                    {p.name} ↗
                  </a>
                  <div className="text-xs">{p.role}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="rule-top mt-8 pt-4 text-xs">
          © {new Date().getFullYear()} Bay Evidence · Citizens Transparency Institute.
        </div>
      </div>
    </footer>
  );
}
