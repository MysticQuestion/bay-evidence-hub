import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/evidence-brief")({
  head: () => ({ meta: [{ title: "Recent Research · Bay Evidence" }] }),
  component: RecentResearchPage,
});

function RecentResearchPage() {
  const research = PUBLIC_CORPUS_RECORDS.filter(
    (record) => (record.tier === "B" || record.tier === "C") && record.year >= 2024,
  ).sort((a, b) => b.year - a.year || b.legacyId - a.legacyId);

  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Recent research and policy analysis"
        lede="Recent scholarship and institutional research on housing instability, homelessness, health, aging, public systems, and policy across California and the Bay Area."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="divide-y divide-border border-y border-border">
          {research.map((record) => (
            <article
              key={record.legacyId}
              className="grid gap-4 py-6 md:grid-cols-[7rem_1fr_16rem]"
            >
              <div className="font-mono text-xs text-muted-foreground">{record.year}</div>
              <div>
                <a
                  href={record.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-xl leading-snug hover:text-brick hover:underline"
                >
                  {record.title} ↗
                </a>
                <div className="mt-2 text-xs text-muted-foreground">{record.jurisdiction}</div>
              </div>
              <div className="text-sm text-muted-foreground">{record.publisher}</div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
