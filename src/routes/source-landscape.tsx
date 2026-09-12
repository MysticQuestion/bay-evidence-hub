import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { PageHeader } from "@/components/editorial";
import {
  LANDSCAPE_CATEGORIES,
  LANDSCAPE_REVIEWED_AT,
  LANDSCAPE_SOURCES,
} from "@/lib/homelessness-source-landscape";

export const Route = createFileRoute("/source-landscape")({
  head: () => ({
    meta: [
      { title: "Homelessness Source Landscape · Bay Evidence" },
      {
        name: "description",
        content:
          "A critical literature and source review of the principal U.S., California, research, advocacy, legal, service, journalism, and international resources used to study homelessness.",
      },
    ],
  }),
  component: SourceLandscapePage,
});

const DEFINITIONS = [
  {
    system: "HUD PIT / HIC",
    unit: "People observed or sheltered on one January night; beds and units available that night",
    use: "Comparable point-in-time stock and capacity",
    limit:
      "Misses hidden homelessness and is sensitive to field method, weather, participation, and coverage",
  },
  {
    system: "HMIS / California HDIS",
    unit: "People recorded using participating homelessness-response programs over a period",
    use: "Annual service flow, exits, returns, duration, and client characteristics",
    limit:
      "Does not include every person experiencing homelessness and depends on provider participation and record quality",
  },
  {
    system: "McKinney–Vento education data",
    unit: "Students lacking a fixed, regular, and adequate nighttime residence, including many doubled-up households",
    use: "Family and student housing instability that PIT frequently misses",
    limit:
      "A broader statutory universe than HUD homelessness; not directly comparable to PIT totals",
  },
  {
    system: "Census / ACS housing indicators",
    unit: "Housed people and households, income, rent burden, tenure, vacancies, poverty, and demographic context",
    use: "Housing-market pressure and risk context",
    limit:
      "Does not adequately enumerate unsheltered people and cannot be presented as a street count",
  },
] as const;

const USE_RULES = [
  [
    "Counts",
    "Use HUD PIT/HIC for the official one-night estimate; use HMIS/HDIS for service-system flow. Publish the universe and period beside every number.",
  ],
  [
    "Causes",
    "Use research designs capable of testing causal or longitudinal claims. A count, provider dashboard, or press release does not establish why a number changed.",
  ],
  [
    "Program results",
    "Separate award, obligation, expenditure, opening, occupancy, placement, retention, return, safety, and cost per durable result.",
  ],
  [
    "Law",
    "Use the court opinion, statute, regulation, docket, or official guidance as primary authority. Label advocacy organizations' legal interpretation.",
  ],
  [
    "Journalism",
    "Use beat reporting to find documents, affected people, disputes, and implementation failures. Preserve the underlying record whenever possible.",
  ],
] as const;

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-brick hover:underline"
    >
      {children} ↗
    </a>
  );
}

function SourceLandscapePage() {
  return (
    <>
      <PageHeader
        eyebrow="Critical literature and source review · September 2026"
        title="The homelessness evidence landscape"
        lede="A source map for answering different questions without collapsing a one-night count, a year of service records, a representative survey, an advocacy claim, a provider report, and an investigation into the same kind of evidence."
      />

      <main className="mx-auto max-w-6xl space-y-16 px-6 py-10 md:py-14">
        <section className="grid gap-8 border-b-2 border-[var(--stone-ink)] pb-12 lg:grid-cols-[1.25fr_.75fr]">
          <div className="space-y-5 text-[15px] leading-7 text-foreground/85">
            <h2 className="font-serif text-4xl leading-tight text-foreground">
              What this literature can—and cannot—show
            </h2>
            <p>
              The strongest reading of the field begins with a measurement decision. The
              Point-in-Time count estimates a stock on one night. HMIS and California's Homeless
              Data Integration System describe people who touched participating systems across a
              longer period. School data cover many children and families living doubled up or in
              motels. Census housing tables describe the housed population and the pressure
              surrounding the homelessness system. None is a complete census of everyone who lacks
              stable housing.
            </p>
            <p>
              These sources nevertheless converge on a central structural finding: homelessness is
              geographically concentrated where low-income households face high housing costs, low
              vacancy, and an inadequate supply of deeply affordable homes. Representative
              California survey research adds the individual pathways, health conditions, histories,
              and local ties that administrative series cannot supply. The two levels are
              complements. Structural scarcity explains why similar personal crises produce
              different geographic risk; individual evidence explains how that risk is experienced
              and which supports are needed.
            </p>
            <p>
              Program and fiscal evidence require a separate chain. An appropriation is not an
              expenditure. An expenditure is not a completed unit. A completed unit is not
              necessarily occupied. A placement is not twelve-month retention. A falling street
              count may reflect housing, shelter, enforcement, movement, method, weather, or several
              at once. Bay Evidence therefore treats durable exits, fewer entries, shorter episodes,
              fewer returns, safety, and cost per retained result as the relevant accountability
              outcomes.
            </p>
            <p>
              The landscape also contains organized disagreement. Housing First advocates,
              civil-rights litigators, treatment-centered policy groups, provider networks, and
              public officials do not occupy the same evidentiary position. Their materials are
              included because they shape law, funding, practice, and public argument. They are
              labeled by source class so a policy position is not presented as peer-reviewed
              research and a press release is not presented as an independent evaluation.
            </p>
          </div>
          <aside className="border border-border bg-muted/20 p-6 text-sm leading-relaxed">
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Audit note</div>
            <p className="mt-4">
              This review covers the principal sections and materially relevant subpages of every
              named resource below. It is not a representation that every URL published anywhere on
              each external domain has been read. External pages move, paywalls change, and
              dashboards revise data; constrained or moved pages remain labeled rather than silently
              discarded.
            </p>
            <dl className="mt-6 grid gap-4 border-t border-border pt-5">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Resources mapped
                </dt>
                <dd className="mt-1 font-serif text-3xl">{LANDSCAPE_SOURCES.length}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Categories
                </dt>
                <dd className="mt-1 font-serif text-3xl">{LANDSCAPE_CATEGORIES.length}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Reviewed
                </dt>
                <dd className="mt-1 font-semibold">{LANDSCAPE_REVIEWED_AT}</dd>
              </div>
            </dl>
            <p className="mt-6 border-t border-border pt-5">
              This directory supplements the{" "}
              <Link to="/corpus" className="font-semibold text-brick hover:underline">
                critical research corpus
              </Link>{" "}
              and the{" "}
              <Link to="/library" className="font-semibold text-brick hover:underline">
                audited evidence ledger
              </Link>
              . Inclusion is not endorsement.
            </p>
          </aside>
        </section>

        <section aria-labelledby="definitions-title">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">
              Measurement architecture
            </div>
            <h2 id="definitions-title" className="mt-2 font-serif text-4xl">
              Four systems, four populations
            </h2>
          </div>
          <div className="mt-7 overflow-x-auto border border-border">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead className="bg-muted/40 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="p-4">System</th>
                  <th className="p-4">What is counted</th>
                  <th className="p-4">Best use</th>
                  <th className="p-4">Central limit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {DEFINITIONS.map((row) => (
                  <tr key={row.system} className="align-top">
                    <th className="p-4 font-serif text-lg">{row.system}</th>
                    <td className="p-4 leading-relaxed">{row.unit}</td>
                    <td className="p-4 leading-relaxed">{row.use}</td>
                    <td className="p-4 leading-relaxed text-muted-foreground">{row.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="use-rules-title">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">
              Editorial application
            </div>
            <h2 id="use-rules-title" className="mt-2 font-serif text-4xl">
              How Bay Evidence uses the stack
            </h2>
          </div>
          <div className="mt-7 grid gap-px border border-border bg-border md:grid-cols-2">
            {USE_RULES.map(([title, body]) => (
              <article key={title} className="bg-background p-6">
                <h3 className="font-serif text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="directory-title">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">
              Linked source directory
            </div>
            <h2 id="directory-title" className="mt-2 font-serif text-4xl">
              Institutions, data systems, and reporting desks
            </h2>
          </div>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted-foreground">
            Each entry states the source's proper role and its main evidentiary limit. Links go to
            the canonical landing page and selected high-value sections reviewed for this update.
          </p>

          <nav
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm"
            aria-label="Source categories"
          >
            {LANDSCAPE_CATEGORIES.map((category, index) => (
              <a
                key={category}
                href={`#source-category-${index + 1}`}
                className="font-semibold text-brick hover:underline"
              >
                {index + 1}. {category}
              </a>
            ))}
          </nav>

          <div className="mt-10 space-y-14">
            {LANDSCAPE_CATEGORIES.map((category, index) => {
              const entries = LANDSCAPE_SOURCES.filter((source) => source.category === category);
              return (
                <section
                  key={category}
                  id={`source-category-${index + 1}`}
                  className="scroll-mt-28"
                >
                  <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-3">
                    <h3 className="font-serif text-3xl">
                      {index + 1}. {category}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {entries.length} resources
                    </span>
                  </div>
                  <div className="divide-y divide-border">
                    {entries.map((source) => (
                      <article
                        key={source.name}
                        className="grid gap-5 py-7 lg:grid-cols-[18rem_1fr]"
                      >
                        <div>
                          <h4 className="font-serif text-xl leading-snug">
                            <ExternalLink href={source.url}>{source.name}</ExternalLink>
                          </h4>
                          <div className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-wider text-muted-foreground">
                            {source.sourceClass}
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">{source.scope}</div>
                        </div>
                        <div className="text-sm leading-relaxed">
                          <p>
                            <span className="font-semibold">Use:</span> {source.role}
                          </p>
                          <p className="mt-2 text-muted-foreground">
                            <span className="font-semibold text-foreground">Caution:</span>{" "}
                            {source.caution}
                          </p>
                          {source.links && source.links.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                              {source.links.map((link) => (
                                <ExternalLink key={link.url} href={link.url}>
                                  {link.label}
                                </ExternalLink>
                              ))}
                            </div>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </section>

        <section className="border-t-2 border-[var(--stone-ink)] pt-8">
          <h2 className="font-serif text-3xl">Research implications for Bay Evidence</h2>
          <div className="mt-5 max-w-4xl space-y-4 text-sm leading-relaxed text-foreground/85">
            <p>
              The expanded stack improves question selection more than it increases the number of
              defensible outcome claims. It is already sufficient for regional PIT comparisons,
              stock-versus-flow explainers, family and subgroup briefs, an allocation-versus-outcome
              audit, and analysis of the cost-burden reservoir around the system. It is not
              sufficient for provider rankings or causal claims about a single grant, sweep,
              shelter, or housing pipeline.
            </p>
            <p>
              The next evidentiary gains are project-level expenditure records, occupancy and
              opening dates, HMIS exit and return cohorts, shelter turnaways, eviction and
              displacement series, contract performance definitions, and housing-quality evidence
              after placement. Those records turn a broad literature review into accountable local
              reporting.
            </p>
            <p>
              For current reporting, every claim should preserve its source class, universe,
              geography, period, retrieval date, and limitation. That discipline is the difference
              between a directory of reputable institutions and an evidence system.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
