import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";
import { HHAP_HOMEKEY_TOTAL } from "@/lib/data/spending";
import { Cite, SourcesList } from "@/components/cite";

export const Route = createFileRoute("/money")({
  head: () => ({
    meta: [
      { title: "Follow the money — appropriation to outcome · Bay Evidence" },
      { name: "description", content: "The appropriation-to-outcome chain: funding source → agency → program → contract → contractor → subcontractor → deliverable → performance result." },
      { property: "og:title", content: "Follow the money · Bay Evidence" },
      { property: "og:description", content: "The appropriation-to-outcome chain across state, county, and city homelessness spending." },
    ],
  }),
  component: MoneyPage,
});

function MoneyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Fiscal accountability"
        title="Follow the money"
        lede="Bay Evidence models homelessness spending as an appropriation-to-outcome chain, not a single headline number. Where public data does not close the chain, we say so."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Why one number is never the answer">
          Political discourse routinely reports appropriated funds as
          expenditure. The California State Auditor has documented the gap:
          appropriations, obligations, and expenditures diverge, and outcome
          reporting is inconsistent across programs.
        </MethodCallout>

        <SectionHeading title="The chain" />
        <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", label: "Funding source", note: "Federal, state, local, philanthropic." },
            { n: "02", label: "Agency", note: "Federal/state/regional/county/city." },
            { n: "03", label: "Program", note: "HHAP, Homekey, CoC PSH, county General Fund." },
            { n: "04", label: "Contract", note: "Award, amendments, obligation, expenditure." },
            { n: "05", label: "Contractor", note: "Provider or intermediary." },
            { n: "06", label: "Subcontractor", note: "Often invisible in disclosures." },
            { n: "07", label: "Deliverable", note: "Persons served, placements, retention." },
            { n: "08", label: "Performance result", note: "Cost per durable outcome." },
          ].map((s) => (
            <li key={s.n} className="catalog-card">
              <div className="font-mono text-xs text-brick">{s.n}</div>
              <div className="mt-1 font-serif text-base text-foreground">{s.label}</div>
              <p className="mt-1 text-xs text-muted-foreground">{s.note}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="catalog-card">
            <div className="eyebrow">State awards to Bay Area</div>
            <div className="mt-2 metric-figure text-2xl text-foreground">
              ${(HHAP_HOMEKEY_TOTAL / 1_000_000_000).toFixed(2)}B
              <Cite n={1} />
            </div>
            <div className="mt-1 text-xs text-muted-foreground">HHAP + Homekey, all rounds</div>
          </div>
          <div className="catalog-card">
            <div className="eyebrow">Cost per durable outcome</div>
            <div className="mt-2 metric-figure text-2xl text-muted-foreground">Source needed</div>
            <div className="mt-1 text-xs text-muted-foreground">
              <Link to="/unknowns" className="text-brick hover:underline">Open unknown →</Link>
            </div>
          </div>
          <div className="catalog-card">
            <div className="eyebrow">Contract-level ledger</div>
            <div className="mt-2 metric-figure text-2xl text-muted-foreground">Coverage developing</div>
            <div className="mt-1 text-xs text-muted-foreground">
              <Link to="/contracts" className="text-brick hover:underline">Contracts registry →</Link>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Link to="/spending" className="catalog-card hover:catalog-card-hover">
            <div className="small-caps text-xs text-brick">State awards ledger</div>
            <p className="mt-2 text-sm text-foreground/85">HHAP and Homekey rounds already indexed.</p>
          </Link>
          <Link to="/documents" className="catalog-card hover:catalog-card-hover">
            <div className="small-caps text-xs text-brick">Audits & grand-jury record</div>
            <p className="mt-2 text-sm text-foreground/85">Every audit, government report, and grand-jury investigation in the corpus.</p>
          </Link>
          <Link to="/organizations" className="catalog-card hover:catalog-card-hover">
            <div className="small-caps text-xs text-brick">Institutions</div>
            <p className="mt-2 text-sm text-foreground/85">Agencies, funders, and audit bodies with public mandates.</p>
          </Link>
        </div>

        <SourcesList
          sources={[
            { n: 1, label: "HHAP and Homekey awards to Bay Area counties (all rounds)", url: "https://www.hcd.ca.gov/grants-and-funding/homekey", publisher: "California HCD / BCSH" },
          ]}
        />
      </div>
    </>
  );
}
