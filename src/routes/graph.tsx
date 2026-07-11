import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { GRAPH_CHAIN } from "@/lib/accountability-architecture";

export const Route = createFileRoute("/graph")({
  head: () => ({ meta: [{ title: "Evidence Graph · Bay Evidence" }] }),
  component: EvidenceGraphPage,
});

function EvidenceGraphPage() {
  return (
    <>
      <PageHeader
        eyebrow="Regional evidence graph"
        title="Connect evidence without inventing relationships"
        lede="The long-term Bay Evidence model is a knowledge graph linking housing loss, geography, institutions, programs, funding, contracts, properties, interventions, outcomes, research, policies, and political decisions."
      />
      <main className="mx-auto max-w-6xl px-6 py-10 space-y-12">
        <section>
          <div className="flex flex-wrap items-center gap-2">
            {GRAPH_CHAIN.map((node, index) => (
              <span key={node} className="contents">
                <span className="rounded-sm border border-border bg-background px-3 py-2 font-serif text-base">
                  {node}
                </span>
                {index < GRAPH_CHAIN.length - 1 && (
                  <span aria-hidden="true" className="text-muted-foreground">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl">What the graph can answer</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border text-sm leading-relaxed">
              <li className="py-3">
                Which public funding streams support a specific program, provider, or property?
              </li>
              <li className="py-3">
                Which contracts and amendments connect an agency to an intervention?
              </li>
              <li className="py-3">
                Which research findings evaluate the outcomes that a program claims to produce?
              </li>
              <li className="py-3">
                Which policy decisions preceded a funding change, program expansion, closure, or
                enforcement shift?
              </li>
              <li className="py-3">
                Where do geography, service access, housing loss, and housing placement diverge?
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Graph integrity rule</h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85">
              A visually compelling graph is worse than useless when relationships are inferred from
              proximity or shared keywords. Bay Evidence should render only documented relationships
              supported by structured records. When a relationship is not established, the interface
              should say “relationship not yet documented,” preserve the open question, and identify
              the records that could resolve it.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Core entity classes</h2>
          <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Sources",
              "Datasets",
              "Reports",
              "Policies",
              "Budgets",
              "Contracts",
              "Organizations",
              "People",
              "Programs",
              "Properties",
              "Places",
              "Events",
              "Court cases",
              "Documents",
              "Journalism",
              "Public records",
            ].map((entity) => (
              <div key={entity} className="bg-background p-4 font-mono text-xs text-foreground/80">
                {entity}
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
