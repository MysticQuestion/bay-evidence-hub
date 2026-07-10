import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import {
  CORPUS_RECORDS,
  CORPUS_RECORD_COUNT,
  corpusIntegrity,
  type CorpusAuditStatus,
  type CorpusTier,
} from "@/lib/corpus-ledger";

export const Route = createFileRoute("/library")({
  head: () => ({ meta: [{ title: "Evidence Library · Bay Evidence" }] }),
  component: LibraryPage,
});

function LibraryPage() {
  const [q, setQ] = useState("");
  const [tier, setTier] = useState("");
  const [year, setYear] = useState("");
  const [status, setStatus] = useState("");
  const integrity = corpusIntegrity();

  const years = useMemo(
    () => [...new Set(CORPUS_RECORDS.map((r) => r.year))].sort((a, b) => b - a),
    [],
  );

  const filtered = useMemo(() => {
    const needle = q.toLowerCase().trim();
    return CORPUS_RECORDS.filter((r) => {
      if (tier && r.tier !== tier) return false;
      if (year && String(r.year) !== year) return false;
      if (status && r.auditStatus !== status) return false;
      if (needle && !`${r.title} ${r.publisher} ${r.jurisdiction}`.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [q, tier, year, status]);

  return (
    <>
      <PageHeader
        eyebrow="Evidence Library"
        title="The audited historical corpus"
        lede="127 source-level records covering primary data, audits, scholarship, policy analysis, journalism, documentary, video, and audio across the Bay Area homelessness record, 2016 through July 7, 2026."
      />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="rule-bottom mb-8 grid gap-4 pb-6 sm:grid-cols-3">
          <Metric label="Historical records" value={String(CORPUS_RECORD_COUNT)} />
          <Metric label="Unique IDs" value={String(integrity.uniqueCount)} />
          <Metric label="Integrity gate" value={integrity.valid ? "Passed" : "Failed"} />
        </div>

        <section className="rule-bottom mb-6 pb-6" aria-label="Library filters">
          <label className="block">
            <span className="small-caps text-xs text-brick">Search</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Title, publisher, or jurisdiction"
              className="mt-2 w-full rounded-sm border border-border bg-background px-3 py-2 focus:border-brick focus:outline-none"
            />
          </label>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Select label="Tier" value={tier} onChange={setTier} options={["", "A", "B", "C", "D", "E"]} />
            <Select label="Year" value={year} onChange={setYear} options={["", ...years.map(String)]} />
            <Select
              label="Audit status"
              value={status}
              onChange={setStatus}
              options={["", "live", "platform-unverified", "fetch-limited", "moved-or-unconfirmed"]}
            />
          </div>
          <div className="mt-4 text-xs text-muted-foreground">
            <span className="font-mono text-foreground">{filtered.length}</span> of {CORPUS_RECORD_COUNT} records
          </div>
        </section>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[840px] border-collapse text-left text-sm">
            <thead>
              <tr className="rule-bottom text-xs text-muted-foreground">
                <th className="py-3 pr-4">ID</th>
                <th className="py-3 pr-4">Source</th>
                <th className="py-3 pr-4">Publisher</th>
                <th className="py-3 pr-4">Year</th>
                <th className="py-3 pr-4">Tier</th>
                <th className="py-3 pr-4">Jurisdiction</th>
                <th className="py-3">Audit status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.legacyId} className="border-b border-border align-top">
                  <td className="py-4 pr-4 font-mono text-xs text-muted-foreground">{r.legacyId}</td>
                  <td className="max-w-lg py-4 pr-4">
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-serif text-base text-foreground hover:text-brick hover:underline">
                      {r.title} ↗
                    </a>
                  </td>
                  <td className="py-4 pr-4 text-muted-foreground">{r.publisher}</td>
                  <td className="py-4 pr-4 font-mono text-xs">{r.year}</td>
                  <td className="py-4 pr-4 font-mono text-xs">◆ {r.tier}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{r.jurisdiction}</td>
                  <td className="py-4"><Status value={r.auditStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div><div className="small-caps text-xs text-muted-foreground">{label}</div><div className="metric-figure mt-1 text-3xl">{value}</div></div>;
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <label className="block text-xs">
      <span className="small-caps text-muted-foreground">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-sm border border-border bg-background px-2 py-2 text-sm focus:border-brick focus:outline-none">
        {options.map((option) => <option key={option || "all"} value={option}>{option || "All"}</option>)}
      </select>
    </label>
  );
}

function Status({ value }: { value: CorpusAuditStatus }) {
  const glyph = value === "live" ? "●" : value === "moved-or-unconfirmed" ? "?" : "◐";
  return <span className="inline-flex items-center gap-1 rounded-sm border border-border bg-muted/40 px-2 py-1 font-mono text-[10px] text-muted-foreground"><span aria-hidden="true">{glyph}</span>{value}</span>;
}
