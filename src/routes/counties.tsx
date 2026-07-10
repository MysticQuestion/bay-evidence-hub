import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/counties")({
  head: () => ({ meta: [{ title: "County Data Rooms · Bay Evidence" }] }),
  component: CountiesPage,
});

function CountiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Geographic intelligence"
        title="Nine county data rooms"
        lede="The Bay Area is one regional housing and labor market governed through nine counties, multiple Continuums of Care, more than one hundred municipalities, and uneven service, housing, and enforcement systems."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="divide-y divide-border border-y border-border">
          {COUNTY_ROOMS.map((room) => {
            const sourceCount = CORPUS_RECORDS.filter((record) =>
              record.jurisdiction.toLowerCase().includes(room.name.replace(" County", "").toLowerCase()),
            ).length;
            return (
              <article key={room.slug} className="grid gap-4 py-6 md:grid-cols-[14rem_1fr_8rem] md:items-start">
                <div>
                  <Link to="/counties/$slug" params={{ slug: room.slug }} className="font-serif text-2xl text-foreground hover:text-brick hover:underline">
                    {room.name}
                  </Link>
                  <div className="mt-2 font-mono text-xs text-muted-foreground">{sourceCount} corpus records matched</div>
                </div>
                <p className="text-sm leading-relaxed text-foreground/80">{room.geographyNote}</p>
                <Link to="/counties/$slug" params={{ slug: room.slug }} className="text-sm font-semibold text-brick hover:underline">Open room →</Link>
              </article>
            );
          })}
        </div>
      </main>
    </>
  );
}
