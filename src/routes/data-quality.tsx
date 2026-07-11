import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/data-quality")({
  head: () => ({ meta: [{ title: "Data Quality Observatory · Bay Evidence" }] }),
  component: DataQualityPage,
});

const FIELDS = [
  "Source date",
  "Publication date",
  "Retrieval date",
  "Geography",
  "Population universe",
  "Methodology version",
  "Revision history",
  "Known exclusions",
  "Suppression rules",
  "Missingness",
  "Comparability warning",
  "Review status",
  "Verification status",
] as const;

const STATES = [
  ["CURRENT", "Verified and methodologically comparable for the intended analysis."],
  [
    "CURRENT_PROVISIONAL",
    "Recent data available, but revision or methodological clarification remains possible.",
  ],
  ["STALE", "Historically useful, but not suitable for claims about current conditions."],
  [
    "METHOD_BREAK",
    "A change in method, timing, definitions, or coverage compromises direct comparison.",
  ],
  [
    "PARTIAL_COVERAGE",
    "The data universe excludes meaningful parts of the target population or geography.",
  ],
  ["CONFLICTED", "Credible sources disagree materially and the discrepancy is not yet reconciled."],
  ["SOURCE_NEEDED", "A claim or figure is circulating without an adequate authoritative source."],
  ["UNDER_REVIEW", "Discovered or ingested but not cleared for headline or analytical use."],
] as const;

function DataQualityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Data Quality Observatory"
        title="The measurement system must be observable too"
        lede="Bay Evidence does not treat datasets as context-free facts. Every important metric should expose its provenance, coverage, revision history, and comparability constraints."
      />
      <main className="mx-auto max-w-6xl px-6 py-10 space-y-12">
        <section>
          <h2 className="font-serif text-3xl">Minimum public metadata</h2>
          <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {FIELDS.map((field) => (
              <div key={field} className="bg-background p-4 font-mono text-xs text-foreground/80">
                {field}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Quality and comparability states</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {STATES.map(([state, description]) => (
              <div key={state} className="grid gap-3 py-5 md:grid-cols-[14rem_1fr]">
                <div className="font-mono text-xs text-brick">{state}</div>
                <div className="text-sm leading-relaxed text-foreground/85">{description}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl">Comparability is not automatic</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">
              Two jurisdictions can publish measures with the same label while using different
              universes, geographies, collection windows, deduplication rules, or operational
              definitions. A trend can also break when one jurisdiction changes enumeration timing,
              survey approach, administrative coverage, or eligibility rules. Bay Evidence should
              make those method breaks visible at the point of use.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl">Harmonization is documented transformation</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">
              Harmonizing data does not mean forcing every source into one false equivalence. It
              means preserving original values, documenting transformations, maintaining versioned
              definitions, and exposing what remains incomparable. The original source should always
              remain recoverable.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
