import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";

export const Route = createFileRoute("/data/comparisons")({
  head: () => ({
    meta: [
      { title: "Comparisons — cross-jurisdiction views · Bay Evidence" },
      { name: "description", content: "Structured cross-jurisdiction comparisons across the nine counties. Coverage developing; PIT and RHNA comparisons already available." },
      { property: "og:title", content: "Comparisons · Bay Evidence" },
      { property: "og:description", content: "Structured cross-jurisdiction comparisons. Coverage developing." },
    ],
  }),
  component: ComparisonsPage,
});

function ComparisonsPage() {
  return (
    <>
      <PageHeader eyebrow="Data observatory" title="Comparisons" lede="Structured cross-jurisdiction comparisons — with comparability warnings preserved." />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Comparability is a first-class concern">
          Cross-county comparisons routinely mislead because CoCs use
          different PIT methodologies, cycle timings, and inclusion rules.
          Every comparison view will surface the comparability warning
          alongside the numbers.
        </MethodCallout>
        <ul className="mt-6 space-y-3 text-sm">
          <li><Link to="/counts" className="font-semibold text-brick hover:underline">PIT counts by county →</Link></li>
          <li><Link to="/housing-gap" className="font-semibold text-brick hover:underline">RHNA 6th-cycle by county →</Link></li>
          <li><Link to="/spending" className="font-semibold text-brick hover:underline">State awards by county →</Link></li>
        </ul>
      </div>
    </>
  );
}
