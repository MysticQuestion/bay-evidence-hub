import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useMemo } from "react";
import {
  SOURCES,
  COUNTIES,
  TOPIC_LABEL,
  POSITION_LABEL,
  TIER_DESCRIPTION,
  type Medium,
  type Source,
  type Topic,
  type InstitutionalPosition,
  type AccessStatus,
  type EvidenceTier,
} from "@/lib/sources";
import { SourceCard } from "@/components/source-card";
import { PageHeader } from "@/components/editorial";

const searchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  county: fallback(z.string(), "").default(""),
  topic: fallback(z.string(), "").default(""),
  medium: fallback(z.string(), "").default(""),
  year: fallback(z.string(), "").default(""),
  cls: fallback(z.string(), "").default(""),
  publisher: fallback(z.string(), "").default(""),
  access: fallback(z.string(), "").default(""),
  tier: fallback(z.string(), "").default(""),
  sort: fallback(z.string(), "newest").default("newest"),
});

export const Route = createFileRoute("/sources")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Sources · BAHEC" },
      { name: "description", content: "Searchable index of reports, audits, datasets, and journalism on Bay Area homelessness — filter by county, topic, medium, publisher, source class, access, tier, and year." },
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

const MEDIUM_LABEL: Record<Medium, string> = {
  "report": "Report",
  "dataset": "Dataset",
  "peer-reviewed": "Peer-reviewed",
  "audit": "Audit",
  "news": "News",
  "brief": "Brief",
  "documentary": "Documentary",
  "podcast": "Podcast",
  "video": "Video",
  "radio": "Radio",
  "government-page": "Government page",
  "grand-jury": "Grand jury",
};

const ACCESS: AccessStatus[] = ["open", "paywalled", "registration", "pdf"];
const ACCESS_LABEL: Record<AccessStatus, string> = {
  open: "Open web",
  paywalled: "Paywalled",
  registration: "Registration",
  pdf: "PDF",
};

const TIERS: EvidenceTier[] = ["A", "B", "C", "D", "E"];
const CLASSES: InstitutionalPosition[] = [
  "government-audit",
  "government-agency",
  "university-research",
  "nonprofit-policy",
  "business-policy",
  "newsroom",
  "advocacy",
  "court-legal",
];

const TIER_RANK: Record<EvidenceTier, number> = { A: 0, B: 1, C: 2, D: 3, E: 4 };

function scoreRelevance(s: Source, q: string): number {
  if (!q) return 0;
  const needle = q.toLowerCase();
  let score = 0;
  if (s.title.toLowerCase().includes(needle)) score += 8;
  if (s.publisher.toLowerCase().includes(needle)) score += 4;
  if ((s.institution ?? "").toLowerCase().includes(needle)) score += 3;
  if (s.annotation.toLowerCase().includes(needle)) score += 2;
  if ((s.whyItMatters ?? "").toLowerCase().includes(needle)) score += 1;
  if ((s.bestUsedFor ?? "").toLowerCase().includes(needle)) score += 1;
  if (s.jurisdictions.some((j) => j.toLowerCase().includes(needle))) score += 2;
  if (s.topics.some((t) => TOPIC_LABEL[t].toLowerCase().includes(needle))) score += 2;
  return score;
}

function textMatch(s: Source, q: string): boolean {
  if (!q) return true;
  return scoreRelevance(s, q) > 0;
}

function SourcesPage() {
  const { q, county, topic, medium, year, cls, publisher, access, tier, sort } = Route.useSearch();
  const navigate = useNavigate({ from: "/sources" });

  const publishers = useMemo(
    () => Array.from(new Set(SOURCES.map((s) => s.publisher))).sort((a, b) => a.localeCompare(b)),
    [],
  );

  const filtered = useMemo(() => {
    let list: Source[] = SOURCES;
    if (county) list = list.filter((s) => s.jurisdictions.includes(county as never));
    if (topic) list = list.filter((s) => s.topics.includes(topic as Topic));
    if (medium) list = list.filter((s) => s.medium === (medium as Medium));
    if (year) list = list.filter((s) => String(s.year) === year);
    if (cls) list = list.filter((s) => s.position === (cls as InstitutionalPosition));
    if (publisher) list = list.filter((s) => s.publisher === publisher);
    if (access) list = list.filter((s) => s.access === (access as AccessStatus));
    if (tier) list = list.filter((s) => s.tier === (tier as EvidenceTier));
    if (q) list = list.filter((s) => textMatch(s, q));

    const sorted = [...list];
    switch (sort) {
      case "oldest":
        sorted.sort((a, b) => a.year - b.year);
        break;
      case "jurisdiction":
        sorted.sort((a, b) => (a.jurisdictions[0] ?? "").localeCompare(b.jurisdictions[0] ?? "") || b.year - a.year);
        break;
      case "tier":
        sorted.sort((a, b) => TIER_RANK[a.tier] - TIER_RANK[b.tier] || b.year - a.year);
        break;
      case "topic":
        sorted.sort((a, b) => (TOPIC_LABEL[a.topics[0]] ?? "").localeCompare(TOPIC_LABEL[b.topics[0]] ?? "") || b.year - a.year);
        break;
      case "relevance":
        sorted.sort((a, b) => scoreRelevance(b, q) - scoreRelevance(a, q) || b.year - a.year);
        break;
      case "newest":
      default:
        sorted.sort((a, b) => b.year - a.year);
    }
    return sorted;
  }, [q, county, topic, medium, year, cls, publisher, access, tier, sort]);

  const years = Array.from({ length: 2026 - 2016 + 1 }, (_, i) => 2016 + i);

  type S = z.infer<typeof searchSchema>;
  const update = (patch: Partial<S>) => {
    navigate({ to: ".", search: (prev: S) => ({ ...prev, ...patch }) });
  };

  const activeSort = sort === "relevance" && !q ? "newest" : sort;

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
            <Select
              label="Source class"
              value={cls}
              onChange={(v) => update({ cls: v })}
              options={["", ...CLASSES]}
              labelFn={(v) => (v ? POSITION_LABEL[v as InstitutionalPosition] : "All")}
            />
            <Select
              label="Medium"
              value={medium}
              onChange={(v) => update({ medium: v })}
              options={["", ...MEDIA]}
              labelFn={(v) => (v ? MEDIUM_LABEL[v as Medium] : "All")}
            />
            <Select
              label="Publisher"
              value={publisher}
              onChange={(v) => update({ publisher: v })}
              options={["", ...publishers]}
            />
            <Select
              label="Access"
              value={access}
              onChange={(v) => update({ access: v })}
              options={["", ...ACCESS]}
              labelFn={(v) => (v ? ACCESS_LABEL[v as AccessStatus] : "All")}
            />
            <Select
              label="Evidence tier"
              value={tier}
              onChange={(v) => update({ tier: v })}
              options={["", ...TIERS]}
              labelFn={(v) => (v ? `${v} — ${TIER_DESCRIPTION[v as EvidenceTier]}` : "All")}
            />
            <Select label="Year" value={year} onChange={(v) => update({ year: v })} options={["", ...years.map(String)]} />
            <Select
              label="Sort"
              value={activeSort}
              onChange={(v) => update({ sort: v })}
              options={["newest", "oldest", "jurisdiction", "tier", "topic", ...(q ? ["relevance"] : [])]}
              labelFn={(v) =>
                ({
                  newest: "Newest first",
                  oldest: "Oldest first",
                  jurisdiction: "Jurisdiction",
                  tier: "Evidence tier",
                  topic: "Topic",
                  relevance: "Relevance",
                }[v] ?? v)
              }
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <div>
              <span className="font-mono text-foreground">{filtered.length}</span> of{" "}
              <span className="font-mono">{SOURCES.length}</span>
            </div>
            <button
              onClick={() =>
                navigate({
                  to: ".",
                  search: {
                    q: "", county: "", topic: "", medium: "", year: "",
                    cls: "", publisher: "", access: "", tier: "", sort: "newest",
                  },
                })
              }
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
