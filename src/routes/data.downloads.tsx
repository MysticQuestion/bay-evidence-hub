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

function publicRecords() {
  return PUBLIC_CORPUS_RECORDS.map((record) => ({
    id: `BE-SRC-${String(record.legacyId).padStart(3, "0")}`,
    title: record.title,
    publisher: record.publisher,
    year: record.year,
    geography: record.jurisdiction,
    evidence_tier: record.tier,
    url: record.url,
    access_status: record.auditStatus,
  }));
}

function sourcesCsv() {
  const records = publicRecords();
  const header = [
    "id",
    "title",
    "publisher",
    "year",
    "geography",
    "evidence_tier",
    "url",
    "access_status",
  ];
  const rows = records.map((record) => [
    record.id,
    record.title,
    record.publisher,
    record.year,
    record.geography,
    record.evidence_tier,
    record.url,
    record.access_status,
  ]);
  return [header, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
}

function DownloadsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Downloads"
        title="Download the public source ledger"
        lede="Export the current Bay Evidence public source ledger in JSON or CSV format for research, analysis, citation management, or independent review."
      />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          <section className="bg-background p-7">
            <div className="font-mono text-xs text-brick">JSON</div>
            <h2 className="mt-2 font-serif text-2xl">Public source ledger</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Machine-readable source IDs, titles, publishers, years, geographies, evidence tiers,
              direct URLs, and current link-audit states.
            </p>
            <button
              type="button"
              onClick={() =>
                download(
                  "bay-evidence-source-ledger.json",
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
              Tabular export for filtering, sorting, joins, comparison, and spreadsheet analysis.
            </p>
            <button
              type="button"
              onClick={() =>
                download("bay-evidence-source-ledger.csv", sourcesCsv(), "text/csv;charset=utf-8")
              }
              className="mt-5 border border-brick px-4 py-2 text-sm font-semibold text-brick hover:bg-brick hover:text-white"
            >
              Download CSV
            </button>
          </section>
        </div>

        <section className="mt-8 border-y border-border py-6">
          <div className="small-caps text-xs text-brick">Data dictionary</div>
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <Field
              label="id"
              value="Stable Bay Evidence source identifier derived from the internal ledger ID."
            />
            <Field
              label="publisher"
              value="Publisher or issuing institution currently recorded in the ledger."
            />
            <Field
              label="geography"
              value="Jurisdiction or geographic relevance recorded for the source."
            />
            <Field
              label="evidence_tier"
              value="A–E evidentiary role under the published Bay Evidence methodology."
            />
            <Field
              label="access_status"
              value="Current link-audit state; it is not a quality score for the source's claims."
            />
            <Field label="url" value="Current public destination recorded for the source." />
          </dl>
        </section>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            The current ledger does not yet contain verified author, DOI, archive URL, retrieval
            date, paywall state, or a source-type field independent of evidence tier. Those fields
            will be added only after record-level bibliographic verification; this export does not
            infer them.
          </p>
          <p>
            To the extent Bay Evidence holds rights in the original compilation and metadata, that
            material is made available under Creative Commons Attribution 4.0 International (CC BY
            4.0). Underlying publications, datasets, images, and third-party content remain subject
            to the rights and terms of their original publishers.
          </p>
        </div>
      </main>
    </>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-wide text-brick">{label}</dt>
      <dd className="mt-1 leading-relaxed text-foreground/80">{value}</dd>
    </div>
  );
}
