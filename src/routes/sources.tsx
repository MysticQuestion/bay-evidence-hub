import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useMemo } from "react";
import {
  SOURCES,
  COUNTIES,
  TOPIC_LABEL,
  searchSources,
  type Medium,
  type Source,
  type Topic,
} from "@/lib/sources";
import { SourceCard } from "@/components/source-card";
import { PageHeader } from "@/components/editorial";

const searchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  county: fallback(z.string(), "").default(""),
  topic: fallback(z.string(), "").default(""),
  medium: fallback(z.string(), "").default(""),
  year: fallback(z.string(), "").default(""),
  sort: fallback(z.string(), "newest").default("newest"),
});

export const Route = createFileRoute("/sources")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Sources · BAHEC" },
      { name: "description", content: "Searchable index of reports, audits, datasets, and journalism on Bay Area homelessness — filter by county, topic, medium, and year." },
      { property: "og:title", content: "Sources · BAHEC" },
      { property: "og:description", content: "Every report, audit, dataset, and article indexed by BAHEC — filter and search." },
    ],
  }),
  component: SourcesPage,
});

const MEDIA: Medium[] = [
  "report", "dataset", "peer-reviewed", "audit", "news", "brief",
  "documentary", "podcast", "video", "radio", "government-page", "grand-jury",
];

function SourcesPage() {
  const { q, county, topic, medium, year, sort } = Route.useSearch();
  const navigate = useNavigate({ from: "/sources" });

  const filtered = useMemo(() => {
    let list: Source[] = SOURCES;
    if (county) list = list.filter((s) => s.jurisdictions.includes(county as never));
    if (topic) list = list.filter((s) => s.topics.includes(topic as Topic));
    if (medium) list = list.filter((s) => s.medium === (medium as Medium));
    if (year) list = list.filter((s) => String(s.year) === year);
    if (q) list = searchSources(q, list);
    if (sort === "oldest") list = [...list].sort((a, b) => a.year - b.year);
    else list = [...list].sort((a, b) => b.year - a.year);
    return list;
  }, [q, county, topic, medium, year, sort]);

  const years = Array.from({ length: 2026 - 2016 + 1 }, (_, i) => 2016 + i);

  type S = z.infer<typeof searchSchema>;
  const update = (patch: Partial<S>) => {
    navigate({ to: ".", search: (prev: S) => ({ ...prev, ...patch }) });
  };

  return (
    <>
      <PageHeader
        eyebrow="Sources"
        title="Everything indexed"
        lede="Every report, audit, dataset, and article this site cites, in one filterable index. Each record links directly to its publisher."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="catalog-card mb-8">
          <label className="small-caps text-xs text-brick" htmlFor="q">Search</label>
          <input
            id="q"
            type="search"
            value={q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="e.g. Oakland audit, PIT, permanent supportive housing"
            className="mt-2 w-full rounded-sm border border-border bg-background px-3 py-2 text-base focus:border-brick focus:outline-none"
          />
          <div className="mt-4 grid gap-3 md:grid-cols-3 lg:grid-cols-5">
            <Select label="County" value={county} onChange={(v) => update({ county: v })} options={["", ...COUNTIES]} />
            <Select
              label="Topic"
              value={topic}
              onChange={(v) => update({ topic: v })}
              options={["", ...Object.keys(TOPIC_LABEL)]}
              labelFn={(v) => (v ? TOPIC_LABEL[v as Topic] : "All")}
            />
            <Select label="Medium" value={medium} onChange={(v) => update({ medium: v })} options={["", ...MEDIA]} />
            <Select label="Year" value={year} onChange={(v) => update({ year: v })} options={["", ...years.map(String)]} />
            <Select label="Sort" value={sort} onChange={(v) => update({ sort: v })} options={["newest", "oldest"]} />
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <div>
              <span className="font-mono text-foreground">{filtered.length}</span> of{" "}
              <span className="font-mono">{SOURCES.length}</span>
            </div>
            <button
              onClick={() => navigate({ to: ".", search: { q: "", county: "", topic: "", medium: "", year: "", sort: "newest" } })}
              className="text-brick hover:underline"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((s) => (
            <SourceCard key={s.id} source={s} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full rounded-sm border border-dashed border-border p-10 text-center text-muted-foreground">
              No records match.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  labelFn,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  labelFn?: (v: string) => string;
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
          <option key={o || "__all"} value={o}>
            {o === "" ? "All" : labelFn ? labelFn(o) : o}
          </option>
        ))}
      </select>
    </label>
  );
}
