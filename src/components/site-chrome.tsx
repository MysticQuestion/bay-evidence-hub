import { Link } from "@tanstack/react-router";

const NAV = [
  { to: "/library", label: "Evidence Library" },
  { to: "/counts", label: "Counts" },
  { to: "/housing-gap", label: "Housing gap" },
  { to: "/spending", label: "Follow the money" },
  { to: "/sweeps", label: "Sweeps" },
  { to: "/oak-311", label: "311 live" },
  { to: "/programs", label: "Programs" },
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
    role: "City of Oakland service-request system.",
  },
] as const;

export function SiteHeader() {
  return (
    <header className="rule-bottom bg-background">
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
          <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {NAV.map((n) => (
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
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="small-caps mb-2 text-xs text-brick">Bay Evidence</div>
            <p className="max-w-sm">
              A regional evidence observatory for housing instability, homelessness,
              displacement, and public systems across the nine-county Bay Area.
            </p>
            <p className="mt-2 text-xs">
              A program of the Citizens Transparency Institute.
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
