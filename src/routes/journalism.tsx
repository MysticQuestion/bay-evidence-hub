import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useMemo } from "react";
import { SOURCES, type Source } from "@/lib/sources";
import { SourceCard } from "@/components/source-card";
import { PageHeader } from "@/components/editorial";

const searchSchema = z.object({
  outlet: fallback(z.string(), "").default(""),
  year: fallback(z.string(), "").default(""),
});
type SearchState = z.infer<typeof searchSchema>;

export const Route = createFileRoute("/journalism")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Journalism — 2016 to 2026 canon · Bay Evidence" },
      { name: "description", content: "Chronological Bay Area homelessness journalism canon, 2016–2026, grouped by year and linked to source records." },
      { property: "og:title", content: "Journalism · Bay Evidence" },
      { property: "og:description", content: "Indexed news reporting on Bay Area homelessness — grouped by year." },
    ],
  }),
  component: JournalismPage,
});

const CORPUS: Source[] = SOURCES.filter((s: Source) => s.medium === "news");

function JournalismPage() {
  const { outlet, year } = Route.useSearch();
  const navigate = useNavigate({ from: "/journalism" });

  const outlets = useMemo(
    () => Array.from(new Set(CORPUS.map((s) => s.publisher))).sort((a, b) => a.localeCompare(b)),
    [],
  );
  const years = useMemo(
    () => Array.from(new Set(CORPUS.map((s) => s.year))).sort((a, b) => b - a),
    [],
  );

  const filtered = useMemo(() => {
    let list = CORPUS;
    if (outlet) list = list.filter((s) => s.publisher === outlet);
    if (year) list = list.filter((s) => String(s.year) === year);
    return [...list].sort((a, b) => b.year - a.year);
  }, [outlet, year]);

  const grouped = useMemo(() => {
    const map = new Map<number, Source[]>();
    for (const s of filtered) {
      if (!map.has(s.year)) map.set(s.year, []);
      map.get(s.year)!.push(s);
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [filtered]);

  const update = (patch: Partial<SearchState>) => {
    navigate({ to: ".", search: (prev: SearchState) => ({ ...prev, ...patch }) });
  };

  return (
    <>
      <PageHeader
        eyebrow="Journalism"
        title="Reporting canon, 2016 – 2026"
        lede="Accountability, explanatory, and narrative journalism on Bay Area homelessness. Grouped by year; every entry links directly to the outlet."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="catalog-card mb-8">
          <div className="grid gap-3 md:grid-cols-3">
            <Select label="Outlet" value={outlet} onChange={(v) => update({ outlet: v })} options={["", ...outlets]} />
            <Select label="Year" value={year} onChange={(v) => update({ year: v })} options={["", ...years.map(String)]} />
            <div className="flex items-end justify-between text-xs text-muted-foreground">
              <span>
                <span className="font-mono text-foreground">{filtered.length}</span> of{" "}
                <span className="font-mono">{CORPUS.length}</span>
              </span>
              <button
                onClick={() => navigate({ to: ".", search: { outlet: "", year: "" } })}
                className="text-brick hover:underline"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {grouped.map(([y, rows]) => (
          <section key={y} className="rule-top py-6" aria-labelledby={`j-${y}`}>
            <h2 id={`j-${y}`} className="mb-4 font-serif text-3xl font-semibold text-brick">{y}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {rows.map((s) => <SourceCard key={s.id} source={s} />)}
            </div>
          </section>
        ))}
        {grouped.length === 0 && (
          <div className="rounded-sm border border-dashed border-border p-10 text-center text-muted-foreground">
            No reporting matches.
          </div>
        )}
      </div>
    </>
  );
}

function Select({
  label, value, onChange, options,
}: {
  label: string; value: string; onChange: (v: string) => void; options: string[];
}) {
  return (
    <label className="block text-xs">
      <span className="small-caps text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-sm border border-border bg-background px-2 py-1.5 text-sm focus:border-brick focus:outline-none"
      >
        {options.map((o) => (
          <option key={o || "__all"} value={o}>{o === "" ? "All" : o}</option>
        ))}
      </select>
    </label>
  );
}

