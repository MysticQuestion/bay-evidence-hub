import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";
import { SOURCES, TOPIC_LABEL, type Source, type Topic } from "@/lib/sources";

export const Route = createFileRoute("/data/explorer")({
  head: () => ({
    meta: [
      { title: "Explorer — query the Bay Evidence corpus" },
      { name: "description", content: "Ad-hoc query over the structured records already published: filter by topic, tier, year range, jurisdiction, and medium." },
      { property: "og:title", content: "Explorer · Bay Evidence" },
      { property: "og:description", content: "Ad-hoc query over the Bay Evidence corpus." },
    ],
  }),
  component: ExplorerPage,
});

function ExplorerPage() {
  const [topic, setTopic] = useState<string>("all");
  const [tier, setTier] = useState<string>("all");
  const [medium, setMedium] = useState<string>("all");
  const [yearMin, setYearMin] = useState<string>("");
  const [yearMax, setYearMax] = useState<string>("");

  const rows: Source[] = SOURCES.filter((s) => {
    if (topic !== "all" && !s.topics.includes(topic as Topic)) return false;
    if (tier !== "all" && s.tier !== tier) return false;
    if (medium !== "all" && s.medium !== medium) return false;
    if (yearMin && s.year < parseInt(yearMin)) return false;
    if (yearMax && s.year > parseInt(yearMax)) return false;
    return true;
  });

  const mediums = Array.from(new Set(SOURCES.map((s) => s.medium))).sort();

  return (
    <>
      <PageHeader
        eyebrow="Data observatory"
        title="Explorer"
        lede="Ad-hoc query over the 127-record audited corpus. Not a substitute for the full library; a fast, structured lens for research questions."
      />
      <div className="mx-auto max-w-7xl px-6 py-8">
        <MethodCallout title="Level 3 access">
          The explorer is designed for Level 3 (researcher) use: fast
          filtering with counts. For downloads (CSV/JSON), see{" "}
          <span className="font-mono">/data/downloads</span> — coverage developing.
        </MethodCallout>

        <SectionHeading title="Query" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <select value={topic} onChange={(e) => setTopic(e.target.value)} className="rounded border border-border bg-background px-2 py-2 text-sm" aria-label="Topic">
            <option value="all">All topics</option>
            {Object.entries(TOPIC_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <select value={tier} onChange={(e) => setTier(e.target.value)} className="rounded border border-border bg-background px-2 py-2 text-sm" aria-label="Tier">
            <option value="all">All tiers</option>
            {["A", "B", "C", "D", "E"].map((t) => <option key={t} value={t}>Tier {t}</option>)}
          </select>
          <select value={medium} onChange={(e) => setMedium(e.target.value)} className="rounded border border-border bg-background px-2 py-2 text-sm" aria-label="Medium">
            <option value="all">All media</option>
            {mediums.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
          <input type="number" placeholder="Year min" value={yearMin} onChange={(e) => setYearMin(e.target.value)} className="rounded border border-border bg-background px-2 py-2 text-sm" aria-label="Year min" />
          <input type="number" placeholder="Year max" value={yearMax} onChange={(e) => setYearMax(e.target.value)} className="rounded border border-border bg-background px-2 py-2 text-sm" aria-label="Year max" />
        </div>

        <div className="mt-6 text-xs text-muted-foreground">Result: {rows.length} of {SOURCES.length} records</div>

        <ul className="mt-4 divide-y divide-border rule-top rule-bottom">
          {rows.slice(0, 100).map((s) => (
            <li key={s.id} className="py-3">
              <div className="flex flex-wrap items-baseline gap-2 text-xs text-muted-foreground">
                <span className="font-mono text-brick">{s.year}</span>
                <span>·</span>
                <span className="uppercase tracking-wider">{s.publisher}</span>
                <span>·</span>
                <span>tier {s.tier}</span>
                <span>·</span>
                <span>{s.medium}</span>
              </div>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-1 block font-serif text-base text-foreground hover:text-brick">
                {s.title} ↗
              </a>
            </li>
          ))}
          {rows.length > 100 && <li className="py-3 text-xs text-muted-foreground">Showing first 100. Narrow filters for a smaller set.</li>}
        </ul>
      </div>
    </>
  );
}
