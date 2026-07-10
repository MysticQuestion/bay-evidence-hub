import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { countyRoomBySlug } from "@/lib/county-rooms";
import { CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/counties/$slug")({
  loader: ({ params }) => {
    const room = countyRoomBySlug(params.slug);
    if (!room) throw notFound();
    return { room };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.room.name ?? "County"} Data Room · Bay Evidence` }],
  }),
  component: CountyRoomPage,
});

function CountyRoomPage() {
  const { room } = Route.useLoaderData();
  const needle = room.name.replace(" County", "").toLowerCase();
  const records = CORPUS_RECORDS.filter((record) =>
    record.jurisdiction.toLowerCase().includes(needle),
  ).sort((a, b) => b.year - a.year || a.legacyId - b.legacyId);

  return (
    <>
      <PageHeader
        eyebrow="County data room"
        title={room.name}
        lede={room.geographyNote}
      />
      <main className="mx-auto max-w-6xl px-6 py-10 space-y-12">
        <section className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="border border-border p-6">
            <div className="small-caps text-xs text-brick">Official data destination</div>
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
            <div className="small-caps text-xs text-brick">Methodology caution</div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">{room.methodologyNote}</p>
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="small-caps text-xs text-brick">County-tagged evidence</div>
              <h2 className="mt-2 font-serif text-3xl">Records in the audited corpus</h2>
            </div>
            <span className="font-mono text-xs text-muted-foreground">{records.length} records</span>
          </div>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {records.map((record) => (
              <article key={record.legacyId} className="grid gap-3 py-5 md:grid-cols-[4rem_1fr_10rem]">
                <div className="font-mono text-xs text-muted-foreground">{record.legacyId}</div>
                <div>
                  <a href={record.url} target="_blank" rel="noopener noreferrer" className="font-serif text-lg leading-snug text-foreground hover:text-brick hover:underline">
                    {record.title} ↗
                  </a>
                  <div className="mt-1 text-xs text-muted-foreground">{record.publisher} · {record.year}</div>
                </div>
                <div className="font-mono text-[10px] text-muted-foreground">Tier {record.tier} · {record.auditStatus}</div>
              </article>
            ))}
            {records.length === 0 && (
              <div className="py-8 text-sm text-muted-foreground">No county-specific record match is currently encoded in the canonical historical ledger. This is a coverage gap, not evidence of no activity.</div>
            )}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl">Known coverage gaps</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {room.coverageGaps.map((gap) => <li key={gap} className="py-3 text-sm text-foreground/85">{gap}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-2xl">Public-record targets</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {room.publicRecordTargets.map((target) => <li key={target} className="py-3 text-sm text-foreground/85">{target}</li>)}
            </ul>
          </div>
        </section>

        <section className="rule-top pt-6 text-sm">
          <Link to="/counties" className="font-semibold text-brick hover:underline">← All county data rooms</Link>
          <span className="mx-3 text-muted-foreground">·</span>
          <Link to="/library" className="text-muted-foreground hover:text-brick">Search the full evidence library →</Link>
        </section>
      </main>
    </>
  );
}
