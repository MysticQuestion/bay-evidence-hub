import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/publishers")({
  head: () => ({ meta: [{ title: "Publishers and Institutions · Bay Evidence" }] }),
  component: PublishersPage,
});

function PublishersPage() {
  const publishers = [...new Set(CORPUS_RECORDS.map((record) => record.publisher))]
    .map((publisher) => {
      const records = CORPUS_RECORDS.filter((record) => record.publisher === publisher);
      const tiers = [...new Set(records.map((record) => record.tier))].sort();
      const jurisdictions = [...new Set(records.flatMap((record) => record.jurisdiction.split("; ")))];
      return { publisher, records, tiers, jurisdictions };
    })
    .sort((a, b) => a.publisher.localeCompare(b.publisher));

  return (
    <>
      <PageHeader
        eyebrow="Institutional directory"
        title="Publishers, agencies, research institutions, courts, and newsrooms"
        lede="A source universe is also an institutional landscape. This directory shows which organizations appear in the audited corpus, the evidence tiers they occupy, and the jurisdictions attached to their records."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="divide-y divide-border border-y border-border">
          {publishers.map((item) => (
            <article key={item.publisher} className="grid gap-4 py-5 md:grid-cols-[18rem_7rem_1fr]">
              <div>
                <h2 className="font-serif text-xl leading-snug">{item.publisher}</h2>
                <div className="mt-1 font-mono text-xs text-muted-foreground">{item.records.length} record{item.records.length === 1 ? "" : "s"}</div>
              </div>
              <div className="font-mono text-xs text-brick">Tier {item.tiers.join(" · ")}</div>
              <div className="text-sm leading-relaxed text-muted-foreground">{item.jurisdictions.join(" · ")}</div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
