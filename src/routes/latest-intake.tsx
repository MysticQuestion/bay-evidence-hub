import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import queueJson from "../../data/candidates/review-queue.json";
import { PageHeader, MethodCallout } from "@/components/editorial";

// Relevance heuristic. Applied in the UI only — we NEVER change the raw
// candidate record. The purpose is to help human reviewers spot false-positive
// matches from loose discovery queries (e.g. Bay Area engineering papers,
// unrelated bibliographic frontmatter) so they can be filtered while
// preserving raw provenance.
const HOUSING_TERMS = [
  "homeless", "homelessness", "housing", "shelter", "eviction", "rent",
  "affordability", "displacement", "psh", "supportive housing", "hmis",
  "coordinated entry", "encampment", "unhoused", "unsheltered", "voucher",
  "coc ", "continuum of care", "point-in-time", "pit count", "rrh",
  "rapid rehousing", "rental assistance", "homekey", "hhap", "tenancy",
  "landlord", "tenant", "poverty", "displacement", "gentrification",
  "sro ", "single-room occupancy", "public housing", "section 8",
];

function scoreRelevance(text: string, topics: string[] | undefined): {
  score: number;
  flag: "likely-relevant" | "possibly-relevant" | "likely-false-positive";
} {
  const hay = text.toLowerCase();
  const hits = HOUSING_TERMS.filter((t) => hay.includes(t)).length;
  const topicHousing = (topics ?? []).some((t) =>
    /(hous|homeless|shelter|evict|rent|displac|encampment|coc)/i.test(t)
  );
  const score = hits + (topicHousing ? 2 : 0);
  if (score >= 3) return { score, flag: "likely-relevant" };
  if (score >= 1) return { score, flag: "possibly-relevant" };
  return { score, flag: "likely-false-positive" };
}

interface Candidate {
  provisionalId: string;
  dedupeKey: string;
  sourceClass: string;
  evidenceTier: string;
  editorialState: string;
  evidenceQualityState: string;
  freshnessState: string;
  discoveryMethod: string;
  discoveryQuery: string;
  title: string;
  authors?: string[];
  publisher?: string;
  doi?: string;
  canonicalUrl?: string;
  publicationDate?: string;
  retrievalDate?: string;
  referencePeriod?: unknown;
  geographies?: string[];
  topics?: string[];
  summary?: string | null;
  limitations?: string[];
}

interface QueueFile {
  schemaVersion: string;
  updatedAt: string;
  candidates: Candidate[];
}

const QUEUE = queueJson as QueueFile;

export const Route = createFileRoute("/latest-intake")({
  head: () => ({
    meta: [
      { title: "Latest intake — automated discovery queue · Bay Evidence" },
      {
        name: "description",
        content:
          "Automated daily discovery queue. Every candidate is PENDING_REVIEW until a human reviewer clears methodology, sample, and limitations. Discovery is automated; publication as authoritative evidence is not.",
      },
      { property: "og:title", content: "Latest intake · Bay Evidence" },
      { property: "og:description", content: "Automated discovery queue — all candidates are PENDING_REVIEW." },
    ],
  }),
  component: IntakePage,
});

function IntakePage() {
  const [relevanceFilter, setRelevanceFilter] = useState<"all" | "likely-relevant" | "possibly-relevant" | "likely-false-positive">("all");
  const allRows = QUEUE.candidates.map((c) => ({
    c,
    ...scoreRelevance(`${c.title} ${c.summary ?? ""} ${c.discoveryQuery}`, c.topics),
  }));
  const rows = allRows.filter((r) => relevanceFilter === "all" || r.flag === relevanceFilter);
  const counts = {
    "likely-relevant": allRows.filter((r) => r.flag === "likely-relevant").length,
    "possibly-relevant": allRows.filter((r) => r.flag === "possibly-relevant").length,
    "likely-false-positive": allRows.filter((r) => r.flag === "likely-false-positive").length,
  };

  return (
    <>
      <PageHeader
        eyebrow="Latest intake"
        title="Automated discovery queue"
        lede={`${allRows.length} candidate records pulled by daily automated discovery. Every entry is PENDING_REVIEW until a human clears methodology, sample, geography, outcome definitions, and limitations.`}
      >
        <div className="text-xs text-muted-foreground">
          Queue updated: <span className="font-mono">{QUEUE.updatedAt}</span>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <MethodCallout title="What this page is (and is not)">
          Discovery is automated. Publication as authoritative Bay Evidence
          evidence is not. Candidates carry a
          <span className="font-mono"> PENDING_REVIEW</span> quality state and
          are never auto-promoted to VERIFIED. The <em>relevance</em> flag
          below is a UI-only heuristic to help a reviewer spot false-positive
          matches from loose discovery queries — the raw record is never
          modified.
        </MethodCallout>

        <div className="mt-6 flex flex-wrap gap-2 text-xs" role="tablist" aria-label="Relevance filter">
          {(["all", "likely-relevant", "possibly-relevant", "likely-false-positive"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setRelevanceFilter(f)}
              role="tab"
              aria-selected={relevanceFilter === f}
              className={`rounded-sm border px-2 py-1 font-mono ${
                relevanceFilter === f
                  ? "border-brick bg-brick-soft/40 text-brick"
                  : "border-border text-muted-foreground hover:text-brick"
              }`}
            >
              {f === "all" ? `All (${allRows.length})` : `${f} (${counts[f]})`}
            </button>
          ))}
        </div>

        <div className="rule-top rule-bottom mt-4 overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th scope="col" className="py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Discovered</th>
                <th scope="col" className="py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Title / query</th>
                <th scope="col" className="py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Relevance</th>
                <th scope="col" className="py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Publisher</th>
                <th scope="col" className="py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Source class</th>
                <th scope="col" className="py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Topics</th>
                <th scope="col" className="py-2 pr-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">State</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ c, flag, score }) => (
                <tr key={c.provisionalId} className="border-b border-border/60 align-top">
                  <td className="py-3 pr-3 font-mono text-xs text-muted-foreground">
                    {(c.retrievalDate ?? "").slice(0, 10)}
                  </td>
                  <td className="py-3 pr-3">
                    <div className="font-serif text-base leading-snug text-foreground">
                      {c.canonicalUrl ? (
                        <a href={c.canonicalUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brick">
                          {c.title} ↗
                        </a>
                      ) : (
                        c.title
                      )}
                    </div>
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      Query: <span className="font-mono">{c.discoveryQuery}</span>
                    </div>
                    {c.limitations && c.limitations.length > 0 && (
                      <ul className="mt-1 ml-3 list-disc text-[11px] italic text-amber-900">
                        {c.limitations.map((l, i) => <li key={i}>{l}</li>)}
                      </ul>
                    )}
                  </td>
                  <td className="py-3 pr-3 text-xs">
                    <span
                      className={`inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[10px] ${
                        flag === "likely-relevant" ? "border-emerald-700 text-emerald-800" :
                        flag === "possibly-relevant" ? "border-amber-700 text-amber-800" :
                        "border-brick text-brick"
                      }`}
                      title={`Housing-topic keyword hits: ${score}. UI-only heuristic; record not modified.`}
                    >
                      {flag}
                    </span>
                  </td>
                  <td className="py-3 pr-3 text-xs text-foreground">{c.publisher ?? "—"}</td>
                  <td className="py-3 pr-3 text-xs">
                    <div>{c.sourceClass}</div>
                    <div className="text-[10px] text-muted-foreground">tier {c.evidenceTier}</div>
                  </td>
                  <td className="py-3 pr-3 text-xs">
                    <div className="flex flex-wrap gap-1">
                      {(c.topics ?? []).slice(0, 4).map((t) => (
                        <span key={t} className="rounded border border-border px-1.5 py-0.5 text-muted-foreground">{t}</span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 pr-3">
                    <span className="inline-flex items-center gap-1 rounded-sm border border-border/70 bg-muted/40 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground" title="Pending human review. Never auto-promoted to VERIFIED.">
                      ? Pending review
                    </span>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-muted-foreground">
                    No candidates match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
