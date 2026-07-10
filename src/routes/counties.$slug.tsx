import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { countyRoomBySlug } from "@/lib/county-rooms";
import { CORPUS_RECORDS } from "@/lib/corpus-ledger";
import { helpDirectoryForCounty } from "@/lib/help-resources";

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
  const help = helpDirectoryForCounty(room.slug);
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
        <section className="grid gap-px border border-border bg-border lg:grid-cols-3">
          <div className="bg-background p-6">
            <div className="evidence-stamp">OFFICIAL SOURCE</div>
            <h2 className="mt-3 font-serif text-2xl">{room.officialDataLabel}</h2>
            <a
              href={room.officialDataUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-brick hover:underline"
            >
              Open official source ↗
            </a>
          </div>
          <div className="bg-background p-6">
            <div className="evidence-stamp">METHOD NOTE</div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">{room.methodologyNote}</p>
          </div>
          <div className="help-ribbon p-6">
            <div className={`evidence-stamp ${help?.status === "VERIFIED" ? "evidence-stamp-help" : ""}`}>
              HELP DIRECTORY · {help?.status.replaceAll("_", " ") ?? "UNDER REVIEW"}
            </div>
            <h2 className="mt-3 font-serif text-2xl">Need assistance now?</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">
              {help?.primaryAction ?? "Use the regional Get Help directory for current verified starting points."}
            </p>
            <Link to="/get-help" className="mt-4 inline-block text-sm font-semibold text-brick hover:underline">Open Get Help →</Link>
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

        <section className="civic-signal-panel grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <div className="evidence-stamp evidence-stamp-community">COMMUNITY CONTEXT · MODERATED</div>
            <h2 className="mt-3 font-serif text-2xl">What is this county room missing?</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Suggest a local source, report a changed program or policy, identify a gap, or add context. Community input stays separate from authoritative evidence until it is reviewed.
            </p>
          </div>
          <Link to="/community-input" className="signal-button-secondary">Contribute context</Link>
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
