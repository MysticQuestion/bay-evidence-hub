import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import reviewQueue from "../../data/candidates/review-queue.json";
import { PageHeader } from "@/components/editorial";

type Candidate = (typeof reviewQueue.candidates)[number];

type Relevance = "PROBABLE_RELEVANCE" | "NEEDS_REVIEW" | "LIKELY_FALSE_POSITIVE";

const POSITIVE_TERMS = [
  "homeless",
  "housing instability",
  "housing insecurity",
  "displacement",
  "eviction",
  "supportive housing",
  "shelter",
  "encampment",
  "rent burden",
  "affordable housing",
  "voucher",
];

const NEGATIVE_TERMS = [
  "soil dynamics",
  "basin delineation",
  "site response characterization",
  "waterfront, 1853",
  "mud, mudslinging",
  "frontmatter",
  "index",
  "notes",
];

function relevance(candidate: Candidate): Relevance {
  const haystack = `${candidate.title} ${(candidate.topics ?? []).join(" ")}`.toLowerCase();
  if (NEGATIVE_TERMS.some((term) => haystack.includes(term))) return "LIKELY_FALSE_POSITIVE";
  const title = candidate.title.toLowerCase();
  const direct = POSITIVE_TERMS.filter((term) => title.includes(term)).length;
  return direct >= 1 ? "PROBABLE_RELEVANCE" : "NEEDS_REVIEW";
}

export const Route = createFileRoute("/latest-intake")({
  head: () => ({ meta: [{ title: "Latest Intake · Bay Evidence" }] }),
  component: LatestIntakePage,
});

function LatestIntakePage() {
  const [filter, setFilter] = useState<Relevance | "ALL">("ALL");
  const candidates = useMemo(
    () => reviewQueue.candidates.map((candidate) => ({ candidate, relevance: relevance(candidate) })),
    [],
  );
  const visible = filter === "ALL" ? candidates : candidates.filter((item) => item.relevance === filter);
  const counts = candidates.reduce<Record<string, number>>((acc, item) => {
    acc[item.relevance] = (acc[item.relevance] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <>
      <PageHeader
        eyebrow="Continuous intelligence desk"
        title="Latest intake: discovered, not yet published as evidence"
        lede="Automated discovery can find leads quickly. It cannot decide by itself which records are relevant, methodologically sound, or authoritative. This queue preserves raw provenance while keeping every candidate in PENDING_REVIEW until human review."
      />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="border-l-4 border-brick bg-muted/30 p-5">
          <div className="small-caps text-xs text-brick">Editorial firewall</div>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-foreground/85">
            Discovery is automated; publication as authoritative evidence is not. Relevance labels on this page are transparent title-level screening aids. They do not promote a candidate into the verified historical corpus, assign evidence quality, or validate methodology.
          </p>
        </section>

        <section className="rule-bottom mt-8 pb-6">
          <div className="flex flex-wrap gap-2">
            {(["ALL", "PROBABLE_RELEVANCE", "NEEDS_REVIEW", "LIKELY_FALSE_POSITIVE"] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`rounded-sm border px-3 py-2 font-mono text-xs ${filter === value ? "border-brick text-brick" : "border-border text-muted-foreground"}`}
              >
                {value} {value === "ALL" ? candidates.length : counts[value] ?? 0}
              </button>
            ))}
          </div>
          <div className="mt-3 font-mono text-xs text-muted-foreground">Queue updated: {reviewQueue.updatedAt}</div>
        </section>

        <div className="divide-y divide-border border-y border-border">
          {visible.map(({ candidate, relevance }) => (
            <article key={candidate.provisionalId} className="grid gap-4 py-6 lg:grid-cols-[12rem_1fr_14rem]">
              <div>
                <div className="font-mono text-[10px] text-brick">{relevance}</div>
                <div className="mt-2 font-mono text-[10px] text-muted-foreground">{candidate.editorialState}</div>
                <div className="mt-1 font-mono text-[10px] text-muted-foreground">{candidate.sourceClass}</div>
              </div>
              <div>
                <h2 className="font-serif text-xl leading-snug">{candidate.title}</h2>
                <div className="mt-2 text-xs text-muted-foreground">{candidate.publisher} · {candidate.publicationDate ?? "date not supplied"}</div>
                <div className="mt-3 flex flex-wrap gap-1">
                  {(candidate.geographies ?? []).map((geo) => <span key={geo} className="rounded-sm border border-border px-2 py-1 text-[10px] text-muted-foreground">{geo}</span>)}
                </div>
                {candidate.canonicalUrl && (
                  <a href={candidate.canonicalUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-brick hover:underline">Open candidate source ↗</a>
                )}
              </div>
              <div className="text-xs leading-relaxed text-muted-foreground">
                <div className="small-caps">Discovery</div>
                <div className="mt-1">{candidate.discoveryMethod}</div>
                <div className="mt-3 small-caps">Query</div>
                <div className="mt-1">{candidate.discoveryQuery}</div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
