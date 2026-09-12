import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { countyRoomBySlug } from "@/lib/county-rooms";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";
import { PIT_COUNTS } from "@/lib/data/pit-counts";
import { local2026BySlug } from "@/lib/data/pit-local-2026";

const CORE_COUNTIES = new Set(["alameda", "san-francisco", "contra-costa"]);

export const Route = createFileRoute("/counties/$slug")({
  loader: ({ params }) => {
    if (!CORE_COUNTIES.has(params.slug)) throw notFound();
    const room = countyRoomBySlug(params.slug);
    if (!room) throw notFound();
    return { room };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.room.name ?? "County"} · Bay Evidence` },
      {
        name: "description",
        content:
          loaderData?.room.geographyNote ?? "Bay Evidence county research and public records.",
      },
    ],
    links: loaderData?.room
      ? [{ rel: "canonical", href: `/counties/${loaderData.room.slug}` }]
      : [],
  }),
  component: CountyPage,
});

function CountyPage() {
  const { room } = Route.useLoaderData();
  const needle = room.name.replace(" County", "").toLowerCase();
  const records = PUBLIC_CORPUS_RECORDS.filter((record) =>
    record.jurisdiction.toLowerCase().includes(needle),
  ).sort((a, b) => b.year - a.year || a.legacyId - b.legacyId);

  const historical = PIT_COUNTS.filter(
    (row) =>
      row.county.toLowerCase() === needle ||
      row.county.toLowerCase() === room.name.toLowerCase().replace(" county", ""),
  ).sort((a, b) => a.year - b.year);

  const local2026 = local2026BySlug(room.slug);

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

        <section className="border border-border">
          <div className="border-b border-border px-6 py-4">
            <div className="small-caps text-xs text-brick">Count snapshot</div>
            <h2 className="mt-1 font-serif text-2xl">Point-in-Time person counts</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Historical figures are taken from HUD's Continuum of Care Point-in-Time workbook.
              Local 2026 releases are shown only where an official figure has been publicly
              reported; they are not automatically comparable with earlier standardized series.
            </p>
          </div>

          {historical.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-left">
                    <th className="px-6 py-3 font-medium text-muted-foreground">Year</th>
                    <th className="px-6 py-3 font-medium text-muted-foreground">Sheltered</th>
                    <th className="px-6 py-3 font-medium text-muted-foreground">Unsheltered</th>
                    <th className="px-6 py-3 font-medium text-muted-foreground">Total</th>
                    <th className="px-6 py-3 font-medium text-muted-foreground">Coverage</th>
                  </tr>
                </thead>
                <tbody>
                  {historical.map((row) => (
                    <tr key={row.year} className="border-b border-border last:border-0">
                      <td className="px-6 py-3 font-mono text-xs">{row.year}</td>
                      <td className="px-6 py-3 metric-figure">{row.sheltered.toLocaleString()}</td>
                      <td className="px-6 py-3 metric-figure">
                        {row.unsheltered.toLocaleString()}
                      </td>
                      <td className="px-6 py-3 metric-figure font-semibold">
                        {row.total.toLocaleString()}
                      </td>
                      <td className="px-6 py-3 text-xs text-muted-foreground">{row.countType}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {local2026 && (
            <div className="border-t border-border bg-muted/20 px-6 py-5">
              <div className="small-caps text-xs text-brick">2026 local release</div>
              {local2026.status === "released" && local2026.total != null ? (
                <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                  <div>
                    <span className="metric-figure text-3xl">
                      {local2026.total.toLocaleString()}
                    </span>
                    <span className="ml-2 text-sm text-muted-foreground">reported total</span>
                  </div>
                  {local2026.priorComparator && (
                    <div className="text-sm text-muted-foreground">
                      Prior comparator: {local2026.priorComparator}
                    </div>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">
                  {local2026.directionNote ?? "Official 2026 results not yet released."}
                </p>
              )}
              {local2026.directionNote && local2026.total != null && (
                <p className="mt-2 text-sm text-foreground/85">{local2026.directionNote}</p>
              )}
              {local2026.methodologyNote && (
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {local2026.methodologyNote}
                </p>
              )}
              <p className="mt-3 provenance-line">
                Source: {local2026.sourceLabel} · as of {local2026.asOf} ·{" "}
                <a
                  href={local2026.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brick hover:underline"
                >
                  open report ↗
                </a>
              </p>
            </div>
          )}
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
                No verified county-specific source is currently listed. This room remains active
                only because it is part of the initial three-county scope; the gap is visible rather
                than padded with generic regional material.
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
            ← Core places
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
