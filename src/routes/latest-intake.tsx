import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/latest-intake")({
  head: () => ({ meta: [{ title: "Recent Additions · Bay Evidence" }] }),
  component: RecentAdditionsPage,
});

function RecentAdditionsPage() {
  const recent = PUBLIC_CORPUS_RECORDS.filter((record) => record.year >= 2025).sort(
    (a, b) => b.year - a.year || b.legacyId - a.legacyId,
  );

  return (
    <>
      <PageHeader
        eyebrow="Recent Additions"
        title="Newly added evidence"
        lede="Recent research, official reports, public data, audits, and accountability reporting added to Bay Evidence. Every item below links to a source destination verified as live."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="divide-y divide-border border-y border-border">
          {recent.map((record) => (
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
