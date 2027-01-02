import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/week-in-evidence")({
  head: () => ({
    meta: [
      { title: "October 2026 Monthly Evidence Digest · Bay Evidence" },
      {
        name: "description",
        content:
          "Bay Evidence's final, source-linked October 2026 Monthly Evidence Digest for homelessness, housing insecurity, public spending and accountability.",
      },
    ],
  }),
  component: MonthlyEvidenceDigestPage,
});

const COUNTS = [
  ["Developments", "19"],
  ["Policies and initiatives", "5"],
  ["Funding records", "9"],
  ["Judicial records", "1"],
  ["Research records", "4"],
  ["Data records", "4"],
  ["Corrections and supersessions", "5"],
] as const;

const BAY_AREA_DEVELOPMENTS = [
  {
    status: "VERIFIED · BOARD RATIFICATION",
    geography: "Oakland",
    title: "OUSD ratified a $30,000 housing-navigation agreement for families facing homelessness",
    changed:
      "The school board approved an agreement with the Oakland Public Education Fund for housing navigation during the 2026-27 school year.",
    boundary:
      "Ratification establishes a contract and ceiling, not expenditure, households served, placements or housing retention.",
    source:
      "https://ousd.legistar.com/LegislationDetail.aspx?GUID=FC8B3D8A-9243-49B0-BA4B-DC205C35D4E6&ID=8219538&Options=&Search=",
  },
  {
    status: "PARTIALLY VERIFIED · TRANSFERS PENDING",
    geography: "San Francisco",
    title: "HomeRise announced an orderly wind-down of its supportive-housing portfolio",
    changed:
      "The nonprofit said it would transfer properties and services rather than continue as operator.",
    boundary:
      "The announcement does not establish completed transfers, successor contracts, resident outcomes or the final financial reconciliation.",
    source: "https://www.sfchronicle.com/bayarea/article/homerise-close-22453605.php",
  },
  {
    status: "VERIFIED · RESOLUTION ADOPTED",
    geography: "Oakland",
    title: "Council allocated up to $50 million for affordable housing",
    changed:
      "The adopted resolution directs a Measure U tranche and other available housing funds to the City's affordable-housing pipeline.",
    boundary:
      "Allocation authority is not a project award, bond sale, contract, expenditure, completed unit or occupancy result.",
    source:
      "https://oakland.legistar.com/LegislationDetail.aspx?ID=8252825&GUID=89342A82-D28C-4BE4-9134-931828969ADA",
  },
  {
    status: "VERIFIED · AUDIT ISSUED",
    geography: "Palo Alto",
    title:
      "A city audit identified affordability-retention and monitoring risks in the below-market-rate ownership program",
    changed:
      "The audit documented control weaknesses and management concurrence with corrective recommendations.",
    boundary:
      "An accepted recommendation is not completed remediation or proof of future compliance.",
    source:
      "https://cityofpaloalto.primegov.com/viewer/preview?id=0&type=8&uid=822f9fac-c159-4276-89fc-bbb36d98da4e",
  },
  {
    status: "VERIFIED · COMMITTEE ACTION",
    geography: "Oakland",
    title: "Finance Committee advanced remaining Measure U, KK and DD bond authority",
    changed:
      "The ordinance moved to the Council; staff described an initial issuance of up to $300 million in March 2027.",
    boundary:
      "Committee approval is not final enactment, issuance, receipt, project allocation or expenditure.",
    source:
      "https://oakland.legistar.com/LegislationDetail.aspx?ID=8280979&GUID=ABFEBED8-B775-418C-A50C-88B4B9FC0869",
  },
  {
    status: "VERIFIED · PROPOSALS PENDING BOARD ACTION",
    geography: "Alameda County and Oakland",
    title: "County staff advanced Measure W capital, operating-subsidy and vendor-pool proposals",
    changed:
      "The October docket included $7.575 million for two Oakland housing projects, a proposed second capital RFP of about $119 million, about $6 million in operating support and a proposed 50-vendor services pool.",
    boundary:
      "The October records establish staff recommendations and scheduled action, not final Board approval where minutes were unavailable, executed contracts or spending.",
    source: "https://alamedacounty.granicus.com/AgendaViewer.php?view_id=2&event_id=8153",
  },
  {
    status: "PARTIALLY VERIFIED · CURRENT DEADLINE CONFLICT",
    geography: "Oakland",
    title: "The homelessness-services RFQ now displays a November 10 deadline",
    changed:
      "A current City page capture displays November 10, 2026 at 2:00 p.m. PT after the page, procurement record and Addendum 01 had shown October 30.",
    boundary:
      "Bay Evidence retracts its October 31 closed-stage conclusion. The later date remains partially verified until an updated addendum is retrieved; qualification still is not an award.",
    source:
      "https://www.oaklandca.gov/Community/The-Unhoused-Community/Request-for-Qualifications-RFQ-for-Homelessness-services-2026-2028",
  },
  {
    status: "VERIFIED · APPROPRIATION AND CITY PLAN",
    geography: "Fremont",
    title: "Fremont described a $3 million path to year-round transitional shelter",
    changed:
      "Enacted state budget items supply one-time funds and the City announced a plan focused on the Washington Boulevard and Osgood Road underpass population.",
    boundary:
      "Appropriation and program planning do not establish receipt, expenditure, operating capacity, enrollment, housing exits or retention.",
    source: "https://www.fremont.gov/Home/Components/News/News/1944/1067",
  },
  {
    status: "VERIFIED · COUNTY REPORT PUBLISHED",
    geography: "Alameda County",
    title:
      "The final 2026 PIT report counted 8,201 people and placed 54 percent of the county total in Oakland",
    changed: "The county replaced its initial release with a fuller report and methodology record.",
    boundary:
      "PIT is a one-night cross-sectional estimate; year-to-year change is not a causal measure of program effectiveness or durable housing exits.",
    source: "https://health.alamedacountyca.gov/data-and-reports/point-in-time-count/",
  },
  {
    status: "VERIFIED · EXCLUSIVE NEGOTIATION AUTHORIZED",
    geography: "Berkeley",
    title: "Council selected the SAHA team for 174 planned affordable homes at Ashby BART",
    changed:
      "The annotated agenda records adoption of the team-selection and fee-reservation resolutions.",
    boundary:
      "The action authorizes negotiation; it is not an executed agreement, land transfer, financing, entitlement, construction start or completed housing.",
    source:
      "https://berkeleyca.gov/sites/default/files/city-council-meetings/2026-10-27%20Annotated%20Agenda%20-%20Council.pdf",
  },
  {
    status: "PARTIALLY VERIFIED · CONSTRUCTION START REPORTED",
    geography: "Oakland",
    title: "Residences at Liberation Park reportedly began construction",
    changed:
      "Public financing records support a 119-unit project with a 30-unit homeless and special-needs set-aside; journalism reported the groundbreaking.",
    boundary:
      "Construction start, financing totals, affordability mix and completion date remain partly dependent on attributed reporting and are not occupancy outcomes.",
    source: "https://www.treasurer.ca.gov/sites/default/files/ctcac/CA-25-822.pdf",
  },
  {
    status: "VERIFIED · FACILITY OPERATING",
    geography: "San Rafael and Marin County",
    title:
      "Ritter Center became the first Bond BHCIP Round 1 project designated as serving Californians",
    changed:
      "The facility opened services in July; the state announced the Proposition 1 milestone on October 30.",
    boundary:
      "Projected annual capacity is an institutional estimate, not measured utilization, clinical improvement, housing stability or cost effectiveness.",
    source:
      "https://www.dhcs.ca.gov/news/after-record-reductions-in-homelessness-governor-newsom-announces-opening-of-first-prop-1-funded-behavioral-health-facility/",
  },
] as const;

const CALIFORNIA_AND_FEDERAL = [
  {
    status: "VERIFIED · AWARD ANNOUNCED",
    geography: "California and San Francisco",
    title:
      "Homekey+ announced five awards totaling $115.2 million, including nearly $18.7 million for a San Francisco veterans project",
    boundary:
      "An award announcement is not a signed agreement, disbursement, completed rehabilitation, occupancy or housing retention.",
    source: "https://www.hcd.ca.gov/about-hcd/newsroom/hkplus-10-26",
  },
  {
    status: "PARTIALLY VERIFIED · PRELIMINARY ESTIMATE",
    geography: "California",
    title:
      "The state released a preliminary estimate of a 6.5 percent decline in unsheltered homelessness",
    boundary:
      "The jurisdiction table and HUD's standardized national release were not yet available; causal claims remain institutional claims.",
    source:
      "https://www.gov.ca.gov/2026/10/28/historic-turnaround-californias-unsheltered-homelessness-drops-for-second-consecutive-year-under-governor-newsom/",
  },
  {
    status: "VERIFIED · INTERIM APPELLATE ORDER",
    geography: "Ninth Circuit and Berkeley",
    title:
      "The Ninth Circuit partly stayed restrictions on Berkeley's Harrison encampment operation",
    boundary:
      "The order is interim and claim-specific: it did not finally resolve the merits and left ADA-relocation and property protections in place.",
    source: "https://cdn.ca9.uscourts.gov/datastore/opinions/2026/10/26/26-2820.pdf",
  },
] as const;

const POLICIES = [
  [
    "SHIFT Senior ADU pilot",
    "VERIFIED",
    "Administrator procurement closed; evaluation and any recommendation remain pending.",
    "https://www.achcd.org/shift/",
  ],
  [
    "Home Together 2030 draft",
    "DOCUMENTED CLAIM",
    "Comment period closed; final county plan was still anticipated later in 2026.",
    "https://health.alamedacountyca.gov/program/home-together/",
  ],
  [
    "Oakland Affordable Housing Trust Fund ordinance",
    "VERIFIED",
    "Council action updated the local trust-fund framework; implementation and allocations remain separate.",
    "https://oakland.legistar.com/LegislationDetail.aspx?ID=8252826&GUID=EF631B4B-0D6B-48DE-A4BA-BE9DDACCEAF2",
  ],
  [
    "AB 1924 homelessness-prevention strategy",
    "VERIFIED",
    "Enacted planning mandate; strategy due in 2028 and no direct appropriation.",
    "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1924",
  ],
  [
    "Proposition 1 housing bond",
    "VERIFIED",
    "$11.25 billion voter-authorization measure scheduled for November 3; no proceeds unless approved and issued.",
    "https://www.lao.ca.gov/ballot/2026/prop1-110326.pdf",
  ],
] as const;

const FUNDING = [
  [
    "OUSD housing navigation",
    "$30,000",
    "Contract ceiling",
    "Board-ratified agreement; expenditure and outcomes not established.",
  ],
  [
    "Oakland affordable housing",
    "Up to $50 million",
    "Allocation authority",
    "Adopted resolution; project awards and bond proceeds remain separate.",
  ],
  [
    "Oakland rehabilitation",
    "$2 million",
    "Additional allocation",
    "Program authority; no expenditure or completed rehabilitation established.",
  ],
  [
    "Alameda Measure W Oakland projects",
    "$7.575 million",
    "Proposed contracts",
    "Staff letters and agenda verified; final Board action not established in October record.",
  ],
  [
    "Fremont year-round shelter",
    "$3 million",
    "State appropriations",
    "Two enacted budget items; receipt and expenditure not reconciled.",
  ],
  [
    "San Francisco Homekey+ veterans project",
    "Nearly $18.7 million",
    "Award announced",
    "Agreement, disbursement and rehabilitation pending.",
  ],
  [
    "Liberation Park Measure U",
    "$28 million",
    "City award",
    "Award record verified; construction and occupancy are separate stages.",
  ],
  [
    "Liberation Park AHSC",
    "$44,661,404",
    "Acceptance and appropriation authority",
    "Authority is not a cash-expenditure record.",
  ],
  [
    "Ritter Center BHCIP",
    "$10,448,269.44",
    "Award reported; facility operating",
    "Disbursement and final cost reconciliation not established.",
  ],
] as const;

const RESEARCH = [
  [
    "Beyond a Room and a Key",
    "PARTIALLY VERIFIED",
    "Longitudinal program evaluation without an identified randomized or matched comparison. Reported pre/post changes and exits do not by themselves establish causal impact.",
    "https://www.swords-to-plowshares.org/pilot",
  ],
  [
    "Housing access for people with OUD",
    "DOCUMENTED CLAIM",
    "Cost-effectiveness preprint/modeling record. Peer review, assumptions and sensitivity results require full review before policy-effectiveness claims.",
    "https://doi.org/10.64898/2026.10.15.26365505",
  ],
  [
    "Expanding Interim Housing",
    "PARTIALLY VERIFIED",
    "Descriptive Bay Area inventory and trends. A denominator/framing dispute prevents treating its capacity ratio as a clean unsheltered-population comparison.",
    "https://ternercenter.berkeley.edu/wp-content/uploads/2026/08/ExpandingInterimHousing2026.pdf",
  ],
  [
    "Oakland encampment closures before and after Grants Pass",
    "PARTIALLY VERIFIED",
    "Administrative/event data show changes in reports and geography; they do not identify unique encampments or people, housing outcomes, or Grants Pass as the sole cause.",
    "https://pubmed.ncbi.nlm.nih.gov/42208012/",
  ],
] as const;

function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <div className="border-b-2 border-[var(--stone-ink)] pb-3">
      <div className="small-caps text-xs text-[var(--stone-olive-dark)]">{eyebrow}</div>
      <h2 id={id} className="mt-2 font-serif text-4xl">
        {title}
      </h2>
    </div>
  );
}

function DevelopmentList({
  items,
}: {
  items: readonly {
    status: string;
    geography: string;
    title: string;
    boundary: string;
    source: string;
    changed?: string;
  }[];
}) {
  return (
    <div className="divide-y divide-border border-b border-border">
      {items.map((item) => (
        <article key={item.title} className="grid gap-4 py-7 md:grid-cols-[11rem_1fr]">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <div>{item.status}</div>
            <div className="mt-2">{item.geography}</div>
          </div>
          <div>
            <h3 className="font-serif text-2xl">{item.title}</h3>
            {item.changed ? (
              <p className="mt-3 text-sm leading-relaxed text-foreground/90">{item.changed}</p>
            ) : null}
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Evidence boundary:</strong> {item.boundary}
            </p>
            <a
              href={item.source}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-brick hover:underline"
            >
              Inspect the supporting record ↗
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

function MonthlyEvidenceDigestPage() {
  return (
    <>
      <PageHeader
        eyebrow="October 2026 · Final issue · Version 1.0"
        title="Monthly Evidence Digest"
        lede="October's record is defined by implementation-stage changes: local allocations and procurements moved forward, a Marin behavioral-health facility became operational, Alameda County published a fuller PIT report, and a federal appellate order changed the Harrison encampment case. Verified through October 31; published November 1, 2026."
      />
      <main className="mx-auto max-w-6xl space-y-16 px-6 py-10 md:py-14">
        <section
          aria-label="Newer monthly and weekly syntheses"
          className="border border-border border-l-4 border-l-brick bg-[var(--stone-paper-light)] p-5 print:hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-3xl">
              <div className="font-mono text-[10px] uppercase tracking-wider text-brick">
                Latest Live Editions · Updated December 31, 2026
              </div>
              <p className="mt-1.5 font-serif text-xl">
                Looking for the latest December 2026 Monthly Letter &amp; Three-County Weekly
                Syntheses?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Read the compiled December 2026 Monthly Evidence Digest Letter (12 briefs &amp;
                weekly syntheses) or inspect the newest Three-County Weekly Evidence Brief (Dec.
                25–31, 2026).
              </p>
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider">
              <Link
                to="/digests/$period"
                params={{ period: "2026-12" }}
                className="border border-primary bg-primary px-3.5 py-2 font-semibold text-primary-foreground hover:opacity-90"
              >
                December 2026 Letter →
              </Link>
              <Link
                to="/reports/$slug"
                params={{ slug: "weekly-evidence-brief-2026-w53" }}
                className="border border-border bg-background px-3.5 py-2 font-semibold hover:border-primary"
              >
                Latest Weekly Synthesis →
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="border border-border bg-background px-3.5 py-2 font-semibold hover:border-primary"
              >
                Print / Save PDF
              </button>
            </div>
          </div>
        </section>
        <section aria-labelledby="executive-summary">
          <SectionHeading
            eyebrow="Executive summary"
            title="What the October evidence establishes"
            id="executive-summary"
          />
          <div className="mt-6 max-w-4xl space-y-4 text-sm leading-relaxed text-foreground/85">
            <p>
              Bay Area governments advanced money, procurement and development decisions, but the
              strongest October evidence still stops well before durable outcomes. Oakland adopted
              affordable-housing allocation authority; Alameda County staff advanced capital and
              services proposals; Fremont linked enacted state appropriations to a year-round
              shelter plan; Berkeley authorized exclusive negotiation at Ashby BART; and San
              Rafael's Ritter Center reached an operating stage.
            </p>
            <p>
              The data record improved when Alameda County published its full 2026 PIT report.
              California's statewide estimate remains preliminary. The month's legal record is an
              interim Ninth Circuit order, not a final merits judgment. Four research records add
              useful descriptive, longitudinal and modeled evidence, but none supports a simple
              claim that a single policy caused a statewide or Bay Area change.
            </p>
            <p>
              A November 1 source check superseded Bay Evidence's October 31 statement that
              Oakland's homelessness-services RFQ had closed. The City's current page advertises
              November 10, while an accessible cached page and prior addendum still show October 30.
              The discrepancy is public in{" "}
              <Link
                to="/corrections"
                hash="COR-011"
                className="font-semibold text-brick hover:underline"
              >
                COR-011
              </Link>
              .
            </p>
          </div>
          <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {COUNTS.map(([label, value]) => (
              <div key={label} className="bg-background p-5">
                <div className="font-serif text-3xl">{value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Source note: Bay Evidence October 2026 structured ledger. Period: October 1-31, 2026.
            Units: records, not people or dollars. Last verified November 1, 2026.
          </p>
        </section>
        <section aria-labelledby="bay-area-developments">
          <SectionHeading
            eyebrow="Bay Area developments"
            title="Local decisions, implementation and data"
            id="bay-area-developments"
          />
          <DevelopmentList items={BAY_AREA_DEVELOPMENTS} />
        </section>
        <section aria-labelledby="california-federal">
          <SectionHeading
            eyebrow="California and federal"
            title="Statewide and judicial developments"
            id="california-federal"
          />
          <DevelopmentList items={CALIFORNIA_AND_FEDERAL} />
        </section>
        <section aria-labelledby="policies">
          <SectionHeading
            eyebrow="Laws and policies"
            title="Operative stage and what remains"
            id="policies"
          />
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-y border-border bg-muted/50">
                  <th className="p-3">Policy</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">October position</th>
                  <th className="p-3">Source</th>
                </tr>
              </thead>
              <tbody>
                {POLICIES.map(([name, status, position, source]) => (
                  <tr key={name} className="border-b border-border">
                    <td className="p-3 font-semibold">{name}</td>
                    <td className="p-3 font-mono text-[10px] uppercase">{status}</td>
                    <td className="p-3 text-muted-foreground">{position}</td>
                    <td className="p-3">
                      <a
                        href={source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brick hover:underline"
                      >
                        Primary record ↗
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section aria-labelledby="funding">
          <SectionHeading
            eyebrow="Funding and contracts"
            title="Keep every monetary stage separate"
            id="funding"
          />
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[800px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-y border-border bg-muted/50">
                  <th className="p-3">Record</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Stage</th>
                  <th className="p-3">Boundary</th>
                </tr>
              </thead>
              <tbody>
                {FUNDING.map(([name, amount, stage, boundary]) => (
                  <tr key={name} className="border-b border-border">
                    <td className="p-3 font-semibold">{name}</td>
                    <td className="p-3 tabular-nums">{amount}</td>
                    <td className="p-3">{stage}</td>
                    <td className="p-3 text-muted-foreground">{boundary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Source note: Bay Evidence Funding and Contracts Ledger; amounts preserve their recorded
            legal or administrative stage. No total is shown because contract ceilings, allocation
            authority, appropriations, awards and acceptance authority are not additive spending.
            Period: October 2026. Last verified November 1, 2026.
          </p>
        </section>
        <section aria-labelledby="research">
          <SectionHeading
            eyebrow="Research literature"
            title="Design, findings and limitations"
            id="research"
          />
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {RESEARCH.map(([title, status, note, source]) => (
              <article key={title} className="border-t border-border pt-5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-brick">
                  {status}
                </div>
                <h3 className="mt-2 font-serif text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{note}</p>
                <a
                  href={source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-brick hover:underline"
                >
                  Inspect the research record ↗
                </a>
              </article>
            ))}
          </div>
        </section>
        <section aria-labelledby="data-and-uncertainty">
          <SectionHeading
            eyebrow="Data and uncertainty"
            title="Revised metrics, contradictions and open questions"
            id="data-and-uncertainty"
          />
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-serif text-2xl">Data releases</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                <li>
                  <strong>Alameda County:</strong> 8,201 people in the 2026 PIT report, with Oakland
                  representing 54 percent of the county count. The county's initial and full reports
                  agree on the overall total.
                </li>
                <li>
                  <strong>Interim housing baseline:</strong> 3,744 beds in the 2024 HUD Housing
                  Inventory Count for CA-502. This is a bed inventory, not utilization or exit
                  performance.
                </li>
                <li>
                  <strong>California:</strong> the state's preliminary estimate reports a 6.5
                  percent decline in unsheltered homelessness. Jurisdiction-level inputs and HUD
                  confirmation remain pending.
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-2xl">Contradictions and open questions</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                <li>
                  Oakland's RFQ deadline currently conflicts across official page versions and the
                  older addendum.
                </li>
                <li>
                  Alameda County's October 27 proposals lacked posted minutes during the October
                  review window; proposed contracts are not treated as approved.
                </li>
                <li>
                  Liberation Park financing, unit mix and completion details vary across public and
                  reported records.
                </li>
                <li>
                  The statewide PIT estimate is preliminary and cannot establish why the estimate
                  changed.
                </li>
                <li>
                  Ritter Center's projected annual reach remains a forecast rather than measured
                  service or outcome data.
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section aria-labelledby="journalism">
          <SectionHeading
            eyebrow="Notable journalism"
            title="Reporting that advanced the evidence record"
            id="journalism"
          />
          <p className="mt-5 max-w-4xl text-sm leading-relaxed text-foreground/85">
            October reporting by Jessica Roy, Ethan Varian, Riley Cooke, Joyce Chu, Nico Savidge and
            Natalie Orenstein supplied leads or direct reporting on supportive housing, development,
            audits and implementation. Bay Evidence used that work as reporting or a lead, then
            separated it from controlling agendas, resolutions, audits, court orders, award records
            and datasets. The{" "}
            <Link to="/people" className="font-semibold text-brick hover:underline">
              Journalist Directory
            </Link>{" "}
            preserves public professional profiles and indexed articles.
          </p>
        </section>
        <section aria-labelledby="month-change-watch">
          <SectionHeading
            eyebrow="Continuity"
            title="What changed from September and what to watch"
            id="month-change-watch"
          />
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-serif text-2xl">What changed</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                September's dominant evidence involved enactment, appropriation and planning
                authority. October supplied more local implementation evidence: board and council
                allocations, procurement stages, a detailed county PIT release, a facility in
                operation and project-specific development actions. The evidence still rarely
                reaches expenditure, occupancy, retention or causal outcome.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl">What to watch next</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                <li>Oakland's updated RFQ addendum and eventual qualified-provider list.</li>
                <li>
                  Final Alameda County October 27 action records and executed Measure W agreements.
                </li>
                <li>Oakland's final bond ordinance and any 2027 issuance documents.</li>
                <li>HUD's standardized 2026 PIT release and California jurisdiction table.</li>
                <li>
                  Homekey+ agreements, Ritter Center utilization and Liberation Park construction
                  milestones.
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section aria-labelledby="methodology">
          <SectionHeading
            eyebrow="Methodology and bibliography"
            title="How this digest was verified"
            id="methodology"
          />
          <div className="mt-5 max-w-4xl space-y-4 text-sm leading-relaxed text-foreground/85">
            <p>
              Bay Evidence reviewed primary legal, fiscal, procurement, meeting, court, award and
              data records first. Institutional statements are treated as claims about the
              institution's action or position, not independent proof of effectiveness. Journalism
              and research are linked where they materially advanced the record.
            </p>
            <p>
              Every consequential record carries a stable ID, status, verification date, source URLs
              and relationships. Monetary records preserve authorization, appropriation, allocation,
              award, contract and expenditure as different stages. Research records preserve design
              and limitations. Corrections remain public rather than being silently overwritten.
            </p>
            <p>
              The complete source register is available through the linked primary records above,
              the{" "}
              <Link to="/library" className="font-semibold text-brick hover:underline">
                Evidence Library
              </Link>
              , the{" "}
              <Link to="/news" className="font-semibold text-brick hover:underline">
                News Archive
              </Link>{" "}
              and the downloadable digest. Exact count and funding tables are used instead of a
              chart because the underlying units and fiscal stages are not commensurable.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-semibold">
            <Link
              to="/digests/$period"
              params={{ period: "2026-12" }}
              className="text-brick hover:underline"
            >
              Read December 2026 Monthly Letter →
            </Link>
            <a
              href="/documents/Bay_Evidence_Monthly_Digest_October_2026.pdf"
              className="text-brick hover:underline"
            >
              Download October digest PDF →
            </a>
            <Link to="/newsletters" className="text-brick hover:underline">
              All newsletters & digest subscription →
            </Link>
            <Link to="/corrections" className="text-brick hover:underline">
              Corrections and advisories →
            </Link>
            <Link to="/standards" className="text-brick hover:underline">
              Editorial standards →
            </Link>
          </div>
        </section>
        <section aria-labelledby="archive">
          <SectionHeading eyebrow="Monthly archive" title="Durable digest editions" id="archive" />
          <div className="mt-6 divide-y divide-border border-y border-border">
            <article className="grid gap-3 py-6 md:grid-cols-[8rem_1fr_12rem]">
              <div className="font-mono text-xs">2026-12</div>
              <div>
                <h3 className="font-serif text-2xl">December 2026</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Automated Monthly Edition · 12 briefs &amp; three-county weekly syntheses ·
                  Updated December 31, 2026
                </p>
              </div>
              <Link
                to="/digests/$period"
                params={{ period: "2026-12" }}
                className="font-semibold text-brick hover:underline"
              >
                Open Web &amp; Print Edition →
              </Link>
            </article>
            <article className="grid gap-3 py-6 md:grid-cols-[8rem_1fr_12rem]">
              <div className="font-mono text-xs">2026-10</div>
              <div>
                <h3 className="font-serif text-2xl">October 2026</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Final issue · Version 1.0 · Published November 1, 2026
                </p>
              </div>
              <a
                href="/documents/Bay_Evidence_Monthly_Digest_October_2026.pdf"
                className="font-semibold text-brick hover:underline"
              >
                Download PDF →
              </a>
            </article>
            <article className="grid gap-3 py-6 md:grid-cols-[8rem_1fr_12rem]">
              <div className="font-mono text-xs">2026-09</div>
              <div>
                <h3 className="font-serif text-2xl">September 2026</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Final issue · Version 1.0 · Published October 5, 2026
                </p>
              </div>
              <a
                href="/documents/Bay_Evidence_Monthly_Digest_September_2026.pdf"
                className="font-semibold text-brick hover:underline"
              >
                Download PDF →
              </a>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
