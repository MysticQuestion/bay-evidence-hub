import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { EVIDENCE_TIERS } from "@/lib/research-architecture";

export const Route = createFileRoute("/methodology")({
  head: () => ({ meta: [{ title: "Methodology · Bay Evidence" }] }),
  component: MethodologyPage,
});

const MEASURES = [
  {
    name: "PIT stock",
    question: "How many people were identified as homeless on one specified night?",
    warning:
      "A one-night estimate is not the number of distinct people who experience homelessness during a year.",
  },
  {
    name: "HIC capacity",
    question: "What shelter and housing inventory was available on the inventory date?",
    warning:
      "Inventory does not establish actual utilization, quality, eligibility, or durable outcomes.",
  },
  {
    name: "HMIS / service-system flow",
    question: "How many people interacted with participating homelessness services over a period?",
    warning:
      "Service-system data exclude people who never interact with participating programs and can be affected by data quality and coverage.",
  },
  {
    name: "Inflow",
    question: "How many people newly entered homelessness during the period?",
    warning: "First-time-system contact is not always identical to first lifetime homelessness.",
  },
  {
    name: "Durable exit",
    question:
      "How many people entered stable housing and remained housed over a meaningful follow-up interval?",
    warning: "Placement without retention follow-up is an incomplete outcome measure.",
  },
] as const;

const QUALITY_STATES = [
  ["CURRENT", "Verified and methodologically comparable for the intended use."],
  ["CURRENT_PROVISIONAL", "Recent and useful, but subject to revision."],
  ["STALE", "Still useful historically, but should not be presented as current."],
  ["METHOD_BREAK", "Comparison across periods requires adjustment or explicit qualification."],
  ["PARTIAL_COVERAGE", "The data universe excludes part of the target population."],
  ["CONFLICTED", "Credible sources materially disagree."],
  ["SOURCE_NEEDED", "A claim exists but adequate documentation has not been located."],
  ["UNDER_REVIEW", "Discovered or ingested, but not cleared for authoritative use."],
] as const;

export function MethodologyPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the evidence"
        title="Methodology is part of the product"
        lede="Bay Evidence is designed to show how information was produced, what population it covers, what it can support, what it cannot support, and when comparison across time or place becomes unsafe."
      />
      <main className="mx-auto max-w-6xl px-6 py-10 space-y-14">
        <section>
          <h2 className="font-serif text-3xl">Evidence hierarchy</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Tiers describe evidentiary role, not moral worth. Administrative data, scholarship,
            journalism, and lived-experience evidence answer different questions and should be
            triangulated rather than flattened into one credibility score. Evidence tier and source
            type are separate fields: a source can be Tier D and investigative journalism, or Tier A
            and a court order, without collapsing those concepts into one badge.
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            The{" "}
            <Link to="/source-landscape" className="font-semibold text-brick hover:underline">
              critical source landscape
            </Link>{" "}
            applies this rule to the federal, California, academic, advocacy, provider, legal,
            journalism, and international resources Bay Evidence monitors.
          </p>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {EVIDENCE_TIERS.map((item) => (
              <div key={item.tier} className="grid gap-3 py-5 md:grid-cols-[8rem_16rem_1fr]">
                <div className="font-mono text-sm">◆ Tier {item.tier}</div>
                <div className="font-serif text-lg">{item.name}</div>
                <div className="text-sm leading-relaxed text-foreground/80">{item.use}</div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl">
            Never collapse stock, flow, inflow, and durable exits
          </h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {MEASURES.map((item) => (
              <div key={item.name} className="grid gap-3 py-5 lg:grid-cols-[12rem_1fr_1fr]">
                <div className="font-mono text-xs uppercase tracking-wide text-brick">
                  {item.name}
                </div>
                <div className="text-sm leading-relaxed">{item.question}</div>
                <div className="text-sm leading-relaxed text-muted-foreground">{item.warning}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl">Cross-sectional versus longitudinal evidence</h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85">
              Cross-sectional studies describe people observed at a point or period. They are
              powerful for prevalence, characteristics, and associations, but can overrepresent
              people with long-duration episodes. Longitudinal studies follow people through time
              and are stronger for trajectories, exits, returns, and temporal ordering. Bay Evidence
              will not describe CASPEH as longitudinal; its findings must be read with its
              cross-sectional design and duration-bias caution intact.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Conflicting sources</h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85">
              When credible sources disagree, Bay Evidence should display the disagreement,
              definitions, universes, dates, and methodological differences. It should not silently
              select the more convenient number. A conflict can be evidence about measurement
              architecture, not merely an editorial inconvenience.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Bibliographic verification</h2>
          <div className="mt-4 max-w-4xl space-y-3 text-sm leading-relaxed text-foreground/85">
            <p>
              Every citation used in original Bay Evidence research is checked against a stable
              publisher, journal, court, agency, or institutional record before publication.
              Candidate citations that cannot be verified as written are excluded from the
              authoritative bibliography and are not used to support published claims.
            </p>
            <p>
              Editorial verification notes belong to the research process, not automatically to the
              finished publication. If a citation is corrected, replaced, or removed after
              publication, the material change is dated in the public corrections ledger and the
              affected report version is incremented.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Evidence Desk inclusion rule</h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-foreground/85">
            A development belongs in the Bay Evidence Desk only when it materially bears on housing
            loss, homelessness response, displacement, or the fiscal, legal, administrative, health,
            or service systems governing those issues in the nine-county Bay Area. Broader state or
            federal developments are included only when the Bay Area relevance is explicit and
            documentable. General political news does not enter the Desk solely because it concerns
            government power or public administration.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Data quality states</h2>
          <div className="mt-6 grid gap-px border border-border bg-border md:grid-cols-2">
            {QUALITY_STATES.map(([state, description]) => (
              <div key={state} className="bg-background p-5">
                <div className="font-mono text-xs text-brick">{state}</div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Link audit policy</h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-foreground/85">
            The source ledger distinguishes live, platform-unverified, fetch-limited, and
            moved-or-unconfirmed destinations. “An automated agent could not retrieve this page” is
            not logically equivalent to “the source is dead.” Constrained sources remain visible
            with their status and are not silently removed.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Version control and corrections</h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-foreground/85">
            Important metrics should expose source date, publication date, retrieval date,
            geography, population universe, methodology version, known exclusions, missingness,
            revision history, comparability warnings, review status, and verification status.
            Corrections should be public and dated. Changes in counting method, eligibility,
            geography, or administrative coverage must be treated as potential method breaks rather
            than invisible footnotes.
          </p>
        </section>
      </main>
    </>
  );
}
