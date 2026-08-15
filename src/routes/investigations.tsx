import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/editorial";
import { ZoneLanding } from "@/components/zone-landing";
import {
  formatInvestigationStatus,
  INVESTIGATION_CASEFILES,
} from "@/lib/investigation-casefiles";
import { getBayEvidenceZone } from "@/lib/site-zones";

export const Route = createFileRoute("/investigations")({
  head: () => ({
    meta: [
      { title: "Investigations · Bay Evidence" },
      {
        name: "description",
        content:
          "Bay Evidence accountability case files connecting claims, records, public money, entities, chronology, contradictions, responses, corrections, and impact.",
      },
    ],
    links: [{ rel: "canonical", href: "/investigations" }],
  }),
  component: InvestigationsPage,
});

function InvestigationsPage() {
  return (
    <>
      <ZoneLanding zone={getBayEvidenceZone("investigations")} />

      <section className="border-t border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <SectionHeading
            eyebrow="Flagship reporting files"
            title="Investigations now entering the case-file system"
          />
          <p className="mb-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            These pages expose the reporting question and research plan before findings are published.
            A scoping file is not an allegation and does not imply that misconduct occurred.
          </p>

          <div className="grid gap-6 lg:grid-cols-3">
            {INVESTIGATION_CASEFILES.map((caseFile, index) => (
              <article
                key={caseFile.slug}
                className="border-t-2 border-[var(--stone-ink)] py-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[var(--stone-olive-dark)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="stone-category-label">
                    {formatInvestigationStatus(caseFile.status)}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-3xl leading-tight">{caseFile.title}</h3>
                <div className="stone-dateline mt-3">{caseFile.desk}</div>
                <p className="mt-5 font-serif text-lg leading-relaxed text-foreground/90">
                  {caseFile.question}
                </p>
                <a
                  href={`/investigations/${caseFile.slug}`}
                  className="mt-6 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline"
                >
                  Open case file →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
