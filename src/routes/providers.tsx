import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";
import { PROVIDERS } from "@/lib/data/providers";

export const Route = createFileRoute("/providers")({
  head: () => ({
    meta: [
      { title: "Providers — Bay Evidence provider performance registry" },
      { name: "description", content: "A documented comparative record of Bay Area homelessness service providers. Cost per person served, cost per placement, retention, occupancy, staff vacancy, and contract compliance. No scores until source data supports them." },
      { property: "og:title", content: "Providers · Bay Evidence" },
      { property: "og:description", content: "A documented comparative record, not a scorecard. No scores until methodology and source data support them." },
    ],
  }),
  component: ProvidersPage,
});

function ProvidersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Comparative record"
        title="Providers"
        lede="Bay Evidence is building a documented comparative record of Bay Area homelessness service providers — not a scorecard. Fields include cost per person served, cost per placement retained at 12 months, negative-exit rate, occupancy, staff vacancy, complaint resolution, and contract compliance."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="No score without evidence">
          Bay Evidence will not publish rankings or scores until methodology
          and source data support them. Provider records will appear as
          contract-level and HMIS-level data are systematically obtained.
        </MethodCallout>
        {PROVIDERS.length === 0 && (
          <div className="rule-top rule-bottom py-10 text-center text-sm text-muted-foreground">
            No provider records published yet. Schema is live.
          </div>
        )}
      </div>
    </>
  );
}
