import { Link } from "@tanstack/react-router";

const PRIMARY_NAV = [
  { to: "/questions", label: "Questions" },
  { to: "/library", label: "Library" },
  { to: "/corpus", label: "Corpus" },
  { to: "/data", label: "Data" },
  { to: "/counties", label: "Counties" },
  { to: "/money", label: "Money" },
  { to: "/timeline", label: "Timeline" },
  { to: "/methodology", label: "Methods" },
] as const;

const SECONDARY_NAV = [
  { to: "/documents", label: "Documents" },
  { to: "/entities", label: "Entities" },
  { to: "/organizations", label: "Organizations" },
  { to: "/people", label: "People" },
  { to: "/places", label: "Places" },
  { to: "/properties", label: "Facilities" },
  { to: "/programs", label: "Programs" },
  { to: "/providers", label: "Providers" },
  { to: "/contracts", label: "Contracts" },
  { to: "/spending", label: "Spending" },
  { to: "/collections", label: "Collections" },
  { to: "/counts", label: "Counts" },
  { to: "/housing-gap", label: "Housing gap" },
  { to: "/claims-evidence", label: "Claims" },
  { to: "/unknowns", label: "Unknowns" },
  { to: "/changes", label: "Changes" },
  { to: "/editorial", label: "Editorial" },
  { to: "/journalism", label: "Journalism" },
  { to: "/watch-listen", label: "Watch & Listen" },
  { to: "/publishers", label: "Publishers" },
  { to: "/sweeps", label: "Sweeps" },
  { to: "/oak-311", label: "311 live" },
  { to: "/sources", label: "Sources index" },
  { to: "/corrections", label: "Corrections" },
  { to: "/research-gaps", label: "Gaps" },
  { to: "/latest-intake", label: "Latest intake" },
  { to: "/about/design", label: "Design" },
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
    role: "City of Oakland service-request system — file an encampment report.",
  },
] as const;

export function SiteHeader() {
  return (
    <header className="rule-bottom bg-background">
      <div className="mx-auto max-w-7xl px-6 py-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
          <Link to="/" className="group flex flex-col leading-tight md:flex-row md:items-baseline md:gap-3">
            <span className="small-caps text-xs text-brick">Bay Evidence</span>
            <span className="font-serif text-lg text-foreground">
              Housing · Displacement · Public Systems · Evidence
            </span>
          </Link>
          <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {PRIMARY_NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-muted-foreground hover:text-brick"
                activeProps={{ className: "text-brick font-semibold" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <nav aria-label="Secondary" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-border/60 pt-3 text-xs text-muted-foreground">
          {SECONDARY_NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="hover:text-brick"
              activeProps={{ className: "text-brick font-semibold" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="rule-top mt-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-muted-foreground">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="small-caps mb-2 text-xs text-brick">Bay Evidence</div>
            <p className="max-w-sm">
              A public research observatory for housing, displacement, public
              systems, and evidence across the nine-county Bay Area, 2016–present.
              A program of the Citizens Transparency Institute. Every claim on
              this site links to its primary source.
            </p>
          </div>
          <div>
            <div className="small-caps mb-2 text-xs text-brick">Counties covered</div>
            <p className="max-w-md">
              Alameda · Contra Costa · Marin · Napa · San Francisco · San Mateo ·
              Santa Clara · Solano · Sonoma.
            </p>
          </div>
          <div>
            <div className="small-caps mb-2 text-xs text-brick">Partner sites</div>
            <ul className="space-y-2">
              {PARTNER_SITES.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brick hover:underline"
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
          © {new Date().getFullYear()} Bay Evidence · a program of the Citizens
          Transparency Institute.
        </div>
      </div>
    </footer>
  );
}
