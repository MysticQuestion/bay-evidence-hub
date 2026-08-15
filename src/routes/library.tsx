import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import {
  PUBLIC_CORPUS_RECORDS,
  PUBLIC_CORPUS_RECORD_COUNT,
  type CorpusTier,
} from "@/lib/corpus-ledger";

export const Route = createFileRoute("/library")({
  head: () => ({ meta: [{ title: "Evidence Library · Bay Evidence" }] }),
  component: LibraryPage,
});

const TIER_LABELS: Record<CorpusTier, string> = {
  A: "Primary records",
  B: "Peer-reviewed empirical",
  C: "Institutional research",
  D: "Accountability journalism",
  E: "Documentary / first-person",
};

function LibraryPage() {
  const [q, setQ] = useState("");
  const [year, setYear] = useState("");
  const [tier, setTier] = useState<CorpusTier | "">("");

  const years = useMemo(
    () => [...new Set(PUBLIC_CORPUS_RECORDS.map((record) => record.year))].sort((a, b) => b - a),
    [],
  );

  const filtered = useMemo(() => {
    const needle = q.toLowerCase().trim();
    return PUBLIC_CORPUS_RECORDS.filter((record) => {
      if (year && String(record.year) !== year) return false;
      if (tier && record.tier !== tier) return false;
      if (
        needle &&
        !`${record.title} ${record.publisher} ${record.jurisdiction}`
          .toLowerCase()
          .includes(needle)
      )
        return false;
      return true;
    });
  }, [q, year, tier]);

  return (
    <>
      <PageHeader
        eyebrow="Evidence Library"
        title="Research, records, and reporting"
        lede="Search public data, audits, scholarship, policy research, journalism, documentary work, and official records on homelessness and housing insecurity across the Bay Area."
      />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="rule-bottom mb-6 pb-6" aria-label="Library filters">
          <div className="grid gap-3 md:grid-cols-[1fr_12rem_15rem]">
            <label className="block">
              <span className="small-caps text-xs text-brick">Search</span>
              <input
                type="search"
                value={q}
                onChange={(event) => setQ(event.target.value)}
                placeholder="Search by title, publisher, place, or subject"
                className="mt-2 w-full rounded-sm border border-border bg-background px-3 py-2 focus:border-brick focus:outline-none"
              />
            </label>
            <Select
              label="Year"
              value={year}
              onChange={setYear}
              options={["", ...years.map(String)]}
              allLabel="All years"
            />
            <label className="block text-xs">
              <span className="small-caps text-muted-foreground">Evidence tier</span>
              <select
                value={tier}
                onChange={(event) => setTier(event.target.value as CorpusTier | "")}
                className="mt-2 w-full rounded-sm border border-border bg-background px-2 py-2 text-sm focus:border-brick focus:outline-none"
              >
                <option value="">All tiers</option>
                {(Object.keys(TIER_LABELS) as CorpusTier[]).map((value) => (
                  <option key={value} value={value}>
                    Tier {value} · {TIER_LABELS[value]}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Showing <span className="font-mono text-foreground">{filtered.length}</span> of{" "}
            {PUBLIC_CORPUS_RECORD_COUNT} public records whose current link-ledger state is{" "}
            <span className="font-mono text-foreground">live</span>. Link status is displayed per
            record and is not a claim that the underlying publication is methodologically valid for
            every use.
          </div>
        </section>

        <div className="divide-y divide-border border-y border-border">
          {filtered.map((record) => (
            <article
              key={record.legacyId}
              className="grid gap-4 py-6 lg:grid-cols-[4rem_1fr_13rem_7rem_13rem] lg:items-start"
            >
              <div className="font-mono text-[10px] text-muted-foreground">
                #{String(record.legacyId).padStart(3, "0")}
              </div>
              <div>
                <a
                  href={record.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-xl leading-snug text-foreground hover:text-brick hover:underline"
                >
                  {record.title} ↗
                </a>
                <div className="mt-2 flex flex-wrap gap-2 font-mono text-[9px] uppercase tracking-wide">
                  <span className="border border-brick px-1.5 py-0.5 text-brick">
                    Tier {record.tier}
                  </span>
                  <span className="border border-border px-1.5 py-0.5 text-muted-foreground">
                    {TIER_LABELS[record.tier]}
                  </span>
                  <span className="border border-border px-1.5 py-0.5 text-muted-foreground">
                    Link: {record.auditStatus}
                  </span>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">{record.publisher}</div>
              <div className="font-mono text-xs text-muted-foreground">{record.year}</div>
              <div className="text-sm text-muted-foreground">{record.jurisdiction}</div>
            </article>
          ))}
        </div>

        <section className="mt-8 border-l-4 border-brick pl-5 text-sm leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Metadata expansion in progress.</strong> The current
          public ledger does not yet model author, DOI, archive mirror, retrieval date, paywall state,
          or a source-type field independent of evidence tier. Bay Evidence will add those fields from
          verified bibliographic records rather than infer or fabricate missing metadata.
        </section>
      </main>
    </>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  allLabel,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  allLabel: string;
}) {
  return (
    <label className="block text-xs">
      <span className="small-caps text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-sm border border-border bg-background px-2 py-2 text-sm focus:border-brick focus:outline-none"
      >
        {options.map((option) => (
          <option key={option || "all"} value={option}>
            {option || allLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
