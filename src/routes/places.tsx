import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";
import { PLACES } from "@/lib/data/entities";

export const Route = createFileRoute("/places")({
  head: () => ({
    meta: [
      { title: "Places — region → county → city → neighborhood · Bay Evidence" },
      { name: "description", content: "The Bay Evidence geographic hierarchy. Nine county rooms are the primary unit; cities and neighborhoods are scaffolded and progressively filled in." },
      { property: "og:title", content: "Places · Bay Evidence" },
      { property: "og:description", content: "Nine county rooms plus city and neighborhood profiles under development." },
    ],
  }),
  component: PlacesIndex,
});

function PlacesIndex() {
  const counties = PLACES.filter((p) => p.kind === "county");
  const cities = PLACES.filter((p) => p.kind === "city");
  return (
    <>
      <PageHeader
        eyebrow="Geography first"
        title="Places"
        lede="The Bay Evidence geographic hierarchy: region → county → CoC → city → district → neighborhood. Nine county rooms are the primary evidence unit today; city and neighborhood profiles are scaffolded and filled in as verified records exist."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Critical distinction">
          Bay Evidence distinguishes where people <em>sleep</em>, where they
          <em> lost housing</em>, where they <em>receive services</em>, and
          where they were <em>last stably housed</em>. Data that conflates
          these is flagged as such.
        </MethodCallout>

        <SectionHeading title="Counties" />
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {counties.map((c) => (
            <Link
              key={c.slug}
              to="/counties/$slug"
              params={{ slug: c.slug }}
              className="catalog-card hover:catalog-card-hover block"
            >
              <div className="font-serif text-lg text-foreground">{c.name}</div>
              <div className="mt-1 text-xs text-muted-foreground">documented</div>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <SectionHeading title="Cities (coverage developing)" />
          <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {cities.map((c) => (
              <li key={c.slug} className="catalog-card">
                <div className="font-serif text-lg text-foreground">{c.name}</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  Parent: {c.parentSlug} · coverage {c.coverage}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
