import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/week-in-evidence")({
  head: () => ({
    meta: [
      { title: "Monthly Evidence Digest · Bay Evidence" },
      {
        name: "description",
        content:
          "Bay Evidence's final, source-linked September 2026 Monthly Evidence Digest.",
      },
    ],
    links: [{ rel: "canonical", href: "/week-in-evidence" }],
  }),
  component: MonthlyEvidenceDigestPage,
});

const DEVELOPMENTS = [
  {
    status: "VERIFIED · ENACTED · STRATEGY DUE JULY 2028",
    date: "September 29 · verified September 30",
    geography: "California · Bay Area",
    title: "AB 1924 creates a dated statewide homelessness-prevention planning mandate",
    changed:
      "The California Interagency Council on Homelessness must add a statewide prevention strategy to its public action plan by July 1, 2028, including agency action plans, resource inventories, goals, metrics, model practices and—where feasible—a baseline estimate of first-time homelessness.",
    boundary:
      "The statute makes no appropriation and confines agency participation to existing authority, activities, data and resources. A required strategy is not delivered financial assistance, legal services, case management or a demonstrated reduction in homelessness entries.",
    source: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1924",
  },
  {
    status: "VERIFIED · ENACTED · FUNDING ELIGIBILITY",
    date: "September 29 · verified September 30",
    geography: "California · Bay Area",
    title: "AB 1556 defines conditions for state-funded recovery housing",
    changed:
      "Qualifying recovery housing may receive state homelessness funding if it remains Housing First-compliant and meets choice, medication-access, overdose-response, relapse-support, placement and return-to-use requirements.",
    boundary:
      "The statute makes no appropriation or award, creates no beds, does not authorize clinical treatment and does not establish implementation or effectiveness.",
    source: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1556",
  },
  {
    status: "VERIFIED · ENACTED · LIMITED TAX PILOT",
    date: "September 29 · verified September 30",
    geography: "Alameda County · San Francisco · California",
    title: "AB 1294 creates a moderate-income rental property-tax pilot",
    changed:
      "Qualifying nonprofit rental projects newly constructed or converted from commercial use in 2027–2029 in Alameda County, Sacramento County or San Francisco may claim a partial welfare exemption for 15 consecutive lien dates, subject to rent, income, use-of-savings and 55-year restriction conditions.",
    boundary:
      "The tax levy takes effect immediately but does not approve a project, appropriate construction funds, reimburse local revenue losses, create units or demonstrate that the incentive changes development feasibility.",
    source: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1294",
  },
  {
    status: "VERIFIED · ENACTED URGENCY STATUTE",
    date: "September 29 · verified September 30",
    geography: "Concord · Contra Costa County",
    title: "SB 328 changes the Concord base-reuse legal pathway",
    changed:
      "The law creates a surplus-land exemption for the Concord Naval Weapons Station subject to a disposition agreement reserving at least 25% of permitted residential units for lower-income households, narrows later CEQA review for area-plan-consistent projects and requires annual development reporting.",
    boundary:
      "The statute is not a disposition agreement or project approval, does not guarantee the publicly described 10,000-home plan, makes no appropriation and does not establish financing, construction or completed affordable units.",
    source: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB328",
  },
  {
    status: "VERIFIED REPORT · SITE ACTION PENDING",
    date: "September 29",
    geography: "San Francisco",
    title: "City analyst screens 147 public properties for further review",
    changed:
      "The Budget and Legislative Analyst reviewed property held by 28 City agencies, SFUSD and City College and identified 147 properties across 15 departments that met preliminary criteria. The report also found that no new sites entered the City's surplus-property process from FY 2017–18 through FY 2025–26.",
    boundary:
      "The screening does not make any property surplus or available, legally permit housing, establish General Plan consistency, complete feasibility review, provide funding, approve a project, commit units or schedule construction.",
    source: "https://www.sf.gov/documents/63941/BLA.Underutilized_Property.092926.pdf",
  },
  {
    status: "VERIFIED PROPOSAL · APPROVAL PENDING",
    date: "September 29",
    geography: "San Francisco",
    title: "Conard House supportive-housing hotel amendment introduced",
    changed:
      "Board File 261043 proposes adding $9,997,868 to the HSH agreement for support services, property management and master-lease stewardship at the Allen, Aranda and McAllister Hotels, setting a new not-to-exceed total of $32,803,756 and extending the total term through June 30, 2029.",
    boundary:
      "The introduced resolution is not committee or board approval, an executed amendment, an obligation or expenditure record, or evidence of occupancy, service delivery, housing stability or retention.",
    source: "https://sfgov.legistar.com/LegislationDetail.aspx?GUID=21C38B47-46C4-4C5C-B683-006B06671973&ID=8219356&Options=&Search=",
  },
  {
    status: "VERIFIED PROPOSAL · COUNCIL ACTION PENDING",
    date: "September 23 · verified September 29",
    geography: "Alameda · Alameda County",
    title: "Alameda staff proposes a $275,000 winter warming shelter agreement",
    changed:
      "File 2026-6283 recommends an October 6 council authorization for operations from December 1 through April 30, with up to 25 nightly places, hotel or motel vouchers, meals, showers and a dedicated case manager.",
    boundary:
      "Staff recommendation and identified budget funding are not council authorization, an executed agreement, expenditure, permanent capacity, people served, housing placements or retention.",
    source: "https://alameda.legistar.com/LegislationDetail.aspx?FullText=1&GUID=0EBA370D-9B37-4F7A-B552-8AC718DFB997&ID=8238215&Options=&Search=",
  },
  {
    "status": "VERIFIED · CHAPTERED",
    "date": "September 27 · chapter status verified September 29",
    "geography": "California · Bay Area",
    "title": "California chaptered five housing-security measures",
    "changed": "California Legislative Information now identifies AB 1573 as Chapter 524, AB 2118 as Chapter 579, AB 2162 as Chapter 582, AB 2348 as Chapter 600 and SB 1160 as Chapter 681. Each page records approval and filing on September 27, superseding the September 28 enrolled-status note.",
    "boundary": "Chaptering confirms enactment, not implementation or outcomes. AB 2162 and SB 1160 remain funding-dependent; AB 2348 does not make every community support mandatory; none of the measures establishes housing production, service use, eviction reduction or housing outcomes.",
    "source": "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1573"
  },
  {
    "status": "VERIFIED OFFICIAL FISCAL ANALYSIS",
    "date": "September 18 · added September 28",
    "geography": "California · Bay Area",
    "title": "The 2026–27 budget provides $890 million for HHAP round 7",
    "changed": "The Legislative Analyst reports that the budget added $390 million to $500 million previously approved for HHAP round 7. It also provides $200 million one-time General Fund for the Multifamily Housing Program and authorizes $500 million in additional state low-income housing tax credits.",
    "boundary": "These figures represent statewide appropriation and tax-credit authority. They are not Bay Area allocations, executed grants or loans, tax-credit reservations, cash receipt, obligations, expenditures, completed units, people housed or measured outcomes.",
    "source": "https://lao.ca.gov/publications/report/5199"
  },
  {
    status: "VERIFIED",
    date: "September 23 · primary text verified September 27",
    geography: "San Francisco Bay Area",
    title: "SB 113 directs $27.34 million to 13 Bay Area housing and homelessness allocations",
    changed:
      "A local announcement led to review of the enacted budget text. Amended item 2240-107-0001 directs HCD to allocate and pass through at least $27.34 million across identified Bay Area housing, shelter, services, preservation, tenant-protection, and homeownership allocations, including $750,000 for Oakland's Holland facility.",
    boundary:
      "Appropriation and pass-through direction are verified. Recipient receipt, grant agreements, contracts, encumbrance, expenditure, completed capacity, services, housing placements, displacement prevention, retention, and outcomes are not.",
    source: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB113",
  },
  {
    status: "VERIFIED",
    date: "September 26",
    geography: "California · Bay Area veterans",
    title: "AB 1775 created veterans’ housing-support grant authority",
    changed:
      "Chapter 467 added Military and Veterans Code section 886, directing the California Department of Veterans Affairs to establish a grant program for providers offering veterans housing supports at no cost and to develop criteria, procedures, and accountability measures.",
    boundary:
      "The law is a non-appropriation measure and makes funding subject to legislative appropriation. It establishes no funding amount, provider award, service delivery, housing placement, housing unit, expenditure, or outcome.",
    source: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1775",
  },
  {
    status: "VERIFIED",
    date: "September 18",
    geography: "United States · Bay Area Continuums of Care",
    title: "HUD reopened the FY 2026 CoC competition with a September 30 deadline",
    changed:
      "Version 5 of the federal grant listing, updated September 18, reopened the Continuum of Care and Youth Homelessness Demonstration Program competition and requires electronic applications by 8 p.m. Eastern on September 30.",
    boundary:
      "The listing identifies $4.04 billion in program funding and 7,000 expected awards. Those are competition parameters—not awards, obligations, expenditures, a final merits ruling, or evidence of housing outcomes. The First Circuit appeal remains pending.",
    source: "https://simpler.grants.gov/opportunity/18c6dc79-e5dd-42e9-aca5-b35c5d26eded",
  },
  {
    status: "VERIFIED",
    date: "September 21",
    geography: "California · Bay Area",
    title: "California declared a statewide emergency for El Niño preparedness",
    changed:
      "The signed proclamation authorizes coordinated statewide preparation, streamlined emergency procurement, expedited permitting, staged flood resources, National Guard readiness including shelter support, and accessible multilingual communications.",
    boundary:
      "It identifies people experiencing homelessness as facing disproportionate risk, but does not itself open shelters, require local outreach, specify shelter capacity, appropriate homelessness-specific funds, or establish future storm impacts.",
    source:
      "https://www.gov.ca.gov/wp-content/uploads/2026/09/SIGNED_Super-El-Nino-SOE-9-21-26.pdf",
  },
  {
    status: "VERIFIED",
    date: "September 20",
    geography: "Sacramento County · California",
    title: "SB 802 created a binding deadline for a regional homelessness authority",
    changed:
      "Chapter 417 requires Sacramento County and five cities to establish a housing-and-homelessness joint powers authority by January 1, 2028, with specified regional coordination, public-meeting, performance-goal, data-system, and Continuum of Care functions.",
    boundary:
      "The law does not apply to the Bay Area, appropriate money, create shelter or housing capacity, award contracts, or establish outcomes. Local governments retain final control over their own funds, programs, and land-use decisions.",
    source: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB802",
  },
  {
    status: "VERIFIED",
    date: "September 16",
    geography: "United States · Santa Clara County and Bay Area CoCs",
    title: "First Circuit changed the operative posture of HUD's FY 2026 CoC set-aside",
    changed:
      "A stay pending appeal lets HUD implement a $1.3 billion set-aside for transitional-housing and supportive-services-only projects while the appeal proceeds.",
    boundary:
      "The order is interim. It is not a final merits decision, a grant award, an expenditure, or evidence that the funded models improve housing outcomes.",
    source:
      "https://fingfx.thomsonreuters.com/gfx/legaldocs/myvmromropr/09162026hud.pdf",
  },
  {
    status: "VERIFIED",
    date: "September 15",
    geography: "Oakland · Alameda County",
    title: "Oakland accepted and appropriated $1 million for a work-and-housing pilot",
    changed:
      "Resolution 91319 C.M.S. funds setup of an approximately 20-person pilot pairing paid part-time work with interim housing and services, and authorizes acceptance of up to $2 million in later outside funding.",
    boundary:
      "The additional authority is not an award. The estimated $2.50 million budget is not fully financed, and final design, provider selection, enrollment, expenditure, employment, and permanent-housing outcomes remain pending.",
    source:
      "https://oakland.legistar.com/LegislationDetail.aspx?GUID=060F8EFA-D0D5-448E-AD65-9243D1072678&ID=8197219&Options=&Search=",
  },
  {
    status: "PARTIALLY VERIFIED",
    date: "September 15",
    geography: "Berkeley · Alameda County",
    title: "Berkeley began the Eighth-and-Harrison closure",
    changed:
      "Reporting documented work on the first block after notice and under disability accommodations. A city health memo separately shifted its response from geographic zones to conditions-based sanitation, vector-control, and outreach work.",
    boundary:
      "Available records do not establish permanent-housing placements. The city memo locates two severe human leptospirosis cases about one mile away and reports no human cases at Harrison.",
    source:
      "https://www.sfchronicle.com/bayarea/article/berkeley-encampment-closure-22433480.php",
  },
  {
    status: "VERIFIED",
    date: "September 14",
    geography: "California",
    title: "AB 2161 added safeguards to Medi-Cal work-rule implementation",
    changed:
      "The chaptered statute requires data confirmation before adverse action, multi-format notice, continued coverage during a 30-day verification period, review of other eligibility bases, and specified good cause.",
    boundary:
      "It does not repeal the federal requirement, appropriate implementation money, or establish who will retain or lose coverage when implementation begins no sooner than January 1, 2027.",
    source:
      "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB2161",
  },
  {
    status: "VERIFIED",
    date: "September 14",
    geography: "California",
    title: "AB 2766 expanded campus-housing protections",
    changed:
      "The chaptered statute expands priority, application, payment-timing, and break-housing protections for eligible students where campus housing exists.",
    boundary:
      "It creates no beds or appropriation, does not forgive the ultimate charge, and applies specified UC provisions only if the Regents act.",
    source:
      "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB2766",
  },
  {
    status: "DOCUMENTED CLAIM",
    date: "September 10",
    geography: "San Francisco",
    title: "Tenant package announced; legislation and spending remain pending",
    changed:
      "The mayor announced six proposed ordinances and more than $30 million across eviction counsel, voucher support, tenant education, Ellis Act payments, nonpayment rules, banked increases, and notices.",
    boundary:
      "The announcement does not establish enacted ordinances, appropriations, expenditure, households served, or housing retention.",
    source:
      "https://www.sf.gov/news-mayor-lurie-unveils-sweeping-package-with-immediate-actions-to-address-san-franciscos-rent-emergency",
  },
  {
    status: "VERIFIED",
    date: "September 10",
    geography: "Oakland · Alameda County",
    title: "Oakland opened a qualification process for homelessness-service providers",
    changed:
      "A city RFQ now covers nine service categories for a 2026–28 qualified-provider pool.",
    boundary:
      "Qualification establishes eligibility for later opportunities; it is not a contract award, expenditure, placement, or outcome.",
    source:
      "https://www.oaklandca.gov/Community/The-Unhoused-Community/Request-for-Qualifications-RFQ-for-Homelessness-services-2026-2028",
  },
  {
    status: "DOCUMENTED CLAIM",
    date: "September 9",
    geography: "Point Reyes Station · Marin County",
    title: "A tax-credit award advanced 54 planned affordable homes",
    changed:
      "Marin County reported that low-income housing tax credits are expected to generate approximately $27 million in equity for Tamalko Homes.",
    boundary:
      "The county announcement is not financial closing, construction, occupancy, or evidence of completed housing outcomes.",
    source:
      "https://www.marincounty.gov/news-releases/27-million-tax-credits-clears-path-affordable-housing-former-coast-guard-site",
  },
  {
    status: "VERIFIED",
    date: "September 11",
    geography: "United States · Bay Area CoCs",
    title: "HUD opened comment on proposed CoC funding incentives",
    changed:
      "After federal court orders halted similar FY 2026 set-asides, HUD published a notice proposing incentives or bonuses in future Continuum of Care funding competitions.",
    boundary:
      "The notice does not create a new CoC component, eligible activity, current grant condition, or award. Comments are due October 13.",
    source: "https://www.govinfo.gov/content/pkg/FR-2026-09-11/html/2026-18555.htm",
  },
] as const;

const LITERATURE_WATCH = [
  {
    status: "VERIFIED MIXED-METHODS FINDINGS",
    title: "Towards culturally safe holistic healthcare for Indigenous peoples experiencing homelessness in Montréal",
    note:
      "A September 23 single-hospital study combined a survey of 151 healthcare workers with interviews of 19 managers and clinicians. Staff reported limited practical knowledge, partial understanding of colonial trauma, stereotypes and racism, while community collaboration emerged as a proposed strategy. A 29% survey response, nonprobability sampling, social-desirability and service-selection bias, one site, and no patient outcome measures preclude causal or effectiveness claims. The study supplies international comparative evidence, not a Bay Area estimate.",
    source: "https://doi.org/10.1186/s12913-026-15574-z",
  },
  {
    status: "VERIFIED QUALITATIVE FINDINGS",
    title: "Harm Reduction Vending Machines in Supportive Housing for Veterans",
    note:
      "A September 21 study interviewed 44 formerly homeless veteran residents and 16 staff across six San Francisco Bay Area supportive-housing buildings. Participants described perceived access, health, safety, and community benefits alongside privacy, stigma, enabling, and placement concerns. Purposive sampling, self-report, one VA system, and no measured clinical or housing outcome preclude causal or effectiveness claims.",
    source: "https://doi.org/10.1001/jamanetworkopen.2026.35246",
  },
  {
    status: "VERIFIED ASSOCIATION",
    title: "Examining the Relation Between Intimate Partner Violence and Housing Instability by Gender",
    note:
      "A September 21 cross-sectional analysis of 163,284 adult electronic health records found that each measured form of intimate-partner violence was associated with recorded homelessness. The design cannot establish temporal order or causation, the single-system sample limits generalization, model sensitivity was poor for some outcomes, and no Bay Area estimate was reported.",
    source: "https://doi.org/10.1007/s10896-026-01162-6",
  },
  {
    status: "VERIFIED",
    title: "Who Super-Commutes in the Largest Western U.S. Metros?",
    note:
      "A September 15 latent-class analysis of 2019 American Community Survey microdata identifies four distinct types of workers with one-way commutes of at least 90 minutes in the Bay Area and Greater Los Angeles. The study is descriptive, predates the pandemic, and does not establish that housing costs caused a commute pattern.",
    source: "https://doi.org/10.32866/001c.168778",
  },
  {
    status: "PARTIALLY VERIFIED",
    title: "The Effect of Source of Income Policies on Recipients of Non-Voucher Categories of Protected Income",
    note:
      "An accepted article using 2006–2021 ACS PUMA-year event studies reports estimates close to zero for mobility, rent, household size, and crowding among likely affected nonvoucher recipients. The publisher's final methods and tables remain to be reviewed before treating the result as conclusive.",
    source: "https://doi.org/10.1007/s11293-026-09859-1",
  },
  {
    status: "PARTIALLY VERIFIED",
    title: "Homelessness and alcohol-related inpatient diagnoses across intersecting social positions in the United States, 2016–2023",
    note:
      "A national administrative-discharge analysis reports a substantially higher predicted prevalence of alcohol-related diagnoses among records coded for homelessness. Discharges are not people; homelessness is undercaptured by diagnosis codes; the design is associational; the 18-state sample and full methods require review.",
    source: "https://doi.org/10.1136/jech-2026-226672",
  },
  {
    status: "SOURCE NEEDED",
    title: "Homeless Court Programs in the United States",
    note:
      "The bibliographic record is relevant to court-system responses to homelessness, but accessible metadata did not establish the program sample, methods, outcomes, or Bay Area applicability. No public findings are stated here.",
    source: "https://doi.org/10.5206/ijoh.2026.2.25543",
  },
] as const;

function MonthlyEvidenceDigestPage() {
  const current = PUBLIC_CORPUS_RECORDS
    .filter((record) => record.year === 2026)
    .sort((a, b) => b.legacyId - a.legacyId);

  return (
    <>
      <PageHeader
        eyebrow="September 2026 · Final issue · Version 1.0"
        title="Monthly Evidence Digest"
        lede="The final September 2026 evidence digest. Each entry states what changed, what the source establishes, and what remains unproven. Verified through September 30 and published October 5, 2026."
      />
      <main className="mx-auto max-w-6xl space-y-14 px-6 py-10 md:py-14">
        <section aria-labelledby="development-register">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">What changed</div>
            <h2 id="development-register" className="mt-2 font-serif text-4xl">Verified and attributed developments</h2>
          </div>
          <div className="divide-y divide-border border-b border-border">
            {DEVELOPMENTS.map((item) => (
              <article key={item.source} className="grid gap-4 py-7 md:grid-cols-[9rem_1fr]">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  <div>{item.status}</div>
                  <div className="mt-2">{item.date}</div>
                  <div className="mt-2">{item.geography}</div>
                </div>
                <div>
                  <h3 className="font-serif text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90">{item.changed}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">Evidence boundary:</strong> {item.boundary}
                  </p>
                  <a
                    href={item.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm font-semibold text-brick hover:underline"
                  >
                    Inspect the primary record ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="literature-watch">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Literature watch</div>
            <h2 id="literature-watch" className="mt-2 font-serif text-4xl">Research, methods and evidence limits</h2>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {LITERATURE_WATCH.map((item) => (
              <article key={item.source} className="border-t border-border pt-5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-brick">{item.status}</div>
                <h3 className="mt-2 font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.note}</p>
                <a
                  href={item.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-brick hover:underline"
                >
                  Publisher record ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="method">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Method and publication status</div>
            <h2 id="method" className="mt-2 font-serif text-4xl">Publication status and method</h2>
          </div>
          <div className="mt-5 max-w-4xl space-y-4 text-sm leading-relaxed text-foreground/85">
            <p>
              This final September issue preserves chronology, monetary stages, legal status, source links, bibliography, corrections and evidence limits. No chart is included because the verified records mix dollars, legal authorities, proposed capacity, research samples and different geographies that cannot be defensibly combined.
            </p>
            <p>
              The downloadable version carries publication date and version metadata and uses the approved Bay Evidence mark as a subtle watermark. Later corrections and supersessions remain attached to the public record.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2 font-semibold">\n              <a href="/documents/Bay_Evidence_Monthly_Digest_September_2026.pdf" className="text-brick hover:underline">Download September digest (PDF) →</a>
              <Link to="/news" className="text-brick hover:underline">Browse the news archive →</Link>
              <Link to="/library" className="text-brick hover:underline">Inspect the evidence library →</Link>
              <Link to="/corrections" className="text-brick hover:underline">Review corrections and advisories →</Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="source-register">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Source register</div>
            <h2 id="source-register" className="mt-2 font-serif text-4xl">Recent 2026 evidence already indexed</h2>
          </div>
          <div className="divide-y divide-border border-b border-border">
            {current.map((record) => (
              <article key={record.legacyId} className="grid gap-4 py-6 md:grid-cols-[1fr_15rem_10rem]">
                <div>
                  <a
                    href={record.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-xl leading-snug hover:text-brick hover:underline"
                  >
                    {record.title} ↗
                  </a>
                  <div className="mt-2 text-xs text-muted-foreground">{record.jurisdiction}</div>
                </div>
                <div className="text-sm text-muted-foreground">{record.publisher}</div>
                <div className="font-mono text-xs text-muted-foreground">2026</div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
