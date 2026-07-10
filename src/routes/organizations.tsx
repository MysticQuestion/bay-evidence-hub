import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, SectionHeading, MethodCallout } from "@/components/editorial";
import { ORGANIZATIONS } from "@/lib/data/entities";

export const Route = createFileRoute("/organizations")({
  head: () => ({
    meta: [
      { title: "Organizations — Bay Evidence institutional registry" },
      { name: "description", content: "Federal, state, regional, county, and city agencies plus CoCs, audit bodies, and research institutions that shape Bay Area housing and homelessness policy." },
      { property: "og:title", content: "Organizations · Bay Evidence" },
      { property: "og:description", content: "Federal, state, regional, county, and city institutions plus CoCs, audit bodies, and research institutions." },
    ],
  }),
  component: OrgIndex,
});

function OrgIndex() {
  const byKind = ORGANIZATIONS.reduce<Record<string, typeof ORGANIZATIONS>>((acc, o) => {
    (acc[o.kind] = acc[o.kind] || []).push(o);
    return acc;
  }, {});
  return (
    <>
      <PageHeader
        eyebrow="Institutional registry"
        title="Organizations"
        lede="The public institutions and research bodies whose decisions, dollars, audits, and datasets shape Bay Area homelessness response."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Coverage">
          The registry today includes federal, state, regional, and lead
          county/city agencies plus principal audit and research bodies. Deeper
          organizational fields (mandate, leadership, budget, contracts,
          oversight, public-records contacts, audits, controversies) are being
          filled in progressively from the audit and grand-jury record.
          Relationships between organizations are only rendered when documented.
        </MethodCallout>

        {Object.entries(byKind).map(([kind, list]) => (
          <section key={kind} className="mt-10">
            <SectionHeading title={KIND_LABEL[kind] ?? kind} />
            <ul className="divide-y divide-border rule-top rule-bottom">
              {list.map((o) => (
                <li key={o.slug} className="py-4">
                  <div className="flex flex-wrap items-baseline gap-2 text-xs text-muted-foreground">
                    <span className="uppercase tracking-wider">{o.jurisdiction}</span>
                    <span>·</span>
                    <span>{o.coverage === "documented" ? "documented" : "coverage developing"}</span>
                  </div>
                  <div className="mt-1 font-serif text-lg text-foreground">
                    {o.homepage ? (
                      <a href={o.homepage} target="_blank" rel="noopener noreferrer" className="hover:text-brick">
                        {o.name} ↗
                      </a>
                    ) : o.name}
                  </div>
                  <p className="mt-1 text-sm text-foreground/85">{o.mandate}</p>
                  {o.notes && <p className="mt-1 text-xs text-muted-foreground">{o.notes}</p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

const KIND_LABEL: Record<string, string> = {
  "federal-agency": "Federal agencies",
  "state-agency": "State agencies",
  "regional-body": "Regional bodies",
  "county-agency": "County agencies",
  "city-agency": "City agencies",
  coc: "Continuums of Care",
  "audit-body": "Audit & oversight bodies",
  "policy-institute": "Policy & research institutes",
  nonprofit: "Nonprofits",
};
