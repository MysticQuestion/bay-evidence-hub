import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import { EditorialImage } from "@/components/editorial-image";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/journalism")({
  head: () => ({
    meta: [
      { title: "Journalism · Bay Evidence" },
      {
        name: "description",
        content:
          "Accountability and explanatory journalism on Bay Area homelessness, housing, public spending, encampments, and regional change, 2016–2026.",
      },
    ],
  }),
  component: JournalismPage,
});

const JOURNALISM = PUBLIC_CORPUS_RECORDS.filter((record) => record.tier === "D");

function JournalismPage() {
  const [outlet, setOutlet] = useState("");
  const [year, setYear] = useState("");
  const outlets = useMemo(
    () => [...new Set(JOURNALISM.map((record) => record.publisher))].sort(),
    [],
  );
  const years = useMemo(
    () => [...new Set(JOURNALISM.map((record) => record.year))].sort((a, b) => b - a),
    [],
  );
  const filtered = JOURNALISM.filter(
    (record) => (!outlet || record.publisher === outlet) && (!year || String(record.year) === year),
  );
  const grouped = years
    .map((value) => ({
      year: value,
      records: filtered
        .filter((record) => record.year === value)
        .sort((a, b) => a.legacyId - b.legacyId),
    }))
    .filter((group) => group.records.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="Journalism · 2016–2026"
        title="How the crisis—and the public understanding of it—changed"
        lede="Accountability reporting, explanatory journalism, legal coverage, fiscal scrutiny, encampment reporting, and regional trend analysis across the Bay Area."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <EditorialImage image={EDITORIAL_IMAGES.street} ratio="wide" className="mb-10" />

        <section className="rule-bottom pb-6">
          <div className="grid gap-3 md:grid-cols-2">
            <label className="text-xs">
              <span className="small-caps text-muted-foreground">Outlet</span>
              <select
                value={outlet}
                onChange={(e) => setOutlet(e.target.value)}
                className="mt-1 w-full border border-border bg-background px-3 py-2 text-sm"
              >
                <option value="">All outlets</option>
                {outlets.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs">
              <span className="small-caps text-muted-foreground">Year</span>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="mt-1 w-full border border-border bg-background px-3 py-2 text-sm"
              >
                <option value="">All years</option>
                {years.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-3 text-xs text-muted-foreground">
            {filtered.length} articles and reporting projects
          </div>
        </section>

        <div className="mt-10 space-y-12">
          {grouped.map((group) => (
            <section key={group.year}>
              <div className="grid gap-4 md:grid-cols-[8rem_1fr]">
                <h2 className="font-mono text-3xl text-brick">{group.year}</h2>
                <div className="divide-y divide-border border-y border-border">
                  {group.records.map((record) => (
                    <article
                      key={record.legacyId}
                      className="grid gap-3 py-5 lg:grid-cols-[1fr_14rem]"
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
                        <div className="mt-2 text-xs text-muted-foreground">
                          {record.jurisdiction}
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">{record.publisher}</div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
