import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/resources")({
  head: () => ({ meta: [{ title: "Resources · Bay Evidence" }] }),
  component: ResourcesPage,
});

const RESOURCE_GROUPS = [
  {
    title: "Services and access systems",
    description: "Service directories should remain distinct from analytical evidence. Bay Evidence can document eligibility, access points, hours, restrictions, language access, disability access, and system navigation without confusing a service listing with program evaluation.",
    links: [["Programs", "/programs"], ["County data rooms", "/counties"]],
  },
  {
    title: "Government and institutional contacts",
    description: "Public agencies, research institutions, oversight bodies, newsrooms, and other publishers represented in the evidence record.",
    links: [["Organizations", "/organizations"], ["Publishers and institutions", "/publishers"], ["Institutional responsibility", "/people"]],
  },
  {
    title: "Public-records and document research",
    description: "Primary-document infrastructure, public-record targets, fiscal accountability chains, corrections, and unknowns that can be converted into records requests and investigative plans.",
    links: [["Document Room", "/documents"], ["Follow the Money", "/follow-the-money"], ["Unknowns Registry", "/unknowns"]],
  },
  {
    title: "Journalist resources",
    description: "Chronological reporting canon, primary source records, claims-versus-evidence requirements, and source-level provenance for reporting and fact checking.",
    links: [["Journalism canon", "/journalism"], ["Claims vs Evidence", "/claims-evidence"], ["Timeline", "/timeline"]],
  },
  {
    title: "Research guides",
    description: "Critical literature review, specialized collections, methodology center, indicator definitions, data quality, and downloadable corpus records.",
    links: [["Research Corpus", "/corpus"], ["Collections", "/collections"], ["Methodology", "/methodology"], ["Data Downloads", "/data/downloads"]],
  },
] as const;

function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Public resources"
        title="Resources are one layer of the evidence system"
        lede="Bay Evidence does not reduce the entire institution to a page of links. This gateway routes residents, journalists, researchers, advocates, and public employees into the appropriate evidence, document, service, and research infrastructure."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="divide-y divide-border border-y border-border">
          {RESOURCE_GROUPS.map((group) => (
            <section key={group.title} className="grid gap-5 py-7 md:grid-cols-[18rem_1fr]">
              <h2 className="font-serif text-2xl leading-snug">{group.title}</h2>
              <div>
                <p className="text-sm leading-relaxed text-foreground/80">{group.description}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {group.links.map(([label, to]) => <Link key={to} to={to} className="font-semibold text-brick hover:underline">{label} →</Link>)}
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
