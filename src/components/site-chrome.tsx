import { Link } from "@tanstack/react-router";

const NAV = [
  { to: "/library", label: "Library" },
  { to: "/timeline", label: "Timeline" },
  { to: "/data", label: "Data" },
  { to: "/research", label: "Research" },
  { to: "/journalism", label: "Journalism" },
  { to: "/watch-listen", label: "Watch / Listen" },
  { to: "/collections", label: "Collections" },
  { to: "/methodology", label: "Methodology" },
  { to: "/about", label: "About" },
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
              Research infrastructure for understanding homelessness across the
              nine-county Bay Area, 2016–present.
            </p>
          </div>
          <div>
            <div className="small-caps mb-2 text-xs">Disclosure</div>
            <p className="max-w-sm">
              Link status means the publisher or institutional URL responded
              during verification; it does not imply endorsement of every claim.
            </p>
          </div>
          <div>
            <div className="small-caps mb-2 text-xs">Method note</div>
            <p className="max-w-sm">
              PIT counts are single-night estimates. They must not be treated as
              the total number of people experiencing homelessness over a year.
              Distinguish PIT, HIC, HMIS, and longitudinal studies.
            </p>
          </div>
        </div>
        <div className="rule-top mt-8 pt-4 text-xs">
          © {new Date().getFullYear()} Bay Area Homelessness Evidence Center.
          A public research project. Not affiliated with any government agency.
        </div>
      </div>
    </footer>
  );
}
