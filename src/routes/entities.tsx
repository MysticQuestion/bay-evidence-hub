import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";

const ENTITY_KINDS = [
  { to: "/organizations", label: "Organizations", note: "Agencies, CoCs, funders, audit bodies, research institutions." },
  { to: "/people", label: "People", note: "Institutional responsibility only — role, tenure, decision power." },
  { to: "/places", label: "Places", note: "Region → county → CoC → city → district → neighborhood." },
  { to: "/properties", label: "Properties / facilities", note: "PSH, interim, shelter, navigation, safe parking, tiny homes." },
  { to: "/programs", label: "Programs", note: "Named public programs and their evidentiary footprint." },
  { to: "/documents", label: "Documents", note: "Audits, grand jury reports, government reports, contracts, court filings." },
] as const;

export const Route = createFileRoute("/entities")({
  head: () => ({
    meta: [
      { title: "Entities — the Bay Evidence knowledge graph" },
      { name: "description", content: "The public knowledge-graph substrate: organizations, people, places, properties, programs, documents. Only relationships present in structured records are surfaced." },
      { property: "og:title", content: "Entities · Bay Evidence" },
      { property: "og:description", content: "The public knowledge-graph substrate. Only documented relationships are shown." },
    ],
  }),
  component: EntitiesIndex,
});

function EntitiesIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Knowledge graph"
        title="Entities"
        lede="The public substrate that lets Bay Evidence grow from a source list into an interconnected regional record. Only relationships that exist in structured records are surfaced; everything else is marked ‘relationship not yet documented.’"
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="North-star relationship model">
          People → housing loss events → places → agencies → programs → service
          episodes → funding → contracts → properties → interventions →
          outcomes → research findings → policies → political decisions. We
          scaffold the schema today; we never fabricate a link between two
          entities to make the graph look denser than it is.
        </MethodCallout>

        <SectionHeading title="Entity types" />
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {ENTITY_KINDS.map((e) => (
            <li key={e.to}>
              <Link to={e.to} className="catalog-card hover:catalog-card-hover block h-full">
                <div className="small-caps text-xs text-brick">{e.label}</div>
                <p className="mt-2 text-sm text-foreground/85">{e.note}</p>
                <div className="mt-3 text-xs font-semibold text-brick">Open registry →</div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
