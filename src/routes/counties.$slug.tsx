import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { countyRoomBySlug } from "@/lib/county-rooms";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/counties/$slug")({
  loader: ({ params }) => {
    const room = countyRoomBySlug(params.slug);
    if (!room) throw notFound();
    return { room };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.room.name ?? "County"} · Bay Evidence` }],
  }),
  component: CountyPage,
});

function CountyPage() {
  const { room } = Route.useLoaderData();
  const needle = room.name.replace(" County", "").toLowerCase();
  const records = PUBLIC_CORPUS_RECORDS.filter((record) =>
    record.jurisdiction.toLowerCase().includes(needle),
  ).sort((a, b) => b.year - a.year || a.legacyId - b.legacyId);

  return (
    <>
      <PageHeader eyebrow="Place" title={room.name} lede={room.geographyNote} />
      <main className="mx-auto max-w-6xl space-y-12 px-6 py-10">
        <section className="grid gap-8 lg:grid-cols-2">
          <div className="border border-border p-6">
            <div className="small-caps text-xs text-brick">Official data</div>
            <h2 className="mt-2 font-serif text-2xl">{room.officialDataLabel}</h2>
            <a
              href={room.officialDataUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-brick hover:underline"
            >
              Open official source ↗
            </a>
          </div>
          <div className="border border-border p-6">
            <div className="small-caps text-xs text-brick">Reading the numbers</div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">
              {room.methodologyNote}
            </p>
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="small-caps text-xs text-brick">Local Evidence</div>
              <h2 className="mt-2 font-serif text-3xl">Research, records, and reporting</h2>
            </div>
            <span className="text-xs text-muted-foreground">{records.length} verified sources</span>
          </div>

          <div className="mt-6 divide-y divide-border border-y border-border">
            {records.map((record) => (
              <article key={record.legacyId} className="grid gap-3 py-5 md:grid-cols-[1fr_10rem]">
                <div>
                  <a
                    href={record.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-lg leading-snug text-foreground hover:text-brick hover:underline"
                  >
                    {record.title} ↗
                  </a>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {record.publisher} · {record.year}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">{sourceTypeLabel(record.tier)}</div>
              </article>
            ))}
            {records.length === 0 && (
              <div className="py-8 text-sm text-muted-foreground">
                No verified county-specific source is currently listed. The evidence library may
                contain regional material relevant to this county.
              </div>
            )}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl">Questions needing better evidence</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {room.coverageGaps.map((gap: string) => (
                <li key={gap} className="py-3 text-sm text-foreground/85">
                  {gap}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-2xl">Records worth obtaining</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {room.publicRecordTargets.map((target: string) => (
                <li key={target} className="py-3 text-sm text-foreground/85">
                  {target}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rule-top pt-6 text-sm">
          <Link to="/counties" className="font-semibold text-brick hover:underline">
            ← All places
          </Link>
          <span className="mx-3 text-muted-foreground">·</span>
          <Link to="/library" className="text-muted-foreground hover:text-brick">
            Search the evidence library →
          </Link>
        </section>
      </main>
    </>
  );
}

function sourceTypeLabel(tier: string) {
  if (tier === "A") return "Official record / audit";
  if (tier === "B") return "Peer-reviewed research";
  if (tier === "C") return "Institutional research";
  if (tier === "D") return "Journalism";
  return "Film / audio / first-person";
}
