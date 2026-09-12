import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/editorial";
import { PUBLIC_CORPUS_RECORDS, type CorpusTier } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/timeline")({
  head: () => ({
    meta: [
      { title: "Chronology · Bay Evidence" },
      {
        name: "description",
        content:
          "Chronological 2016–2026 view of public data, audits, research, journalism, documentary, video, and audio on Bay Area homelessness and housing insecurity.",
      },
    ],
  }),
  component: TimelinePage,
});

const TYPE_LABELS: Record<CorpusTier, string> = {
  A: "Official records, law, and audits",
  B: "Peer-reviewed research",
  C: "Institutional research",
  D: "Journalism",
  E: "Documentary, audio, and lived experience",
};

function TimelinePage() {
  const [tier, setTier] = useState<CorpusTier | "">("");
  const records = tier
    ? PUBLIC_CORPUS_RECORDS.filter((record) => record.tier === tier)
    : PUBLIC_CORPUS_RECORDS;
  const years = [...new Set(records.map((record) => record.year))].sort((a, b) => a - b);

  return (
    <>
      <PageHeader
        eyebrow="Chronology"
        title="2016–2026"
        lede="A year-by-year view of major data releases, legal changes, audits, scholarship, policy research, journalism, documentary work, video, audio, and first-person evidence."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="rule-bottom pb-6">
          <div className="small-caps text-xs text-brick">Filter by source type</div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              onClick={() => setTier("")}
              className={`border px-3 py-2 text-xs ${tier === "" ? "border-brick text-brick" : "border-border text-muted-foreground"}`}
            >
              All sources
            </button>
            {(Object.keys(TYPE_LABELS) as CorpusTier[]).map((value) => (
              <button
                key={value}
                onClick={() => setTier(value)}
                className={`border px-3 py-2 text-xs ${tier === value ? "border-brick text-brick" : "border-border text-muted-foreground"}`}
              >
                {TYPE_LABELS[value]}
              </button>
            ))}
          </div>
          <div className="mt-3 text-xs text-muted-foreground">{records.length} sources</div>
        </section>

        <div className="mt-10 space-y-14">
          {years.map((year) => {
            const yearRecords = records
              .filter((record) => record.year === year)
              .sort((a, b) => a.legacyId - b.legacyId);
            return (
              <section key={year} className="grid gap-6 lg:grid-cols-[9rem_1fr]">
                <div>
                  <h2 className="font-mono text-5xl text-brick">{year}</h2>
                  <div className="mt-2 text-xs text-muted-foreground">
                    {yearRecords.length} sources
                  </div>
                </div>
                <div className="divide-y divide-border border-y border-border">
                  {yearRecords.map((record) => (
                    <article
                      key={record.legacyId}
                      className="grid gap-3 py-5 md:grid-cols-[1fr_13rem]"
                    >
                      <div>
                        <a
                          href={record.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-serif text-lg leading-snug hover:text-brick hover:underline"
                        >
                          {record.title} ↗
                        </a>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {record.jurisdiction}
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">{record.publisher}</div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </>
  );
}
