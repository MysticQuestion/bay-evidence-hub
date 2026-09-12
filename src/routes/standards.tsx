import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/standards")({
  head: () => ({
    meta: [
      { title: "Editorial Standards & Independence · Bay Evidence" },
      {
        name: "description",
        content:
          "Bay Evidence standards for original reporting, analysis, research, curated sources, corrections, funding independence, conflicts, sourcing, and AI-assisted work.",
      },
    ],
    links: [{ rel: "canonical", href: "/standards" }],
  }),
  component: StandardsPage,
});

const LABELS = [
  [
    "INVESTIGATION",
    "Original reporting or document-driven accountability work produced by Bay Evidence.",
  ],
  [
    "ANALYSIS",
    "Bay Evidence interpretation of established records, data, law, policy, or research; inference is distinguished from fact.",
  ],
  [
    "RESEARCH",
    "Original research synthesis, literature review, methodology work, or structured evidence brief.",
  ],
  [
    "DATA",
    "Structured quantitative material, comparisons, or indicators with methodology and provenance notes.",
  ],
  [
    "DOCUMENT",
    "A primary record or preserved source object. Publication does not imply endorsement of its contents.",
  ],
  [
    "FROM ANOTHER NEWSROOM",
    "Journalism produced by an outside outlet and included for research value. It is not Bay Evidence reporting.",
  ],
  [
    "COMMENTARY",
    "Argument or opinion. If published, it must be labeled and cannot be presented as straight reporting.",
  ],
  [
    "SPONSORED CONTENT",
    "Paid material, if Bay Evidence ever accepts it. Sponsorship must be explicit and separate from editorial work.",
  ],
] as const;

function StandardsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Trust & accountability"
        title="Editorial Standards & Independence"
        lede="Bay Evidence distinguishes reporting from interpretation, original work from outside material, and evidence from assertion. These rules apply to the publication even when they are inconvenient to the publisher."
      />
      <main className="mx-auto max-w-5xl space-y-12 px-6 py-10">
        <section>
          <div className="small-caps text-xs text-brick">Publication status</div>
          <h2 className="mt-3 font-serif text-3xl">
            A sole-edited independent publication, disclosed as such
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
            <p>
              Bay Evidence is currently published and edited by Eric-Michael Wilson II. Source
              selection, verification thresholds, framing, corrections, and final publication
              decisions presently rest with one editor. The site does not imply a multi-person
              newsroom, peer-review board, or legal institution that does not exist.
            </p>
            <p>
              Citizens Transparency Institute is an incubating civic-accountability project
              associated with Bay Evidence. Its legal and governance structure remains under
              development and is not represented as a government agency, tax-exempt charity,
              university institute, or incorporated nonprofit.
            </p>
          </div>
        </section>

        <section className="border-y border-border py-8">
          <div className="small-caps text-xs text-brick">Content taxonomy</div>
          <h2 className="mt-3 font-serif text-3xl">
            Every item should tell the reader what kind of thing it is
          </h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {LABELS.map(([label, definition]) => (
              <article key={label} className="grid gap-3 py-5 md:grid-cols-[15rem_1fr]">
                <div className="font-mono text-[11px] font-semibold tracking-[.12em] text-brick">
                  {label}
                </div>
                <p className="text-sm leading-relaxed text-foreground/80">{definition}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <article>
            <div className="small-caps text-xs text-brick">Editorial independence</div>
            <h2 className="mt-3 font-serif text-3xl">Money does not buy conclusions</h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85">
              Funders, advertisers, sponsors, subjects of coverage, government agencies,
              contractors, partner organizations, and donors do not receive approval rights over
              findings, headlines, conclusions, corrections, or publication timing. Material
              financial relationships relevant to a published subject are disclosed.
            </p>
          </article>
          <article>
            <div className="small-caps text-xs text-brick">Conflicts</div>
            <h2 className="mt-3 font-serif text-3xl">Relevant interests must be visible</h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85">
              A financial, professional, familial, advocacy, contractual, or other interest that
              could reasonably affect a reader's assessment of a piece should be disclosed with that
              work or on the publication's funding and governance pages. Disclosure does not replace
              verification.
            </p>
          </article>
        </section>

        <section className="border-y border-border py-8">
          <div className="small-caps text-xs text-brick">Evidence rules</div>
          <div className="mt-5 grid gap-7 md:grid-cols-3">
            <article>
              <h2 className="font-serif text-2xl">Primary records first</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Where a claim can be checked against a statute, budget, audit, court opinion,
                dataset, contract, count report, or agency record, Bay Evidence prefers the
                underlying record over a secondary summary.
              </p>
            </article>
            <article>
              <h2 className="font-serif text-2xl">Limits travel with findings</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                PIT counts, administrative data, service records, expenditure ledgers, and
                observational indicators answer different questions. Method breaks and missing
                coverage must be stated where they affect interpretation.
              </p>
            </article>
            <article>
              <h2 className="font-serif text-2xl">No silent repair</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Material factual errors receive a visible correction. Methodological advisories are
                kept separately so recurring interpretive cautions are not misrepresented as
                individual errors.
              </p>
            </article>
          </div>
        </section>

        <section>
          <div className="small-caps text-xs text-brick">Automation and AI</div>
          <h2 className="mt-3 font-serif text-3xl">
            Automation can assist retrieval; it cannot become the source
          </h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-foreground/85">
            Automated discovery, extraction, summarization, transcription, classification, or
            drafting may support research operations. Material claims still require human review
            against the underlying source. AI-generated citations, quotations, names, statistics, or
            documents are not accepted as evidence merely because a system produced them.
          </p>
        </section>

        <section className="border-t border-border pt-8">
          <div className="small-caps text-xs text-brick">Related policies</div>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            <Link to="/methodology" className="text-brick hover:underline">
              Methodology →
            </Link>
            <Link to="/corrections" className="text-brick hover:underline">
              Corrections & advisories →
            </Link>
            <Link to="/about-contact" className="text-brick hover:underline">
              Author, ownership & contact →
            </Link>
            <Link to="/funding-readiness" className="text-brick hover:underline">
              Funding & governance →
            </Link>
            <Link to="/tips" className="text-brick hover:underline">
              Source and tip guidance →
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
