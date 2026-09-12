import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { EditorialImage } from "@/components/editorial-image";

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
  return (
    <>
      <PageHeader
        eyebrow="Data"
        title="Counts, indicators, comparisons, and change over time"
        lede="Use public data carefully. A count, rate, service total, spending figure, or housing outcome means little without its definition, geography, time period, and method."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <EditorialImage image={EDITORIAL_IMAGES.city} ratio="wide" className="mb-10" />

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
