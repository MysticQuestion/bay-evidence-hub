import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/changes")({
  head: () => ({
    meta: [
      { title: "What Changed? · Bay Evidence" },
      {
        name: "description",
        content:
          "A dated Bay Evidence ledger of important changes in homelessness data, methodology, law, oversight, funding, institutions, and policy.",
      },
    ],
    links: [
      { rel: "canonical", href: "/changes" },
      { rel: "alternate", type: "application/rss+xml", title: "Bay Evidence Changes", href: "/changes.xml" },
    ],
  }),
  component: ChangesPage,
});

type ChangeEntry = {
  date: string;
  subject: string;
  previous: string;
  next: string;
  evidence: string;
  significance: "CRITICAL" | "HIGH";
  note: string;
  sourceUrl?: string;
};

export const CHANGES: readonly ChangeEntry[] = [
  {
    date: "2026-09-10",
    subject: "Oakland homelessness-services qualification pool",
    previous:
      "Providers needed a current City qualification before they could be considered for later homelessness-service contracts.",
    next:
      "Oakland opened a 2026–28 request for qualifications covering nine service categories.",
    evidence: "City of Oakland RFQ notice",
    significance: "HIGH",
    note:
      "Qualification establishes eligibility for possible later contracting. It is not a contract award, an expenditure, service delivery, or evidence of outcomes.",
    sourceUrl:
      "https://www.oaklandca.gov/Community/The-Unhoused-Community/Request-for-Qualifications-RFQ-for-Homelessness-services-2026-2028",
  },
  {
    date: "2026",
    subject: "San Francisco PIT count cycle",
    previous: "2024 PIT cycle and prior enumeration approach",
    next: "2026 results released under a changed count approach",
    evidence: "San Francisco PIT hub, system-trends reporting, and methodology coverage in the corpus",
    significance: "CRITICAL",
    note: "Reported trend changes require explicit comparability cautions and should be read alongside annual service-system flow.",
  },
  {
    date: "2026",
    subject: "Alameda County PIT estimate",
    previous: "2024 countywide PIT estimate",
    next: "2026 countywide estimate reported lower, with Oakland also reporting a decline",
    evidence: "Alameda County official PIT hub and contemporaneous reporting",
    significance: "HIGH",
    note: "Observed decline does not by itself identify how many people entered permanent housing, shelter, another geography, or disappeared from observation.",
  },
  {
    date: "2026",
    subject: "San Francisco homelessness-system oversight",
    previous: "Existing performance, contracting, and data-governance framework",
    next: "Civil Grand Jury report identifies major data, oversight, contractor-performance, and safety concerns",
    evidence: "At Scale, At Risk primary report and companion accountability journalism",
    significance: "CRITICAL",
    note: "The accountability question shifts from spending totals toward contract-level performance, safety, and durable outcomes.",
  },
  {
    date: "2025",
    subject: "Post-Grants Pass enforcement evidence",
    previous: "Legal debate centered heavily on Eighth Amendment limits",
    next: "Research and reporting increasingly examine displacement, health effects, settlement reforms, and downstream outcomes",
    evidence: "KQED enforcement, health, and settlement reporting in the corpus",
    significance: "HIGH",
    note: "Legality and effectiveness are separate empirical questions.",
  },
  {
    date: "2024-06-28",
    subject: "City of Grants Pass v. Johnson",
    previous: "Ninth Circuit Eighth Amendment framework constrained some enforcement against involuntary public sleeping",
    next: "Supreme Court holds that generally applicable public-camping laws do not constitute cruel and unusual punishment under the Eighth Amendment",
    evidence: "U.S. Supreme Court opinion",
    significance: "CRITICAL",
    note: "The holding does not establish blanket legality under every other legal doctrine or answer whether an enforcement program produces durable outcomes.",
  },
  {
    date: "2024",
    subject: "California homelessness fiscal accountability",
    previous: "Large multi-program spending landscape without consistent centralized cost-effectiveness assessment",
    next: "State Auditor publicly documents major tracking and evaluation weaknesses while identifying stronger evidence for selected programs",
    evidence: "California State Auditor reports 2023-102.1 and 2023-102.2",
    significance: "CRITICAL",
    note: "Appropriation, expenditure, activity, and durable outcome must remain distinct accountability stages.",
  },
];

function ChangesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Continuous monitoring"
        title="What changed?"
        lede="A dated ledger of important shifts in data, method, law, oversight, funding, institutions, and policy. The goal is to make change over time inspectable rather than overwrite yesterday's state with today's page."
      />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] border-collapse text-left text-sm">
            <thead>
              <tr className="rule-bottom text-xs text-muted-foreground">
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Subject</th>
                <th className="py-3 pr-4">Previous state</th>
                <th className="py-3 pr-4">New state</th>
                <th className="py-3 pr-4">Evidence</th>
                <th className="py-3">Significance</th>
              </tr>
            </thead>
            <tbody>
              {CHANGES.map((change) => (
                <tr key={`${change.date}-${change.subject}`} className="border-b border-border align-top">
                  <td className="py-5 pr-4 font-mono text-xs">{change.date}</td>
                  <td className="py-5 pr-4 font-serif text-lg leading-snug">{change.subject}<p className="mt-2 font-sans text-xs leading-relaxed text-muted-foreground">{change.note}</p></td>
                  <td className="py-5 pr-4 text-foreground/80">{change.previous}</td>
                  <td className="py-5 pr-4 text-foreground/80">{change.next}</td>
                  <td className="py-5 pr-4 text-muted-foreground">
                    <div>{change.evidence}</div>
                    {change.sourceUrl ? (
                      <a
                        href={change.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block font-semibold text-brick hover:underline"
                      >
                        Open source ↗
                      </a>
                    ) : null}
                  </td>
                  <td className="py-5 font-mono text-[10px] text-brick">{change.significance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 text-sm"><Link to="/library" className="font-semibold text-brick hover:underline">Inspect the source ledger →</Link></div>
      </main>
    </>
  );
}
