import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { CORPUS_RECORDS } from "@/lib/corpus-ledger";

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

function corpusCsv() {
  const header = ["legacyId", "title", "publisher", "year", "tier", "jurisdiction", "auditStatus", "url"];
  const rows = CORPUS_RECORDS.map((record) => [
    record.legacyId,
    record.title,
    record.publisher,
    record.year,
    record.tier,
    record.jurisdiction,
    record.auditStatus,
    record.url,
  ]);
  return [header, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
}

function DownloadsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reusable evidence infrastructure"
        title="Downloads"
        lede="Take the audited corpus index with you. Exported records preserve historical ID, title, publisher, year, evidence tier, jurisdiction, link-audit status, and direct source URL."
      />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          <section className="bg-background p-7">
            <div className="font-mono text-xs text-brick">JSON</div>
            <h2 className="mt-2 font-serif text-2xl">Canonical corpus index</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Machine-readable export of the 127 parsed historical source records.</p>
            <button
              type="button"
              onClick={() => download("bay-evidence-corpus-2016-2026.json", JSON.stringify(CORPUS_RECORDS, null, 2), "application/json")}
              className="mt-5 border border-brick px-4 py-2 text-sm font-semibold text-brick hover:bg-brick hover:text-white"
            >
              Download JSON
            </button>
          </section>
          <section className="bg-background p-7">
            <div className="font-mono text-xs text-brick">CSV</div>
            <h2 className="mt-2 font-serif text-2xl">Tabular corpus index</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Spreadsheet-ready export for filtering, review, and research workflows.</p>
            <button
              type="button"
              onClick={() => download("bay-evidence-corpus-2016-2026.csv", corpusCsv(), "text/csv;charset=utf-8")}
              className="mt-5 border border-brick px-4 py-2 text-sm font-semibold text-brick hover:bg-brick hover:text-white"
            >
              Download CSV
            </button>
          </section>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          These exports represent the audited historical source manifest, not every future indicator value, document annotation, entity relationship, or pending intake candidate. Review status and provenance should remain attached when the records are reused.
        </p>
      </main>
    </>
  );
}
