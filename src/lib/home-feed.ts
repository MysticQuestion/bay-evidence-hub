export type HomeFeedKind = "Research report" | "News" | "Legal development" | "Data";

export interface HomeFeedItem {
  id: string;
  kind: HomeFeedKind;
  publishedAt: string;
  title: string;
  publisher: string;
  geography: string;
  summary: string;
  url: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCredit?: string;
  fallbackImage: "region" | "housing" | "records" | "civic" | "city" | "construction";
}

/**
 * Curated, editor-reviewed front-page feed.
 * Automated discovery is not publication: duplicates, wrong-geography matches,
 * and records without a verified destination URL are excluded.
 */
export const HOME_RESEARCH_AND_REPORTING: HomeFeedItem[] = [
  {
    id: "home-2026-11-20-sf-planned-shelter-closures",
    kind: "News",
    publishedAt: "2026-11-20",
    title: "San Francisco plans shelter closures with unresolved replacement capacity",
    publisher: "San Francisco HSH · San Francisco Standard",
    geography: "San Francisco",
    summary:
      "Official records identify a March 2027 contract end at 711 Post and an anticipated mid-2027 Embarcadero SAFE winddown. The sites held 480 combined beds in the June inventory; that is not a verified current total or final net system loss, and replacement capacity remains unresolved.",
    url: "https://sfstandard.com/2026/11/20/shelter-lurie-sf-homelessness-plan-pivots-recovery/",
    fallbackImage: "housing",
  },
  {
    id: "home-2026-11-18-sf-committee-housing-measures",
    kind: "Legal development",
    publishedAt: "2026-11-18",
    title: "San Francisco committee recommends four housing measures",
    publisher: "San Francisco Budget and Finance Committee",
    geography: "San Francisco",
    summary:
      "The committee recommended passage of Homekey+ authority for 835 Turk Street, two service-agreement amendments, and a proposed 23-unit affordable-housing loan. Full Board approval, execution, receipt, expenditure and outcomes remain pending.",
    url: "https://sfgov.legistar.com/MeetingDetail.aspx?GUID=B22A9638-934E-464B-B58C-B52E935CE4DE&ID=1462300&Options=info%7C&Search=",
    fallbackImage: "records",
  },
  {
    id: "home-2026-11-20-alameda-housing-contract-actions",
    kind: "Legal development",
    publishedAt: "2026-11-20",
    title: "Alameda County approves five housing contracts totaling $12,027,671",
    publisher: "Alameda County Board of Supervisors",
    geography: "Alameda County · Oakland",
    summary:
      "Posted minutes confirm two Measure W capital contracts and three housing-and-supportive-services agreements. A separate 50-vendor homelessness-services proposal was withdrawn. Approval does not establish contract execution, payment, completed housing or outcomes.",
    url: "https://alamedacounty.granicus.com/MinutesViewer.php?clip_id=10526&doc_id=db9c6c8c-e3a3-11f1-9c50-005056a84798&view_id=2",
    fallbackImage: "records",
  },
  {
    id: "home-2026-11-10-oakland-homelessness-emergency-renewal",
    kind: "Legal development",
    publishedAt: "2026-11-10",
    title: "Oakland records passage of homelessness-emergency renewal",
    publisher: "City of Oakland",
    geography: "Oakland · Alameda County",
    summary:
      "The official legislative file now lists the renewal as passed with final action on November 10. The record does not yet establish the resolution number, vote detail, effective date, duration, emergency actions, spending or outcomes.",
    url: "https://oakland.legistar.com/LegislationDetail.aspx?GUID=10A2DB29-9AC2-47BF-BDC2-A74B2C4156D6&ID=8300384",
    fallbackImage: "civic",
  },
  {
    id: "home-2026-11-13-homerise-service-transition",
    kind: "News",
    publishedAt: "2026-11-13",
    title: "San Francisco schedules supportive-service handoffs at four HomeRise properties",
    publisher: "San Francisco HSH · San Francisco Chronicle",
    geography: "San Francisco",
    summary:
      "HSH says three expiring service agreements at four properties will move to new providers on January 1 after an interim hiring and handoff period. Longer-term agreements remain subject to January commission review, and the separate property-operations transition is unresolved.",
    url: "https://media.api.sf.gov/documents/Agenda_Item_8_Directors_Report_KNM6xYX.pdf",
    fallbackImage: "housing",
  },
  {
    id: "home-2026-10-01-homerise-wind-down",
    kind: "News",
    publishedAt: "2026-10-01",
    title: "HomeRise plans wind-down across 17 San Francisco supportive-housing properties",
    publisher: "San Francisco Chronicle · HomeRise · City of San Francisco",
    geography: "San Francisco",
    summary:
      "The provider says dissolution will take one to two years while the city transitions properties and contracts building by building. The plan affects a portfolio serving roughly 1,500 residents; replacement operators, executed transfers and resident outcomes are not yet established.",
    url: "https://www.sfchronicle.com/bayarea/article/homerise-close-22453605.php",
    fallbackImage: "housing",
  },
  {
    id: "home-2026-10-01-vssr-rand-evaluation",
    kind: "Research report",
    publishedAt: "2026-10-01",
    title: "Evaluation reports high housing retention in California veteran-support pilot",
    publisher: "RAND · Swords to Plowshares",
    geography: "California · San Francisco Bay Area",
    summary:
      "The three-year evaluation followed 560 veterans at 13 permanent-supportive-housing sites and reported 20 negative exits. Pre/post changes in emergency visits and other measures are promising but, without a randomized or matched comparison group, do not by themselves establish that the pilot caused the changes.",
    url: "https://www.swords-to-plowshares.org/pilot",
    fallbackImage: "records",
  },
  {
    id: "home-2026-09-29-california-housing-package",
    kind: "Legal development",
    publishedAt: "2026-09-29",
    title: "California enacts four housing and homelessness measures with Bay Area consequences",
    publisher: "California Legislative Information",
    geography: "California · Bay Area",
    summary:
      "The package creates a Bay Area moderate-income rental tax-exemption pilot, recovery-housing funding rules, a July 2028 prevention-strategy mandate and a revised Concord base-reuse pathway. The laws do not themselves appropriate project funds, award grants, approve developments or establish housing outcomes.",
    url: "https://www.gov.ca.gov/2026/09/29/governor-newsom-signs-housing-legislation-cementing-californias-record-progress-to-reduce-unsheltered-homelessness-and-build-more-homes/",
    fallbackImage: "civic",
  },
  {
    id: "home-2026-09-29-sf-public-property-screening",
    kind: "Research report",
    publishedAt: "2026-09-29",
    title: "San Francisco report screens 147 public properties for further review",
    publisher: "San Francisco Budget and Legislative Analyst’s Office",
    geography: "San Francisco",
    summary:
      "The preliminary inventory is broader than the City's unsuccessful surplus-property process. It is not a list of available or approved housing sites, and it supplies no parcel entitlements, project funding, unit commitments or construction schedule.",
    url: "https://www.sf.gov/documents/63941/BLA.Underutilized_Property.092926.pdf",
    fallbackImage: "records",
  },
  {
    id: "home-2026-09-29-sf-conard-amendment",
    kind: "Legal development",
    publishedAt: "2026-09-29",
    title: "San Francisco proposes $32.8 million Conard House agreement amendment",
    publisher: "San Francisco Board of Supervisors",
    geography: "San Francisco",
    summary:
      "The introduced resolution would add $9.998 million and extend services and stewardship at three supportive-housing hotels through June 2029. It is a proposal—not an approval, executed amendment, expenditure or outcome.",
    url: "https://sfgov.legistar.com/LegislationDetail.aspx?GUID=21C38B47-46C4-4C5C-B683-006B06671973&ID=8219356&Options=&Search=",
    fallbackImage: "records",
  },
  {
    id: "home-2026-09-23-alameda-winter-shelter",
    kind: "Legal development",
    publishedAt: "2026-09-23",
    title: "Alameda proposes up to $275,000 for winter warming shelter",
    publisher: "City of Alameda",
    geography: "Alameda · Alameda County",
    summary:
      "Staff recommends a December-to-April agreement for up to 25 nightly places plus vouchers and case management. Council action is scheduled October 6; no authorization, executed contract, spending or housing outcome is yet established.",
    url: "https://alameda.legistar.com/LegislationDetail.aspx?FullText=1&GUID=0EBA370D-9B37-4F7A-B552-8AC718DFB997&ID=8238215&Options=&Search=",
    fallbackImage: "city",
  },
  {
    "id": "home-2026-09-27-housing-security-bills",
    "kind": "Legal development",
    "publishedAt": "2026-09-27",
    "title": "California publishes chapter numbers for five housing-security laws",
    "publisher": "California Legislative Information",
    "geography": "California · Bay Area",
    "summary": "AB 1573 is Chapter 524, AB 2118 Chapter 579, AB 2162 Chapter 582, AB 2348 Chapter 600 and SB 1160 Chapter 681. The metadata confirms enactment, not implementation, appropriations where required or outcomes.",
    "url": "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1573",
    "fallbackImage": "civic"
  },
  {
    "id": "home-2026-09-18-lao-housing-budget",
    "kind": "News",
    "publishedAt": "2026-09-18",
    "title": "California spending plan details $890 million HHAP round",
    "publisher": "California Legislative Analyst’s Office",
    "geography": "California · Bay Area",
    "summary": "The enacted budget includes $890 million for HHAP round 7, $200 million for the Multifamily Housing Program and $500 million in added state tax-credit authority. These are statewide fiscal stages—not local awards, expenditure, completed units or outcomes.",
    "url": "https://lao.ca.gov/publications/report/5199",
    "fallbackImage": "records"
  },
  {
    id: "home-2026-09-23-sb113-bay-housing-allocations",
    kind: "Legal development",
    publishedAt: "2026-09-23",
    title: "State budget directs $27.34 million to 13 Bay Area housing and homelessness allocations",
    publisher: "California Legislative Information",
    geography: "San Francisco Bay Area",
    summary:
      "SB 113 appropriates at least $27.34 million across identified Bay Area pass-through allocations. The law establishes funding authority, not recipient receipt, contracts, expenditure, delivered capacity, placements, or outcomes.",
    url: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB113",
    fallbackImage: "records",
  },
  {
    id: "home-2026-09-26-ab1775-veterans-housing",
    kind: "Legal development",
    publishedAt: "2026-09-26",
    title: "California creates veterans’ housing-support grant authority",
    publisher: "California Legislative Information",
    geography: "California · Bay Area veterans",
    summary:
      "Chaptered AB 1775 directs the state veterans department to establish a housing-support grant program, but the non-appropriation law provides no funding amount, provider award, delivered service, housing placement, or outcome.",
    url: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1775",
    fallbackImage: "civic",
  },
  {
    id: "home-2026-09-18-hud-coc-reopened",
    kind: "Legal development",
    publishedAt: "2026-09-18",
    title: "HUD reopens FY 2026 homelessness grants with a September 30 deadline",
    publisher: "U.S. Department of Housing and Urban Development",
    geography: "United States · Bay Area Continuums of Care",
    summary:
      "The updated federal listing reopened the $4.04 billion CoC and youth-homelessness competition and set an 8 p.m. Eastern September 30 application deadline. This is an application stage—not an award, obligation, expenditure, final court ruling, or housing outcome.",
    url: "https://simpler.grants.gov/opportunity/18c6dc79-e5dd-42e9-aca5-b35c5d26eded",
    fallbackImage: "records",
  },
  {
    id: "home-2026-09-21-hrvm-supportive-housing",
    kind: "Research report",
    publishedAt: "2026-09-21",
    title: "Veterans and staff describe harm-reduction vending machines in Bay Area supportive housing",
    publisher: "JAMA Network Open",
    geography: "San Francisco Bay Area",
    summary:
      "Qualitative interviews with 44 formerly homeless veteran residents and 16 staff across six permanent-supportive-housing buildings documented perceived benefits and concerns. Purposive sampling, self-report, one VA system, and no measured clinical or housing outcome preclude effectiveness or causal claims.",
    url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2854267",
    fallbackImage: "housing",
  },
  {
    id: "home-2026-09-21-california-el-nino-emergency",
    kind: "Legal development",
    publishedAt: "2026-09-21",
    title: "California declares statewide El Niño preparedness emergency",
    publisher: "State of California",
    geography: "California · Bay Area",
    summary:
      "The signed proclamation directs statewide severe-weather and flood preparation and identifies people experiencing homelessness as facing disproportionate risk. It does not itself open shelters, require local outreach, specify capacity, or appropriate homelessness-specific funds.",
    url: "https://www.gov.ca.gov/wp-content/uploads/2026/09/SIGNED_Super-El-Nino-SOE-9-21-26.pdf",
    fallbackImage: "civic",
  },
  {
    id: "home-2026-09-20-sb802-sacramento-jpa",
    kind: "Legal development",
    publishedAt: "2026-09-20",
    title: "California sets deadline for Sacramento-region homelessness authority",
    publisher: "California Legislative Information",
    geography: "Sacramento County · California",
    summary:
      "Chaptered SB 802 requires six local governments to establish a housing-and-homelessness joint powers authority by January 1, 2028. The law sets a governance deadline; it does not appropriate money, create housing capacity, transfer final local spending control, or establish outcomes.",
    url: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB802",
    fallbackImage: "civic",
  },
  {
    id: "home-2026-09-16-first-circuit-coc-stay",
    kind: "Legal development",
    publishedAt: "2026-09-16",
    title: "First Circuit permits HUD's FY 2026 CoC set-aside during appeal",
    publisher: "U.S. Court of Appeals for the First Circuit",
    geography: "United States · Santa Clara County and Bay Area CoCs",
    summary:
      "An interim stay lets HUD proceed for now with a $1.3 billion set-aside in the FY 2026 Continuum of Care notice. The order is not a final merits decision, a grant award, or evidence of program results.",
    url: "https://fingfx.thomsonreuters.com/gfx/legaldocs/myvmromropr/09162026hud.pdf",
    fallbackImage: "records",
  },
  {
    id: "home-2026-09-15-oakland-work-housing-pilot",
    kind: "News",
    publishedAt: "2026-09-15",
    title: "Oakland funds setup of a work-and-interim-housing pilot",
    publisher: "City of Oakland",
    geography: "Oakland · Alameda County",
    summary:
      "Resolution 91319 accepts and appropriates a $1 million no-match grant for an approximately 20-person pilot. The estimated $2.50 million budget is not fully financed, and final design, provider awards, enrollment, and housing outcomes remain pending.",
    url: "https://oakland.legistar.com/LegislationDetail.aspx?GUID=060F8EFA-D0D5-448E-AD65-9243D1072678&ID=8197219&Options=&Search=",
    fallbackImage: "civic",
  },
  {
    id: "home-2026-09-15-berkeley-harrison-closure",
    kind: "News",
    publishedAt: "2026-09-15",
    title: "Berkeley begins Eighth-and-Harrison encampment closure",
    publisher: "San Francisco Chronicle",
    geography: "Berkeley · Alameda County",
    summary:
      "Berkeley began clearing the first block under reported disability accommodations. Available records do not yet establish permanent-housing placements; a city health memo says the two severe human leptospirosis cases occurred about one mile away, not at Harrison.",
    url: "https://www.sfchronicle.com/bayarea/article/berkeley-encampment-closure-22433480.php",
    fallbackImage: "city",
  },
  {
    id: "home-2026-09-14-ab2161-medi-cal",
    kind: "Legal development",
    publishedAt: "2026-09-14",
    title: "California adds safeguards to 2027 Medi-Cal work-rule implementation",
    publisher: "California Legislative Information",
    geography: "California · Bay Area",
    summary:
      "Chaptered AB 2161 requires data confirmation before adverse action, multi-format notices, a 30-day verification period with continued coverage, and review of other eligibility pathways. It does not repeal the federal rule or establish its effects.",
    url: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB2161",
    fallbackImage: "records",
  },
  {
    id: "home-2026-09-14-ab2766-campus-housing",
    kind: "Legal development",
    publishedAt: "2026-09-14",
    title: "California expands campus-housing protections for homeless and foster youth",
    publisher: "California Legislative Information",
    geography: "California · Bay Area public colleges and universities",
    summary:
      "Chaptered AB 2766 expands priority, payment-timing, and break-housing protections where campus housing exists. It creates no new beds or appropriation, and UC provisions require Regents action.",
    url: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB2766",
    fallbackImage: "housing",
  },
  {
    id: "home-2026-09-11-hud-coc-incentive-notice",
    kind: "Legal development",
    publishedAt: "2026-09-11",
    title: "HUD opens comment on proposed CoC funding incentives",
    publisher: "U.S. Department of Housing and Urban Development",
    geography: "United States · Bay Area CoCs",
    summary:
      "HUD proposes future funding incentives for specified transitional-housing, service-participation, recovery-housing, and public-safety approaches after federal courts halted similar FY 2026 set-asides. Comments are due October 13; the notice itself changes neither current grant awards nor eligible CoC activities.",
    url: "https://www.govinfo.gov/content/pkg/FR-2026-09-11/html/2026-18555.htm",
    fallbackImage: "records",
  },
  {
    id: "home-2026-09-10-sf-rent-emergency-package",
    kind: "News",
    publishedAt: "2026-09-10",
    title: "San Francisco proposes tenant protections and voucher backfill",
    publisher: "City and County of San Francisco",
    geography: "San Francisco",
    summary:
      "The mayor announced six proposed ordinances and more than $30 million in tenant protections, including planned support for approximately 650 households facing expiring federal vouchers. The announcement is not enactment; legislative files, votes, appropriations, and implementation remain to be verified.",
    url: "https://www.sf.gov/news-mayor-lurie-unveils-sweeping-package-with-immediate-actions-to-address-san-franciscos-rent-emergency",
    fallbackImage: "city",
  },
  {
    id: "home-2026-09-09-west-marin-tamalko-tax-credits",
    kind: "News",
    publishedAt: "2026-09-09",
    title: "Tax-credit award advances 54 permanently affordable homes in West Marin",
    publisher: "County of Marin",
    geography: "Point Reyes Station · Marin County",
    summary:
      "The county says a low-income housing tax-credit award is expected to generate approximately $27 million in equity for Tamalko Homes. Construction is targeted for January 2027 and occupancy for 2028; the financing milestone is not a completed-home outcome.",
    url: "https://www.marincounty.gov/news-releases/27-million-tax-credits-clears-path-affordable-housing-former-coast-guard-site",
    fallbackImage: "construction",
  },
  {
    id: "home-2026-09-10-oakland-homelessness-rfq",
    kind: "News",
    publishedAt: "2026-09-10",
    title: "Oakland opens qualification process for 2026–28 homelessness-service providers",
    publisher: "City of Oakland",
    geography: "Oakland · Alameda County",
    summary:
      "A new city RFQ creates a qualified-provider pool across nine homelessness-service categories. Qualification only establishes eligibility for later contracting opportunities as funding becomes available; it does not award funds or demonstrate program results.",
    url: "https://www.oaklandca.gov/Community/The-Unhoused-Community/Request-for-Qualifications-RFQ-for-Homelessness-services-2026-2028",
    fallbackImage: "records",
  },
  {
    id: "home-2026-09-07-brisbane-housing-compliance",
    kind: "News",
    publishedAt: "2026-09-07",
    title: "Brisbane faces state penalties after Baylands housing-zoning delays",
    publisher: "San Francisco Chronicle",
    geography: "Brisbane · San Mateo County",
    summary:
      "Brisbane is out of compliance with state housing law after delays adopting zoning for as many as 2,200 homes at the Baylands. The next evidence point is the city’s October vote and any resulting enforcement or builder’s-remedy applications.",
    url: "https://www.sfchronicle.com/bayarea/article/brisbane-baylands-housing-22403565.php",
    fallbackImage: "construction",
  },
  {
    id: "home-2026-09-06-sf-contract-reset",
    kind: "News",
    publishedAt: "2026-09-06",
    title: "San Francisco ties homelessness contracts to results as providers brace for cuts",
    publisher: "Bay City News / Local News Matters",
    geography: "San Francisco",
    summary:
      "San Francisco is recompeting homelessness-service contracts and says future awards will emphasize measurable results. The announcement is a policy direction; solicitation records, awards, service continuity, and published outcomes will show what changes in practice.",
    url: "https://localnewsmatters.org/2026/09/06/san-francisco-ties-homelessness-contracts-to-results-as-service-providers-worry-about-cuts/",
    fallbackImage: "records",
  },
  {
    id: "home-2026-09-05-oakland-contract-case",
    kind: "Legal development",
    publishedAt: "2026-09-05",
    title: "New court filing adds detail to Oakland’s federal public-contracting case",
    publisher: "San Francisco Chronicle",
    geography: "Oakland · Alameda County",
    summary:
      "Newly released recordings cited in a federal filing concern alleged pressure tied to modular-housing contracts. These remain allegations, not findings; all defendants have pleaded not guilty.",
    url: "https://www.sfchronicle.com/eastbay/article/sheng-thao-phone-call-yacht-andy-duong-22418140.php",
    fallbackImage: "records",
  },
  {
    id: "home-2026-09-04-marin-pit",
    kind: "Data",
    publishedAt: "2026-09-04",
    title: "Marin’s homelessness estimate rises slightly as chronic homelessness doubles",
    publisher: "Bay City News / Local News Matters",
    geography: "Marin County",
    summary:
      "Marin’s 2026 Point-in-Time count reports a small overall increase and a doubling in chronic homelessness, while veteran, youth, and family homelessness declined. The count is a one-night estimate and should be read with its method and HMIS trend data.",
    url: "https://localnewsmatters.org/2026/09/04/marin-county-homelessness-2026/",
    fallbackImage: "region",
  },
  {
    id: "home-2026-09-02-tiny-houses",
    kind: "News",
    publishedAt: "2026-09-02",
    title: "Bay Area designers examine tiny houses as interim exits from the street",
    publisher: "Bay City News / Local News Matters",
    geography: "Bay Area",
    summary:
      "A regional look at privacy, safety, sanitation, and community design in tiny-house programs. The open question is whether interim placements lead to permanent housing and how consistently programs publish those outcomes.",
    url: "https://localnewsmatters.org/2026/09/02/a-door-that-locks-a-place-to-sleep-designing-tiny-houses-as-a-path-out-of-homelessness/",
    fallbackImage: "housing",
  },
  {
    id: "home-2026-08-13-ebaldc-property-management-transition",
    kind: "News",
    publishedAt: "2026-08-13",
    title: "Oakland affordable-housing nonprofit plans property-management transition affecting 81 workers",
    publisher: "San Francisco Chronicle",
    geography: "East Bay · Alameda + Contra Costa counties",
    summary:
      "Chronicle reporting based on a California layoff notice says East Bay Asian Local Development Corp. plans to transition property-management functions to WinnResidential, affecting 81 roles across 24 properties. Included as an operational-governance development; staffing continuity and resident impact require follow-up.",
    url: "https://www.sfchronicle.com/bayarea/article/layoffs-oakland-housing-nonprofit-22387695.php",
    fallbackImage: "housing",
  },
  {
    id: "home-2026-housing-crisis-review",
    kind: "Research report",
    publishedAt: "2026-07-21",
    title: "California at the edge of the American housing crisis",
    publisher: "Bay Evidence",
    geography: "California · United States",
    summary:
      "A literature review of poverty, housing insecurity, and homelessness, with California treated as a national stress test rather than an isolated exception.",
    url: "/reports/california-at-edge-of-the-american-housing-crisis",
    fallbackImage: "civic",
  },
  {
    id: "home-2026-pit-demographic-divergence",
    kind: "Research report",
    publishedAt: "2026-07-11",
    title: "Beyond Visibility · descriptive evidence brief",
    publisher: "Bay Evidence",
    geography: "San Francisco + regional comparison",
    summary:
      "A descriptive Bay Evidence synthesis of 2026 Point-in-Time results and competing explanations for visible street reductions. Method advisory: the brief does not contain person-level longitudinal housing-retention data, so it cannot establish durable exits or causal effects.",
    url: "/reports/2026-pit-demographic-divergence",
    fallbackImage: "region",
  },
];
