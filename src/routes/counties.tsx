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
        <section className="mb-10">
          <div className="stone-section-kicker">The region is the jurisdiction</div>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl">
            Public systems cross water, county lines, funding streams, and agency boundaries.
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Bay Evidence uses place as an analytical unit rather than scenery. County evidence rooms
            preserve local methods and institutions while regional reporting tests how displacement,
            housing markets, transportation, public money, and service systems interact across
            jurisdictional lines.
          </p>
          <EditorialImage
            image={EDITORIAL_IMAGES.region}
            ratio="wide"
            treatment="editorial"
            className="mt-6"
          />
        </section>

        <section className="mb-10 border border-border p-6">
          <div className="stone-section-kicker">Oakland depth desk</div>
          <div className="mt-3 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="font-serif text-3xl">One city, several public systems</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Oakland is a depth area inside a regional publication. Service requests, spending,
                housing, encampment policy, contracts, workforce initiatives, and public records are
                studied together without treating them as one program.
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
                <span className="block text-xs text-muted-foreground">Recorded public argument</span>
                <strong className="mt-1 block font-serif text-lg">Oakland housing video library</strong>
              </Link>
              <Link to="/follow-the-money" className="bg-background p-4 hover:bg-muted/30">
                <span className="block text-xs text-muted-foreground">Accountability chain</span>
                <strong className="mt-1 block font-serif text-lg">Follow the Money</strong>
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
          <strong className="text-foreground">Expansion policy:</strong> records from other Bay Area counties may still appear in the library when they matter to regional analysis, but Bay Evidence does not present an unfinished county template as an active evidence room.
        </section>
      </main>
    </>
  );
}
