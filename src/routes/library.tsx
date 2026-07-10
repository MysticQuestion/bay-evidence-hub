import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useMemo } from "react";
import {
  SOURCES,
  COUNTIES,
  TOPIC_LABEL,
  POSITION_LABEL,
  TIER_DESCRIPTION,
  type Source,
  type Topic,
  type EvidenceTier,
  type SourceClass,
  type AuditStatus,
  type Medium,
  type InstitutionalPosition,
  type AccessStatus,
} from "@/lib/sources";
import { PageHeader } from "@/components/editorial";
import { AuditStatusChip, LinkStatusChip } from "@/components/source-card";
import { EvidenceBadge } from "@/components/evidence-badge";

const searchSchema = z.object({
  q: fallback(z.string(), "").default(""),
  county: fallback(z.string(), "").default(""),
  topic: fallback(z.string(), "").default(""),
  publisher: fallback(z.string(), "").default(""),
  year: fallback(z.string(), "").default(""),
  tier: fallback(z.string(), "").default(""),
  cls: fallback(z.string(), "").default(""),
  audit: fallback(z.string(), "").default(""),
  sort: fallback(z.string(), "newest").default("newest"),
});
type S = z.infer<typeof searchSchema>;

export const Route = createFileRoute("/library")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Library — the full evidence ledger · Bay Evidence" },
      {
        name: "description",
        content:
          "Bay Evidence's master audited source ledger. Search and filter every indexed report, audit, dataset, peer-reviewed study, and article across the nine-county Bay Area, 2016–present.",
      },
      { property: "og:title", content: "Library · Bay Evidence" },
      {
        property: "og:description",
        content:
          "Master audited source ledger — search across title, publisher, jurisdiction, topic, annotation, and author.",
      },
    ],
  }),
  component: LibraryPage,
});

const TIER_RANK: Record<EvidenceTier, number> = { A: 0, B: 1, C: 2, D: 3, E: 4 };

function textMatch(s: Source, q: string): boolean {
  if (!q) return true;
  const n = q.toLowerCase();
  const hay = [
    s.title,
    s.publisher,
    s.institution ?? "",
    s.annotation,
    s.whyItMatters ?? "",
    s.bestUsedFor ?? "",
    s.majorClaim ?? "",
    (s.authors ?? []).join(" "),
    s.jurisdictions.join(" "),
    s.topics.map((t) => TOPIC_LABEL[t]).join(" "),
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(n);
}

function LibraryPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/library" });

  const publishers = useMemo(
    () =>
      Array.from(new Set(SOURCES.map((s) => s.publisher))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [],
  );
  const classes = useMemo(
    () =>
      Array.from(
        new Set(SOURCES.map((s) => s.sourceClass).filter(Boolean)),
      ).sort() as SourceClass[],
    [],
  );

  const filtered = useMemo(() => {
    let list: Source[] = SOURCES;
    if (search.county) list = list.filter((s) => s.jurisdictions.includes(search.county as never));
    if (search.topic) list = list.filter((s) => s.topics.includes(search.topic as Topic));
    if (search.publisher) list = list.filter((s) => s.publisher === search.publisher);
    if (search.year) list = list.filter((s) => String(s.year) === search.year);
    if (search.tier) list = list.filter((s) => s.tier === (search.tier as EvidenceTier));
    if (search.cls) list = list.filter((s) => s.sourceClass === (search.cls as SourceClass));
    if (search.audit) list = list.filter((s) => (s.auditStatus ?? "live") === (search.audit as AuditStatus));
    if (search.q) list = list.filter((s) => textMatch(s, search.q));

    const sorted = [...list];
    switch (search.sort) {
      case "oldest": sorted.sort((a, b) => a.year - b.year); break;
      case "tier": sorted.sort((a, b) => TIER_RANK[a.tier] - TIER_RANK[b.tier] || b.year - a.year); break;
      case "publisher": sorted.sort((a, b) => a.publisher.localeCompare(b.publisher) || b.year - a.year); break;
      case "jurisdiction": sorted.sort((a, b) => (a.jurisdictions[0] ?? "").localeCompare(b.jurisdictions[0] ?? "") || b.year - a.year); break;
      default: sorted.sort((a, b) => b.year - a.year);
    }
    return sorted;
  }, [search]);

  const update = (patch: Partial<S>) =>
    navigate({ to: ".", search: (prev: S) => ({ ...prev, ...patch }) });

  const years = Array.from({ length: 2026 - 2016 + 1 }, (_, i) => 2016 + i);

  const resetSearch: S = {
    q: "", county: "", topic: "", publisher: "", year: "",
    tier: "", cls: "", audit: "", sort: "newest",
  };

  return (
    <>
      <PageHeader
        eyebrow="Library"
        title="The full evidence ledger"
        lede={`Every audited record indexed by Bay Evidence — ${SOURCES.length} entries and counting. Search by title, publisher, jurisdiction, topic, annotation, or author. Filter by year, tier, source class, and link-audit status.`}
      />

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="catalog-card mb-6">
          <label htmlFor="lib-q" className="small-caps text-xs text-brick">Search</label>
          <input
            id="lib-q"
            type="search"
            value={search.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="e.g. Grants Pass, CASPEH, encampment, Oakland audit"
            className="mt-2 w-full rounded-sm border border-border bg-background px-3 py-2 text-base focus:border-brick focus:outline-none"
          />
          <div className="mt-4 grid gap-3 md:grid-cols-3 lg:grid-cols-4">
            <Select label="County" value={search.county} onChange={(v) => update({ county: v })} options={["", ...COUNTIES]} />
            <Select
              label="Topic"
              value={search.topic}
              onChange={(v) => update({ topic: v })}
              options={["", ...Object.keys(TOPIC_LABEL)]}
              labelFn={(v) => (v ? TOPIC_LABEL[v as Topic] : "All")}
            />
            <Select label="Publisher" value={search.publisher} onChange={(v) => update({ publisher: v })} options={["", ...publishers]} />
            <Select label="Year" value={search.year} onChange={(v) => update({ year: v })} options={["", ...years.map(String)]} />
            <Select
              label="Tier"
              value={search.tier}
              onChange={(v) => update({ tier: v })}
              options={["", "A", "B", "C", "D", "E"]}
              labelFn={(v) => (v ? `${v} — ${TIER_DESCRIPTION[v as EvidenceTier]}` : "All")}
            />
            <Select
              label="Source class"
              value={search.cls}
              onChange={(v) => update({ cls: v })}
              options={["", ...classes]}
            />
            <Select
              label="Audit status"
              value={search.audit}
              onChange={(v) => update({ audit: v })}
              options={["", "live", "platform-unverified", "fetch-limited", "moved-or-unconfirmed"]}
            />
            <Select
              label="Sort"
              value={search.sort}
              onChange={(v) => update({ sort: v })}
              options={["newest", "oldest", "tier", "publisher", "jurisdiction"]}
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <div>
              <span className="font-mono text-foreground">{filtered.length}</span>{" "}
              of <span className="font-mono">{SOURCES.length}</span> records
            </div>
            <button onClick={() => navigate({ to: ".", search: resetSearch })} className="text-brick hover:underline">
              Reset
            </button>
          </div>
        </div>

        <div className="rule-top rule-bottom overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th scope="col" className="w-14 py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Year</th>
                <th scope="col" className="py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Title / annotation</th>
                <th scope="col" className="w-40 py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Publisher</th>
                <th scope="col" className="w-40 py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Jurisdiction</th>
                <th scope="col" className="w-56 py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Evidence</th>
                <th scope="col" className="w-20 py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Open</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-b border-border/60 align-top">
                  <td className="py-3 pr-3 font-mono text-xs text-brick">{s.year}</td>
                  <td className="py-3 pr-3">
                    <div className="font-serif text-base leading-snug text-foreground">{s.title}</div>
                    <div className="mt-1 text-xs text-foreground/80">{s.annotation}</div>
                    <div className="mt-1 flex flex-wrap gap-1 text-[10px] text-muted-foreground">
                      {s.topics.map((t) => (
                        <span key={t} className="rounded border border-border px-1 py-0.5">{TOPIC_LABEL[t]}</span>
                      ))}
                    </div>
                    {s.limitations && (
                      <div className="mt-1 text-[11px] italic text-amber-900">
                        ⚑ {s.limitations}
                      </div>
                    )}
                  </td>
                  <td className="py-3 pr-3 text-xs">
                    <div className="text-foreground">{s.publisher}</div>
                    {s.institution && s.institution !== s.publisher && (
                      <div className="text-muted-foreground">{s.institution}</div>
                    )}
                    <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                      {s.sourceClass ? s.sourceClass.replace(/-/g, " ") : POSITION_LABEL[s.position]}
                    </div>
                  </td>
                  <td className="py-3 pr-3 text-xs">
                    <div className="flex flex-wrap gap-1">
                      {s.jurisdictions.map((j) => (
                        <span key={j} className="rounded bg-secondary px-1.5 py-0.5 text-secondary-foreground">{j}</span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 pr-3">
                    <div className="flex flex-col gap-1">
                      <EvidenceBadge source={s} />
                      <div className="flex flex-wrap gap-1">
                        {s.auditStatus && <AuditStatusChip status={s.auditStatus} />}
                        <LinkStatusChip status={s.linkStatus} />
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-3">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-semibold text-brick hover:underline"
                      aria-label={`Open ${s.title} at ${s.publisher} in a new tab`}
                    >
                      Open ↗
                    </a>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-muted-foreground">
                    No records match this filter combination.{" "}
                    <button className="text-brick hover:underline" onClick={() => navigate({ to: ".", search: resetSearch })}>
                      Reset filters
                    </button>
                    .
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Records with audit status <span className="font-mono">platform-unverified</span>,{" "}
          <span className="font-mono">fetch-limited</span>, or{" "}
          <span className="font-mono">moved-or-unconfirmed</span> are retained
          for review. Automated retrieval failure does not prove a source is
          dead — see the{" "}
          <Link to="/methodology" className="text-brick hover:underline">
            methodology
          </Link>{" "}
          and{" "}
          <Link to="/corrections" className="text-brick hover:underline">
            corrections
          </Link>{" "}
          pages.
        </p>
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
