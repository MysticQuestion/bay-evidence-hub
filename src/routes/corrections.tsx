import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/corrections")({
  head: () => ({
    meta: [
      { title: "Corrections & Method Advisories · Bay Evidence" },
      {
        name: "description",
        content:
          "Bay Evidence public corrections ledger and standing methodological advisories for interpreting homelessness, housing, spending, and administrative data.",
      },
    ],
    links: [{ rel: "canonical", href: "/corrections" }],
  }),
  component: CorrectionsPage,
});

const CORRECTIONS = [
  {
    id: "COR-007",
    date: "2026-10-19",
    subject: "Alameda County 2026 Point-in-Time total",
    sourceUrl:
      "https://www.alamedacountyca.gov/board/bos_calendar/documents/DocsAgendaReg_10_06_26/HEALTH%20CARE%20SERVICES/Regular%20Calendar/HCSA_412457.pdf",
    correction:
      "Bay Evidence previously showed Alameda County's 2026 Point-in-Time total as 9,200, attributed to a July 24 news synthesis. Alameda County's September 29, 2026 Board letter reports 8,201 people experiencing homelessness on the night of the count (5,202 unsheltered and 2,999 sheltered), a 13% decline from 2024. The homepage and data charts now use the county figure.",
    note:
      "These are the county's initial results. The full report with demographic detail had not been published as of October 19, 2026. The six-county regional total shown alongside this figure comes from the same news synthesis and has not been recomputed.",
  },
  {
    id: "COR-005",
    date: "2026-09-23",
    subject: "Citizens Transparency Institute field-guide download",
    sourceUrl: "/citizens-transparency",
    correction:
      "New signups and downloads were paused after document-integrity review found that the public PDF was structurally malformed and omitted substantive content on two detail pages.",
    note:
      "The withdrawn file should not be treated as an authoritative or complete guide. Bay Evidence retained the underlying source work for repair and will restore the download only after content, rendering, link, accessibility, and data-protection checks pass.",
  },
  {
    id: "COR-004",
    date: "2026-09-13",
    subject: "Beyond Visibility evidence status",
    sourceUrl: "/reports/2026-pit-demographic-divergence",
    correction:
      "The public presentation now identifies the work as a descriptive evidence brief under a method advisory. It does not treat visible street reductions as demonstrated longitudinal housing retention.",
    note:
      "Point-in-Time counts are cross-sectional snapshots. The brief does not contain person-level retention data, cannot attribute category changes to specific interventions, and should not be cited as evidence of durable housing exits. The downloadable July PDF retains its original subtitle while the interpretive framing is under revision.",
  },
  {
    id: "COR-001",
    date: "2026-07-10",
    subject: "City of Grants Pass v. Johnson",
    sourceUrl: "https://www.supremecourt.gov/opinions/23pdf/23-175_19m2.pdf",
    correction: "The U.S. Supreme Court issued the decision on June 28, 2024.",
    note: "The holding should be characterized narrowly: enforcement of generally applicable laws regulating camping on public property does not constitute cruel and unusual punishment under the Eighth Amendment. The decision did not establish that every encampment operation is lawful under every constitutional, statutory, disability, property, due-process, or state-law doctrine.",
  },
  {
    id: "COR-002",
    date: "2026-07-10",
    subject: "San Francisco Proposition C",
    sourceUrl: "https://sftreasurer.org/business/taxes-fees/homelessness-gross-receipts-tax-hgr",
    correction: "Proposition C should not be characterized as a real-estate transfer tax.",
    note: "The 2018 measure used tax mechanisms directed at large businesses to raise dedicated homelessness funding. Contemporaneous political reporting should be read alongside authoritative descriptions of the measure's actual tax structure.",
  },
  {
    id: "COR-003",
    date: "2026-08-10",
    subject: "Research Report No. 1 · Version 1.1",
    sourceUrl: "/reports/california-at-edge-of-the-american-housing-crisis",
    correction: "The report was reissued to remove Appendix A, which publicly cataloged candidate bibliography entries that were excluded because they could not be verified as written.",
    note: "The authoritative bibliography now contains only sources retained for publication. The bibliographic-verification rule is a standing methodology control, and Pure Street™ is identified as the report publisher. The removed appendix was an editorial audit trail, not evidence supporting the report's findings.",
  },
] as const;

const ADVISORIES = [
  {
    id: "ADV-001",
    subject: "CASPEH methodology",
    rule: "The California Statewide Study of People Experiencing Homelessness is representative cross-sectional research, not a longitudinal cohort study.",
    reason: "Interpretation of behavioral-health prevalence must retain the study's duration-bias warning: cross-sectional sampling is more likely to capture people whose homelessness episodes are long than people whose episodes are brief.",
  },
  {
    id: "ADV-002",
    subject: "Point-in-Time count comparability",
    rule: "Do not blend PIT figures across years without explicit year labels and methodology notes.",
    reason: "Changes in counting conditions, timing, definitions, geography, outreach, or enumeration methods can compromise direct longitudinal comparison. A reported percentage change is not automatically a clean population change.",
  },
  {
    id: "ADV-003",
    subject: "Observed homelessness versus housing outcomes",
    rule: "A decrease in tents, observed street homelessness, or a PIT estimate is not automatically an increase in permanent housing placements.",
    reason: "People can enter shelter, move to another geography, shift into vehicles, become institutionalized, disengage from services, or disappear from a measurement system. Durable housing outcomes require direct placement and retention evidence.",
  },
  {
    id: "ADV-004",
    subject: "Appropriation, expenditure, and outcome",
    rule: "An appropriation is not an expenditure; an expenditure is not a service count; a service count is not a durable outcome.",
    reason: "Fiscal accountability should preserve each stage separately so that budget authority, actual spending, people served, housing exits, retention, and returns to homelessness are not collapsed into one success claim.",
  },
] as const;

function CorrectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Public accountability record"
        title="Corrections & Method Advisories"
        lede="Bay Evidence separates actual publication errors from recurring interpretation risks. Corrections repair the record; advisories preserve analytical cautions that apply across multiple stories and datasets."
      />
      <main className="mx-auto max-w-5xl space-y-14 px-6 py-10">
        <section>
          <div className="small-caps text-xs text-brick">Corrections ledger</div>
          <h2 className="mt-3 font-serif text-3xl">Material errors and revisions</h2>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted-foreground">
            A correction is used when Bay Evidence published a materially inaccurate fact, characterization,
            attribution, citation, or presentation. Routine copy edits that do not change meaning are not
            entered here. Substantive updates should carry an update note on the affected work.
          </p>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {CORRECTIONS.map((item) => (
              <article key={item.id} className="py-8">
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  <span>{item.id}</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl text-foreground">{item.subject}</h3>
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div>
                    <div className="small-caps text-xs text-brick">Correction</div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90">{item.correction}</p>
                  </div>
                  <div>
                    <div className="small-caps text-xs text-muted-foreground">Editorial note</div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/80">{item.note}</p>
                    <a
                      href={item.sourceUrl}
                      target={item.sourceUrl.startsWith("http") ? "_blank" : undefined}
                      rel={item.sourceUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="mt-3 inline-block text-sm font-semibold text-brick hover:underline"
                    >
                      Inspect the supporting record {item.sourceUrl.startsWith("http") ? "↗" : "→"}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="small-caps text-xs text-brick">Standing methodological advisories</div>
          <h2 className="mt-3 font-serif text-3xl">Interpretation rules that should travel with the evidence</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {ADVISORIES.map((item) => (
              <article key={item.id} className="py-8">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{item.id}</div>
                <h3 className="mt-2 font-serif text-2xl text-foreground">{item.subject}</h3>
                <p className="mt-4 text-sm font-semibold leading-relaxed text-foreground/90">{item.rule}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.reason}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-border pt-8">
          <div className="small-caps text-xs text-brick">Request a correction</div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/80">
            Identify the exact page and statement, explain what is wrong, and include the strongest available
            source. Bay Evidence will distinguish disagreement from factual error and will not remove accurate
            material merely because it is inconvenient to a subject of coverage.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            <a href="mailto:editor@bayevidence.com?subject=Correction%20request" className="text-brick hover:underline">Email a correction request →</a>
            <Link to="/standards" className="text-brick hover:underline">Read editorial standards →</Link>
          </div>
        </section>
      </main>
    </>
  );
}
