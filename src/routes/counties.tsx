import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { EditorialImage } from "@/components/editorial-image";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/counties")({
  head: () => ({ meta: [{ title: "Places · Bay Evidence" }] }),
  component: CountiesPage,
});

function CountiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Places"
        title="The nine-county Bay Area"
        lede="The region operates as one housing and labor market across nine counties, many municipalities, separate homelessness systems, and sharply different housing, service, and enforcement conditions."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <EditorialImage image={EDITORIAL_IMAGES.region} ratio="wide" className="mb-10" />

        <div className="divide-y divide-border border-y border-border">
          {COUNTY_ROOMS.map((room) => {
            const sourceCount = PUBLIC_CORPUS_RECORDS.filter((record) =>
              record.jurisdiction
                .toLowerCase()
                .includes(room.name.replace(" County", "").toLowerCase()),
            ).length;

            return (
              <article
                key={room.slug}
                className="grid gap-4 py-6 md:grid-cols-[14rem_1fr_8rem] md:items-start"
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
                    {sourceCount} verified sources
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
      </main>
    </>
  );
}
