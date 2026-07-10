import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import { CORPUS_RECORDS } from "@/lib/corpus-ledger";
import { TierPill } from "@/components/evidence-badge";

export const Route = createFileRoute("/watch-listen")({
  head: () => ({
    meta: [
      { title: "Watch & Listen · Bay Evidence" },
      { name: "description", content: "Documentary, video, audio, and first-person evidence in the Bay Area homelessness research corpus." },
    ],
  }),
  component: WatchListenPage,
});

const MEDIA = CORPUS_RECORDS.filter((record) => record.tier === "E");

function WatchListenPage() {
  const [publisher, setPublisher] = useState("");
  const [year, setYear] = useState("");
  const publishers = useMemo(() => [...new Set(MEDIA.map((record) => record.publisher))].sort(), []);
  const years = useMemo(() => [...new Set(MEDIA.map((record) => record.year))].sort((a, b) => b - a), []);
  const filtered = MEDIA.filter((record) => (!publisher || record.publisher === publisher) && (!year || String(record.year) === year)).sort((a, b) => b.year - a.year || a.legacyId - b.legacyId);

  return (
    <>
      <PageHeader
        eyebrow="Documentary · video · audio · first-person"
        title="Watch & Listen"
        lede="Observational, audiovisual, narrative, and lived-experience evidence answers questions that datasets cannot. It should be used alongside—not in place of—administrative and empirical evidence."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="rule-bottom pb-6">
          <div className="grid gap-3 md:grid-cols-2">
            <label className="text-xs"><span className="small-caps text-muted-foreground">Publisher</span><select value={publisher} onChange={(e) => setPublisher(e.target.value)} className="mt-1 w-full border border-border bg-background px-3 py-2 text-sm"><option value="">All publishers</option>{publishers.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
            <label className="text-xs"><span className="small-caps text-muted-foreground">Year</span><select value={year} onChange={(e) => setYear(e.target.value)} className="mt-1 w-full border border-border bg-background px-3 py-2 text-sm"><option value="">All years</option>{years.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
          </div>
          <div className="mt-3 font-mono text-xs text-muted-foreground">{filtered.length} of {MEDIA.length} Tier E records</div>
        </section>

        <div className="mt-8 divide-y divide-border border-y border-border">
          {filtered.map((record) => (
            <article key={record.legacyId} className="grid gap-4 py-6 lg:grid-cols-[7rem_1fr_16rem_11rem]">
              <div className="font-mono text-2xl text-brick">{record.year}</div>
              <div>
                <a href={record.url} target="_blank" rel="noopener noreferrer" className="font-serif text-xl leading-snug hover:text-brick hover:underline">{record.title} ↗</a>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <TierPill tier={record.tier} />
                  <span>{record.jurisdiction}</span>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">{record.publisher}</div>
              <div className="font-mono text-[10px] text-muted-foreground">{record.auditStatus}<br />Corpus ID {record.legacyId}</div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
