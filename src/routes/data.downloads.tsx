import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/data/downloads")({
  head: () => ({ meta: [{ title: "Data Downloads · Bay Evidence" }] }),
  component: DownloadsPage,
});

function download(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function escapeCsv(value: string | number) {
  const text = String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

function sourcesCsv() {
  const header = ["title", "publisher", "year", "sourceType", "jurisdiction", "url"];
  const rows = PUBLIC_CORPUS_RECORDS.map((record) => [
    record.title,
    record.publisher,
    record.year,
    sourceTypeLabel(record.tier),
    record.jurisdiction,
    record.url,
  ]);
  return [header, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
}

function publicRecords() {
  return PUBLIC_CORPUS_RECORDS.map((record) => ({
    title: record.title,
    publisher: record.publisher,
    year: record.year,
    sourceType: sourceTypeLabel(record.tier),
    jurisdiction: record.jurisdiction,
    url: record.url,
  }));
}

function DownloadsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Downloads"
        title="Download the source list"
        lede="Export Bay Evidence's verified source list in JSON or CSV format for research, analysis, citation management, or independent review."
      />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          <section className="bg-background p-7">
            <div className="font-mono text-xs text-brick">JSON</div>
            <h2 className="mt-2 font-serif text-2xl">Source list</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Machine-readable list of verified source titles, publishers, dates, source types,
              places, and direct URLs.
            </p>
            <button
              type="button"
              onClick={() =>
                download(
                  "bay-evidence-sources-2016-2026.json",
                  JSON.stringify(publicRecords(), null, 2),
                  "application/json",
                )
              }
              className="mt-5 border border-brick px-4 py-2 text-sm font-semibold text-brick hover:bg-brick hover:text-white"
            >
              Download JSON
            </button>
          </section>

          <section className="bg-background p-7">
            <div className="font-mono text-xs text-brick">CSV</div>
            <h2 className="mt-2 font-serif text-2xl">Spreadsheet format</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Tabular export for filtering, sorting, comparison, and spreadsheet analysis.
            </p>
            <button
              type="button"
              onClick={() =>
                download(
                  "bay-evidence-sources-2016-2026.csv",
                  sourcesCsv(),
                  "text/csv;charset=utf-8",
                )
              }
              className="mt-5 border border-brick px-4 py-2 text-sm font-semibold text-brick hover:bg-brick hover:text-white"
            >
              Download CSV
            </button>
          </section>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          The downloads contain the same verified public source records used in the evidence
          library. Source titles and URLs should be rechecked before formal publication because
          external publishers can move or retire pages.
        </p>
      </main>
    </>
  );
}

function sourceTypeLabel(tier: string) {
  if (tier === "A") return "Official records and audits";
  if (tier === "B") return "Peer-reviewed research";
  if (tier === "C") return "Institutional research";
  if (tier === "D") return "Journalism";
  return "Film, audio, and first-person accounts";
}
