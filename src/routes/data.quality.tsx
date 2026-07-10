import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";

export const Route = createFileRoute("/data/quality")({
  head: () => ({
    meta: [
      { title: "Data Quality Observatory — Bay Evidence" },
      { name: "description", content: "Freshness, method breaks, comparability warnings, revision history, missingness, and verification status for every major Bay Evidence metric." },
      { property: "og:title", content: "Data Quality Observatory · Bay Evidence" },
      { property: "og:description", content: "Freshness, method breaks, comparability warnings, and verification status." },
    ],
  }),
  component: QualityPage,
});

const STATUS = [
  { code: "CURRENT", note: "Within cadence; last-verified recent." },
  { code: "CURRENT_PROVISIONAL", note: "Newly published; awaiting revision cycle." },
  { code: "STALE", note: "Past cadence; source has not been updated." },
  { code: "METHOD_BREAK", note: "Methodology changed between versions; strict year-over-year comparison invalid." },
  { code: "PARTIAL_COVERAGE", note: "Value covers a subset of the intended population or geography." },
  { code: "CONFLICTED", note: "Credible sources publish materially different values." },
  { code: "SOURCE_NEEDED", note: "No comprehensive public source currently exists." },
  { code: "UNDER_REVIEW", note: "Bay Evidence review of the record is not yet complete." },
];

function QualityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Data observatory"
        title="Data Quality Observatory"
        lede="Every major metric on Bay Evidence carries an explicit data-quality state. This page documents the taxonomy and where each state is applied."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Why status is a first-class field">
          A single-number answer is often less useful than the honest status
          of that number. The Data Quality Observatory names each state
          plainly, so a reader can decide whether a value is fit for a
          particular purpose.
        </MethodCallout>

        <ul className="divide-y divide-border rule-top rule-bottom">
          {STATUS.map((s) => (
            <li key={s.code} className="py-3">
              <div className="font-mono text-xs text-brick">{s.code}</div>
              <div className="mt-1 text-sm text-foreground/85">{s.note}</div>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-muted-foreground">
          The Data Quality Observatory maps cleanly onto the FreshnessState and
          QualityState primitives that already govern every source card and
          featured investigation on Bay Evidence. See{" "}
          <Link to="/methodology" className="text-brick hover:underline">Methodology</Link>{" "}
          for the full evidence hierarchy.
        </p>
      </div>
    </>
  );
}
