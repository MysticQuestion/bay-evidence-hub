import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";
import { INDICATORS, INDICATOR_STATUS_LABEL, type IndicatorStatus } from "@/lib/data/indicators";
import { RESEARCH_DOMAINS } from "@/lib/data/domains";

export const Route = createFileRoute("/data/indicators")({
  head: () => ({
    meta: [
      { title: "Indicators registry — Bay Evidence" },
      { name: "description", content: "Every metric Bay Evidence tracks — definition, unit, geography, cadence, primary source, and current data-integration status." },
      { property: "og:title", content: "Indicators · Bay Evidence" },
      { property: "og:description", content: "Every metric tracked by Bay Evidence with its definition and primary source." },
    ],
  }),
  component: IndicatorsPage,
});

const STATUS_STYLE: Record<IndicatorStatus, string> = {
  LIVE: "border-emerald-700 text-emerald-800",
  DATA_INTEGRATION_PENDING: "border-amber-700 text-amber-800",
  SOURCE_NEEDED: "border-brick text-brick",
  UNDER_REVIEW: "border-border text-muted-foreground",
};

function IndicatorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Data observatory"
        title="Indicators registry"
        lede={`${INDICATORS.length} indicators registered. Each is a definition + provenance, not a number. Values render only when a primary source is documented.`}
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Reading the status">
          <span className="font-mono">LIVE</span> = value is displayed on a Bay
          Evidence page.{" "}
          <span className="font-mono">DATA_INTEGRATION_PENDING</span> = primary
          source is known, ingestion pending.{" "}
          <span className="font-mono">SOURCE_NEEDED</span> = no comprehensive
          public source currently exists; see the Unknowns Registry.
        </MethodCallout>

        <SectionHeading title="Registered indicators" />
        <ul className="divide-y divide-border rule-top rule-bottom">
          {INDICATORS.map((i) => {
            const dom = RESEARCH_DOMAINS.find((d) => d.slug === i.domainSlug);
            return (
              <li key={i.slug} className="py-4">
                <div className="flex flex-wrap items-baseline gap-2 text-xs text-muted-foreground">
                  <span className={`rounded-sm border px-1.5 py-0.5 font-mono text-[10px] ${STATUS_STYLE[i.status]}`}>
                    {INDICATOR_STATUS_LABEL[i.status]}
                  </span>
                  <span>·</span>
                  <span>{i.geography}</span>
                  <span>·</span>
                  <span>{i.frequency}</span>
                  <span>·</span>
                  <span>unit: {i.unit}</span>
                </div>
                <div className="mt-1 font-serif text-lg text-foreground">{i.name}</div>
                <p className="mt-1 text-sm text-foreground/85">{i.definition}</p>
                <div className="mt-1 text-xs text-muted-foreground">
                  Primary source: {i.primarySource}
                  {dom && <> · Domain: {dom.name}</>}
                </div>
                {i.comparabilityWarning && <div className="mt-1 text-xs italic text-amber-900">Comparability: {i.comparabilityWarning}</div>}
                {i.liveViewRoute && (
                  <div className="mt-2 text-xs">
                    <Link to={i.liveViewRoute} className="font-semibold text-brick hover:underline">Open live view →</Link>
                    {i.liveViewNote && <span className="ml-2 text-muted-foreground">{i.liveViewNote}</span>}
                  </div>
                )}
                {i.status === "SOURCE_NEEDED" && (
                  <div className="mt-2 text-xs">
                    <Link to="/unknowns" className="text-brick hover:underline">See related unknown →</Link>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
