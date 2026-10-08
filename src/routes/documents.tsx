import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/documents")({
  head: () => ({ meta: [{ title: "Primary Documents · Bay Evidence" }] }),
  component: DocumentsPage,
});

function documentType(title: string, url: string) {
  const text = title.toLowerCase();
  if (text.includes("audit") || text.includes("oversight") || text.includes("assessment"))
    return "Audit / oversight";
  if (text.includes("count") || text.includes("ahar")) return "Count / methodology";
  if (text.includes("supreme court") || text.includes("v. johnson")) return "Court record";
  if (text.includes("report")) return "Report";
  if (url.toLowerCase().endsWith(".pdf")) return "Primary PDF";
  return "Government / institutional record";
}

function DocumentsPage() {
  const [type, setType] = useState("");
  const [q, setQ] = useState("");

  const documents = useMemo(
    () =>
      PUBLIC_CORPUS_RECORDS.filter(
        (record) => record.tier === "A" || record.url.toLowerCase().endsWith(".pdf"),
      ).map((record) => ({ ...record, documentType: documentType(record.title, record.url) })),
    [],
  );

  const types = [...new Set(documents.map((document) => document.documentType))].sort();
  const visible = documents.filter((document) => {
    if (type && document.documentType !== type) return false;
    if (
      q &&
      !`${document.title} ${document.publisher} ${document.jurisdiction}`
        .toLowerCase()
        .includes(q.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <>
      <PageHeader
        eyebrow="Primary Documents"
        title="Audits, reports, counts, and court records"
        lede="Search official reports, audits, count materials, methodology documents, court decisions, and other primary records related to homelessness and housing policy in California and the Bay Area."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <p className="mb-8 max-w-2xl border-l-2 border-brick pl-4 text-sm leading-relaxed text-muted-foreground">
          This is a document archive. Each row is a record: type, agency, year, and jurisdiction.
          Scenic photography is not used as a substitute for the document.
        </p>

        <section className="rule-bottom pb-6">
          <div className="grid gap-3 md:grid-cols-[1fr_18rem]">
            <input
              type="search"
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Search title, publisher, or place"
              className="rounded-sm border border-border bg-background px-3 py-2 text-sm focus:border-brick focus:outline-none"
            />
            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="rounded-sm border border-border bg-background px-3 py-2 text-sm focus:border-brick focus:outline-none"
            >
              <option value="">All document types</option>
              {types.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{visible.length} documents</p>
        </section>

        <div className="divide-y divide-border border-y border-border">
          {visible.map((document) => (
            <article
              key={document.legacyId}
              className="grid gap-4 py-6 lg:grid-cols-[11rem_1fr_14rem]"
            >
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {document.documentType}
              </div>
              <div>
                <a
                  href={document.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-xl leading-snug hover:text-brick hover:underline"
                >
                  {document.title} ↗
                </a>
                <div className="mt-2 text-xs text-muted-foreground">
                  {document.publisher} · {document.year}
                </div>
              </div>
              <div className="text-sm text-muted-foreground">{document.jurisdiction}</div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
