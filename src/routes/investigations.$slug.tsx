import { createFileRoute, notFound } from "@tanstack/react-router";
import { MethodCallout, PageHeader, SectionHeading } from "@/components/editorial";
import {
  formatInvestigationStatus,
  getInvestigationCaseFile,
} from "@/lib/investigation-casefiles";

export const Route = createFileRoute("/investigations/$slug")({
  loader: ({ params }) => {
    const caseFile = getInvestigationCaseFile(params.slug);
    if (!caseFile) throw notFound();
    return caseFile;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} · Bay Evidence Investigations` },
          { name: "description", content: loaderData.purpose },
        ]
      : [{ title: "Investigation · Bay Evidence" }],
  }),
  component: InvestigationCasePage,
});

const CASE_SECTIONS = [
  ["Key findings", "No findings are published yet. This file is in the reporting stage shown above."],
  ["Evidence", "Primary records, source material, and corroborating evidence will be attached here after editorial review."],
  ["People & organizations", "Verified entities and sourced institutional relationships will be added without treating association as evidence of misconduct."],
  ["Money", "Relevant appropriations, contracts, amendments, grants, settlements, or other monetary records will be reconciled here when applicable."],
  ["Chronology", "Dated events will be added with source provenance and date precision."],
  ["Contradictions", "Materially incompatible public statements or records will be documented here only after comparability review."],
  ["Records requests", "Requests, agency responses, withheld material, and outstanding records will be tracked here."],
  ["Right of reply", "Material subjects of original Bay Evidence reporting will be given an appropriate opportunity to respond before consequential publication."],
  ["Updates & corrections", "Material developments, corrections, clarifications, and superseded findings will remain attached to the case file."],
  ["Impact", "Hearings, audits, records releases, policy changes, litigation, contract actions, or other documented consequences will be logged after publication."],
] as const;

function InvestigationCasePage() {
  const caseFile = Route.useLoaderData();

  return (
    <>
      <PageHeader
        eyebrow={`${caseFile.desk} · ${formatInvestigationStatus(caseFile.status)}`}
        title={caseFile.title}
        lede={caseFile.question}
      />

      <main className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <MethodCallout title="Reporting status">
          This is an active research file, not a completed finding. The questions below define what Bay
          Evidence is trying to establish. Their presence does not imply that misconduct occurred or
          that any person or institution is responsible for an alleged act.
        </MethodCallout>

        <section className="grid gap-10 border-b border-border pb-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
          <div>
            <div className="stone-category-label">Purpose</div>
            <p className="mt-4 max-w-3xl font-serif text-xl leading-relaxed text-foreground/90">
              {caseFile.purpose}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="border-t-2 border-[var(--stone-ink)] pt-4">
              <div className="stone-category-label">Jurisdiction</div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {caseFile.jurisdictions.join(" · ")}
              </p>
            </div>
            <div className="border-t-2 border-[var(--stone-ink)] pt-4">
              <div className="stone-category-label">Coverage</div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {caseFile.coverage.join(" · ")}
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <SectionHeading eyebrow="Reporting agenda" title="Questions this investigation must answer" />
          <ol className="divide-y divide-border border-y border-border">
            {caseFile.workingQuestions.map((question, index) => (
              <li key={question} className="grid gap-3 py-5 md:grid-cols-[4rem_1fr]">
                <span className="font-mono text-xs text-[var(--stone-olive-dark)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="max-w-4xl font-serif text-xl leading-snug">{question}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-border py-12 md:py-16">
          <SectionHeading eyebrow="Existing record" title="Starting evidence and research pathways" />
          <div className="stone-department-grid">
            {caseFile.startingPoints.map((item, index) => (
              <article key={item.href} className="stone-department">
                <div className="stone-number">{String(index + 1).padStart(2, "0")}</div>
                <h3 className="mt-4 font-serif text-2xl leading-tight">{item.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <a
                  href={item.href}
                  className="mt-5 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline"
                >
                  Open evidence →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="py-12 md:py-16">
          <SectionHeading eyebrow="Case-file architecture" title="The record this page will maintain" />
          <div className="grid gap-x-10 md:grid-cols-2">
            {CASE_SECTIONS.map(([title, description], index) => (
              <article key={title} className="border-t border-border py-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] text-[var(--stone-olive-dark)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-xl">{title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
