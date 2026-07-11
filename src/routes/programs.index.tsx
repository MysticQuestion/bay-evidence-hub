import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { PROGRAMS } from "@/lib/data/program-profiles";

export const Route = createFileRoute("/programs/")({
  head: () => ({
    meta: [
      { title: "Programs · BAHEC" },
      {
        name: "description",
        content:
          "Profiles of major Bay Area homelessness programs: funding, outcomes, primary documents, and every article we could find — favorable or critical.",
      },
      { property: "og:title", content: "Programs · BAHEC" },
      {
        property: "og:description",
        content:
          "Profiles of Homekey, Destination: Home, Oakland Community Cabins, and SF HRT / SIP hotels.",
      },
    ],
  }),
  component: ProgramsIndex,
});

function ProgramsIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Programs"
        title="Program profiles"
        lede="Each page pairs official numbers with every article we could find — favorable or critical — plus links to the primary documents behind the claims."
      />
      <div className="mx-auto max-w-7xl px-6 py-10 grid gap-6 md:grid-cols-2">
        {PROGRAMS.map((p) => (
          <Link
            key={p.slug}
            to="/programs/$slug"
            params={{ slug: p.slug }}
            className="catalog-card hover:catalog-card-hover flex flex-col"
          >
            <div className="small-caps text-xs text-brick">{p.jurisdiction}</div>
            <h2 className="mt-1 font-serif text-2xl">{p.name}</h2>
            <div className="mt-1 text-sm text-muted-foreground">
              {p.operator} · {p.years}
            </div>
            <p className="mt-3 text-sm leading-relaxed">{p.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground border-t border-border pt-3">
              <span>{p.keyNumbers.length} tracked figures</span>
              <span>·</span>
              <span>{p.coverage.length} articles</span>
              <span>·</span>
              <span>{p.primaryDocs.length} primary docs</span>
              <span className="ml-auto font-semibold text-brick">Read profile →</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
