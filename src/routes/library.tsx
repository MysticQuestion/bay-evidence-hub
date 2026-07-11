import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import { PUBLIC_CORPUS_RECORDS, PUBLIC_CORPUS_RECORD_COUNT } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/library")({
  head: () => ({ meta: [{ title: "Evidence Library · Bay Evidence" }] }),
  component: LibraryPage,
});

function LibraryPage() {
  const [q, setQ] = useState("");
  const [year, setYear] = useState("");

  const years = useMemo(
    () => [...new Set(PUBLIC_CORPUS_RECORDS.map((record) => record.year))].sort((a, b) => b - a),
    [],
  );

  const filtered = useMemo(() => {
    const needle = q.toLowerCase().trim();
    return PUBLIC_CORPUS_RECORDS.filter((record) => {
      if (year && String(record.year) !== year) return false;
      if (
        needle &&
        !`${record.title} ${record.publisher} ${record.jurisdiction}`.toLowerCase().includes(needle)
      )
        return false;
      return true;
    });
  }, [q, year]);

  return (
    <>
      <PageHeader
        eyebrow="Evidence Library"
        title="Research, records, and reporting"
        lede="Search verified source links covering public data, audits, scholarship, policy research, journalism, documentary work, and official records on homelessness and housing insecurity across the Bay Area."
      />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="rule-bottom mb-6 pb-6" aria-label="Library filters">
          <div className="grid gap-3 md:grid-cols-[1fr_14rem]">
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
            />
          </div>
          <div className="mt-4 text-xs text-muted-foreground">
            Showing <span className="font-mono text-foreground">{filtered.length}</span> of{" "}
            {PUBLIC_CORPUS_RECORD_COUNT} sources with verified live destinations.
          </div>
        </section>

        <div className="divide-y divide-border border-y border-border">
          {filtered.map((record) => (
            <article
              key={record.legacyId}
              className="grid gap-4 py-6 lg:grid-cols-[1fr_14rem_8rem_15rem] lg:items-start"
            >
              <div>
                <a
                  href={record.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-xl leading-snug text-foreground hover:text-brick hover:underline"
                >
                  {record.title} ↗
                </a>
              </div>
              <div className="text-sm text-muted-foreground">{record.publisher}</div>
              <div className="font-mono text-xs text-muted-foreground">{record.year}</div>
              <div className="text-sm text-muted-foreground">{record.jurisdiction}</div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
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
            {option || "All years"}
          </option>
        ))}
      </select>
    </label>
  );
}
