import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";
import { CHANGES } from "@/lib/data/changes";

export const Route = createFileRoute("/changes")({
  head: () => ({
    meta: [
      { title: "What changed — Bay Evidence structural-change ledger" },
      { name: "description", content: "Verified structural, fiscal, methodological, and legal changes to Bay Area housing and homelessness systems. The archive-to-monitoring transition." },
      { property: "og:title", content: "What changed · Bay Evidence" },
      { property: "og:description", content: "The change ledger — verified changes with primary sources only." },
    ],
  }),
  component: ChangesPage,
});

function ChangesPage() {
  const sorted = [...CHANGES].sort((a, b) => (a.dateDetected < b.dateDetected ? 1 : -1));
  return (
    <>
      <PageHeader
        eyebrow="Continuous intelligence"
        title="What changed"
        lede="Bay Evidence's structural-change ledger: the moments when the rules, the money, the methodology, or the case law shifted. Only entries with primary-source evidence are published."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Editorial discipline">
          Every change record must name previous state, new state, and a
          primary-source URL. Entries without a primary source are held in
          the review queue and never surfaced here.
        </MethodCallout>

        <SectionHeading title="Verified changes" />
        <ol className="space-y-6">
          {sorted.map((c) => (
            <li key={c.slug} className="catalog-card">
              <div className="flex flex-wrap items-baseline gap-2 text-xs text-muted-foreground">
                <span className="font-mono text-brick">{c.dateDetected}</span>
                <span>·</span>
                <span className="uppercase tracking-wider">{c.significance}</span>
                <span>·</span>
                <span>{c.geography}</span>
              </div>
              <h2 className="mt-2 font-serif text-xl leading-snug text-foreground">{c.subject}</h2>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                <div>
                  <div className="eyebrow">Previous state</div>
                  <p className="mt-1 text-sm text-foreground/85">{c.previousState}</p>
                </div>
                <div>
                  <div className="eyebrow">New state</div>
                  <p className="mt-1 text-sm text-foreground/85">{c.newState}</p>
                </div>
              </div>
              <div className="mt-3 text-xs">
                <a href={c.evidence} target="_blank" rel="noopener noreferrer" className="font-semibold text-brick hover:underline">Primary source ↗</a>
                {c.linkedEntities && c.linkedEntities.length > 0 && (
                  <span className="ml-3 text-muted-foreground">
                    Linked: <Link to="/organizations" className="text-brick hover:underline">{c.linkedEntities.join(", ")}</Link>
                  </span>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
