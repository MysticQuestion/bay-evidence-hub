import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

const CORE_COUNTIES = new Set(["alameda", "san-francisco", "contra-costa"]);

export const Route = createFileRoute("/counties")({
  head: () => ({
    meta: [
      { title: "Places · Bay Evidence" },
      {
        name: "description",
        content:
          "County evidence rooms for Alameda, San Francisco, and Contra Costa, the initial Bay Evidence coverage area.",
      },
    ],
    links: [{ rel: "canonical", href: "/counties" }],
  }),
  component: CountiesPage,
});

function CountiesPage() {
  const rooms = COUNTY_ROOMS.filter((room) => CORE_COUNTIES.has(room.slug));

  return (
    <>
      <PageHeader
        eyebrow="Places"
        title="Three counties, finished before expansion"
        lede="Bay Evidence begins with Alameda, San Francisco, and Contra Costa: a connected regional corridor with distinct homelessness systems, housing markets, public agencies, and accountability records. Broader Bay Area coverage will be added only when the source base is strong enough to support it."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="divide-y divide-border border-y border-border">
          {rooms.map((room) => {
            const sourceCount = PUBLIC_CORPUS_RECORDS.filter((record) =>
              record.jurisdiction
                .toLowerCase()
                .includes(room.name.replace(" County", "").toLowerCase()),
            ).length;

            return (
              <article
                key={room.slug}
                className="grid gap-4 py-7 md:grid-cols-[14rem_1fr_8rem] md:items-start"
              >
                <div>
                  <Link
                    to="/counties/$slug"
                    params={{ slug: room.slug }}
                    className="font-serif text-2xl text-foreground hover:text-brick hover:underline"
                  >
                    {room.name}
                  </Link>
                  <div className="mt-2 text-xs text-muted-foreground">
                    {sourceCount} verified county-specific sources
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-foreground/80">{room.geographyNote}</p>
                <Link
                  to="/counties/$slug"
                  params={{ slug: room.slug }}
                  className="text-sm font-semibold text-brick hover:underline"
                >
                  Explore →
                </Link>
              </article>
            );
          })}
        </div>

        <section className="mt-10 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Expansion policy:</strong> records from other Bay Area
          counties may still appear in the library when they matter to regional analysis, but Bay
          Evidence does not present an unfinished county template as an active evidence room.
        </section>
      </main>
    </>
  );
}
