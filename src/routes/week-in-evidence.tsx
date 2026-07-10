import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/week-in-evidence")({
  head: () => ({ meta: [{ title: "Week in Evidence · Bay Evidence" }] }),
  component: WeekInEvidencePage,
});

function WeekInEvidencePage() {
  const current = CORPUS_RECORDS.filter((record) => record.year === 2026).sort((a, b) => b.legacyId - a.legacyId);
  return (
    <>
      <PageHeader
        eyebrow="Editorial product"
        title="The Week in Evidence"
        lede="A publishing format for new datasets, reports, contracts, hearings, policy changes, lawsuits, audits, research, and significant journalism—without turning Bay Evidence into a generic news feed."
      />
      <main className="mx-auto max-w-6xl px-6 py-10 space-y-10">
        <section className="grid gap-8 md:grid-cols-2">
          <div className="border border-border p-6"><div className="small-caps text-xs text-brick">Verified evidence lane</div><p className="mt-3 text-sm leading-relaxed text-foreground/85">Items enter the published evidence stream only after relevance, source authority, methodology, dates, geography, and link destination are reviewed.</p></div>
          <div className="border border-border p-6"><div className="small-caps text-xs text-brick">Discovery lane</div><p className="mt-3 text-sm leading-relaxed text-foreground/85">Automated discovery remains separate and visibly PENDING_REVIEW. The intake desk can be larger than the published evidence stream without lowering the evidence standard.</p><Link to="/latest-intake" className="mt-4 inline-block text-sm font-semibold text-brick hover:underline">Open latest intake →</Link></div>
        </section>
        <section>
          <h2 className="font-serif text-3xl">Current 2026 corpus frontier</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {current.map((record) => <article key={record.legacyId} className="grid gap-4 py-5 md:grid-cols-[6rem_1fr_15rem_10rem]"><div className="font-mono text-xs text-brick">Tier {record.tier}<br />ID {record.legacyId}</div><a href={record.url} target="_blank" rel="noopener noreferrer" className="font-serif text-lg leading-snug hover:text-brick hover:underline">{record.title} ↗</a><div className="text-sm text-muted-foreground">{record.publisher}</div><div className="font-mono text-[10px] text-muted-foreground">{record.auditStatus}</div></article>)}
          </div>
        </section>
      </main>
    </>
  );
}
