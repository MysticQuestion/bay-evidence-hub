import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { EditorialImage } from "@/components/editorial-image";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

const CORE_COUNTIES = new Set(["alameda", "san-francisco", "contra-costa"]);

export const Route = createFileRoute("/counties")({
  head: () => ({
    meta: [
      { title: "County coverage · Bay Evidence" },
      {
        name: "description",
        content:
          "Reporting and public records for Alameda, San Francisco, and Contra Costa counties.",
      },
    ],
  }),
  component: CountiesPage,
});

function CountiesPage() {
  const rooms = COUNTY_ROOMS.filter((room) => CORE_COUNTIES.has(room.slug));

  return (
    <>
      <PageHeader
        eyebrow="Local reporting"
        title="County coverage"
        lede="Reporting and public records for Alameda, San Francisco, and Contra Costa counties. Coverage and source availability vary by county."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="mb-10">
          <div className="stone-section-kicker">Regional coverage</div>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl">
            Regional agencies and shared programs
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            County pages organize local reporting, agencies, and source records. Regional coverage
            examines housing, displacement, transportation, funding, and services across county lines.
          </p>
          <EditorialImage
            image={EDITORIAL_IMAGES.region}
            ratio="wide"
            treatment="editorial"
            className="mt-6"
          />
        </section>

        <section className="mb-10 border border-border p-6">
          <div className="stone-section-kicker">Oakland</div>
          <div className="mt-3 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="font-serif text-3xl">City and county responsibilities</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Oakland coverage includes service requests, housing, encampment policy, spending,
                contracts, and workforce programs.
              </p>
            </div>
            <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
              <Link to="/oak-311" className="bg-background p-4 hover:bg-muted/30">
                <span className="block text-xs text-muted-foreground">Service requests</span>
                <strong className="mt-1 block font-serif text-lg">OAK311</strong>
              </Link>
              <Link to="/spending" className="bg-background p-4 hover:bg-muted/30">
                <span className="block text-xs text-muted-foreground">Money</span>
                <strong className="mt-1 block font-serif text-lg">Program spending ledger</strong>
              </Link>
              <Link to="/oakland-housing-video-library" className="bg-background p-4 hover:bg-muted/30">
                <span className="block text-xs text-muted-foreground">Public meeting recordings</span>
                <strong className="mt-1 block font-serif text-lg">Oakland housing video library</strong>
              </Link>
              <Link to="/follow-the-money" className="bg-background p-4 hover:bg-muted/30">
                <span className="block text-xs text-muted-foreground">Funding records</span>
                <strong className="mt-1 block font-serif text-lg">Public spending</strong>
              </Link>
            </div>
          </div>
        </section>
        <div className="divide-y divide-border border-y border-border">
          {rooms.map((room) => {
            const sourceCount = PUBLIC_CORPUS_RECORDS.filter((record) =>
              record.jurisdiction.toLowerCase().includes(room.name.replace(" County", "").toLowerCase()),
            ).length;

            return (
              <article key={room.slug} className="grid gap-4 py-7 md:grid-cols-[14rem_1fr_8rem] md:items-start">
                <div>
                  <Link
                    to="/counties/$slug"
                    params={{ slug: room.slug }}
                    className="font-serif text-2xl text-foreground hover:text-brick hover:underline"
                  >
                    {room.name}
                  </Link>
                  <div className="mt-2 text-xs text-muted-foreground">{sourceCount} verified county-specific sources</div>
                </div>
                <p className="text-sm leading-relaxed text-foreground/80">{room.geographyNote}</p>
                <Link to="/counties/$slug" params={{ slug: room.slug }} className="text-sm font-semibold text-brick hover:underline">Explore →</Link>
              </article>
            );
          })}
        </div>

        <section className="mt-10 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Coverage note:</strong> the library also includes relevant records from other Bay Area counties. Dedicated county pages are limited to the locations listed above.
        </section>
      </main>
    </>
  );
}
