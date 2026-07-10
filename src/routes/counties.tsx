import { createFileRoute, Link } from "@tanstack/react-router";
import { SOURCES, COUNTIES, type County } from "@/lib/sources";
import { PageHeader } from "@/components/editorial";

const SLUGS: Record<County, string> = {
  "Alameda": "alameda",
  "Contra Costa": "contra-costa",
  "Marin": "marin",
  "Napa": "napa",
  "San Francisco": "san-francisco",
  "San Mateo": "san-mateo",
  "Santa Clara": "santa-clara",
  "Solano": "solano",
  "Sonoma": "sonoma",
  "Regional (Bay Area)": "",
  "California": "",
  "United States": "",
};

export const Route = createFileRoute("/counties")({
  head: () => ({
    meta: [
      { title: "Counties — nine data rooms · Bay Evidence" },
      {
        name: "description",
        content:
          "Bay Evidence county data rooms for Alameda, Contra Costa, Marin, Napa, San Francisco, San Mateo, Santa Clara, Solano, and Sonoma. PIT destinations, methodology, audits, and county-tagged sources.",
      },
      { property: "og:title", content: "Counties · Bay Evidence" },
      { property: "og:description", content: "Nine county data rooms for the Bay Area." },
    ],
  }),
  component: CountiesIndex,
});

function CountiesIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Counties"
        title="Nine county data rooms"
        lede="Each room exposes the official PIT destinations, methodology notes, county-tagged sources, journalism, audits, contract-oversight targets, and coverage gaps."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <ul className="grid gap-3 md:grid-cols-3">
          {COUNTIES.map((c) => {
            const slug = SLUGS[c];
            const count = SOURCES.filter((s) => s.jurisdictions.includes(c)).length;
            return (
              <li key={c}>
                <Link
                  to="/counties/$slug"
                  params={{ slug }}
                  className="catalog-card hover:catalog-card-hover block"
                >
                  <div className="flex items-baseline justify-between">
                    <div className="font-serif text-lg text-foreground">{c}</div>
                    <div className="font-mono text-xs text-muted-foreground">{count} records</div>
                  </div>
                  <div className="mt-2 text-xs font-semibold text-brick">Open data room →</div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
