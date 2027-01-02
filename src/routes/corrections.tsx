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
  }),
  component: CorrectionsPage,
});

const CORRECTIONS = [
  {
    id: "COR-012",
    date: "2027-01-01",
    subject: "Out-of-area stories in Weekly Evidence Briefs No. 13 and No. 14 and the newsroom",
    sourceUrl: "https://bayevidence.com/reports/weekly-evidence-brief-2026-w51",
    correction:
      "Weekly Evidence Brief No. 13 counted a Baytown Sun story about Baytown, Texas, as Bay Area news. It has been removed, and the brief now covers 21 records instead of 22. The automated version of Brief No. 14, published December 27, counted stories about Baytown and Livermore Falls, Maine. It has been replaced at the same address by a written report for December 19–25. Those stories, and two about a fire in Berkeley Township, New Jersey, were removed from the newsroom.",
    note:
      "The automated intake matched the words Bay Area, Livermore and Berkeley without checking the state. It now excludes those places. Percentages and tables in Brief No. 13 were recalculated.",
  },
  {
    id: "COR-011",
    date: "2026-11-01",
    subject: "Oakland Homelessness Services 2026-2028 RFQ deadline",
    sourceUrl:
      "https://www.oaklandca.gov/Community/The-Unhoused-Community/Request-for-Qualifications-RFQ-for-Homelessness-services-2026-2028",
    correction:
      "Bay Evidence retracts its October 31 statement that the RFQ had moved to a closed procurement stage. A current City of Oakland page capture now displays November 10, 2026 at 2:00 p.m. Pacific time, after the page, procurement record and Addendum 01 had displayed October 30.",
    note:
      "The November 10 date is PARTIALLY VERIFIED because an accessible cached page and the previously reviewed addendum still show October 30 and an updated addendum was not retrieved. Qualification remains distinct from a contract award, appropriation, expenditure, service output or outcome.",
  },
  {
    id: "COR-010",
    date: "2026-10-30",
    subject: "Ashby BART east-lot action verification status",
    sourceUrl:
      "https://berkeleyca.gov/sites/default/files/city-council-meetings/2026-10-27%20Annotated%20Agenda%20-%20Council.pdf",
    correction:
      "The October 27 Ashby BART east-lot archive item has been upgraded from DOCUMENTED_CLAIM to VERIFIED after Berkeley posted its official annotated agenda recording adoption of Resolutions 72,500-N.S. and 72,501-N.S. by all ayes.",
    note:
      "The verification upgrade confirms the development-team selection and fee reservation. It does not establish execution of an exclusive-negotiating agreement, financing, entitlements, construction, occupancy, or outcomes.",
  },
  {
    id: "COR-009",
    date: "2026-10-27",
    subject: "California 2026 Budget Act amendment identifier",
    sourceUrl:
      "https://www.gov.ca.gov/2026/09/18/governor-newsom-issues-legislative-update-9-18-26/",
    correction:
      "The September Bay Area pass-through ledger and the October 27 Fremont brief now identify AB 113 (Chapter 248, Statutes of 2026), not SB 113, as the enacted Budget Act of 2026 amendment.",
    note:
      "The measure identifier and source links were corrected. The reviewed appropriation amounts and item-level directions did not change. Existing stable record IDs containing “SB113” remain in place to preserve published relationships; those opaque IDs no longer assert the legal citation.",
  },
  {
    id: "COR-008",
    date: "2026-10-24",
    subject: "Oakland Homelessness Services 2026–2028 RFQ deadline",
    sourceUrl:
      "https://www.oaklandca.gov/Community/The-Unhoused-Community/Request-for-Qualifications-RFQ-for-Homelessness-services-2026-2028",
    correction:
      "The existing News Archive record has been updated from the original October 13, 2026 submission deadline to October 30, 2026 at 2:00 p.m. Pacific time.",
    note:
      "The current City RFQ page and Oakland procurement record agree on the extended deadline, and the City page links Addendum 01. This changes the procurement timetable only. Qualification does not constitute a contract award, appropriation, expenditure, service output, or outcome.",
  },
{
  "id": "COR-006",
  "date": "2026-10-19",
  "subject": "Alameda 2026 local Point-in-Time total",
  "sourceUrl": "https://weblink.alamedacountyca.gov/ACHHS/DocView.aspx?dbid=0&id=484&repo=ACH-DocumentLibrary",
  "correction": "The local data record has been corrected from 9,200 to 8,201 using the county's initial-results sheet.",
  "note": "The previously cited regional article contains inconsistent caption and body values. This correction applies to the shared local record and its charts. The county still labels the release initial; the standardized HUD series is separate."
},
  {
    id: "COR-007",
    date: "2026-10-14",
    subject: "Cal ICH, HDIS, and HHAP source links",
    sourceUrl: "https://www.hcd.ca.gov/funding/hhap",
    correction:
      "Public links to the Homeless Data Integration System, the Cal ICH action plan, and the HHAP program page used bcsh.ca.gov paths that now redirect to the Cal ICH homepage and drop the specific page. Those links were not the underlying records.",
    note:
      "The HDIS page is https://calich.ca.gov/hdis.html. The 2025–2027 action plan is https://calich.ca.gov/action_plan.html. HCD now publishes the HHAP program at the linked page; earlier rounds were administered by Cal ICH. Spending-ledger dollar figures were not recalculated. The California open-data demographics link now uses the current data.ca.gov address, which the old dataset path permanently redirects to.",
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
              <article key={item.id} id={item.id} className="scroll-mt-28 py-8">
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

