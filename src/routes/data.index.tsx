import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";

const SECTIONS = [
  { to: "/data/indicators", label: "Indicators", note: "Registry of every metric Bay Evidence tracks — definition, unit, geography, cadence, primary source." },
  { to: "/data/dashboards", label: "Dashboards", note: "30-dashboard roadmap. LIVE, PARTIAL, or PLANNED, honestly labelled." },
  { to: "/data/maps", label: "Maps", note: "Geographic views. Coverage developing." },
  { to: "/data/comparisons", label: "Comparisons", note: "Structured cross-jurisdiction comparisons. Coverage developing." },
  { to: "/data/explorer", label: "Explorer", note: "Ad-hoc query over the structured records already published." },
  { to: "/data/downloads", label: "Downloads", note: "CSV / JSON exports and citation-friendly bundles." },
  { to: "/data/quality", label: "Data quality", note: "The Data Quality Observatory — freshness, method breaks, comparability warnings." },
] as const;

export const Route = createFileRoute("/data/")({
  head: () => ({
    meta: [
      { title: "Data observatory — Bay Evidence" },
      { name: "description", content: "Indicators, dashboards, maps, comparisons, explorer, downloads, and the Data Quality Observatory." },
      { property: "og:title", content: "Data observatory · Bay Evidence" },
      { property: "og:description", content: "The Bay Evidence data observatory — indicators, dashboards, maps, explorer, downloads, and data quality." },
    ],
  }),
  component: DataIndex,
});

function DataIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Data observatory"
        title="Data"
        lede="Bay Evidence treats every metric as a definition + provenance, not a number. A live value is displayed only when a primary source and method are documented."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Data integrity commitment">
          Bay Evidence never invents indicator values. If we do not yet have
          primary-source data for a metric, the indicator's registry entry is
          published with the source we would use, and the value is marked
          <span className="font-mono"> data integration pending</span>.
        </MethodCallout>

        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((s) => (
            <li key={s.to}>
              <Link to={s.to} className="catalog-card hover:catalog-card-hover block h-full">
                <div className="small-caps text-xs text-brick">{s.label}</div>
                <p className="mt-2 text-sm text-foreground/85">{s.note}</p>
                <div className="mt-3 text-xs font-semibold text-brick">Open →</div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
