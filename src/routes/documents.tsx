import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";
import { DOCUMENTS, DOCUMENT_TYPE_LABEL, ARCHIVE_STATUS_LABEL, type DocumentRecord } from "@/lib/data/documents";

const TYPES = Array.from(new Set(DOCUMENTS.map((d) => d.documentType))).sort();
const YEARS = Array.from(new Set(DOCUMENTS.map((d) => d.year))).sort((a, b) => b - a);
const JURISDICTIONS = Array.from(new Set(DOCUMENTS.flatMap((d) => d.jurisdictions))).sort();

export const Route = createFileRoute("/documents")({
  head: () => ({
    meta: [
      { title: "Document room — audits, government reports, grand-jury filings · Bay Evidence" },
      { name: "description", content: "Every audit, grand-jury report, and primary government document in the Bay Evidence corpus. Filter by agency, year, document type, and geography." },
      { property: "og:title", content: "Document room · Bay Evidence" },
      { property: "og:description", content: "Every audit, grand-jury report, and primary government document indexed by Bay Evidence." },
    ],
  }),
  component: DocumentsPage,
});

function DocumentsPage() {
  const [q, setQ] = useState("");
  const [type, setType] = useState<string>("all");
  const [year, setYear] = useState<string>("all");
  const [juris, setJuris] = useState<string>("all");
  const rows: DocumentRecord[] = DOCUMENTS.filter((d) => {
    if (type !== "all" && d.documentType !== type) return false;
    if (year !== "all" && String(d.year) !== year) return false;
    if (juris !== "all" && !d.jurisdictions.includes(juris as DocumentRecord["jurisdictions"][number])) return false;
    if (q) {
      const hay = [d.title, d.publisher, d.notes ?? ""].join(" ").toLowerCase();
      if (!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  });

  return (
    <>
      <PageHeader
        eyebrow="Document room"
        title="Audits, reports, and primary filings"
        lede={`${DOCUMENTS.length} primary documents indexed. Every audit, grand-jury report, and first-party government report in the Bay Evidence corpus, exposed here as first-class records.`}
      />
      <div className="mx-auto max-w-7xl px-6 py-8">
        <MethodCallout title="Archive-status policy">
          External archive status is reported honestly: unless a Wayback or
          Perma URL is confirmed, the record is marked <span className="font-mono">not-archived</span>.
          We do not pretend an archive exists.
        </MethodCallout>

        <SectionHeading title="Filter" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search title, publisher, note…"
            className="rounded border border-border bg-background px-3 py-2 text-sm"
            aria-label="Search documents"
          />
          <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Document type" className="rounded border border-border bg-background px-3 py-2 text-sm">
            <option value="all">All types</option>
            {TYPES.map((t) => <option key={t} value={t}>{DOCUMENT_TYPE_LABEL[t]}</option>)}
          </select>
          <select value={year} onChange={(e) => setYear(e.target.value)} aria-label="Year" className="rounded border border-border bg-background px-3 py-2 text-sm">
            <option value="all">All years</option>
            {YEARS.map((y) => <option key={y} value={String(y)}>{y}</option>)}
          </select>
          <select value={juris} onChange={(e) => setJuris(e.target.value)} aria-label="Jurisdiction" className="rounded border border-border bg-background px-3 py-2 text-sm">
            <option value="all">All geographies</option>
            {JURISDICTIONS.map((j) => <option key={j} value={j}>{j}</option>)}
          </select>
        </div>

        <div className="mt-6 text-xs text-muted-foreground">Showing {rows.length} of {DOCUMENTS.length}</div>

        <ul className="mt-4 divide-y divide-border rule-top rule-bottom">
          {rows.map((d) => (
            <li key={d.id} className="py-4">
              <div className="flex flex-wrap items-baseline gap-2 text-xs text-muted-foreground">
                <span className="font-mono text-brick">{d.year}</span>
                <span>·</span>
                <span className="uppercase tracking-wider">{d.publisher}</span>
                <span>·</span>
                <span>{DOCUMENT_TYPE_LABEL[d.documentType]}</span>
                <span>·</span>
                <span>{ARCHIVE_STATUS_LABEL[d.archiveStatus]}</span>
              </div>
              <a href={d.url} target="_blank" rel="noopener noreferrer" className="mt-1 block font-serif text-lg text-foreground hover:text-brick">
                {d.title} ↗
              </a>
              {d.notes && <p className="mt-1 text-sm text-foreground/85">{d.notes}</p>}
              <div className="mt-1 text-xs text-muted-foreground">
                Jurisdictions: {d.jurisdictions.join(", ")}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
