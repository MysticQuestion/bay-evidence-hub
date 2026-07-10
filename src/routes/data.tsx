import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/data")({
  head: () => ({ meta: [{ title: "Data Observatory · Bay Evidence" }] }),
  component: DataPage,
});

const PRODUCTS = [
  ["Indicator Registry", "/data/indicators", "Definitions, units, source systems, frequency, limitations, and comparability warnings."],
  ["Dashboard Library", "/dashboards", "Thirty planned public data products with honest PARTIAL and PLANNED states."],
  ["Maps", "/data/maps", "Geographic analysis architecture across region, county, CoC, city, district, tract, neighborhood, corridor, and facility."],
  ["Comparisons", "/data/comparisons", "Cross-county and cross-jurisdiction comparison principles and comparability gates."],
  ["Data Explorer", "/data/explorer", "Query and filter the currently integrated structured evidence records."],
  ["Downloads", "/data/downloads", "Export the canonical corpus index as CSV or JSON for reuse and analysis."],
  ["Data Quality", "/data-quality", "Method version, revision history, exclusions, missingness, comparability, and review state."],
] as const;

function DataPage() {
  return (
    <>
      <PageHeader
        eyebrow="Bay Data Observatory"
        title="Data with definitions, provenance, and comparability controls"
        lede="The observatory separates metadata architecture from integrated quantitative series. It publishes what an indicator means and what evidence is required before it pretends every dashboard is complete."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          {PRODUCTS.map(([name, to, description]) => (
            <article key={name} className="bg-background p-6">
              <h2 className="font-serif text-2xl">{name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">{description}</p>
              <Link to={to} className="mt-5 inline-block text-sm font-semibold text-brick hover:underline">Open →</Link>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
