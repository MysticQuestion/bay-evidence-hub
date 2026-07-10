import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";

export const Route = createFileRoute("/contracts")({
  head: () => ({
    meta: [
      { title: "Contracts — Bay Evidence contract-level ledger" },
      { name: "description", content: "Contract-level ledger of Bay Area homelessness spending: award, amendments, obligation, expenditure, deliverable, performance. Schema live; contract-level records under governance review before publication." },
      { property: "og:title", content: "Contracts · Bay Evidence" },
      { property: "og:description", content: "Contract-level ledger. Schema live; records added only when verified from primary disclosures." },
    ],
  }),
  component: ContractsPage,
});

function ContractsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Money"
        title="Contracts"
        lede="Bay Evidence's contract registry follows every dollar to the counterparty responsible for delivering an outcome. Fields include contract number, original award, amendments, amount obligated, amount expended, output/outcome targets and actuals, audit findings, and corrective action."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Coverage developing">
          Contract-level records require verified primary disclosures. Bay
          Evidence will not publish contract values, amendments, or performance
          numbers without a primary source. In the interim, see the audit and
          grand-jury record on the Documents page for what has been publicly
          examined.
        </MethodCallout>
        <div className="rule-top rule-bottom py-10 text-center text-sm text-muted-foreground">
          No contract records published yet.{" "}
          <Link to="/documents" className="text-brick underline">Open the document room →</Link>
        </div>
      </div>
    </>
  );
}
