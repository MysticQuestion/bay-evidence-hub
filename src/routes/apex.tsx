import { createFileRoute } from "@tanstack/react-router";
import { MethodCallout, PageHeader, SectionHeading } from "@/components/editorial";

export const Route = createFileRoute("/apex")({
  head: () => ({
    meta: [
      { title: "SAGA APEX · Bay Evidence" },
      {
        name: "description",
        content:
          "How Bay Evidence uses SAGA APEX to organize, catalog, compare, retrieve, and synthesize public-interest evidence while keeping publication decisions under human editorial control.",
      },
    ],
    links: [{ rel: "canonical", href: "/apex" }],
  }),
  component: ApexPage,
});

const WORKERS = [
  [
    "Intake & Catalog",
    "Normalize sources, preserve retrieval metadata and checksums, remove duplicates, classify material, and route new or changed records into the editorial system.",
  ],
  [
    "Identity & Relationships",
    "Extract people, agencies, companies, nonprofits, programs, properties, contracts, and other entities; propose relationships with confidence and source provenance.",
  ],
  [
    "Memory & Retrieval",
    "Create source-linked document chunks, full-text indexes, and embeddings so reporters can retrieve evidence by exact language, structured filters, or meaning.",
  ],
  [
    "Analysis",
    "Surface material changes, possible contradictions, monetary observations, chronology events, source gaps, and connections to active investigations.",
  ],
  [
    "Synthesis",
    "Prepare internal desk briefs, research questions, investigation updates, and evidence summaries with source IDs attached for human verification.",
  ],
] as const;

const NEVER_AUTOMATIC = [
  "A finding of guilt, fraud, corruption, money laundering, embezzlement, criminality, intent, or ethical misconduct.",
  "Publication of an allegation simply because a model assigns it high confidence.",
  "Merging two people or organizations solely because their names appear similar.",
  "Treating a financial discrepancy as missing or stolen money without reporting that establishes the characterization.",
  "Treating a relationship between entities as evidence of wrongdoing.",
] as const;

const STATES = [
  ["Documented", "Direct primary evidence establishes the claim."],
  ["Corroborated", "Multiple independent sources materially support it."],
  ["Attributed", "A source makes the claim; Bay Evidence has not independently established it."],
  ["Disputed", "Material evidence or testimony conflicts."],
  ["Unresolved", "Available evidence is insufficient."],
  ["Contradicted", "Reliable evidence materially contradicts the claim."],
] as const;

function ApexPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research infrastructure · Saga Solutions"
        title="SAGA APEX"
        lede="The evidence-intelligence layer beneath Bay Evidence: continuous organization and analysis without surrendering editorial judgment to automation."
      />

      <main className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <section className="grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
          <div>
            <div className="stone-category-label">Purpose</div>
            <h2 className="mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">
              Turn fragmented information into a durable, source-linked institutional record.
            </h2>
            <p className="mt-6 max-w-3xl font-serif text-lg leading-relaxed text-muted-foreground">
              APEX is designed to ingest approved public-interest sources, preserve provenance, classify and catalog records, identify entities, generate retrieval indexes, compare new material against prior evidence, and place useful signals into a human editorial queue.
            </p>
          </div>

          <MethodCallout title="Current status">
            The APEX application and database contracts are being built in the Bay Evidence codebase. The dedicated production database and live model workers have not yet been activated. This page describes the intended operating standard rather than claiming automation that is not yet running.
          </MethodCallout>
        </section>

        <section className="py-12 md:py-16">
          <SectionHeading eyebrow="System design" title="Small auditable workers, not one autonomous agent" />
          <div className="stone-department-grid">
            {WORKERS.map(([title, description], index) => (
              <article key={title} className="stone-department">
                <div className="stone-number">{String(index + 1).padStart(2, "0")}</div>
                <h3 className="mt-4 font-serif text-2xl leading-tight">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 border-y border-border py-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="stone-section-kicker">Machine boundary</div>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">What APEX must never decide automatically</h2>
            <ol className="mt-6 divide-y divide-border border-y border-border">
              {NEVER_AUTOMATIC.map((item, index) => (
                <li key={item} className="grid grid-cols-[2.75rem_1fr] gap-3 py-4">
                  <span className="font-mono text-xs text-[var(--stone-olive-dark)]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="stone-section-kicker">Evidence states</div>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">No generalized truth score</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Bay Evidence uses explicit evidentiary states. APEX may recommend one internally; an editor must approve the public classification.
            </p>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {STATES.map(([term, definition]) => (
                <div key={term} className="grid gap-1 py-4 md:grid-cols-[8rem_1fr] md:gap-4">
                  <dt className="stone-category-label">{term}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">{definition}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <SectionHeading eyebrow="Public architecture" title="One intelligence layer serving five Bay Evidence zones" />
          <div className="grid gap-4 md:grid-cols-5">
            {[
              ["Coverage", "/coverage", "Subject knowledge"],
              ["Transparency", "/transparency", "Access and method"],
              ["Newsroom", "/newsroom", "Current record"],
              ["Archive", "/archive", "Institutional memory"],
              ["Investigations", "/investigations", "Accountability case files"],
            ].map(([title, href, note]) => (
              <a key={title} href={href} className="border-t-2 border-[var(--stone-ink)] py-4 hover:text-[var(--stone-olive-dark)]">
                <div className="font-serif text-xl">{title}</div>
                <div className="mt-2 text-xs text-muted-foreground">{note}</div>
              </a>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
