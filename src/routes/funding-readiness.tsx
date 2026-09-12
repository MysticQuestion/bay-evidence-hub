import { createFileRoute } from "@tanstack/react-router";

const DOCUMENTS = [
  ["Editorial independence policy", "/funding/EDITORIAL_INDEPENDENCE_POLICY.md"],
  ["Corrections policy", "/funding/CORRECTIONS_POLICY.md"],
  ["Donor disclosure policy", "/funding/DONOR_DISCLOSURE_POLICY.md"],
  ["Conflict-of-interest policy", "/funding/CONFLICTS_OF_INTEREST_POLICY.md"],
  ["One-page operating budget", "/funding/FUNDING_READINESS_BUDGET_2026-27.md"],
  ["12-month reporting calendar", "/funding/EDITORIAL_CALENDAR_2026-27.md"],
  ["Audience and engagement plan", "/funding/AUDIENCE_REACH_AND_ENGAGEMENT_PLAN.md"],
  ["Original reporting work samples", "/funding/WORK_SAMPLES_AND_ORIGINAL_REPORTING.md"],
] as const;

export const Route = createFileRoute("/funding-readiness")({
  head: () => ({
    meta: [
      { title: "Funding Readiness · Bay Evidence" },
      {
        name: "description",
        content:
          "Editorial governance, reporting plans, audience measurement, and operating documents for Bay Evidence funders and partners.",
      },
    ],
  }),
  component: FundingReadinessPage,
});

function FundingReadinessPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12 md:py-20">
      <div className="stone-section-kicker">For funders and partners</div>
      <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
        Funding readiness
      </h1>
      <p className="mt-6 max-w-3xl font-serif text-xl leading-relaxed text-muted-foreground">
        Bay Evidence is building an independent Bay Area newsroom focused on housing insecurity,
        homelessness, displacement, public spending, and institutional performance. This page makes
        its editorial safeguards, proposed budget, reporting plan, and measurement standards
        available for review.
      </p>

      <section className="mt-12 grid gap-6 border-y-2 border-[var(--stone-ink)] py-8 md:grid-cols-3">
        <div>
          <div className="stone-category-label">Editorial purpose</div>
          <p className="mt-3 text-sm leading-relaxed">
            Translate fragmented records, data, research, and public reporting into usable
            information for Bay Area residents and decision-makers.
          </p>
        </div>
        <div>
          <div className="stone-category-label">First-year plan</div>
          <p className="mt-3 text-sm leading-relaxed">
            Two major investigations, six evidence briefs, twelve public updates, quarterly
            listening sessions, and a public corrections ledger.
          </p>
        </div>
        <div>
          <div className="stone-category-label">Measurement rule</div>
          <p className="mt-3 text-sm leading-relaxed">
            No audience figure is presented until it is supported by a verified analytics or
            distribution record.
          </p>
        </div>
      </section>

      <section className="mt-12">
        <div className="stone-section-kicker">Review documents</div>
        <div className="mt-5 divide-y divide-border border-y border-border">
          {DOCUMENTS.map(([label, path]) => (
            <a
              key={path}
              href={`https://github.com/MysticQuestion/bay-evidence-hub/blob/main/docs/funding/${path.split("/").pop()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 py-4 font-serif text-xl hover:text-[var(--stone-brick)]"
            >
              <span>{label}</span>
              <span aria-hidden="true" className="font-mono text-sm">
                ↗
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-12 max-w-3xl border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
        <p>
          These documents are planning and governance materials. They do not represent funds already
          raised, audience figures not yet measured, or completed reporting that has not been
          published. Material revisions will be dated in the repository.
        </p>
      </section>
    </main>
  );
}
