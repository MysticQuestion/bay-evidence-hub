import { Link } from "@tanstack/react-router";

const NAV = [
  { to: "/counts", label: "Counts" },
  { to: "/housing-gap", label: "Housing gap" },
  { to: "/spending", label: "Spending" },
  { to: "/sweeps", label: "Sweeps" },
  { to: "/oak-311", label: "311 live" },
  { to: "/programs", label: "Programs" },
  { to: "/sources", label: "Sources" },
  { to: "/journalism", label: "Journalism" },
  { to: "/watch-listen", label: "Watch & Listen" },
  { to: "/timeline", label: "Timeline" },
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
          <Link to="/" className="group flex items-baseline gap-3">
            <span className="small-caps text-xs text-brick">BAHEC</span>
            <span className="font-serif text-lg leading-tight text-foreground">
              Bay Area Homelessness Evidence Center
            </span>
          </Link>
          <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {NAV.map((n) => (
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
            <div className="small-caps mb-2 text-xs text-brick">BAHEC</div>
            <p className="max-w-sm">
              Homelessness data, programs, and reporting for the nine Bay Area
              counties, 2016–present. Every claim on this site links to its
              primary source.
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
          © {new Date().getFullYear()} Bay Area Homelessness Evidence Center.
        </div>
      </div>
    </footer>
  );
}
