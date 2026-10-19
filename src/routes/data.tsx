import { createFileRoute, Link } from "@tanstack/react-router";
import { DataFigure, PageHeader } from "@/components/editorial";
import { PIT_LOCAL_2026, REGIONAL_2026_SYNTHESIS } from "@/lib/data/pit-local-2026";

export const Route = createFileRoute("/data")({
  head: () => ({
    meta: [
      { title: "Data · Bay Evidence" },
      {
        name: "description",
        content:
          "Counts, indicators, comparisons, source exploration, downloads, and data-quality guidance for Bay Evidence core coverage in Alameda, San Francisco, and Contra Costa.",
      },
    ],
    links: [{ rel: "canonical", href: "/data" }],
  }),
  component: DataPage,
});

const PRODUCTS = [
  [
    "Indicators",
    "/data/indicators",
    "Definitions, units, source systems, update frequency, and limits for the measures used across Bay Evidence.",
  ],
  [
    "Comparisons",
    "/data/comparisons",
    "Cross-county and cross-jurisdiction comparisons with clear warnings when measures are not directly comparable.",
  ],
  [
    "Source Explorer",
    "/data/explorer",
    "See how verified sources are distributed by year, publisher, geography, and broad source type.",
  ],
  [
    "Downloads",
    "/data/downloads",
    "Export the verified public source list as CSV or JSON for research and independent analysis.",
  ],
  [
    "Data Quality",
    "/data-quality",
    "Understand revisions, exclusions, missing data, methodology changes, and limits on comparison.",
  ],
] as const;

function DataPage() {
  const pitRows = PIT_LOCAL_2026.filter((row) => typeof row.total === "number");
  const maxPit = Math.max(...pitRows.map((row) => row.total ?? 0), 1);

  return (
    <>
      <PageHeader
        eyebrow="Data"
        title="Counts, indicators, comparisons, and change over time"
        lede="Use public data carefully. A count, rate, service total, spending figure, or housing outcome means little without its definition, geography, time period, and method."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="mb-10 grid gap-6 border-y border-border py-7 md:grid-cols-[1fr_20rem]">
          <p className="font-serif text-2xl leading-relaxed">
            The central data question is not simply “what is the number?” It is whether two numbers
            describe the same population, geography, period, and method well enough to support
            comparison.
          </p>
          <div className="text-sm leading-relaxed text-muted-foreground">
            Point-in-Time counts, HMIS service records, housing inventories, budgets, contracts, and
            program outcomes answer different questions. Bay Evidence keeps those distinctions
            visible.
          </div>
        </section>

        <section className="mb-10">
          <DataFigure
            title="Local 2026 Point-in-Time totals, where a county released one"
            geography="Bay Area counties"
            period="January 2026 counts; Alameda primary release, other rows July synthesis"
            unit="People counted · local estimate, not a census"
            verified="Alameda: 2026-10-19; other rows: 2026-07-24"
            source="Alameda County Health initial-results sheet; regional synthesis for other counties. Separate from the standardized HUD CoC series."
            caveat="Methods differ by county. San Francisco changed enumeration timing and is not shown as a standalone bar because the current local source note does not carry one. The six-county regional figure should not be added to the bars below."
          >
            <div
              className="pit-bars"
              role="img"
              aria-label="Bar comparison of released 2026 local Point-in-Time totals for Alameda, Contra Costa, San Mateo, Sonoma, and Napa."
            >
              {pitRows.map((note) => (
                <div key={note.slug} className="pit-bar">
                  <span>{note.county}</span>
                  <i style={{ width: Math.max(4, ((note.total ?? 0) / maxPit) * 100) + "%" }} />
                  <strong>{(note.total ?? 0).toLocaleString("en-US")}</strong>
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[.08em] text-muted-foreground">
              Six-county synthesis: about {REGIONAL_2026_SYNTHESIS.totalApprox.toLocaleString("en-US")} · prior synthesis about {REGIONAL_2026_SYNTHESIS.priorApprox.toLocaleString("en-US")} · not comparable bar-for-bar with the county rows
            </p>
            <a
              href={REGIONAL_2026_SYNTHESIS.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-xs font-semibold text-brick hover:underline"
            >
              Open regional source synthesis ↗
            </a>
            <p className="mt-3 text-xs">
              <a href={PIT_LOCAL_2026[0].sourceUrl} className="underline">Alameda primary record</a>
              {" · "}<a href="/corrections#COR-006" className="underline">October 19 correction</a>
            </p>
          </DataFigure>
        </section>

        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          {PRODUCTS.map(([name, to, description]) => (
            <article key={name} className="bg-background p-6">
              <h2 className="font-serif text-2xl">{name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">{description}</p>
              <Link
                to={to}
                className="mt-5 inline-block text-sm font-semibold text-brick hover:underline"
              >
                Open →
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-8 border-l-4 border-brick pl-4 text-sm leading-relaxed text-muted-foreground">
          Geographic visualization will return only when Bay Evidence has an actual map product
          worth publishing. The former placeholder route now redirects here rather than presenting
          an unfinished room.
        </p>
      </main>
    </>
  );
}
