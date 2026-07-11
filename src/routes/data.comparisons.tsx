import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/data/comparisons")({
  head: () => ({ meta: [{ title: "Comparisons · Bay Evidence" }] }),
  component: ComparisonsPage,
});

const GATES = [
  ["Universe", "Are both measures describing the same population universe?"],
  ["Time", "Do the reference periods and enumeration windows align?"],
  ["Geography", "Are county, CoC, city, and service-area boundaries comparable?"],
  [
    "Definition",
    "Do the sources define the outcome, program, bed, placement, or return the same way?",
  ],
  ["Method version", "Did survey, enumeration, HMIS, or eligibility rules change between periods?"],
  ["Coverage", "Are important providers, populations, or jurisdictions missing from one source?"],
  ["Denominator", "Is a rate calculated from equivalent denominators?"],
  ["Revision state", "Are preliminary values being compared with final revised values?"],
] as const;

function ComparisonsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Comparative evidence"
        title="A comparison is only as good as its comparability gate"
        lede="Bay Evidence should make cross-county and longitudinal differences useful without forcing unlike data into false equivalence."
      />
      <main className="mx-auto max-w-5xl px-6 py-10 space-y-12">
        <section className="divide-y divide-border border-y border-border">
          {GATES.map(([name, question]) => (
            <div key={name} className="grid gap-3 py-5 sm:grid-cols-[10rem_1fr]">
              <div className="font-mono text-xs text-brick">{name}</div>
              <div className="text-sm leading-relaxed text-foreground/85">{question}</div>
            </div>
          ))}
        </section>
        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl">Nine-county comparison</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The first public comparison layer should combine official county data destinations
              with explicit method notes and coverage gaps.
            </p>
            <Link
              to="/counties"
              className="mt-4 inline-block text-sm font-semibold text-brick hover:underline"
            >
              Open county rooms →
            </Link>
          </div>
          <div>
            <h2 className="font-serif text-2xl">Indicator comparison</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Each indicator definition should declare its geography, unit, frequency, source,
              limitations, and comparability warning before values are ranked.
            </p>
            <Link
              to="/data/indicators"
              className="mt-4 inline-block text-sm font-semibold text-brick hover:underline"
            >
              Open indicator registry →
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
