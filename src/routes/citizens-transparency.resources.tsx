import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { CtiOsintLibrary } from "@/components/CtiOsintLibrary";
import { CTI_NAV } from "@/lib/cti-guides";
import { CTI_CATEGORIES, CTI_RESOURCES } from "@/lib/cti-resources";
import { CTI_OSINT_TOOLS } from "@/lib/cti-osint-tools";

export const Route = createFileRoute("/citizens-transparency/resources")({
  head: () => ({
    meta: [
      { title: "Resource Library · Citizens Transparency Institute" },
      {
        name: "description",
        content:
          "CTI's searchable public-records, government-data, court, financial, company, OSINT, credit, identity, and background-report research library.",
      },
    ],
  }),
  component: CtiResourcesPage,
});

function CtiResourcesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [access, setAccess] = useState("All");

  const resources = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return CTI_RESOURCES.filter((resource) => {
      const haystack =
        `${resource.name} ${resource.description} ${resource.category} ${resource.level} ${resource.access} ${resource.note || ""}`.toLowerCase();
      return (
        (!needle || haystack.includes(needle)) &&
        (category === "All" || resource.category === category) &&
        (level === "All" || resource.level === level) &&
        (access === "All" || resource.access === access)
      );
    });
  }, [access, category, level, query]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-[var(--stone-ink)] text-[var(--stone-paper)]">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <Link
            to="/citizens-transparency"
            className="font-mono text-[10px] uppercase tracking-[.2em] text-[var(--stone-paper)]/70 hover:text-[var(--stone-paper)]"
          >
            Citizens Transparency Institute
          </Link>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-[.2em] text-[var(--stone-rust-light)]">
                Research desk
              </div>
              <h1 className="mt-4 max-w-5xl font-serif text-5xl leading-[1] text-[var(--stone-paper)] sm:text-7xl">
                Resource library + OSINT field manual
              </h1>
            </div>
            <p className="border-l border-[var(--stone-paper)]/25 pl-6 font-serif text-xl leading-relaxed text-[var(--stone-paper)]/80">
              Official starting points, specialist research services, and {CTI_OSINT_TOOLS.length}{" "}
              documented OSINT tools with worked procedures.
            </p>
          </div>
        </div>
      </header>

      <nav
        className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur"
        aria-label="CTI section navigation"
      >
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-2">
          {CTI_NAV.map(([label, to]) => (
            <a
              key={to}
              href={to}
              className="inline-flex min-h-11 shrink-0 items-center px-3 font-mono text-[10px] uppercase tracking-[.11em] hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      <main>
        <section className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid gap-8 border-b border-border pb-8 lg:grid-cols-[.65fr_1.35fr]">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.18em] text-brick">
                Verified entry points
              </div>
              <div className="mt-3 font-mono text-xs text-muted-foreground">
                {CTI_RESOURCES.length} institutional + civic resources
              </div>
            </div>
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl">
                Start with the record system closest to the fact.
              </h2>
              <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
                Government and official sources are labeled. Independent tools are useful for
                discovery and analysis, but consequential findings should be traced to the
                originating filing, dataset, case, post, transaction, image, or record whenever
                possible.
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-3 md:grid-cols-4">
            <label className="relative">
              <span className="sr-only">Search resources</span>
              <Search
                className="absolute left-3 top-3.5 text-muted-foreground"
                size={16}
                aria-hidden="true"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search records, courts, companies…"
                className="min-h-11 w-full border border-border bg-background pl-10 pr-3 text-sm"
              />
            </label>
            <select
              aria-label="Category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="min-h-11 border border-border bg-background px-3 text-sm"
            >
              <option>All</option>
              {CTI_CATEGORIES.filter((item) => item !== "All").map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <select
              aria-label="Jurisdiction"
              value={level}
              onChange={(event) => setLevel(event.target.value)}
              className="min-h-11 border border-border bg-background px-3 text-sm"
            >
              {["All", "Local", "Regional", "California", "Federal", "General"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <select
              aria-label="Authority"
              value={access}
              onChange={(event) => setAccess(event.target.value)}
              className="min-h-11 border border-border bg-background px-3 text-sm"
            >
              {["All", "Official", "Independent"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="mt-5 flex items-center justify-between border-b border-border pb-3 font-mono text-[10px] uppercase tracking-[.12em] text-muted-foreground">
            <span>{resources.length} matching resources</span>
            <span>Procedures and links change; verify at time of use</span>
          </div>

          <div className="divide-y divide-border">
            {resources.map((resource) => (
              <a
                key={resource.url}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 py-6 hover:bg-muted/30 md:grid-cols-[1fr_1.5fr_auto]"
              >
                <div>
                  <h3 className="font-serif text-2xl group-hover:text-brick">{resource.name}</h3>
                  <div className="mt-2 flex flex-wrap gap-2 font-mono text-[9px] uppercase tracking-[.1em] text-brick">
                    <span>{resource.category}</span>
                    <span>· {resource.level}</span>
                    <span>· {resource.access}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {resource.description}
                  </p>
                  {resource.note && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      Access note: {resource.note}
                    </p>
                  )}
                </div>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>

        <CtiOsintLibrary compact />
      </main>

      <footer className="border-t border-border bg-muted/20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-10 text-sm">
          <p className="max-w-2xl text-muted-foreground">
            Link inclusion is an entry point, not endorsement of every claim made by a service.
            Sensitive data should be minimized and consequential findings independently
            corroborated.
          </p>
          <Link
            to="/citizens-transparency/osint"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-brick"
          >
            OSINT method <ArrowRight size={15} />
          </Link>
        </div>
      </footer>
    </div>
  );
}
