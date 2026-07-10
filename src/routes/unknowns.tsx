import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";
import { UNKNOWNS, UNKNOWN_STATUS_LABEL, type UnknownPriority } from "@/lib/data/unknowns";

export const Route = createFileRoute("/unknowns")({
  head: () => ({
    meta: [
      { title: "Unknowns registry — what Bay Evidence does not yet know" },
      { name: "description", content: "The explicit registry of what Bay Area housing and homelessness data does not answer: cross-county retention, post-clearance outcomes, mortality after placement, cost per durable outcome, and more." },
      { property: "og:title", content: "Unknowns · Bay Evidence" },
      { property: "og:description", content: "What Bay Evidence does not know, why it matters, and what would resolve it." },
    ],
  }),
  component: UnknownsPage,
});

const PRIORITY_ORDER: Record<UnknownPriority, number> = { high: 0, medium: 1, low: 2 };
const PRIORITY_STYLE: Record<UnknownPriority, string> = {
  high: "border-brick text-brick",
  medium: "border-amber-700 text-amber-800",
  low: "border-border text-muted-foreground",
};

function UnknownsPage() {
  const sorted = [...UNKNOWNS].sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);
  return (
    <>
      <PageHeader
        eyebrow="Evidence gaps"
        title="Unknowns registry"
        lede={`${UNKNOWNS.length} explicitly registered unknowns. Every entry names what the question is, why it matters, which agencies likely hold the data, what would resolve it, and its current status.`}
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Why this exists">
          A public research institution earns its authority by naming what it
          does not know. The Unknowns Registry replaces vague hand-waves with
          structured records of missing evidence. See also{" "}
          <Link to="/research-gaps" className="text-brick underline">Research gaps</Link>{" "}
          for the higher-level topical framing.
        </MethodCallout>

        <SectionHeading title="Registered unknowns" />
        <ol className="space-y-6">
          {sorted.map((u, i) => (
            <li key={u.slug} className="catalog-card">
              <div className="flex flex-wrap items-baseline gap-2 text-xs text-muted-foreground">
                <span aria-hidden="true" className="font-mono text-brick">{String(i + 1).padStart(2, "0")}</span>
                <span className={`rounded-sm border px-1.5 py-0.5 font-mono text-[10px] ${PRIORITY_STYLE[u.priority]}`}>
                  priority: {u.priority}
                </span>
                <span className="rounded-sm border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  {UNKNOWN_STATUS_LABEL[u.status]}
                </span>
                <span>·</span>
                <span>{u.geography}</span>
              </div>
              <h2 className="mt-2 font-serif text-xl leading-snug text-foreground">{u.question}</h2>
              <p className="mt-2 text-sm text-foreground/85"><span className="eyebrow">Why it matters — </span>{u.whyItMatters}</p>
              {u.partialEvidence && <p className="mt-2 text-sm text-foreground/85"><span className="eyebrow">Partial evidence — </span>{u.partialEvidence}</p>}
              {u.methodologicalObstacle && <p className="mt-2 text-sm text-foreground/85"><span className="eyebrow">Methodological obstacle — </span>{u.methodologicalObstacle}</p>}
              <p className="mt-2 text-sm text-foreground/85"><span className="eyebrow">What would resolve — </span>{u.whatWouldResolve}</p>
              <div className="mt-3 text-xs text-muted-foreground">
                Likely custodians: {u.agenciesLikelyToPossess.join("; ")}
                {u.recordsRequested && <> · records requested: {u.recordsRequested}</>}
                {u.requestStatus && <> · status: {u.requestStatus}</>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
