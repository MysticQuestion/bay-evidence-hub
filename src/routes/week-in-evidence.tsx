import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/week-in-evidence")({
  head: () => ({ meta: [{ title: "Current Evidence · Bay Evidence" }] }),
  component: CurrentEvidencePage,
});

function CurrentEvidencePage() {
  const current = PUBLIC_CORPUS_RECORDS.filter((record) => record.year === 2026).sort(
    (a, b) => b.legacyId - a.legacyId,
  );

  return (
    <>
      <PageHeader
        eyebrow="Current Evidence"
        title="What the newest evidence says"
        lede="Recent research, official reports, public records, and accountability reporting from 2026, presented as direct source material."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="divide-y divide-border border-y border-border">
          {current.map((record) => (
            <article
              key={record.legacyId}
              className="grid gap-4 py-6 md:grid-cols-[1fr_15rem_10rem]"
            >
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
              <div className="font-mono text-xs text-muted-foreground">2026</div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
