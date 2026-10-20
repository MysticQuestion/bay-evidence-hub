export type DevelopmentStatus = "NEW" | "WATCH" | "IMPLEMENTATION";

export type BreakingDevelopment = {
  id: string;
  rank: number;
  status: DevelopmentStatus;
  title: string;
  summary: string;
  whyItMatters: string;
  watch: string;
  geography: string;
  sourceClass: string;
  publishedAt: string;
  updatedAt: string;
  sourceUrl?: string;
};

/**
 * Editorial feed for the front-page Breaking Developments module.
 * Append new vetted items here; do not mutate historical IDs.
 * Items are ordered newest editorial update first by the UI.
 */
export const BREAKING_DEVELOPMENTS: BreakingDevelopment[] = [
{
  "id": "BE-2026-10-16-072",
  "rank": 72,
  "status": "NEW",
  "title": "OUSD ratifies housing-navigation agreement for families facing homelessness",
  "summary": "OUSD's legislative record marks File 26-2082 passed on October 14. The agreement with Oakland Public Education Fund covers October 15, 2026–June 30, 2027, with a $30,000 ceiling and a stated target of 60 families.",
  "whyItMatters": "The record advances from a proposed agreement to Board ratification. Navigation and referrals may help families reach assistance; the ceiling and target do not establish spending, families served or housing stability.",
  "watch": "Executed agreement, service delivery, payments and housing outcomes. The attached agreement could not be retrieved during this review.",
  "geography": "Oakland · Alameda County",
  "sourceClass": "Primary district legislative record · Board status verified; delivery and outcomes unverified",
  "publishedAt": "2026-10-14",
  "updatedAt": "2026-10-16T08:55:00-07:00",
  "sourceUrl": "https://ousd.legistar.com/LegislationDetail.aspx?GUID=FC8B3D8A-9243-49B0-BA4B-DC205C35D4E6&ID=8219538&Options=&Search="
},
  {
    id: "BE-2026-10-12-071",
    rank: 71,
    status: "WATCH",
    title: "Alameda County closes administrator procurement for senior ADU pilot",
    summary:
      "Alameda County's October 9 deadline has passed for firms seeking to administer the SHIFT Senior ADU Pilot. The procurement describes a model in which eligible older homeowners would finance accessible ADUs through a CDFI construction loan and a subordinate County shared-appreciation loan, move into the completed ADU, and then pursue an SB 9 lot split or AB 1033 condominium pathway involving the original home.",
    whyItMatters:
      "The prior state was a county housing concept; the new state is a defined procurement entering evaluation, with a tentative October 12 notice-of-intent stage and Board contract consideration in January 2027. The RFQ does not identify a selected administrator, executed contract, funded homeowner, completed ADU, sale, or affordability outcome. It also identifies lender consent and partial release as the program's most significant procedural risk.",
    watch:
      "Notice of intent to award or not award; applicant and scoring records after the procurement process; protests; Board approval and executed contract; Measure A1 lending parameters; CDFI participation; eligibility and consumer-protection terms; mortgage-servicer consent; participant recruitment; construction starts and completions; lot splits, sales, affordability, homeowner equity and housing stability.",
    geography: "Alameda County",
    sourceClass:
      "Primary County RFQ and program page cross-checked against local reporting · procurement deadline verified; selection, contract, financing, enrollment, construction and outcomes pending",
    publishedAt: "2026-10-11",
    updatedAt: "2026-10-12T08:18:00-07:00",
    sourceUrl: "https://www.achcd.org/shift/",
  },
  {
    id: "BE-2026-10-02-070",
    rank: 70,
    status: "IMPLEMENTATION",
    title: "Richmond completes 48-unit Homekey supportive-housing conversion",
    summary:
      "Richmond reports that Civic Center Apartments, a former Motel 6 converted through Homekey, reached construction completion and received its certificate of occupancy on September 30. The project contains 48 permanent-supportive-housing studios for extremely low-income adults experiencing chronic homelessness plus one manager unit, with first resident move-ins anticipated in October.",
    whyItMatters:
      "This advances the project from financed construction to verified housing capacity. The roughly $25.8 million project combines $14.5 million in state Homekey funding, $1 million in Contra Costa County CDBG funding, and $10.3 million from Richmond. Completion is not yet evidence that all units are occupied, that referrals have converted to placements, or that residents remain housed.",
    watch:
      "First move-ins; occupancy and vacancy; Coordinated Entry referrals; supportive-service staffing and utilization; operating costs; housing retention; exits; returns to homelessness; and whether the project remains fully occupied over time.",
    geography: "Richmond · Contra Costa County",
    sourceClass:
      "Primary City of Richmond project record · construction completion and certificate of occupancy verified; occupancy, placement, retention, and outcomes pending",
    publishedAt: "2026-10-02",
    updatedAt: "2026-10-05T15:03:00-07:00",
    sourceUrl: "https://www.ci.richmond.ca.us/4501/Civic-Center-Apartments-Homekey-Project",
  },
  {
    id: "BE-2026-10-01-069",
    rank: 69,
    status: "IMPLEMENTATION",
    title: "HomeRise begins an orderly wind-down across 17 San Francisco supportive-housing properties",
    summary:
      "HomeRise's board announced a resident-centered dissolution expected to take one to two years after San Francisco declined to renew four of nine supportive-services contracts. The city says it will transition properties and remaining contracts building by building; roughly 1,500 residents and about 150 employees are affected by the operating transition.",
    whyItMatters:
      "The prior documented state was a four-contract nonrenewal affecting more than 400 residents. The new state is organization-wide wind-down and transfer planning across the 17-property portfolio. The announcement does not establish replacement operators, executed transfers, uninterrupted staffing, resident outcomes, or final ownership arrangements.",
    watch:
      "Written wind-down plan; resident notices and participation; replacement-provider solicitations, awards and executed contracts; property ownership and subsidy transfers; staffing continuity; vacancies, incidents, evictions, housing retention and resident displacement; City Attorney and Controller findings.",
    geography: "San Francisco",
    sourceClass:
      "Corroborated institutional statements and investigative reporting · wind-down decision documented; transition contracts, property transfers and resident outcomes pending",
    publishedAt: "2026-10-01",
    updatedAt: "2026-10-03T08:41:00-07:00",
    sourceUrl:
      "https://www.sfchronicle.com/bayarea/article/homerise-close-22453605.php",
  },
  {
    "id": "BE-2026-09-29-068",
    "rank": 68,
    "status": "NEW",
    "title": "California requires a statewide homelessness-prevention strategy by July 2028",
    "summary": "AB 1924 requires the California Interagency Council on Homelessness to add a statewide prevention strategy to its public action plan by July 1, 2028, including agency action plans, a first-time-homelessness baseline where feasible, resource inventories, goals, metrics and model practices.",
    "whyItMatters": "Prior law assigned the council broad homelessness duties; the new law creates a dated planning and coordination mandate focused on reducing entries into homelessness. It makes no appropriation, confines agencies to existing authority and resources, and does not itself deliver prevention assistance.",
    "watch": "Council work plan and public process; baseline methodology; agency action plans; resource inventory; prevention metrics; recommended funding; implementation and evaluated reductions in entries into homelessness.",
    "geography": "California · Bay Area",
    "sourceClass": "Primary enacted legislation · planning mandate verified; funding, implementation and outcomes not established",
    "publishedAt": "2026-09-29",
    "updatedAt": "2026-09-30T08:14:00-07:00",
    "sourceUrl": "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1924"
  },
  {
    "id": "BE-2026-09-29-067",
    "rank": 67,
    "status": "NEW",
    "title": "California sets recovery-housing conditions for state homelessness funding",
    "summary": "AB 1556 makes Housing First-compliant recovery housing eligible for state homelessness funding when specified safeguards are met, including voluntary choice except for court orders, medication access, overdose response, relapse support and a written return-to-use policy.",
    "whyItMatters": "The law clarifies an eligibility route within state-funded homelessness programs while preserving Housing First requirements and tenant protections. It does not appropriate funds, award a grant, create beds, authorize clinical treatment or establish program effectiveness.",
    "watch": "Agency guidance and grant rules; applications and awards; provider compliance; placements, exits, evictions, overdose response, housing retention and independent evaluation.",
    "geography": "California · Bay Area",
    "sourceClass": "Primary enacted legislation · eligibility conditions verified; appropriations, awards, capacity and outcomes not established",
    "publishedAt": "2026-09-29",
    "updatedAt": "2026-09-30T08:14:00-07:00",
    "sourceUrl": "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1556"
  },
  {
    "id": "BE-2026-09-29-066",
    "rank": 66,
    "status": "NEW",
    "title": "California creates Bay Area moderate-income rental tax-exemption pilot",
    "summary": "AB 1294 creates a partial welfare-exemption pilot for qualifying newly constructed or commercially converted nonprofit rental housing in Alameda County, Sacramento County and San Francisco. Eligible projects must begin in 2027–2029 and preserve qualifying units for at least 55 years.",
    "whyItMatters": "The law changes tax treatment for a limited class of projects and takes effect immediately as a tax levy. It does not approve a project, appropriate construction money, reimburse local revenue losses, establish unit production or show that the incentive changes feasibility.",
    "watch": "Assessor guidance and claims; qualifying projects and units; foregone local revenue; rent and income compliance; use of tax savings; production, occupancy and evaluation against statutory indicators.",
    "geography": "Alameda County · San Francisco · California",
    "sourceClass": "Primary enacted legislation · tax eligibility verified; project uptake, fiscal effects, production and outcomes not established",
    "publishedAt": "2026-09-29",
    "updatedAt": "2026-09-30T08:14:00-07:00",
    "sourceUrl": "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1294"
  },
  {
    "id": "BE-2026-09-29-065",
    "rank": 65,
    "status": "NEW",
    "title": "California changes Concord base-reuse review and surplus-land rules",
    "summary": "Urgency statute SB 328 creates a Concord Naval Weapons Station surplus-land exemption subject to a disposition agreement reserving at least 25% of permitted residential units for lower-income households, and narrows later CEQA review for projects consistent with the adopted area plan.",
    "whyItMatters": "The law alters the legal pathway for the long-planned Concord Community Reuse Project and requires annual housing-development reporting. It does not approve a disposition agreement or project, guarantee 10,000 homes, appropriate funds, begin construction or establish completion.",
    "watch": "Disposition agreement; enforceable affordability terms; project consistency findings; litigation and the 270-day review target; infrastructure and financing; permits, starts, completions and occupied affordable units.",
    "geography": "Concord · Contra Costa County",
    "sourceClass": "Primary enacted urgency legislation · legal pathway verified; disposition, approvals, financing, construction and outcomes pending",
    "publishedAt": "2026-09-29",
    "updatedAt": "2026-09-30T08:14:00-07:00",
    "sourceUrl": "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB328"
  },
  {
    "id": "BE-2026-09-29-064",
    "rank": 64,
    "status": "NEW",
    "title": "San Francisco analyst screens 147 public properties for further housing or joint-use review",
    "summary": "A Budget and Legislative Analyst review of property held by 28 City agencies, SFUSD and City College identified 147 properties across 15 departments that meet preliminary criteria. It also found no new sites entered the City's surplus-property process from FY 2017–18 through FY 2025–26.",
    "whyItMatters": "The report creates a broader public inventory and recommends a continuing citywide review. It does not make any parcel surplus or available, approve housing, change zoning, supply funding, establish unit capacity or schedule construction.",
    "watch": "Board hearing and policy action; assignment of a citywide property lead; staffing and consultant funding; agency participation; parcel-level legal, operational and financial review; site selections, approvals, funding, construction and housing outcomes.",
    "geography": "San Francisco",
    "sourceClass": "Primary legislative analyst report · screening findings verified; parcel availability, legal entitlement, feasibility, funding, approvals and outcomes not established",
    "publishedAt": "2026-09-29",
    "updatedAt": "2026-09-29T23:36:00-07:00",
    "sourceUrl": "https://www.sf.gov/documents/63941/BLA.Underutilized_Property.092926.pdf"
  },
  {
    "id": "BE-2026-09-29-063",
    "rank": 63,
    "status": "WATCH",
    "title": "San Francisco proposes $32.8 million Conard House supportive-housing amendment",
    "summary": "Board File 261043 would extend the HSH agreement with Conard House for services, property management and master-lease stewardship at the Allen, Aranda and McAllister Hotels through June 30, 2029. It proposes a $9,997,868 increase and a new not-to-exceed total of $32,803,756.",
    "whyItMatters": "The proposal concerns three permanent-supportive-housing hotels for formerly homeless adults. Introduction is not committee or board approval, an executed amendment, an obligation, an expenditure, or evidence of resident housing stability.",
    "watch": "Budget and Finance Committee action; Board and mayoral action; an executed amendment; funding sources, invoices and expenditures; occupancy, vacancies, service levels, housing stability and retention.",
    "geography": "San Francisco",
    "sourceClass": "Primary local legislative file · proposed contract amendment verified; approval, execution, spending and outcomes pending",
    "publishedAt": "2026-09-29",
    "updatedAt": "2026-09-29T08:37:00-07:00",
    "sourceUrl": "https://sfgov.legistar.com/LegislationDetail.aspx?GUID=21C38B47-46C4-4C5C-B683-006B06671973&ID=8219356&Options=&Search="
  },
  {
    "id": "BE-2026-09-23-062",
    "rank": 62,
    "status": "WATCH",
    "title": "Alameda staff proposes up to $275,000 for winter warming shelter",
    "summary": "File 2026-6283 recommends an agreement with Christ Episcopal Church for December 1, 2026 through April 30, 2027. The proposed program would offer up to 25 overnight places, hotel or motel vouchers, meals, showers and a dedicated case manager; Episcopal Community Services would operate it.",
    "whyItMatters": "The proposal would maintain a seasonal shelter and navigation resource in Alameda. Staff recommendation and identified budget funding are not council authorization, an executed agreement, expenditure, permanent capacity, housing placement or retention.",
    "watch": "The October 6 council action; executed agreement; final funding schedule and operating dates; nightly utilization, vouchers and services; exits to permanent housing and retention.",
    "geography": "Alameda · Alameda County",
    "sourceClass": "Primary local staff report · proposed agreement verified; council authorization, execution, spending and outcomes pending",
    "publishedAt": "2026-09-23",
    "updatedAt": "2026-09-29T08:37:00-07:00",
    "sourceUrl": "https://alameda.legistar.com/LegislationDetail.aspx?FullText=1&GUID=0EBA370D-9B37-4F7A-B552-8AC718DFB997&ID=8238215&Options=&Search="
  },
  {
    "id": "BE-2026-09-27-061",
    "rank": 61,
    "status": "IMPLEMENTATION",
    "title": "California publishes chapter numbers for five signed housing-security laws",
    "summary": "California Legislative Information now identifies AB 1573 as Chapter 524, AB 2118 as Chapter 579, AB 2162 as Chapter 582, AB 2348 as Chapter 600 and SB 1160 as Chapter 681. Each page records approval and filing on September 27.",
    "whyItMatters": "The chapter metadata resolves the September 28 status-posting lag and confirms enactment. It does not establish implementation, required future appropriations, service delivery, housing production, eviction reduction or housing outcomes.",
    "watch": "Effective and implementation dates; annual appropriations for AB 2162 and SB 1160; HCD and DHCS guidance; county and plan implementation; the first funded eviction-data release; housing access, production, service-use and stability outcomes.",
    "geography": "California · Bay Area",
    "sourceClass": "Primary chaptered statutes cross-checked to official signing announcement · enactment verified; implementation and outcomes pending",
    "publishedAt": "2026-09-27",
    "updatedAt": "2026-09-29T08:37:00-07:00",
    "sourceUrl": "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1573"
  },
  {
    "id": "BE-2026-09-18-060",
    "rank": 60,
    "status": "IMPLEMENTATION",
    "title": "Official analysis details $890 million HHAP round and $200 million rental-housing appropriation",
    "summary": "The Legislative Analyst’s Office reports that the 2026–27 budget added $390 million to $500 million previously approved for HHAP round 7, bringing the round to $890 million. It also identifies $200 million one-time General Fund for the Multifamily Housing Program and $500 million in additional state low-income housing tax-credit authority.",
    "whyItMatters": "The budget changes statewide resources and conditions affecting Bay Area homelessness systems and affordable-housing financing. Appropriation and tax-credit authority are not local allocations, awards, cash receipt, expenditures, completed units, people housed or evidence of program effects.",
    "watch": "Bay Area HHAP eligibility, allocations and agreements; matching, prohousing and encampment-policy compliance; Multifamily Housing Program notices and awards; tax-credit reservations and project closings; obligations, expenditures, outputs and housing-retention outcomes.",
    "geography": "California · Bay Area",
    "sourceClass": "Official nonpartisan legislative fiscal analysis · statewide budget authority verified; local awards, expenditure and outcomes pending",
    "publishedAt": "2026-09-18",
    "updatedAt": "2026-09-28T08:41:00-07:00",
    "sourceUrl": "https://lao.ca.gov/publications/report/5199"
  },
  {
    id: "BE-2026-09-23-059",
    rank: 59,
    status: "IMPLEMENTATION",
    title: "Budget amendment directs $27.34 million to 13 Bay Area housing and homelessness allocations",
    summary:
      "Primary review of SB 113 identifies at least $27.34 million across 13 Bay Area pass-through allocations, including affordable-housing preservation and production, youth and supportive housing, emergency and transitional shelter, services, tenant protections, homeownership, and $750,000 for Oakland's Holland facility.",
    whyItMatters:
      "The enacted budget text moves the listed amounts from proposals to appropriations available for HCD allocation and pass-through. It does not establish recipient receipt, grant or contract execution, spending, completed capacity, services, housing placements, displacement prevention, or outcomes.",
    watch:
      "HCD allocation instruments; recipient acceptance and grant agreements; payments, encumbrances, contracts, and expenditures; project and service outputs; people served; placements, displacement prevented, housing stability, and retention; later revision, reversion, or reallocation.",
    geography: "San Francisco Bay Area",
    sourceClass:
      "Primary enacted state budget amendment · appropriation and pass-through direction verified; receipt, expenditure, outputs, and outcomes pending",
    publishedAt: "2026-09-23",
    updatedAt: "2026-09-27T09:12:00-07:00",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB113",
  },
  {
    id: "BE-2026-09-26-058",
    rank: 58,
    status: "IMPLEMENTATION",
    title: "California creates veterans’ housing-support grant authority, funding pending",
    summary:
      "AB 1775, Chapter 467, directs the California Department of Veterans Affairs to establish a Veterans Housing and Supportive Services Grant Program and develop criteria, procedures, and accountability measures. Grants would support providers offering veterans housing supports at no cost, with specified priority considerations tied to discharge circumstances.",
    whyItMatters:
      "The new authority could eventually support veterans statewide, including in the Bay Area. The statute is expressly a non-appropriation measure: it identifies no funding amount, provider award, delivered service, housing placement, or outcome.",
    watch:
      "Legislative appropriation; department regulations and program criteria; the definition and scope of housing supports; provider solicitation and awards; Bay Area participation; grants obligated and spent; veterans served; placements, housing stability, and retention.",
    geography: "California · Bay Area veterans",
    sourceClass:
      "Primary chaptered state statute · program authority created; appropriation and implementation pending",
    publishedAt: "2026-09-26",
    updatedAt: "2026-09-27T08:44:00-07:00",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1775",
  },
  {
    id: "BE-2026-09-18-057",
    rank: 57,
    status: "IMPLEMENTATION",
    title: "HUD reopens FY 2026 CoC competition with September 30 deadline",
    summary:
      "The federal grant listing was updated September 18 with a reopened FY 2026 Continuum of Care and Youth Homelessness Demonstration Program notice. Applications close September 30 at 8 p.m. Eastern. The listing identifies $4.04 billion in program funding and 7,000 expected awards; those figures describe the competition, not money already awarded or spent.",
    whyItMatters:
      "Bay Area Continuums of Care moved from litigation-driven uncertainty to a compressed application window. The operational deadline follows the First Circuit's interim stay, but neither the reopened notice nor the court order resolves the appeal, guarantees a local award, or establishes effects on permanent housing.",
    watch:
      "Bay Area consolidated applications and priority lists; projects reduced, reclassified, or omitted; HUD award decisions by the statutory deadline; grant agreements and obligations; further appellate action; and effects on permanent-housing capacity and housing retention.",
    geography: "United States · Bay Area Continuums of Care",
    sourceClass:
      "Primary federal grant listing · competition reopened; applications pending; no award or expenditure established",
    publishedAt: "2026-09-18",
    updatedAt: "2026-09-24T08:16:00-07:00",
    sourceUrl: "https://simpler.grants.gov/opportunity/18c6dc79-e5dd-42e9-aca5-b35c5d26eded",
  },
  {
    id: "BE-2026-09-20-056",
    rank: 56,
    status: "IMPLEMENTATION",
    title: "California requires Sacramento-region homelessness authority by 2028",
    summary:
      "Chapter 417 (SB 802), signed September 20, requires Sacramento County and the cities of Sacramento, Elk Grove, Rancho Cordova, Citrus Heights, and Folsom to establish a housing-and-homelessness joint powers authority by January 1, 2028. The authority must coordinate specified regional functions and assume Continuum of Care oversight while preserving federal composition rules.",
    whyItMatters:
      "The law converts a long-running regional-coordination proposal into a binding governance deadline. It is a California comparator, not a Bay Area mandate, and it does not appropriate money, create shelter or housing capacity, award contracts, or establish housing outcomes.",
    watch:
      "The joint-powers agreement, voting and community-participation rules, transfer of Continuum of Care functions, public performance goals, HMIS and coordinated-access governance, local budget decisions, transition risk, and measured prevention, placement, and retention outcomes.",
    geography: "Sacramento County · California",
    sourceClass: "Primary chaptered state statute · regional authority required; formation and implementation pending",
    publishedAt: "2026-09-20",
    updatedAt: "2026-09-23T08:46:00-07:00",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB802",
  },
  {
    id: "BE-2026-09-21-055",
    rank: 55,
    status: "IMPLEMENTATION",
    title: "California declares statewide emergency for 2026–27 El Niño preparedness",
    summary:
      "The September 21 proclamation moves California from forecast monitoring to statewide emergency preparation for a developing 2026–27 El Niño. It directs coordinated planning, emergency procurement, expedited permitting, staged flood resources, National Guard readiness including shelter support, and accessible multilingual communications. It expressly identifies people experiencing homelessness as facing disproportionate risk.",
    whyItMatters:
      "Severe weather, flooding, coastal impacts, power loss, and disrupted transportation can create acute exposure and access risks for people without stable housing. The proclamation supplies statewide authority and coordination, but it does not itself open shelters, require local homeless outreach, identify capacity, or appropriate homelessness-specific funding.",
    watch:
      "Bay Area county and city emergency plans; accessible warnings; street outreach; transportation and evacuation access; low-barrier and disability-accessible shelter capacity; local requests for state aid; emergency contracts and spending; actual storm impacts; and post-event housing continuity.",
    geography: "California · Bay Area",
    sourceClass: "Primary signed state emergency proclamation · preparedness authority established; local shelter, outreach, capacity, and expenditure not established",
    publishedAt: "2026-09-21",
    updatedAt: "2026-09-22T08:55:00-07:00",
    sourceUrl: "https://www.gov.ca.gov/wp-content/uploads/2026/09/SIGNED_Super-El-Nino-SOE-9-21-26.pdf",
  },
  {
    id: "BE-2026-09-15-054",
    rank: 54,
    status: "IMPLEMENTATION",
    title: "Oakland appropriates $1 million for work-and-interim-housing pilot",
    summary:
      "Resolution 91319 C.M.S. accepts and appropriates a no-match grant of up to $1 million for an approximately 20-person pilot running October 2026 through September 2028. The proposed model pairs paid part-time work with interim housing, case management, job training, and housing navigation. The council also authorized acceptance of up to $2 million in later private or philanthropic funding; that additional money is not yet an award.",
    whyItMatters:
      "Oakland is moving a combined employment-and-housing model from proposal to funded setup. The staff report estimates a $2.50 million project budget, says full financing is incomplete, and requires the final design and implementation-partner process to return to council.",
    watch:
      "Final program design, public engagement, partner selection and contracts, remaining financing, eligibility and participant protections, enrollment, wages and work transitions, interim-housing placements, permanent-housing exits, retention, expenditure, and evaluation results.",
    geography: "Oakland · Alameda County",
    sourceClass: "Primary adopted city resolution and staff report · funding accepted; design, contracting, enrollment, and outcomes pending",
    publishedAt: "2026-09-15",
    updatedAt: "2026-09-21T08:56:00-07:00",
    sourceUrl: "https://oakland.legistar.com/LegislationDetail.aspx?GUID=060F8EFA-D0D5-448E-AD65-9243D1072678&ID=8197219&Options=&Search=",
  },
  {
    id: "BE-2026-09-16-053",
    rank: 53,
    status: "WATCH",
    title: "Appeals court lets HUD resume FY 2026 CoC set-aside while appeal proceeds",
    summary:
      "On September 16, the First Circuit stayed the operative effect of a lower-court judgment while HUD appeals. The order lets HUD implement the FY 2026 Continuum of Care notice's $1.3 billion set-aside for transitional-housing and supportive-services-only projects for now; it is not a final merits ruling, a grant award, or evidence of program results.",
    whyItMatters:
      "Santa Clara County is a plaintiff, and Bay Area Continuums of Care face a December 1 federal award deadline. The interim order changes the current legal and funding posture without resolving the challenge.",
    watch:
      "Merits briefing, any request for further review, HUD implementation guidance, December 1 awards, Bay Area project-level gains or losses, service conditions, housing placements, and retention outcomes.",
    geography: "United States · Santa Clara County and Bay Area CoCs",
    sourceClass: "Primary federal appellate order · interim stay pending appeal",
    publishedAt: "2026-09-16",
    updatedAt: "2026-09-19T08:37:00-07:00",
    sourceUrl: "https://fingfx.thomsonreuters.com/gfx/legaldocs/myvmromropr/09162026hud.pdf",
  },
  {
    id: "BE-2026-09-15-052",
    rank: 52,
    status: "IMPLEMENTATION",
    title: "Berkeley begins Eighth-and-Harrison closure under disability accommodations",
    summary:
      "Berkeley began clearing the first block of the Eighth-and-Harrison encampment on September 15 after notice and reported court-ordered accommodations for residents with documented disabilities. Reporting described roughly 80 residents; available records do not establish permanent-housing placements or final closure outcomes.",
    whyItMatters:
      "The operation affects one of Berkeley's largest encampments. A June city health memo also draws an important boundary: two severe human leptospirosis cases occurred in a rat-infested RV about one mile away, not at Harrison, and testing found no evidence of human cases or rat-to-dog transmission at the Harrison site.",
    watch:
      "Compliance with disability accommodations, property storage, shelter and housing offers, displacement, sanitation conditions, remaining blocks, court filings, complaints, and durable housing outcomes.",
    geography: "Berkeley · Alameda County",
    sourceClass: "Local reporting cross-checked against a City of Berkeley public-health memorandum",
    publishedAt: "2026-09-15",
    updatedAt: "2026-09-19T08:37:00-07:00",
    sourceUrl: "https://www.sfchronicle.com/bayarea/article/berkeley-encampment-closure-22433480.php",
  },
  {
    id: "BE-2026-09-14-051",
    rank: 51,
    status: "IMPLEMENTATION",
    title: "California adds notice and data-error safeguards to 2027 Medi-Cal work rules",
    summary:
      "Chaptered on September 14, AB 2161 updates California's implementation of federally required community-engagement rules for specified Medi-Cal expansion adults. It requires confirmation of conflicting data before adverse action, notices in multiple formats, continued coverage during a 30-day verification period, review of other eligibility pathways, and good cause when a beneficiary attests that a notice was missed.",
    whyItMatters:
      "The federal requirement may affect adults with unstable housing, irregular work, or unreliable mail and digital access. The state law adds procedural safeguards but does not repeal the federal rule, appropriate implementation money, or establish how many people will retain or lose coverage.",
    watch:
      "Federal approvals, systems readiness, implementation no earlier than January 1, 2027, appropriations, exemptions, notices, administrative errors, appeals, terminations, reinstatements, and housing-status impacts.",
    geography: "California · direct Bay Area Medi-Cal relevance",
    sourceClass: "Primary chaptered statute · Chapter 209, Statutes of 2026",
    publishedAt: "2026-09-14",
    updatedAt: "2026-09-19T08:37:00-07:00",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB2161",
  },
  {
    id: "BE-2026-09-14-050",
    rank: 50,
    status: "IMPLEMENTATION",
    title: "California expands campus-housing protections for students with homelessness or foster-care histories",
    summary:
      "AB 2766, chaptered September 14, requires California Community Colleges that maintain student housing to prioritize eligible current and former homeless and foster youth, defer or waive upfront housing payments until financial aid is disbursed, and protect housing applications from cancellation solely for nonpayment before disbursement. CSU requirements continue; UC provisions depend on a Regents resolution.",
    whyItMatters:
      "Upfront deposits and academic-break closures can destabilize students without family housing. The statute changes application and payment protections where campus housing exists, but it creates no new beds, makes no appropriation, and does not erase the ultimate housing charge.",
    watch:
      "Campus notices and applications, UC Regents action, financial-aid timing, break housing, denials and cancellations, complaints, available bed counts, appropriations, and student housing stability.",
    geography: "California · Bay Area public colleges and universities",
    sourceClass: "Primary chaptered statute · Chapter 216, Statutes of 2026",
    publishedAt: "2026-09-14",
    updatedAt: "2026-09-19T08:37:00-07:00",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB2766",
  },
  {
    id: "BE-2026-09-13-049",
    rank: 49,
    status: "WATCH",
    title: "HUD proposes new CoC incentives after courts halted similar FY 2026 set-asides",
    summary:
      "A September 11 Federal Register notice proposes incentives or competitive bonuses in future Continuum of Care funding opportunities for transitional housing, employment and behavioral-health services, individualized service agreements, sober housing, and first-responder coordination. The notice opens a comment process; it does not create a new eligible CoC component, award money, or change current grants by itself.",
    whyItMatters:
      "Bay Area Continuums of Care depend on federal awards. If HUD later adopts the proposal in a funding notice, scoring incentives could change which local project models are competitive and how providers document service participation.",
    watch:
      "Comments due October 13, HUD's final response, future CoC funding notices, Bay Area project scoring, statutory challenges, renewed litigation, award mix, service conditions, housing placements, and retention outcomes.",
    geography: "United States · direct Bay Area funding relevance",
    sourceClass: "Primary Federal Register notice · proposed funding incentives; no current award or program change",
    publishedAt: "2026-09-11",
    updatedAt: "2026-09-13T08:10:00-07:00",
    sourceUrl: "https://www.govinfo.gov/content/pkg/FR-2026-09-11/html/2026-18555.htm",
  },
  {
    id: "BE-2026-09-11-048",
    rank: 48,
    status: "WATCH",
    title: "San Francisco proposes six-part tenant package as rents rise",
    summary:
      "Mayor Daniel Lurie announced six proposed ordinances and more than $30 million in planned tenant protections. The package includes $3 million for full-scope eviction counsel, legislation to unlock $27 million for approximately 650 households facing expiring federal voucher support, a $1 million rights campaign, higher Ellis Act relocation payments, a 10% annual cap on banked rent increases, and new tenant notices. The announcement does not itself enact the ordinances or establish expenditure or outcomes.",
    whyItMatters:
      "The proposals directly address eviction, sudden rent increases, and the risk that extremely low-income households lose rental assistance when federal Emergency Housing Voucher funding expires.",
    watch:
      "Board file numbers and operative text, committee hearings, votes, appropriations and funding source, mayoral signature, effective dates, eligibility rules, households actually served, eviction filings, subsidy transitions, displacement, and housing retention.",
    geography: "San Francisco",
    sourceClass: "Primary mayoral announcement · proposed legislation and planned investment; enactment and expenditure not established",
    publishedAt: "2026-09-10",
    updatedAt: "2026-09-11T08:56:00-07:00",
    sourceUrl:
      "https://www.sf.gov/news-mayor-lurie-unveils-sweeping-package-with-immediate-actions-to-address-san-franciscos-rent-emergency",
  },
  {
    id: "BE-2026-09-11-047",
    rank: 47,
    status: "IMPLEMENTATION",
    title: "$27 million tax-credit award moves 54-home West Marin project toward construction",
    summary:
      "Marin County says Tamalko Homes, a partnership of Eden Housing and the Community Land Trust Association of West Marin, received low-income housing tax credits expected to generate approximately $27 million in project equity. The former Coast Guard site in Point Reyes Station is planned for 54 permanently affordable homes, with construction targeted for January 2027 and occupancy in 2028; no homes have yet been delivered.",
    whyItMatters:
      "The award supplies the project's reported final major financing piece and advances the largest affordable-housing development planned in West Marin, including homes intended for low-income households and agricultural workers.",
    watch:
      "The controlling TCAC award record, financial closing, final financing stack, permits, construction start and completion, income-restricted unit mix, lease-up, agricultural-worker set-asides, operating performance, and long-term affordability compliance.",
    geography: "Point Reyes Station · Marin County",
    sourceClass: "Primary county project announcement · tax-credit award reported; closing, construction, and occupancy pending",
    publishedAt: "2026-09-09",
    updatedAt: "2026-09-11T08:56:00-07:00",
    sourceUrl:
      "https://www.marincounty.gov/news-releases/27-million-tax-credits-clears-path-affordable-housing-former-coast-guard-site",
  },
  {
    id: "BE-2026-09-10-046",
    rank: 46,
    status: "IMPLEMENTATION",
    title: "Oakland opens a 2026–28 qualification pool for homelessness-service providers",
    summary:
      "Oakland has issued a Request for Qualifications covering nine service categories, including shelter operations, rapid rehousing, permanent supportive housing services, outreach, health and hygiene, technical assistance, and housing-facility project management. Qualification makes a provider eligible for later opportunities as funding becomes available; it is not a contract award.",
    whyItMatters:
      "The procurement will shape which organizations may compete for future homelessness contracts and what evidence of capacity, equity practice, and performance the city requires at the gateway.",
    watch:
      "RFQ addenda, the qualified-provider list, later solicitations and scoring, award values, conflicts disclosures, service continuity, contract measures, housing placements, and retention outcomes.",
    geography: "Oakland · Alameda County",
    sourceClass: "Primary city procurement notice · future awards and outcomes not established",
    publishedAt: "2026-09-10",
    updatedAt: "2026-09-10T08:52:00-07:00",
    sourceUrl:
      "https://www.oaklandca.gov/Community/The-Unhoused-Community/Request-for-Qualifications-RFQ-for-Homelessness-services-2026-2028",
  },
  {
    id: "BE-2026-09-08-045",
    rank: 45,
    status: "WATCH",
    title: "Brisbane housing-law noncompliance shifts the Baylands debate toward enforcement",
    summary:
      "Brisbane is out of compliance with state housing law after delays adopting zoning for as many as 2,200 homes at the Baylands. Reporting says the city now faces possible penalties and builder's-remedy exposure ahead of an expected October vote.",
    whyItMatters:
      "The case tests whether housing-element enforcement changes local decisions on a major Bay Area site, not merely whether a plan is filed.",
    watch:
      "The October vote, HCD compliance correspondence, any builder's-remedy applications, environmental review, affordability requirements, permitting, and completed units.",
    geography: "Brisbane · San Mateo County",
    sourceClass: "Accountability journalism · city and state housing records required",
    publishedAt: "2026-09-07",
    updatedAt: "2026-09-08T09:00:00-07:00",
    sourceUrl: "https://www.sfchronicle.com/bayarea/article/brisbane-baylands-housing-22403565.php",
  },
  {
    id: "BE-2026-09-08-044",
    rank: 44,
    status: "IMPLEMENTATION",
    title: "San Francisco begins an outcomes-focused reset of homelessness-service contracts",
    summary:
      "San Francisco is recompeting homelessness-service contracts and says future awards will place greater weight on measurable results. Providers warn that the reset may also reduce funding or disrupt services.",
    whyItMatters:
      "A procurement reset can improve accountability or simply change vendors and paperwork. The public test is continuity of care, transparent measures, contract performance, and durable housing outcomes.",
    watch:
      "Solicitations, scoring criteria, awarded contracts, transition plans, staffing and service continuity, outcome definitions, provider appeals, and published performance data.",
    geography: "San Francisco",
    sourceClass: "Regional reporting · procurement and performance records required",
    publishedAt: "2026-09-06",
    updatedAt: "2026-09-08T08:50:00-07:00",
    sourceUrl:
      "https://localnewsmatters.org/2026/09/06/san-francisco-ties-homelessness-contracts-to-results-as-service-providers-worry-about-cuts/",
  },
  {
    id: "BE-2026-09-08-043",
    rank: 43,
    status: "WATCH",
    title: "Oakland modular-housing contracts surface again in the federal corruption case",
    summary:
      "Newly released recordings cited in a federal court filing concern alleged pressure tied to modular-housing contracts. The recordings add detail to reporting on the case but do not establish guilt; all defendants have pleaded not guilty.",
    whyItMatters:
      "The allegations place procurement safeguards, vendor influence, contract selection, and oversight of public homelessness spending under direct scrutiny.",
    watch:
      "Court filings and rulings, trial evidence, procurement records, scoring and conflict disclosures, contract performance, and any official audit or corrective action.",
    geography: "Oakland · Alameda County",
    sourceClass: "Court-based reporting · allegations not findings",
    publishedAt: "2026-09-05",
    updatedAt: "2026-09-08T08:40:00-07:00",
    sourceUrl: "https://www.sfchronicle.com/eastbay/article/sheng-thao-phone-call-yacht-andy-duong-22418140.php",
  },
  {
    id: "BE-2026-09-08-042",
    rank: 42,
    status: "WATCH",
    title: "Marin's 2026 count rises slightly while chronic homelessness doubles",
    summary:
      "Marin County's 2026 Point-in-Time count reports a small overall increase and a doubling of chronic homelessness, while the reported numbers for veterans, youth, and families declined.",
    whyItMatters:
      "The split trend cautions against treating a single countywide total as a complete performance measure and raises questions about inflow, duration, and durable exits.",
    watch:
      "The final PIT methodology, sheltered and unsheltered detail, HMIS inflow and exits, returns to homelessness, housing retention, subgroup definitions, and year-to-year comparability.",
    geography: "Marin County",
    sourceClass: "Regional data reporting · county PIT and HMIS records required",
    publishedAt: "2026-09-04",
    updatedAt: "2026-09-08T08:30:00-07:00",
    sourceUrl: "https://localnewsmatters.org/2026/09/04/marin-county-homelessness-2026/",
  },
  {
    id: "BE-2026-08-14-040",
    rank: 40,
    status: "WATCH",
    title: "Los Angeles count revision exposes a broader longitudinal-comparability risk",
    summary:
      "Los Angeles Times reporting found that inconsistent treatment of long-used shelter beds accounted for nearly half of the city’s reported 2026 increase. The Bay Area implication is methodological: a change in counting practice can be mistaken for a change in population.",
    whyItMatters:
      "PIT and shelter totals are used to describe trends, allocate attention, and judge performance. Comparisons fail when bed inventories, inclusion rules, or counting procedures change without a clearly disclosed bridge between years.",
    watch:
      "LAHSA correction files, revised historical series, methodological memoranda, and whether Bay Area continuums publish comparable change logs for local count revisions.",
    geography: "California · statewide methodology relevance",
    sourceClass: "Accountability journalism · primary count files required",
    publishedAt: "2026-08-11",
    updatedAt: "2026-08-14T08:00:00-07:00",
    sourceUrl:
      "https://www.latimes.com/california/story/2026-08-11/accounting-glitch-caused-nearly-half-of-l-a-s-increase-in-homeless-count",
  },
  {
    id: "BE-2026-08-14-039",
    rank: 39,
    status: "WATCH",
    title: "Federal court certifies disability class in Berkeley encampment-sweep litigation",
    summary:
      "A federal judge certified a class of unhoused people with disabilities challenging Berkeley’s accommodation, property-seizure, and vehicle-movement practices. Disability Rights Advocates published the development and links to the underlying case record.",
    whyItMatters:
      "Class certification does not decide the merits, but it materially changes the scale of the litigation and foregrounds whether municipal sweep systems can accommodate disability without destroying essential property or imposing impossible movement rules.",
    watch:
      "The certification order, merits briefing, settlement activity, Berkeley policy revisions, accommodation records, property-storage practices, and outcomes for the vehicle subclass.",
    geography: "Berkeley · Alameda County",
    sourceClass: "Legal development · organizational release linking to federal court records",
    publishedAt: "2026-07-20",
    updatedAt: "2026-08-14T07:50:00-07:00",
    sourceUrl:
      "https://dralegal.org/press/berkeley-encampment-sweeps-class-certification/",
  },
  {
    id: "BE-2026-08-14-038",
    rank: 38,
    status: "NEW",
    title: "Wood Street documentary centers the consequences of clearance and temporary placement",
    summary:
      "KQED reporting on Caron Creighton’s documentary follows Wood Street residents through organizing, eviction, and subsequent displacement from temporary housing. It is retained as documentary and lived-experience evidence, not as an official program evaluation.",
    whyItMatters:
      "Administrative records can count offers and placements without showing what repeated displacement does to documents, health, property, social support, and prospects for durable housing. Documentary evidence identifies questions that outcome data should answer.",
    watch:
      "Resident housing destinations, duration of placements, returns to homelessness, shelter closures, the affordability of housing built near the former site, and city or county outcome records.",
    geography: "West Oakland · Alameda County",
    sourceClass: "Documentary journalism · first-person and contextual evidence",
    publishedAt: "2026-07-13",
    updatedAt: "2026-08-14T07:40:00-07:00",
    sourceUrl:
      "https://www.kqed.org/arts/13991605/wood-street-oakland-documentary-caron-creighton",
  },
  {
    id: "BE-2026-08-14-037",
    rank: 37,
    status: "IMPLEMENTATION",
    title: "AB 179 changes California’s affordable-housing finance and approval environment",
    summary:
      "ABC7 Bay Area reported on Governor Newsom’s signing of AB 179, a budget trailer bill containing housing provisions intended to redirect financing and reduce development delays. The article is an intake source; statutory text and implementation guidance control.",
    whyItMatters:
      "Financing rules can change which projects advance, where state resources flow, and how quickly units reach occupancy. Enactment is only the first step in an accountability chain ending with completed, income-restricted, occupied homes.",
    watch:
      "Final statutory text, agency guidance, funding notices, geographic allocation, income targeting, project selection, groundbreaking and completion dates, and unit occupancy.",
    geography: "California · Bay Area implications",
    sourceClass: "Local broadcast journalism · enacted legislation and agency records required",
    publishedAt: "2026-07-13",
    updatedAt: "2026-08-14T07:30:00-07:00",
    sourceUrl:
      "https://abc7news.com/post/california-governor-gavin-newsom-signs-affordable-housing-bill-changing-where-state-directs-financing-build-developments/19501847/",
  },
  {
    id: "BE-2026-08-10-034",
    rank: 34,
    status: "WATCH",
    title:
      "California Policy Lab causal study finds Rapid Re-Housing reduces subsequent homeless-service use, with stronger persistence for families",
    summary:
      "California Policy Lab researchers Brian Blackwell and Max Gross report causal estimates using linked Los Angeles County administrative data comparing Rapid Re-Housing enrollees who successfully leased up with otherwise similar enrollees who did not. Participants who leased up received an average subsidy of about $1,500 per month for seven months. Lease-up reduced homeless-service use over four years by about 30% for individuals and 25% for families. Effects persisted for families but faded for individuals after about three years. The study also reports improvements in health and criminal-justice outcomes and higher public-assistance income for families, but not individuals, and finds no evidence of reduced employment or earnings. Treat this as strong program-level evidence from Los Angeles County, not proof that every Bay Area RRH program will produce the same effects.",
    whyItMatters:
      "Bay Area homelessness systems spend heavily on rental assistance and time-limited subsidies, yet local public reporting often emphasizes placements or dollars spent rather than counterfactual impact, durability, and subgroup differences. This study gives the Hub a stronger benchmark for asking whether Bay Area RRH programs reduce subsequent homelessness, for whom, for how long, and at what cost relative to alternatives.",
    watch:
      "Bay Area RRH program designs and subsidy levels; lease-up rates; comparison-group or quasi-experimental evaluations; individual-versus-family outcomes; HMIS returns to homelessness at 12, 24, 36, and 48 months; housing retention after subsidy expiration; employment and earnings; health and criminal-justice utilization; landlord participation; cost per durable housing outcome; and whether local results replicate or diverge from Los Angeles County.",
    geography: "California statewide · Los Angeles County evidence · Bay Area policy relevance",
    sourceClass:
      "Peer-reviewed causal policy research · Los Angeles County administrative data · Bay Area transferability unproven",
    publishedAt: "2026-07-09",
    updatedAt: "2026-08-10T12:29:00-07:00",
    sourceUrl: "https://capolicylab.org/does-rapid-re-housing-reduce-homelessness/",
  },
  {
    id: "BE-2026-08-07-033",
    rank: 33,
    status: "IMPLEMENTATION",
    title:
      "California enacts 2026–27 housing finance reforms and another $900 million HHAP round with new local conditions",
    summary:
      "On July 13, California announced the 2026–27 housing budget package and AB 179 housing trailer legislation. The package includes reforms intended to coordinate state housing-finance programs through a One-Stop Shop framework, $900 million for another Homeless Housing, Assistance and Prevention round with new local accountability conditions, $500 million in enhanced state low-income housing tax credits, and $200 million for the Multifamily Housing Program. Treat the announcement as a primary record of enacted state policy and appropriations, not evidence that the reforms have yet produced units, reduced homelessness, or improved housing retention.",
    whyItMatters:
      "Bay Area counties and cities depend heavily on state housing and homelessness finance, so changes in eligibility, matching expectations, Prohousing requirements, application sequencing, and funding administration can materially affect local pipelines. The evidentiary question is implementation: which Bay Area jurisdictions qualify, what they receive, what projects and programs the money supports, and whether appropriations translate into completed housing and durable exits from homelessness.",
    watch:
      "Final HHAP guidance and award schedule; Bay Area jurisdiction applications and allocations; local matching and Prohousing compliance requirements; One-Stop Shop rules and timelines; tax-credit and Multifamily Housing Program awards; project-level financing stacks; permitting and construction milestones; contracted capacity; occupancy; permanent-housing exits; housing retention; returns to homelessness; and state/local audit findings.",
    geography: "California statewide · Bay Area funding and implementation relevance",
    sourceClass:
      "Primary state legislation and budget implementation · local allocations and delivery outcomes required",
    publishedAt: "2026-07-13",
    updatedAt: "2026-08-07T17:06:00-07:00",
    sourceUrl:
      "https://www.gov.ca.gov/2026/07/13/more-housing-faster-governor-newsom-signs-historic-housing-affordability-reforms/",
  },
  {
    id: "BE-2026-08-07-032",
    rank: 32,
    status: "WATCH",
    title:
      "Antioch rejects roughly $35 million Homekey+ grant for an 85-unit supportive-housing conversion",
    summary:
      "Antioch's City Council rejected a proposed Homekey+ project that would have used roughly $35 million in state funding to convert the former Comfort Inn into supportive housing for up to 85 people. Reporting says the city would have faced an operating contribution of roughly $1.2 million annually for 15 years while its general-fund budget is under significant pressure. The vote establishes that this proposal did not proceed; reporting alone does not establish that the city's fiscal assumptions were the only viable assumptions or that an alternative homelessness strategy will produce equivalent housing capacity.",
    whyItMatters:
      "The decision creates a concrete local accountability question: Antioch declined a major state capital investment because of projected long-term operating exposure. The relevant comparison is not simply grant accepted versus grant rejected, but the cost, capacity, population served, fiscal risk, implementation timeline, and durable housing outcomes of whatever alternative the city pursues.",
    watch:
      "Official council minutes and staff report; Homekey+ award and withdrawal/reallocation records; the city's 15-year operating-cost assumptions; any revised financing or service-provider proposal; state disposition of the approximately $35 million; Antioch shelter and supportive-housing capacity; unsheltered homelessness and encampment trends; alternative city spending; placements into permanent housing; retention; and cost per durable outcome.",
    geography: "Antioch · Contra Costa County",
    sourceClass:
      "Local broadcast journalism · council minutes, state award records, operating projections, and alternative-plan documents required",
    publishedAt: "2026-07-30",
    updatedAt: "2026-08-07T17:05:00-07:00",
    sourceUrl: "https://www.nbcbayarea.com/news/local/antioch-rejects-homeless-housing/4120524/",
  },
  {
    id: "BE-2026-07-24-031",
    rank: 31,
    status: "WATCH",
    title:
      "Regional 2026 counts show homelessness declining across most reporting Bay Area counties, with important exceptions and comparability limits",
    summary:
      "Alameda County reported the largest 2026 Point-in-Time decline among Bay Area counties that had released data by July 24, and drives most of the regional change. New regional reporting synthesizes results from six counties, which together counted approximately 23,000 people experiencing homelessness, down from roughly 25,700 in the comparable 2024 effort. San Mateo and Napa increased slightly; Contra Costa remained below its 2022 peak but rose from 2025; and Sonoma was essentially flat from 2025 after a larger multiyear decline. The reporting also warns that proposed federal shifts away from permanent-housing funding could reverse recent gains. These are PIT estimates on differing county schedules and methods, not a complete census or causal evaluation, and San Francisco changed its 2026 enumeration procedures.",
    whyItMatters:
      "The regional decline is potentially consequential, but it cannot be interpreted responsibly without separating permanent-housing placements, shelter expansion, rental assistance, enforcement and displacement, migration, mortality, and methodology changes. County count schedules and methods differ, and San Francisco changed its 2026 enumeration procedures. The development creates a concrete evidence agenda for determining whether reported reductions represent durable housing outcomes or a temporary and partly methodological change.",
    watch:
      "Final 2026 PIT reports and methodology appendices for all nine counties; release of Marin, Solano, and Santa Clara results; sheltered versus unsheltered changes; county HMIS inflow, exits, returns to homelessness, and housing-retention measures; housing inventory and shelter-bed changes; rental-assistance and permanent-supportive-housing placements; encampment closure, towing, citation, outreach, and shelter-offer records; San Francisco's methodology reconciliation; HUD Continuum of Care award inventories; and county exposure to proposed federal permanent-housing funding reductions.",
    geography: "Bay Area · nine-county regional relevance",
    sourceClass:
      "Regional data journalism · county PIT reports, HMIS outcomes, methodology records, and federal funding documents required",
    publishedAt: "2026-07-24",
    updatedAt: "2026-07-24T15:30:00-07:00",
    sourceUrl:
      "https://www.sfchronicle.com/bayarea/article/homelessness-decline-san-mateo-rise-22354832.php",
  },
  {
    id: "BE-2026-07-22-030",
    rank: 30,
    status: "WATCH",
    title:
      "San Francisco declines to renew four HomeRise supportive-services contracts and begins provider transition",
    summary:
      "The San Francisco Department of Homelessness and Supportive Housing reportedly declined to renew four expiring supportive-services contracts with HomeRise that the city had contemplated extending for three years at a combined value of approximately $39 million. The affected portfolio houses more than 400 residents, roughly one-third of HomeRise's roughly 1,500 residents. The city plans temporary extensions through the end of 2026 while seeking replacement providers; HomeRise retains other supportive-services contracts reported at approximately $22.6 million and separate property-related funding administered by the Mayor's Office of Housing and Community Development. This is a reported administrative decision and allegations, not a final determination of contract performance, monitoring findings, or provider fault.",
    whyItMatters:
      "Continuity-of-care and resident stability are at risk whenever a large supportive-services provider transitions, even when the change is driven by accountability concerns. The watch question is whether the city can replace providers without displacing residents, losing case-management continuity, or worsening housing retention, eviction, overdose, and mortality outcomes.",
    watch:
      "Executed contracts and formal nonrenewal notices; temporary-extension documents through December 2026; HSH corrective-action plans, monitoring reports, and fiscal findings; the San Francisco Controller audit and any City Attorney investigation records disclosable; replacement-provider solicitation, scoring, selection, and transition documents; property-level staffing ratios and case-management vacancies; wellness-check and incident protocols; resident notices, grievance procedures, continuity-of-care plans, and language-access materials; housing retention, eviction, hospitalization, overdose, death, transfer, and vacancy outcomes during and after transition; and remaining HomeRise agreements and MOHCD property funding.",
    geography: "San Francisco",
    sourceClass:
      "Investigative journalism · city contract and oversight records required · allegations and administrative action distinguished",
    publishedAt: "2026-07-22",
    updatedAt: "2026-07-23T08:45:00-07:00",
    sourceUrl:
      "https://www.sfchronicle.com/bayarea/article/homerise-homeless-housing-san-francisco-22348377.php",
  },
  {
    id: "BE-2026-07-22-029",
    rank: 29,
    status: "NEW",
    title:
      "Federal court certifies classes challenging Berkeley encampment sweeps and disability-accommodation practices",
    summary:
      "On July 14, U.S. District Judge Edward M. Chen granted class certification in part in Prado v. City of Berkeley. The court certified an unhoused-people class for claims challenging seizure and destruction of property under the Fourth and Fourteenth Amendments and California Constitution, and a vehicle-resident subclass challenging Berkeley's categorical denial of disability accommodations from the 72-hour parking rule under Title II of the ADA. Certification was denied for the proposed state-created-danger class. This is a procedural ruling, not a judgment on the merits.",
    whyItMatters:
      "Class certification converts parts of the case from individual disputes into classwide claims capable of producing injunctive relief affecting encampment notice, property handling, vehicle enforcement, and disability accommodations. The result could shape Berkeley policy and provide a litigation model for other Bay Area jurisdictions, but the underlying allegations still must be proven.",
    watch:
      "Merits rulings; motions for preliminary or permanent injunction; any appeal of class certification; settlement discussions; Berkeley policy revisions; records on property storage and destruction; individualized ADA-accommodation procedures; vehicle citations and towing; and whether the city begins publishing compliance data.",
    geography: "Berkeley · Alameda County",
    sourceClass: "Federal court order · civil-rights litigation · merits unresolved",
    publishedAt: "2026-07-14",
    updatedAt: "2026-07-22T13:27:00-07:00",
    sourceUrl:
      "https://docs.justia.com/cases/federal/district-courts/california/candce/3%3A2023cv04537/417854/261",
  },
  {
    id: "BE-2026-07-22-028",
    rank: 28,
    status: "IMPLEMENTATION",
    title:
      "California dedicates $116 million over three years to identify and support students experiencing homelessness",
    summary:
      "California's 2026-27 budget establishes a one-time, three-year competitive grant program totaling $116 million to help schools identify and support students experiencing homelessness. Reporting based on state data says nearly 300,000 California students were identified as homeless in 2024-25, while advocates warn that the total remains an undercount. The investment is the state's first funding stream dedicated specifically to this identification-and-support function.",
    whyItMatters:
      "School data capture forms one of the clearest windows into hidden family and youth homelessness, including students living doubled up, in motels, vehicles, shelters, or unstable arrangements that PIT counts routinely miss. Better identification can unlock transportation, enrollment protections, and other services, but a one-time grant may not create durable local capacity.",
    watch:
      "California Department of Education grant guidance; eligible uses and match requirements; county and district awards; staffing of McKinney-Vento liaisons; annual housing-questionnaire completion; changes in identified-student counts; transportation and attendance outcomes; service connections; geographic equity; spending reports; and whether funding becomes ongoing after three years.",
    geography: "California statewide · Bay Area school districts",
    sourceClass:
      "Education journalism · state budget implementation · district-level outcomes required",
    publishedAt: "2026-07-14",
    updatedAt: "2026-07-22T13:27:00-07:00",
    sourceUrl:
      "https://edsource.org/2026/california-schools-allocate-dedicated-funding-to-identify-homeless-students/762013",
  },
  {
    id: "BE-2026-07-22-027",
    rank: 27,
    status: "IMPLEMENTATION",
    title:
      "California launches a cabinet-level Housing and Homelessness Agency under Secretary Tomiquia Moss",
    summary:
      "California formally launched the California Housing and Homelessness Agency on July 1, with Tomiquia Moss as secretary. The new cabinet-level structure coordinates the Civil Rights Department, Department of Housing and Community Development, California Housing Finance Agency, California Interagency Council on Homelessness, and the new Housing Development and Finance Committee under one agency framework.",
    whyItMatters:
      "The restructuring changes where responsibility sits for affordable-housing finance, homelessness programs, civil-rights enforcement, and statewide performance reporting. Centralization could reduce fragmented oversight, but only if the agency publishes clear authority lines, common outcome measures, enforceable accountability, and transparent interagency data.",
    watch:
      "Final organizational chart and delegated authority; 2026-27 appropriations; agency-wide strategic plan; public dashboards; Cal ICH and HCD reporting changes; Housing Development and Finance Committee rules; civil-rights review of housing and encampment policy; Bay Area grant allocations; audit findings; and whether duplicated programs or reporting systems are consolidated.",
    geography: "California statewide · Bay Area governance relevance",
    sourceClass:
      "Primary state announcement · administrative restructuring · implementation evidence required",
    publishedAt: "2026-07-01",
    updatedAt: "2026-07-22T13:27:00-07:00",
    sourceUrl: "https://housing.ca.gov/news/california-debuts-the-chha/",
  },
  {
    id: "BE-2026-07-22-026",
    rank: 26,
    status: "WATCH",
    title:
      "Major California homelessness contractor pays $3 million settlement tied to housing funds for projects that were not built",
    summary:
      "Step Up on Second agreed to repay $3 million in a partial settlement of a state civil-fraud lawsuit concerning money intended for new homeless housing in Salinas that was not constructed. The California Attorney General's lawsuit also names development partner Shangri-La Industries; Step Up says it was itself a victim of the partner's conduct. Sacramento reporting separately notes that Step Up has received nearly $20 million from that city and has faced audit questions involving data, staffing, and expenditures. The remaining allegations have not been finally adjudicated.",
    whyItMatters:
      "The case connects development finance, nonprofit contracting, and program-performance oversight. It illustrates why Bay Evidence should track not only awards and ribbon cuttings but also land control, construction milestones, disbursements, subcontractors, service staffing, client outcomes, recoveries, and consequences when promised housing is not delivered.",
    watch:
      "Executed settlement agreement; state recovery of funds; remaining claims against Step Up, Shangri-La, and related entities; bankruptcy proceedings; HCD grant controls; status of the Salinas projects; Sacramento contract renewals; audit corrective actions; staffing and case-management records; permanent-housing exits; and whether other jurisdictions review Step Up contracts.",
    geography: "California statewide · contractor-accountability relevance",
    sourceClass:
      "Investigative local journalism · state civil litigation · allegations and settlement distinguished",
    publishedAt: "2026-06-29",
    updatedAt: "2026-07-22T13:27:00-07:00",
    sourceUrl: "https://www.sacbee.com/news/local/article316152763.html",
  },
  {
    id: "BE-2026-07-20-025",
    rank: 25,
    status: "IMPLEMENTATION",
    title:
      "Santa Clara commits up to $6.59 million to a 30-apartment interim housing community for families",
    summary:
      "The Santa Clara City Council unanimously approved an amended agreement committing up to $6.59 million in state Permanent Local Housing Allocation and local housing funds toward seven years of operations for the Santa Clara Family Community near Lawrence Expressway and Benton Street. The Homekey project is planned as 30 apartments with 90 bedrooms, serving up to 36 families with minor children, with 24-hour staffing and quarterly reporting. First occupancy is anticipated in 2027 after remaining permitting and environmental work.",
    whyItMatters:
      "The project adds family-specific interim capacity in a county where families face long shelter waits, but its value depends on whether families actually move through the program into permanent housing rather than cycling through temporary placements. The substantial operating commitment and revised family-only design also create clear accountability measures.",
    watch:
      "Executed amended agreement; building permits and environmental clearance; construction start and completion; final capital and operating budget; quarterly occupancy and demographic reports; average length of stay; exits to permanent housing; returns to homelessness; staffing levels; neighborhood meeting records; and whether the first families enter in 2027.",
    geography: "Santa Clara · Santa Clara County",
    sourceClass: "Local nonprofit journalism · city agreement and Homekey records required",
    publishedAt: "2026-07-16",
    updatedAt: "2026-07-20T00:46:00-07:00",
    sourceUrl:
      "https://sanjosespotlight.com/santa-clara-approves-plans-for-temporary-homeless-housing/",
  },
  {
    id: "BE-2026-07-20-024",
    rank: 24,
    status: "WATCH",
    title:
      "San Rafael pairs a sanctioned-encampment closure with 65 interim cabins and a broader camping ban",
    summary:
      "San Rafael is preparing to move 53 residents of the Mahon Creek Path sanctioned encampment, together with eligible people camping along Andersen Drive, into 65 private cabins at 350 Merrydale Road this fall. At the same time, the City Council prohibited new camping along Andersen Drive and expanded camping restrictions around public properties. Reporting places the interim project cost at about $12.5 million, including $8 million from Marin County, while the existing sanctioned site was supported by a $6 million Encampment Resolution Fund grant.",
    whyItMatters:
      "This is a test of whether an encampment-resolution strategy produces durable indoor placements or simply combines a limited placement opportunity with expanded exclusion zones. The planned cabins offer heat, power, services and private space, but the program is temporary and the site is scheduled to close by June 30, 2029, with an 80-unit affordable-housing redevelopment contemplated afterward.",
    watch:
      "Verified resident census and eligibility list; number of people actually offered and accepting cabins; treatment of people excluded from the original list; opening date and occupancy; service-provider contract; program exits and housing retention; enforcement and property-handling records under the expanded camping ban; the June 2029 closure plan; and entitlements, financing and delivery of the proposed 80 permanent affordable units.",
    geography: "San Rafael · Marin County",
    sourceClass:
      "Bay City News reporting · city, county and Encampment Resolution Fund records required",
    publishedAt: "2026-06-25",
    updatedAt: "2026-07-20T00:46:00-07:00",
    sourceUrl:
      "https://localnewsmatters.org/2026/06/25/san-rafael-bans-new-camping-ahead-of-homeless-relocation/",
  },
  {
    id: "BE-2026-07-19-023",
    rank: 23,
    status: "WATCH",
    title:
      "East Oakland encampment blocks sidewalks near a school, exposing gap between complaints and verified service response",
    summary:
      "Local broadcast reporting describes an East Oakland encampment obstructing sidewalks along a route to school, forcing children into the roadway. Residents and school families raise pedestrian-safety and public-health concerns; city outreach, shelter offers, and housing outcomes for the people living at the site are not yet independently documented.",
    whyItMatters:
      "The evidence question is whether the city's response translates complaints into measurable outreach contacts, shelter offers actually accepted, and housing placements — or only into clearances that displace the encampment down the street. Sidewalk obstruction near a school is a legitimate safety concern; it does not, on its own, establish what happened to the people involved.",
    watch:
      "Route-to-school pedestrian counts and incident reports, OPD and Oakland Public Works service tickets at the location, HSD outreach logs, shelter and safe-parking offers and acceptances, subsequent encampment locations, and any Homekey/PSH placements attributable to this site.",
    geography: "East Oakland · Alameda County",
    sourceClass: "Local broadcast journalism · service and outcome records required",
    publishedAt: "2026-07-16",
    updatedAt: "2026-07-19T04:30:00-07:00",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMiakFVX3lxTE9XQkl0eHZSa0xMT3hMM21WbWV4VUMyQWZrX25BUk1PYWRWREl2SkRweWowUHM3Nms1cVdHcFE2eHJzY1NSVG0walB5Qjl3MFpvM3cySUwzUjdQdTMtcDExaENFZVRTMEEwekHSAW9BVV95cUxPZ0VKVVpZZGhTS0pWOUgwRk1saVlfTFpWQV9Vc0xnek9NX05XYTJsazE4ZTVSWHltWDItZXFfWmdTT0dqalI3T1QySkJIRjlZc0FUcUxDWFJpOHgwVm5XTnJIRE42S2g4Q3QyV3hhREU?oc=5",
  },
  {
    id: "BE-2026-07-19-022",
    rank: 22,
    status: "IMPLEMENTATION",
    title:
      "Governor signs AB 179 in Oakland, restructuring California affordable-housing finance and extending HHAP",
    summary:
      "Broadcast reporting from the Oakland signing describes AB 179 as an affordable-housing finance reform expected to reduce per-unit costs by a reported $60,000–$70,000, seed a $100 million disaster rebuilding fund, and extend the Homeless Housing, Assistance and Prevention (HHAP) program by approximately $900 million in FY2026-27. Primary statutory and budget text is still required to verify scope and definitions.",
    whyItMatters:
      "If enacted as reported, AB 179 shifts both the cost structure of affordable-housing production and the near-term funding runway for county homelessness responses. The evidence question is whether reported per-unit savings and HHAP extension survive the enrolled bill, appropriation schedules, and HCD/CalHFA implementing rules — and whether savings translate into more units delivered to lower-income households, not just lower nominal costs.",
    watch:
      "Enrolled AB 179 text and chaptered date, FY2026-27 Budget Act line items for HHAP and disaster rebuilding, HCD and CalHFA implementing guidance, per-unit cost baselines and methodology, county HHAP round terms, and independent LAO or nonpartisan analysis of the cost-reduction claim.",
    geography: "California · Oakland signing",
    sourceClass:
      "Local broadcast journalism · state law · primary statute and budget verification required",
    publishedAt: "2026-07-14",
    updatedAt: "2026-07-19T04:30:00-07:00",
    sourceUrl:
      "https://www.nbcbayarea.com/news/local/newsom-affordable-housing-bill-oakland/4113424/",
  },
  {
    id: "BE-2026-07-19-021",
    rank: 21,
    status: "IMPLEMENTATION",
    title:
      "Alameda County transfers 8215 MacArthur Blvd. to Black Cultural Zone CDC for $10 for affordable housing",
    summary:
      "The Alameda County Board of Supervisors approved the sale of a surplus East Oakland property at 8215 MacArthur Blvd. to Black Cultural Zone Community Development Corporation for a nominal $10, framed as an affordable-housing and community-wealth-building transfer. Deed restrictions, financing plan, unit count, affordability mix, and delivery timeline remain to be documented.",
    whyItMatters:
      "Public-property transfers at nominal consideration are a durable tool for community-controlled housing, but the public benefit depends on binding deed restrictions, enforceable affordability terms, capital stack feasibility, and delivery. Without those, a $10 sale can become a long-dormant parcel rather than housing.",
    watch:
      "Executed grant deed and deed restrictions, purchase-and-sale conditions, term of affordability, unit mix by AMI, financing sources (LIHTC, HCD, Alameda County A1, city funds), construction and occupancy timeline, community-benefit agreement, and reversion or clawback provisions.",
    geography: "East Oakland · Alameda County",
    sourceClass: "Local nonprofit journalism · county surplus-property records required",
    publishedAt: "2026-07-15",
    updatedAt: "2026-07-19T04:30:00-07:00",
    sourceUrl:
      "https://localnewsmatters.org/2026/07/15/alameda-county-supervisors-approve-sale-of-east-oakland-property-for-affordable-housing/",
  },
  {
    id: "BE-2026-07-19-020",
    rank: 20,
    status: "WATCH",
    title:
      "Concord Valley Motel conversion advances: 12 supportive units for at least ten years, then 13 multifamily units",
    summary:
      "The Concord Planning Commission is considering conversion of the Valley Motel into permanent supportive housing. As reported, the project would operate as 12 supportive-housing units for a minimum of ten years and then convert to 13 multifamily units. Operator identity, service model, staffing, funding stack, and affordability terms after year ten require primary-record verification.",
    whyItMatters:
      "Motel conversions have become a core Bay Area strategy, but their durability depends on operator capacity, funded services, enforceable affordability covenants past the initial term, and honest accounting of per-unit cost escalation and fee waivers. The ten-year supportive-housing horizon and subsequent multifamily conversion make the year-ten transition a key accountability moment.",
    watch:
      "Planning Commission staff report and approved entitlements, operator agreement and service scope, capital funding sources and per-unit costs, entitlement and impact-fee waivers, occupancy and length-of-stay metrics, retention and exit outcomes, and the year-ten conversion terms and tenant protections.",
    geography: "Concord · Contra Costa County",
    sourceClass: "Local journalism · planning and operating records required",
    publishedAt: "2026-07-13",
    updatedAt: "2026-07-19T04:30:00-07:00",
    sourceUrl:
      "https://contracosta.news/2026/07/13/valley-motel-conversion-into-homeless-housing-heads-to-concord-planning-commission/",
  },
  {
    id: "BE-2026-07-19-019",
    rank: 19,
    status: "WATCH",
    title:
      "Antioch weighs Homekey+ decision as residents describe City Hall and railroad-track displacement cycle",
    summary:
      "Members of Antioch's unhoused community urged the City Council to approve a pending Homekey+ housing project after recent clearances at City Hall and along nearby railroad rights-of-way. Reporting describes short-notice clearings, personal-property loss, limited shelter offers, and reappearance of encampments in adjacent locations.",
    whyItMatters:
      "The Homekey+ decision is the concrete accountability moment for whether Antioch converts a rolling displacement cycle into a durable placement pipeline. Evidence must separate what the city announces from what people who were displaced actually receive: notice, storage, shelter offers accepted, and housing placements.",
    watch:
      "Council vote and staff report on the Homekey+ application, HCD award status, notice and property-handling logs for City Hall and railroad clearances, shelter and outreach records, subsequent encampment locations, and post-project occupancy and retention metrics.",
    geography: "Antioch · Contra Costa County",
    sourceClass: "Local broadcast journalism · city and HCD records required",
    publishedAt: "2026-07-02",
    updatedAt: "2026-07-19T04:30:00-07:00",
    sourceUrl:
      "https://www.nbcbayarea.com/news/local/unhoused-urge-antioch-housing-project/4108274/",
  },
  {
    id: "BE-2026-07-19-018",
    rank: 18,
    status: "NEW",
    title:
      "Antioch use-of-force incident during encampment clearing prompts body-camera and review questions",
    summary:
      "Broadcast reporting includes video of an Antioch police officer striking an unhoused woman during an encampment-related interaction; the department states the officer was bitten before the strike. The account, the video, and the departmental record are not yet reconciled in a public review record.",
    whyItMatters:
      "Encampment enforcement can escalate into use-of-force events whose review determines both individual accountability and the operating rules for future clearings. The evidence question is not who tells the more sympathetic story but what the body-worn camera, arrest paperwork, medical records, and independent review actually establish about notice, force options considered, and mental-health response availability.",
    watch:
      "Full body-worn camera footage release, arrest and booking records, Antioch Police Department use-of-force review and any independent oversight review, prosecutor charging decisions, civil claims, encampment clearance notice and property protocols, and mental-health response availability at the time of the incident.",
    geography: "Antioch · Contra Costa County",
    sourceClass: "Local broadcast journalism · police and oversight records required",
    publishedAt: "2026-07-07",
    updatedAt: "2026-07-19T04:30:00-07:00",
    sourceUrl: "https://www.nbcbayarea.com/news/local/antioch-cop-punches-unhoused-woman/4110372/",
  },
  {
    id: "BE-2026-07-19-017",
    rank: 17,
    status: "IMPLEMENTATION",
    title: "Covenant House California expands Oakland youth capacity from 40 to 60 beds",
    summary:
      "Covenant House California opened 20 additional youth-housing beds at its Oakland site, expanding capacity from 40 to 60 for people ages 18–24. Program reporting emphasizes youth-specific case management; independent occupancy, length-of-stay, and exit-to-permanent-housing outcomes are the accountability evidence.",
    whyItMatters:
      "Transitional-age youth are chronically undercounted in PIT counts and underserved in mainstream shelter systems. Additional beds matter only if they are actually filled, retained, and paired with placements into permanent housing — and if LGBTQ+ youth, who are overrepresented in youth homelessness, experience safe and equitable outcomes on-site.",
    watch:
      "Nightly occupancy and utilization, average length of stay, exits to permanent housing versus returns to homelessness, youth-specific funding share (federal RHY, HHAP youth set-aside, county general fund), LGBTQ+ safety and outcome metrics, and staffing ratios.",
    geography: "Oakland · Alameda County",
    sourceClass: "LGBTQ+ community journalism · provider and county youth-system records required",
    publishedAt: "2026-07-08",
    updatedAt: "2026-07-19T04:30:00-07:00",
    sourceUrl:
      "https://www.ebar.com/story/168105/News/Amid%20youth%20homelessness%20crisis%2C%20Covenant%20House%20California%20in%20Oakland%20opens%2020%20new%20beds",
  },
  {
    id: "BE-2026-07-19-016",
    rank: 16,
    status: "WATCH",
    title: "Berkeley budget cuts affect a mental-health crisis team and a homeless shelter",
    summary:
      "Local reporting states that Berkeley's adopted budget reduces two safety-net programs: a mental-health crisis response team and a homeless shelter. Specific dollar amounts, program end dates, and replacement capacity are not established in the headline reporting and require verification against the adopted budget and departmental records.",
    whyItMatters:
      "Crisis response and shelter capacity are load-bearing pieces of the visible homelessness system. Cutting them without documented replacement capacity typically shifts costs onto police response, hospital emergency departments, and street conditions, rather than reducing need.",
    watch:
      "Adopted FY2026-27 Berkeley budget line items, program end dates and staffing reductions, replacement capacity (alternative crisis responders, county behavioral-health capacity), estimated calls diverted or unserved, shelter-bed loss and any offsetting bed additions, and any council reconsideration.",
    geography: "Berkeley · Alameda County",
    sourceClass: "Local journalism · adopted-budget and departmental records required",
    publishedAt: "2026-07-06",
    updatedAt: "2026-07-19T04:30:00-07:00",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMilgFBVV95cUxOSzBCNE1fUldoSGxYMkxCMHlQcWJaZi1ZVjhMV0NMc3BORFdUNXQ2LV9LNW91Y3dSR3JIcnNpbHB1QWMzTlc3TWhlRzJQZXMyRzJudFpWMGFISzdRZ1FqdUFSamZxYlh3ZE1FZk5yOHlHaS02ZDR5V1NpUlpQczc2ZlVLQXJZV0pKLTNuLVJ3NlNaVmN0UXc?oc=5",
  },
  {
    id: "BE-2026-07-18-015",
    rank: 15,
    status: "WATCH",
    title:
      "Half Moon Bay sets rezoning hearing and short compliance timeline after state housing lawsuit",
    summary:
      "New reporting adds Half Moon Bay's response to California's housing-element enforcement action. The city says it has built 144 homes during the current planning cycle, expects to complete required compliance work within roughly 45 days, and has scheduled an August 5 Planning Commission hearing on rezoning measures.",
    whyItMatters:
      "The dispute has shifted from a one-sided enforcement announcement to a testable implementation timeline. The central evidence questions are whether the proposed rezonings satisfy HCD, whether identified sites are economically and legally feasible, and whether claimed production and future capacity translate into homes affordable to lower-income workers and residents facing displacement.",
    watch:
      "The August 5 Planning Commission agenda and staff report, rezoning maps and parcel assumptions, HCD correspondence, the filed petition and case docket, the city's 144-unit production claim by affordability level, builder's-remedy applications, settlement terms, and any court-ordered milestones or penalties.",
    geography: "Half Moon Bay · San Mateo County · Bay Area",
    sourceClass:
      "Local journalism · material update to authoritative state enforcement action · city and court records required",
    publishedAt: "2026-07-18",
    updatedAt: "2026-07-18T08:56:53-07:00",
    sourceUrl: "https://www.sfgate.com/local/article/half-moon-bay-sued-state-22349394.php",
  },
  {
    id: "BE-2026-07-16-014",
    rank: 14,
    status: "WATCH",
    title:
      "San Francisco downtown recovery group expands into office-to-housing conversion strategy",
    summary:
      "The privately funded San Francisco Downtown Development Corp. hired housing-finance specialist Geeta Rao to lead real-estate work focused on converting obsolete offices into housing and other uses. The initiative is framed as a response to persistent downtown vacancy, slow conversion economics, regional affordability pressure, and the need for early demonstration projects.",
    whyItMatters:
      "Office conversion is often presented as a housing-supply solution, but its relevance to homelessness and displacement depends on affordability levels, subsidy requirements, unit delivery, tenant protections, and whether public or philanthropic support produces housing accessible to people with very low incomes. The organization's private funding and close relationship with city government also warrant transparency about project selection and public benefit.",
    watch:
      "Specific conversion sites, financing structures, affordability covenants, public subsidies, development agreements, permitting timelines, acquisition costs, unit counts by income level, displacement protections, and the role of corporate and philanthropic donors in setting priorities.",
    geography: "San Francisco · Bay Area",
    sourceClass:
      "Local real-estate journalism · strategic housing-supply watch requiring project-level records",
    publishedAt: "2026-07-16",
    updatedAt: "2026-07-16T13:15:00-07:00",
    sourceUrl: "https://www.sfchronicle.com/realestate/article/sf-downtown-housing-22348056.php",
  },
  {
    id: "BE-2026-07-16-013",
    rank: 13,
    status: "NEW",
    title:
      "Pacifica seeks overnight parking restrictions at Linda Mar amid vehicle-habitation and sanitation dispute",
    summary:
      "Residents urged Pacifica to close Linda Mar Beach parking lots overnight, citing long-term vehicle habitation, parking congestion, sanitation conditions, and testing that identified human waste as a source of bacterial contamination. The city plans to seek California Coastal Commission authorization, while advocates warn that closure without adequate alternatives may displace people living in vehicles.",
    whyItMatters:
      "The dispute joins coastal access, public-health enforcement, safe-parking capacity, vehicle residency, and displacement into one local policy decision. Closing a public lot can alter where people sleep without reducing homelessness, while contamination findings require careful verification of source, sampling methods, and remedial responsibility.",
    watch:
      "Pacifica's Coastal Commission application and emergency-permit request, water-quality laboratory records, parking-enforcement plans, Safe Parking Permit capacity and eligibility, outreach and relocation offers, vehicle displacement patterns, complaints, citations, towing, and San Mateo County homelessness data.",
    geography: "Pacifica · San Mateo County",
    sourceClass:
      "Local journalism · public-health, coastal-permit, and enforcement records required",
    publishedAt: "2026-07-16",
    updatedAt: "2026-07-16T13:15:00-07:00",
    sourceUrl: "https://www.sfgate.com/local/article/linda-mar-parking-closure-22346829.php",
  },
  {
    id: "BE-2026-07-14-012",
    rank: 12,
    status: "WATCH",
    title: "San Francisco advances a two-year homelessness and supportive-housing spending plan",
    summary:
      "San Francisco supervisors considered a Department of Homelessness and Supportive Housing expenditure plan totaling approximately $23.1 million for 2026–27 and $23.4 million for the following year. Reporting states that portions of the plan may support more than 1,200 additional supportive-housing units and related services.",
    whyItMatters:
      "The headline allocation does not by itself establish how many units will be newly created, leased, preserved, repaired, or occupied. The plan should be evaluated through appropriation schedules, funding sources, unit definitions, implementation dates, service contracts, placement timelines, and measurable housing-retention outcomes.",
    watch:
      "Final Board action, Department of Homelessness and Supportive Housing expenditure schedules, General Fund contributions, project and provider allocations, definitions behind the 1,200-unit estimate, unit opening dates, occupancy, placement duration, service levels, and housing-retention outcomes.",
    geography: "San Francisco",
    sourceClass:
      "Local broadcast journalism · budget, legislative, and departmental records required",
    publishedAt: "2026-07-14",
    updatedAt: "2026-07-16T13:15:00-07:00",
    sourceUrl:
      "https://www.nbcbayarea.com/news/local/san-francisco-homelessness-supportive-housing-spending-plan/4113399/",
  },
  {
    id: "BE-2026-07-16-011",
    rank: 11,
    status: "WATCH",
    title:
      "Concentrated AI wealth creates a new San Francisco displacement and fiscal-policy watch",
    summary:
      "New reporting examines how anticipated OpenAI and Anthropic liquidity events could concentrate extraordinary employee wealth in San Francisco while rents and home prices rise and broader technology employment remains below earlier boom levels. The article presents both displacement warnings and cautions against attributing current housing-market changes to AI alone.",
    whyItMatters:
      "A narrow wealth boom can increase housing demand and political influence without producing broad employment growth or equivalent municipal revenue. The evidence question is whether San Francisco is entering a distinct AI-driven displacement cycle, a post-pandemic market recovery, or some combination of both.",
    watch:
      "Official technology employment and wage data, rent and sale-price distributions, eviction notices, migration and rent-burden measures, business-tax receipts, company liquidity events, philanthropic commitments, and research separating AI-sector effects from broader housing-market recovery.",
    geography: "San Francisco · Bay Area",
    sourceClass:
      "Business and technology journalism · analytical watch requiring primary-data corroboration",
    publishedAt: "2026-07-16",
    updatedAt: "2026-07-16T08:32:00-07:00",
    sourceUrl: "https://www.businessinsider.com/san-francisco-billionaires-anthropic-openai-wealth-gap-2026-7",
  },
  {
    id: "BE-2026-07-15-010",
    rank: 10,
    status: "NEW",
    title: "San Francisco approves drug-free rules for newly city-funded supportive housing",
    summary:
      "The San Francisco Board of Supervisors approved legislation requiring newly city-funded permanent supportive-housing facilities to adopt drug-free policies. Reporting states that the amended measure allows eviction after repeated illicit-drug use, excludes a single relapse, and requires offers of alternative resources.",
    whyItMatters:
      "The policy creates a consequential local test of recovery-oriented housing inside a system historically governed by Housing First principles. Its practical effects will depend on due process, alternative-placement capacity, implementation rules, and whether residents retain housing or return to homelessness after enforcement.",
    watch:
      "Final ordinance text, mayoral action, effective date, implementing guidance, affected-site inventory, lease and grievance procedures, eviction and transfer outcomes, shelter placements, housing retention, overdose and relapse indicators, and compatibility with state-funded supportive-housing rules.",
    geography: "San Francisco",
    sourceClass: "Local policy journalism · legislative file and implementation records required",
    publishedAt: "2026-07-15",
    updatedAt: "2026-07-15T08:34:00-07:00",
    sourceUrl:
      "https://www.sfchronicle.com/sf/article/drug-free-policy-city-funded-supportive-housing-22344024.php",
  },
  {
    id: "BE-2026-07-14-009",
    rank: 9,
    status: "NEW",
    title:
      "Oakland finalizes a seller-financed Coliseum transaction with long-tail fiscal and redevelopment risk",
    summary:
      "Oakland finalized a $125 million sale structure for its Coliseum interest. Reporting indicates $50 million is due up front, while $60 million for the stadium and a $15 million permit-linked payment are deferred over seven years with interest; operating responsibility is expected to transfer at closing.",
    whyItMatters:
      "The transaction changes Oakland's near-term budget position and transfers a major East Oakland public asset into a long redevelopment process. Deferred consideration, permit contingencies, maintenance savings, community-benefit obligations, housing commitments, and default protections will determine whether the deal produces durable public value.",
    watch:
      "Executed purchase agreements, closing documents, payment security, interest terms, default and reversion clauses, permit milestones, affordable-housing commitments, community-benefit agreements, environmental review, infrastructure obligations, and Coliseum Authority records.",
    geography: "Oakland · Alameda County · East Oakland",
    sourceClass: "Local journalism · executed agreements and public records required",
    publishedAt: "2026-07-14",
    updatedAt: "2026-07-14T08:29:00-07:00",
    sourceUrl:
      "https://www.sfchronicle.com/bayarea/article/coliseum-sale-catch-delayed-payments-22343254.php",
  },
  {
    id: "BE-2026-07-09-008",
    rank: 8,
    status: "WATCH",
    title: "Multistate litigation challenges HUD's shift away from permanent-housing funding",
    summary:
      "A coalition of states filed suit alleging that HUD unlawfully redirected a $1.3 billion funding opportunity toward transitional housing and supportive services after Congress protected existing permanent-housing projects from an earlier proposed restriction.",
    whyItMatters:
      "Continuum of Care systems across California depend on federal funding architecture that has historically supported permanent supportive housing. A judicial ruling or administrative reversal could affect renewal stability, project design, provider planning, and the balance between permanent housing, transitional programs, and services-only awards.",
    watch:
      "The filed complaint, participating states, venue and docket, preliminary-injunction motions, HUD's funding notice and amendments, California participation, Bay Area CoC exposure, renewal protections, and award timelines.",
    geography: "United States · California and Bay Area Continuums of Care",
    sourceClass: "Legal development reported by journalism · complaint and HUD notice required",
    publishedAt: "2026-07-09",
    updatedAt: "2026-07-14T08:29:00-07:00",
    sourceUrl:
      "https://www.myjournalcourier.com/news/article/illinois-sues-us-department-permanent-housing-22337225.php",
  },
  {
    id: "BE-2026-07-12-007",
    rank: 7,
    status: "NEW",
    title:
      "Alameda County budget intervention averts safety-net layoffs and preserves behavioral-health capacity",
    summary:
      "Alameda County allocated $19.3 million in its 2026–27 budget to Alameda Health System, prompting the system to cancel 92 planned layoffs and temporarily preserve a behavioral-health program that had been scheduled to close.",
    whyItMatters:
      "The intervention exposes the direct operational link between county budgeting, federal Medicaid pressure, safety-net staffing, and behavioral-health capacity. It also creates a near-term accountability question because the reported program extension runs only through October 31.",
    watch:
      "Final adopted budget schedules, Alameda Health System board materials, program-level staffing and service metrics, the October 31 continuation deadline, Medicaid revenue assumptions, and any renewed reductions or restructuring proposals.",
    geography: "Alameda County · Oakland · East Bay",
    sourceClass: "Local journalism · county budget and health-system records required",
    publishedAt: "2026-07-10",
    updatedAt: "2026-07-12T08:37:00-07:00",
    sourceUrl:
      "https://www.sfchronicle.com/health/article/alameda-health-layoffs-averted-22338195.php",
  },
  {
    id: "BE-2026-07-11-006",
    rank: 6,
    status: "NEW",
    title: "New disclosures widen the East Bay waste-contract corruption inquiry",
    summary:
      "New reporting identified another Alameda County official who accepted consulting income from California Waste Solutions while the company held major public contracts and was already connected to a federal corruption investigation involving Oakland political figures.",
    whyItMatters:
      "The disclosures raise broader procurement, disclosure, lobbying, sponsorship, and conflict-of-interest questions around a contractor operating across East Bay government. The next evidence step is documentary: Form 700 filings, contracts, amendments, invoices, sponsorship records, communications, and procurement scoring.",
    watch:
      "Federal filings, amended disclosure forms, Alameda County ethics review, Oakland and county contract records, subcontractors, sponsorship agreements, and any new indictments or plea filings.",
    geography: "Oakland · Alameda County · East Bay",
    sourceClass: "Local investigative journalism · records follow-up required",
    publishedAt: "2026-07-10",
    updatedAt: "2026-07-11T08:10:00-07:00",
    sourceUrl:
      "https://www.sfchronicle.com/eastbay/article/california-waste-solutions-shawn-wilson-22339745.php",
  },
  {
    id: "BE-2026-07-10-005",
    rank: 5,
    status: "IMPLEMENTATION",
    title: "21st Century ROAD to Housing Act becomes law after presidential non-signature",
    summary:
      "The 21st Century ROAD to Housing Act became law on July 11, 2026, after President Trump neither signed nor vetoed the measure within the constitutional presentment period. The enacted package combines housing-supply, permitting, manufactured-housing, financing, and institutional-investor provisions.",
    whyItMatters:
      "The policy question has shifted from enactment to execution. HUD guidance, appropriations, rulemaking, grant design, and treatment of controversial institutional-investor provisions will determine the law's practical effect on housing production, renters, and affordability.",
    watch:
      "Official public-law publication, HUD implementation guidance, appropriations, rulemaking, grant notices, litigation, and any administrative delay or narrowing of the enacted provisions.",
    geography: "United States · California and Bay Area implications",
    sourceClass:
      "National journalism · enacted federal legislation · official public-law text still required",
    publishedAt: "2026-07-11",
    updatedAt: "2026-07-13T08:47:00-07:00",
    sourceUrl:
      "https://www.theguardian.com/us-news/2026/jul/10/housing-bill-becomes-law-without-trump-veto",
  },
  {
    id: "BE-2026-07-10-003",
    rank: 3,
    status: "WATCH",
    title: "San Francisco turns to private capital for supportive-housing repairs",
    summary:
      "$7 million in privately raised funds will support repairs across 63 nonprofit-operated supportive-housing buildings. Reporting identified a roughly 9% vacancy rate in May 2026 and a 163-day median placement process.",
    whyItMatters:
      "Vacant supportive-housing units during a homelessness crisis can reveal capital deterioration, inspection delays, contracting friction, staffing shortages, or referral-system failures.",
    watch:
      "Property-level awards, repair completion dates, vacancy definitions, unit-return-to-service metrics, and referral-to-move-in times.",
    geography: "San Francisco",
    sourceClass: "Local journalism · corroboration targets identified",
    publishedAt: "2026-06-26",
    updatedAt: "2026-07-10T11:00:00-07:00",
    sourceUrl:
      "https://www.sfchronicle.com/sf/article/supportive-housing-private-funding-22311924.php",
  },
  {
    id: "BE-2026-07-10-002",
    rank: 2,
    status: "IMPLEMENTATION",
    title: "Transit-oriented zoning rules materially change across much of the Bay Area",
    summary:
      "SB 79 took effect July 1, expanding housing capacity near qualifying transit stations in designated urban transit counties, including Alameda, San Francisco, San Mateo, and Santa Clara.",
    whyItMatters:
      "The law changes development capacity near major transit, with potential effects on land values, displacement pressure, affordable-housing negotiations, infrastructure demand, and construction geography.",
    watch:
      "Local implementing ordinances, alternative plans, exemption maps, demolition applications, transit-agency land dispositions, and early development filings.",
    geography: "Alameda · San Francisco · San Mateo · Santa Clara",
    sourceClass: "State law · implementation watch",
    publishedAt: "2025-10-10",
    updatedAt: "2026-07-10T10:30:00-07:00",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB79",
  },
  {
    id: "BE-2026-07-10-001",
    rank: 1,
    status: "IMPLEMENTATION",
    title:
      "California housing, homelessness, and behavioral-health governance enters a new implementation phase",
    summary:
      "California's cabinet-level housing and homelessness reorganization is now in its implementation period while Behavioral Health Services Act requirements reshape county spending priorities for housing and intensive treatment.",
    whyItMatters:
      "Agency reorganization and county behavioral-health financing now create a connected accountability question: who controls funds, what is purchased, what capacity comes online, and what outcomes are reported.",
    watch:
      "Nine-county BHSA plans, housing allocations, contracts, enforcement notices, implementation benchmarks, and the distinction between permanent housing, temporary placements, and institutional capacity.",
    geography: "California · nine Bay Area counties",
    sourceClass: "State policy · county implementation watch",
    publishedAt: "2026-07-01",
    updatedAt: "2026-07-10T10:00:00-07:00",
  },
  {
    id: "BE-2026-08-22-041",
    rank: 41,
    status: "WATCH",
    title: "Bay Area homelessness declines in several 2026 counts, but housing security remains unresolved",
    summary:
      "A May–August 2026 review of official Point-in-Time results, government releases, research, and reputable reporting finds meaningful declines in Alameda County and Oakland, with a broader regional decline across several reporting counties. The evidence is uneven: San Mateo and Napa rose, San Francisco changed its counting method and reported an increase in family homelessness, Berkeley sweep litigation foregrounded disability and property rights, Richmond continued temporary supportive housing, and Antioch rejected a major Homekey+ proposal. The synthesis concludes that the region is managing scarcity rather than ending it.",
    whyItMatters:
      "The headline change is visible homelessness, not proof that housing insecurity has been solved. The relevant accountability test is whether people move into durable housing, whether returns to homelessness fall, whether families and people with disabilities are protected during transitions, whether public funds produce completed and occupied units, and whether temporary programs become permanent exits.",
    watch:
      "Final 2026 PIT reports and methodology appendices for all nine counties; sheltered versus unsheltered changes; county HMIS inflow, exits, returns, and retention; permanent-housing and rental-assistance placements; encampment closure and displacement records; Berkeley litigation; Richmond temporary-housing expiration; Antioch’s alternative plan after rejecting Homekey+; and exposure to federal funding changes.",
    geography: "Bay Area · nine-county regional relevance",
    sourceClass: "Bay Evidence synthesis · official counts, government records, university research, and reputable journalism",
    publishedAt: "2026-08-22",
    updatedAt: "2026-08-22T20:00:00-07:00",
    sourceUrl: "https://docs.google.com/document/d/1ZjnFMI58v63R69dqQ8cTdQLgU-exfHgnVI1fMvn8N5c/edit",
  },
];
