export type NewsArticleType = "reporting" | "analysis" | "commentary" | "documentary";

export type NewsArchiveItem = {
  id: string;
  publishedAt: string; // YYYY-MM-DD
  title: string;
  publisher: string;
  geography: string;
  county: string; // Bay Area county or "California" / "Regional"
  topic: string;
  articleType: NewsArticleType;
  sourceUrl: string;
  intakeSource: "IFTTT · Google News RSS" | "Manual editorial review";
  editorNote?: string;
};

/**
 * News Archive
 * -----------------------------------------------------------------
 * Intake from an IFTTT → Google News RSS pipeline and manual editorial review,
 * then filtered by a human editor for
 * regional relevance and obvious false positives (Oakland County MI,
 * Richmond Hill ON, hazmat shelter-in-place, Concord NH, and duplicate
 * CBS Antioch City Hall camp posts). Inclusion here is a relevance
 * signal, not an endorsement of the underlying reporting.
 */
export const NEWS_ARCHIVE: NewsArchiveItem[] = [
  // ---------- SEPTEMBER 2026 ----------
  {
    id: "NA-2026-09-29-075",
    publishedAt: "2026-09-29",
    title: "AB 1924 — Statewide homelessness prevention strategy",
    publisher: "California Legislative Information",
    geography: "California · Bay Area",
    county: "California",
    topic: "Homelessness prevention · State planning · Metrics · Agency coordination",
    articleType: "analysis",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1924",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary enacted text. The law requires a statewide strategy by July 1, 2028, but makes no appropriation and limits agency plans to existing authority, activities, data and resources. Planning is not implementation or an outcome.",
  },
  {
    id: "NA-2026-09-29-074",
    publishedAt: "2026-09-29",
    title: "AB 1556 — Recovery housing: funding",
    publisher: "California Legislative Information",
    geography: "California · Bay Area",
    county: "California",
    topic: "Recovery housing · Housing First · State funding eligibility · Tenant safeguards",
    articleType: "analysis",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1556",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary enacted text. The law defines conditions for state funding eligibility; it contains no appropriation or award and does not establish new bed capacity, service delivery or outcomes.",
  },
  {
    id: "NA-2026-09-29-073",
    publishedAt: "2026-09-29",
    title: "AB 1294 — Real property tax: welfare exemption: moderate-income housing",
    publisher: "California Legislative Information",
    geography: "Alameda County · San Francisco · California",
    county: "Regional",
    topic: "Moderate-income housing · Property tax · Nonprofit housing · Pilot program",
    articleType: "analysis",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1294",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary enacted text. The partial exemption applies only to qualifying 2027–2029 construction or conversions and lasts 15 lien dates. The statute makes no appropriation and expressly provides no state reimbursement for local property-tax revenue losses.",
  },
  {
    id: "NA-2026-09-29-072",
    publishedAt: "2026-09-29",
    title: "SB 328 — California Environmental Quality Act: exempt surplus land",
    publisher: "California Legislative Information",
    geography: "Concord · Contra Costa County",
    county: "Contra Costa",
    topic: "Concord Naval Weapons Station · Surplus land · CEQA · Affordable housing",
    articleType: "analysis",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB328",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary enacted urgency statute. It changes surplus-land and environmental-review rules subject to affordability and reporting conditions; it is not a disposition agreement, project approval, financing commitment, construction start or unit completion.",
  },
  {
    id: "NA-2026-09-29-071",
    publishedAt: "2026-09-29",
    title: "Governor Newsom signs housing legislation",
    publisher: "Office of Governor Gavin Newsom",
    geography: "California · Bay Area",
    county: "California",
    topic: "Housing legislation · Homelessness policy · Bill package",
    articleType: "reporting",
    sourceUrl: "https://www.gov.ca.gov/2026/09/29/governor-newsom-signs-housing-legislation-cementing-californias-record-progress-to-reduce-unsheltered-homelessness-and-build-more-homes/",
    intakeSource: "Manual editorial review",
    editorNote:
      "Institutional announcement used to identify the signing package. Bay Evidence checked operative provisions against the enrolled texts. The announcement's broader production and homelessness-performance claims are institutional claims, not independent proof of causation.",
  },
  {
    id: "NA-2026-09-29-070",
    publishedAt: "2026-09-29",
    title: "Opportunities for Using Vacant, Underutilized, Surplus, and other Public Properties for Housing and other Public Purposes",
    publisher: "San Francisco Budget and Legislative Analyst’s Office",
    geography: "San Francisco",
    county: "San Francisco",
    topic: "Public land · Affordable housing · Joint development · Asset management",
    articleType: "analysis",
    sourceUrl: "https://www.sf.gov/documents/63941/BLA.Underutilized_Property.092926.pdf",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary official report. The 147 properties met preliminary screening criteria and warrant further review; inclusion is not a finding that a parcel is surplus, available, legally entitled for housing, feasible, funded, recommended or approved for redevelopment.",
  },
  {
    id: "NA-2026-09-29-069",
    publishedAt: "2026-09-29",
    title: "Map: These publicly owned properties could become S.F. housing",
    publisher: "San Francisco Chronicle",
    geography: "San Francisco",
    county: "San Francisco",
    topic: "Public land · Housing policy · City Hall",
    articleType: "reporting",
    sourceUrl: "https://www.sfchronicle.com/sf/article/public-land-housing-map-22448115.php",
    intakeSource: "Manual editorial review",
    editorNote:
      "Alyce McFadden reports on the BLA inventory and recommendations. Bay Evidence independently checked the official report: 147 is a screening count, not a count of available, approved, funded or buildable housing sites.",
  },
  {
    id: "NA-2026-09-29-068",
    publishedAt: "2026-09-29",
    title: "Proposed second amendment — Conard House supportive-housing hotel agreement",
    publisher: "San Francisco Board of Supervisors",
    geography: "San Francisco",
    county: "San Francisco",
    topic: "Permanent supportive housing · Contracts · Property management · Support services",
    articleType: "analysis",
    sourceUrl: "https://sfgov.legistar.com/LegislationDetail.aspx?GUID=21C38B47-46C4-4C5C-B683-006B06671973&ID=8219356&Options=&Search=",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary introduced resolution. It proposes a $9,997,868 increase and a new $32,803,756 not-to-exceed total through June 30, 2029. Committee action, board approval, execution, obligation, expenditure, service outputs and resident outcomes remain pending.",
  },
  {
    id: "NA-2026-09-23-067",
    publishedAt: "2026-09-23",
    title: "Proposed FY 2026–27 Alameda Winter Warming Shelter agreement",
    publisher: "City of Alameda",
    geography: "Alameda · Alameda County",
    county: "Alameda",
    topic: "Seasonal shelter · Hotel vouchers · Case management · Proposed agreement",
    articleType: "analysis",
    sourceUrl: "https://alameda.legistar.com/LegislationDetail.aspx?FullText=1&GUID=0EBA370D-9B37-4F7A-B552-8AC718DFB997&ID=8238215&Options=&Search=",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary staff recommendation scheduled for October 6 council consideration. The proposed $275,000 not-to-exceed agreement and up-to-25 nightly capacity are not authorization, contract execution, expenditure, 25 permanent beds, 25 unique people served or housing outcomes.",
  },
  {
    "id": "NA-2026-09-27-066",
    "publishedAt": "2026-09-27",
    "title": "Governor Newsom issues legislative update 9.27.2026",
    "publisher": "Office of Governor Gavin Newsom",
    "geography": "California · Bay Area",
    "county": "California",
    "topic": "Housing policy · Youth housing · Medi-Cal community supports · Eviction data · Land use",
    "articleType": "analysis",
    "sourceUrl": "https://www.gov.ca.gov/2026/09/27/governor-newsom-issues-legislative-update-9-27-2026/",
    "intakeSource": "Manual editorial review",
    "editorNote": "Official signing announcement now cross-checked against chaptered texts: AB 1573 (Chapter 524), AB 2118 (Chapter 579), AB 2162 (Chapter 582), AB 2348 (Chapter 600) and SB 1160 (Chapter 681). Enactment is verified; implementation, appropriations where separately required, service delivery, housing production, eviction reduction and housing outcomes are not."
  },
  {
    "id": "NA-2026-09-18-065",
    "publishedAt": "2026-09-18",
    "title": "The 2026–27 California Spending Plan: Housing, Homelessness, and Local Government",
    "publisher": "California Legislative Analyst’s Office",
    "geography": "California · Bay Area",
    "county": "California",
    "topic": "State budget · HHAP · Affordable housing · Tax credits · Agency reorganization",
    "articleType": "analysis",
    "sourceUrl": "https://lao.ca.gov/publications/report/5199",
    "intakeSource": "Manual editorial review",
    "editorNote": "Official nonpartisan fiscal analysis. It documents $890 million total for HHAP round 7, $200 million one-time General Fund for the Multifamily Housing Program and $500 million in additional state low-income housing tax-credit authority. These are distinct authorization and appropriation stages—not proof of Bay Area allocation, award, receipt, expenditure, completed housing, placements or outcomes."
  },
  {
    id: "NA-2026-09-23-064",
    publishedAt: "2026-09-23",
    title: "SB 113: Bay Area housing and homelessness pass-through appropriations",
    publisher: "California Legislative Information",
    geography: "San Francisco Bay Area",
    county: "Regional",
    topic: "State budget · Appropriations · Affordable housing · Shelter · Homelessness services",
    articleType: "analysis",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB113",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary enacted budget text. Bay Evidence identified $27.34 million across 13 Bay Area allocations in amended item 2240-107-0001. This is appropriation and pass-through direction—not proof of recipient receipt, a grant or contract, encumbrance, expenditure, completed capacity, service delivery, placement, displacement prevention, retention, or other outcomes.",
  },
  {
    id: "NA-2026-09-26-063",
    publishedAt: "2026-09-26",
    title: "AB 1775: Veterans Housing and Supportive Services Grant Program",
    publisher: "California Legislative Information",
    geography: "California · Bay Area veterans",
    county: "California",
    topic: "Veterans · Housing supports · State grant authority · Appropriation pending",
    articleType: "analysis",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1775",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary chaptered statute. Chapter 467 adds Military and Veterans Code section 886 and directs the Department of Veterans Affairs to establish a grant program, subject to legislative appropriation. The law is non-appropriation: no funding amount, award, provider contract, delivered service, placement, or outcome is established.",
  },
  {
    id: "NA-2026-09-18-062",
    publishedAt: "2026-09-18",
    title: "FY 2026 Continuum of Care Competition and Youth Homelessness Demonstration Program Grants NOFO — reopened",
    publisher: "U.S. Department of Housing and Urban Development",
    geography: "United States · Bay Area Continuums of Care",
    county: "Regional",
    topic: "Continuum of Care · Federal funding · Application deadline · Litigation implementation",
    articleType: "analysis",
    sourceUrl: "https://simpler.grants.gov/opportunity/18c6dc79-e5dd-42e9-aca5-b35c5d26eded",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary federal grant listing, version 5, last updated September 18. Applications close September 30 at 8 p.m. Eastern. The listed $4.04 billion program total and 7,000 expected awards are competition parameters—not awards, obligations, expenditures, final litigation outcomes, or evidence of housing effects.",
  },
  {
    id: "NA-2026-09-23-061",
    publishedAt: "2026-09-23",
    title: "Towards culturally safe holistic healthcare for Indigenous peoples experiencing homelessness in Montréal",
    publisher: "BMC Health Services Research",
    geography: "Montréal · Quebec · Canada",
    county: "Regional",
    topic: "Indigenous homelessness · Cultural safety · Healthcare delivery · Mixed-methods research",
    articleType: "analysis",
    sourceUrl: "https://link.springer.com/article/10.1186/s12913-026-15574-z",
    intakeSource: "Manual editorial review",
    editorNote:
      "International comparative evidence, not a Bay Area estimate. The single-hospital mixed-methods study combined 151 staff survey responses with 19 interviews. Nonprobability sampling, a 29% survey response, possible social-desirability and selection bias, and the absence of patient outcome measures preclude causal or effectiveness claims.",
  },
  {
    id: "NA-2026-09-21-059",
    publishedAt: "2026-09-21",
    title: "Harm Reduction Vending Machines in Supportive Housing for Veterans",
    publisher: "JAMA Network Open",
    geography: "San Francisco Bay Area",
    county: "Regional",
    topic: "Permanent supportive housing · Veterans · Harm reduction · Qualitative research",
    articleType: "analysis",
    sourceUrl: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2854267",
    intakeSource: "Manual editorial review",
    editorNote:
      "Peer-reviewed qualitative study of 44 veteran residents and 16 staff across six Bay Area supportive-housing buildings. Participants described access, safety, health, and community themes plus privacy, stigma, enabling, and placement concerns. The purposive, self-reported, single-system study measured perceptions—not overdose, infection, service-use, cost, housing, or causal effects.",
  },
  {
    id: "NA-2026-09-21-058",
    publishedAt: "2026-09-21",
    title: "Proclamation of a State of Emergency for 2026–27 El Niño preparedness",
    publisher: "State of California",
    geography: "California · Bay Area",
    county: "California",
    topic: "Extreme weather · Emergency preparedness · Homelessness · Shelter planning",
    articleType: "analysis",
    sourceUrl: "https://www.gov.ca.gov/wp-content/uploads/2026/09/SIGNED_Super-El-Nino-SOE-9-21-26.pdf",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary signed proclamation. It declares a statewide emergency, identifies people experiencing homelessness as facing disproportionate risk, and directs preparedness that includes possible shelter support. It does not itself open shelters, mandate local outreach, identify capacity, appropriate homelessness-specific money, or establish future storm impacts.",
  },
  {
    id: "NA-2026-09-20-060",
    publishedAt: "2026-09-20",
    title: "SB 802: Sacramento regional housing and homelessness joint powers authority",
    publisher: "California Legislative Information",
    geography: "Sacramento County · California",
    county: "California",
    topic: "Regional governance · Continuum of Care · Homelessness coordination · State law",
    articleType: "analysis",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB802",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary chaptered statute, Chapter 417. It requires six Sacramento-region governments to establish a joint powers authority by January 1, 2028, and assigns specified regional coordination and Continuum of Care functions. It provides no appropriation, housing unit, shelter bed, contract award, expenditure, or demonstrated outcome, and local governments retain final control over their own funds, programs, and land-use decisions.",
  },
  {
    id: "NA-2026-09-16-056",
    publishedAt: "2026-09-16",
    title: "Order granting HUD's motion for a stay pending appeal in FY 2026 Continuum of Care litigation",
    publisher: "U.S. Court of Appeals for the First Circuit",
    geography: "United States · Santa Clara County and Bay Area CoCs",
    county: "Regional",
    topic: "Continuum of Care · Federal funding · Litigation · Homelessness policy",
    articleType: "analysis",
    sourceUrl: "https://fingfx.thomsonreuters.com/gfx/legaldocs/myvmromropr/09162026hud.pdf",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary interim order in Nos. 26-1922 and 26-1923. It stays the operative effect of the district court judgment while appeal proceeds and lets HUD implement the $1.3 billion set-aside for now. It is not a final merits ruling, grant award, expenditure, or program evaluation.",
  },
  {
    id: "NA-2026-09-15-057",
    publishedAt: "2026-09-15",
    title: "$1M Grant for Workforce Development and Interim Housing Pilot Project",
    publisher: "City of Oakland",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Workforce development · Interim housing · Philanthropic grant · Program design",
    articleType: "analysis",
    sourceUrl: "https://oakland.legistar.com/LegislationDetail.aspx?GUID=060F8EFA-D0D5-448E-AD65-9243D1072678&ID=8197219&Options=&Search=",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary adopted resolution and staff report. Resolution 91319 C.M.S. accepts and appropriates up to $1 million for an approximately 20-person pilot and authorizes acceptance of up to $2 million more. The additional authority is not an award. The estimated $2.50 million budget is not fully financed, and final design, partner awards, enrollment, expenditure, employment, and housing outcomes remain pending.",
  },
  {
    id: "NA-2026-09-15-055",
    publishedAt: "2026-09-15",
    title: "Berkeley begins clearing massive Eighth and Harrison homeless encampment",
    publisher: "San Francisco Chronicle",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Encampment closure · Disability accommodations · Public health · Housing outcomes",
    articleType: "reporting",
    sourceUrl: "https://www.sfchronicle.com/bayarea/article/berkeley-encampment-closure-22433480.php",
    intakeSource: "Manual editorial review",
    editorNote:
      "Reporting documents the first day of closure and court-ordered disability accommodations. It does not establish permanent-housing placements. Berkeley's June 10 public-health memo says two severe human leptospirosis cases occurred in a rat-infested RV about one mile away, not at Harrison, and reports no evidence of human cases or rat-to-dog transmission at Harrison.",
  },
  {
    id: "NA-2026-09-14-054",
    publishedAt: "2026-09-14",
    title: "AB 2161: Health care coverage",
    publisher: "California Legislative Information",
    geography: "California · direct Bay Area Medi-Cal relevance",
    county: "California",
    topic: "Medi-Cal · Coverage safeguards · Community-engagement rules · Housing instability",
    articleType: "analysis",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB2161",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary chaptered statute, Chapter 209. The law adds data-confirmation, notice, verification-period, good-cause, and alternative-eligibility safeguards for implementation of a federal rule no sooner than January 1, 2027. It does not repeal the federal requirement, appropriate implementation money, or establish enrollment outcomes.",
  },
  {
    id: "NA-2026-09-14-053",
    publishedAt: "2026-09-14",
    title: "AB 2766: Postsecondary education: students experiencing homelessness",
    publisher: "California Legislative Information",
    geography: "California · Bay Area public colleges and universities",
    county: "California",
    topic: "Student homelessness · Campus housing · Foster youth · Financial aid",
    articleType: "analysis",
    sourceUrl: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB2766",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary chaptered statute, Chapter 216. It changes priority, application, payment-timing, and break-housing protections where campus housing exists. It creates no new beds, makes no appropriation, and applies specified UC provisions only if the Regents adopt a resolution.",
  },
  {
    id: "NA-2026-09-11-052",
    publishedAt: "2026-09-11",
    title: "Continuum of Care Program: Request for Information on Incentives and Competitive Bonuses",
    publisher: "U.S. Department of Housing and Urban Development",
    geography: "United States · direct Bay Area funding relevance",
    county: "Regional",
    topic: "Continuum of Care · Federal funding · Rulemaking · Homelessness policy",
    articleType: "analysis",
    sourceUrl: "https://www.govinfo.gov/content/pkg/FR-2026-09-11/html/2026-18555.htm",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary Federal Register notice, 91 FR 57901–57915, docket FR-6628-N-01. Comments are due October 13, 2026. The notice proposes future incentives but expressly does not create a new CoC component, eligible activity, award, or current grant change. HUD's claims about program effects remain agency determinations requiring independent appraisal.",
  },
  {
    id: "NA-2026-09-10-051",
    publishedAt: "2026-09-10",
    title: "Mayor Lurie Unveils Sweeping Package With Immediate Actions to Address San Francisco’s Rent Emergency",
    publisher: "City and County of San Francisco",
    geography: "San Francisco",
    county: "San Francisco",
    topic: "Tenant protections · Eviction prevention · Emergency Housing Vouchers",
    articleType: "reporting",
    sourceUrl:
      "https://www.sf.gov/news-mayor-lurie-unveils-sweeping-package-with-immediate-actions-to-address-san-franciscos-rent-emergency",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary mayoral announcement. Six ordinances are proposed, not enacted. More than $30 million is described across counsel, voucher support, and education; verify legislative files, funding instruments, votes, effective dates, expenditure, households served, and housing-retention outcomes.",
  },
  {
    id: "NA-2026-09-09-050",
    publishedAt: "2026-09-09",
    title: "$27 Million in Tax Credits Clears Path for Affordable Housing at Former Coast Guard Site",
    publisher: "County of Marin",
    geography: "Point Reyes Station · Marin County",
    county: "Marin",
    topic: "Affordable housing finance · LIHTC · Construction pipeline",
    articleType: "reporting",
    sourceUrl:
      "https://www.marincounty.gov/news-releases/27-million-tax-credits-clears-path-affordable-housing-former-coast-guard-site",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary county project announcement. The county says the award will generate approximately $27 million in equity for 54 permanently affordable homes. Verify the TCAC award and financial closing; construction is targeted for 2027 and occupancy for 2028.",
  },
  {
    id: "NA-2026-09-10-049",
    publishedAt: "2026-09-10",
    title: "Request for Qualifications for Homelessness Services 2026–2028",
    publisher: "City of Oakland",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Homelessness contracts · Provider qualification · Procurement",
    articleType: "reporting",
    sourceUrl:
      "https://www.oaklandca.gov/Community/The-Unhoused-Community/Request-for-Qualifications-RFQ-for-Homelessness-services-2026-2028",
    intakeSource: "Manual editorial review",
    editorNote:
      "Primary procurement notice. Qualification creates eligibility for later opportunities as funding becomes available; it is not a contract award or evidence of service outcomes. Questions are due September 18 and submissions October 13, 2026.",
  },
  {
    id: "NA-2026-09-07-048",
    publishedAt: "2026-09-07",
    title: "This S.F. suburb lost control of its housing. What happens now?",
    publisher: "San Francisco Chronicle",
    geography: "Brisbane · San Mateo County",
    county: "San Mateo",
    topic: "Housing element compliance · Builder's remedy · Baylands",
    articleType: "reporting",
    sourceUrl: "https://www.sfchronicle.com/bayarea/article/brisbane-baylands-housing-22403565.php",
    intakeSource: "Manual editorial review",
    editorNote:
      "Reports that Brisbane is out of compliance after delays adopting Baylands zoning for up to 2,200 homes. The October vote, state compliance records, and any builder's-remedy applications are the controlling evidence.",
  },
  {
    id: "NA-2026-09-06-047",
    publishedAt: "2026-09-06",
    title: "San Francisco ties homelessness contracts to results as service providers worry about cuts",
    publisher: "Bay City News / Local News Matters",
    geography: "San Francisco",
    county: "San Francisco",
    topic: "Contract reprocurement · Outcomes-based contracting · Provider continuity",
    articleType: "reporting",
    sourceUrl:
      "https://localnewsmatters.org/2026/09/06/san-francisco-ties-homelessness-contracts-to-results-as-service-providers-worry-about-cuts/",
    intakeSource: "Manual editorial review",
    editorNote:
      "Supersedes the shorter August 31 archive item on the same reprocurement. Solicitation records, final awards, transition plans, and published outcomes will determine what changes in practice.",
  },
  {
    id: "NA-2026-09-05-046",
    publishedAt: "2026-09-05",
    title: "‘She better start acting right’: Newly released recordings reveal more about Oakland corruption case",
    publisher: "San Francisco Chronicle",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Public contracting · Modular housing · Federal corruption case",
    articleType: "reporting",
    sourceUrl: "https://www.sfchronicle.com/eastbay/article/sheng-thao-phone-call-yacht-andy-duong-22418140.php",
    intakeSource: "Manual editorial review",
    editorNote:
      "The article describes recordings cited in a federal filing concerning alleged pressure tied to modular-housing contracts. Allegations are not findings; all defendants have pleaded not guilty.",
  },
  {
    id: "NA-2026-09-04-045",
    publishedAt: "2026-09-04",
    title: "Marin County’s homelessness rises slightly as chronic homelessness doubles",
    publisher: "Bay City News / Local News Matters",
    geography: "Marin County",
    county: "Marin",
    topic: "Point-in-Time count · Chronic homelessness · Regional comparison",
    articleType: "reporting",
    sourceUrl: "https://localnewsmatters.org/2026/09/04/marin-county-homelessness-2026/",
    intakeSource: "Manual editorial review",
    editorNote:
      "The PIT count is a one-night estimate, not a census or causal evaluation. Read the reported subgroup changes with Marin's methodology and HMIS trend data.",
  },
  {
    id: "NA-2026-09-02-044",
    publishedAt: "2026-09-02",
    title: "A door that locks, a place to sleep: Designing tiny houses as a path out of homelessness",
    publisher: "Bay City News / Local News Matters",
    geography: "Bay Area",
    county: "Regional",
    topic: "Interim housing · Tiny houses · Program design",
    articleType: "reporting",
    sourceUrl:
      "https://localnewsmatters.org/2026/09/02/a-door-that-locks-a-place-to-sleep-designing-tiny-houses-as-a-path-out-of-homelessness/",
    intakeSource: "Manual editorial review",
    editorNote:
      "Retained for regional program-design relevance. Interim-housing capacity should not be read as permanent-housing placement or retention without outcome data.",
  },

  // ---------- JUNE 2026 ----------
  {
    id: "NA-2026-06-22-001",
    publishedAt: "2026-06-22",
    title: "‘Wood Street’ doc follows Oakland homeless community as sweep looms",
    publisher: "The Oaklandside",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Encampment · Documentary",
    articleType: "documentary",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMilgFBVV95cUxNb1pPLU96NVl4UjYwNXdjY0JRRFpHYkFMeUxTeHVWaGx6Sl9GQ1M4NXJlRXQ2V0FqNkY0ekZZQnhOQ2tweW9iUng0V0xTYnp3dmdJX3JTWVVxNm5RaW0waW9FUWhzdFotcEpwa3gxcjlwUVNQa1RaNVdCM21rUWRncnJBR21kY0M3aERXRWNKRU5xY005VEE?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  // ---------- JULY 2026 ----------
  {
    id: "NA-2026-07-02-007",
    publishedAt: "2026-07-02",
    title: "Antioch clears out homeless camp at City Hall ahead of July 4th festivities",
    publisher: "CBS News",
    geography: "Antioch · Contra Costa County",
    county: "Contra Costa",
    topic: "Encampment clearing · City Hall",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMiuwFBVV95cUxQTTlieWxSakpWNWE4b3R4b2VmM3c2TUE1TEs2a2R4R2tkYk1NejJMVEtmWUNTZzZqcU41aV82UnVYTGpKQ1hESUwtWlJ5ZHNZbUZBenpKVjIwM1YxaXJ3eEgtbnEyc0NPTjFKS25uX1dHNk5heDU1X2w4eFF3b05BdmR2dkF6dFhGcUp1di16SEs0QW9iNkpiOUtWRXo2TDJoaEdIbG1JVjdmVU8zdUY0b3gxZjlRTXBRRFMw?oc=5",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Retained one CBS City Hall clearance item; duplicate CBS variants covering the same event were dropped in intake review.",
  },
  {
    id: "NA-2026-07-02-008",
    publishedAt: "2026-07-02",
    title: "Members of unhoused community urge Antioch to approve housing project",
    publisher: "NBC Bay Area",
    geography: "Antioch · Contra Costa County",
    county: "Contra Costa",
    topic: "Homekey+ · Community input",
    articleType: "reporting",
    sourceUrl:
      "https://www.nbcbayarea.com/news/local/unhoused-urge-antioch-housing-project/4108274/",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-06-009",
    publishedAt: "2026-07-06",
    title: "Berkeley slashes 2 safety net programs — a mental health crisis team and a homeless shelter",
    publisher: "Berkeleyside",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Budget · Behavioral health · Shelter",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMilgFBVV95cUxOSzBCNE1fUldoSGxYMkxCMHlQcWJaZi1ZVjhMV0NMc3BORFdUNXQ2LV9LNW91Y3dSR3JIcnNpbHB1QWMzTlc3TWhlRzJQZXMyRzJudFpWMGFISzdRZ1FqdUFSamZxYlh3ZE1FZk5yOHlHaS02ZDR5V1NpUlpQczc2ZlVLQXJZV0pKLTNuLVJ3NlNaVmN0UXc?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-07-010",
    publishedAt: "2026-07-07",
    title: "Video shows Antioch cop punch unhoused woman after being bitten",
    publisher: "NBC Bay Area",
    geography: "Antioch · Contra Costa County",
    county: "Contra Costa",
    topic: "Use of force · Encampment clearing",
    articleType: "reporting",
    sourceUrl: "https://www.nbcbayarea.com/news/local/antioch-cop-punches-unhoused-woman/4110372/",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-08-011",
    publishedAt: "2026-07-08",
    title: "Amid youth homelessness crisis, Covenant House California in Oakland opens 20 new beds",
    publisher: "Bay Area Reporter",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Youth housing · Capacity expansion",
    articleType: "reporting",
    sourceUrl:
      "https://www.ebar.com/story/168105/News/Amid%20youth%20homelessness%20crisis%2C%20Covenant%20House%20California%20in%20Oakland%20opens%2020%20new%20beds",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-09-012",
    publishedAt: "2026-07-09",
    title: "What Berkeley’s Homeless Encampment Lawsuit Means for Cities and Unhoused Residents",
    publisher: "FindLaw",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Litigation · Encampment policy",
    articleType: "analysis",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMiywFBVV95cUxQcWllWFpFT201M3FxWFhSdk0yQ043TVRCYXZtbHlHNGR1MlBocF9STERWQlhESlZ0dU5pT0VTRDZvZFVUNXRMU3pfQ3VUdklTck9LSHdjOUxWODNoX0dRbHFyamdHUm9fU1JlMWZtNlBRNXBNdkxpeGNGbS1ub1ZfSV9henFBNzZzV1FaeFRaVkg5VnlWNVBxeWp6LUNPQXpjVEpvclhXeE1IN3RKZEpmMHctRU85UDUxRERqMENKcjVXR2plNmxyN3A5bw?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-13-013",
    publishedAt: "2026-07-13",
    title: "Berkeley zoning board approves Shattuck mixed-use development, debates waiving affordable housing requirement",
    publisher: "Daily Cal",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Zoning · Affordable housing requirement",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMiqAJBVV95cUxPQzEyU3ZpLV90aF9iOEdlbDFWNm14Vi1HZzJRZV9OLTIwMXNRVG9Da3VOWlBFR1UtbzZHMGZBTnJJbHgwQnZicnJ5Y2xDUHVGNlV0eDhIRGl4Y2VaV0lGRnZnVnBNME8yZWVtd19qSzE4NW1zMnR0Y0hBcEZjZmV0UlV5WjZ1UzM2ZkF6cEQzQ2UzNEdBOUJqOXFKSlJCSVBDOVNlSmdmOTV6azd3T1dOakhmRXhkZ3VLaXlZYjVBWkNKWDFRTHRHNXRqOEU0Ukh0dHo5V210d05lUEEydHlGZndkMENaYUNwQXFYRTZ5Z05uWE90U0k4dEQ1bVVYWlJWWnRHeGRoMTRCaURxaWhLTkpJR1hhUjE3aHdmOFVBYkh4WXJqX25oLQ?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-13-014",
    publishedAt: "2026-07-13",
    title: "Valley Motel Conversion into Homeless Housing Heads to Concord Planning Commission",
    publisher: "Contra Costa News",
    geography: "Concord · Contra Costa County",
    county: "Contra Costa",
    topic: "Motel conversion · Planning commission",
    articleType: "reporting",
    sourceUrl:
      "https://contracosta.news/2026/07/13/valley-motel-conversion-into-homeless-housing-heads-to-concord-planning-commission/",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-14-015",
    publishedAt: "2026-07-14",
    title: "Newsom signs affordable housing bill in Oakland",
    publisher: "NBC Bay Area",
    geography: "California · Oakland",
    county: "California",
    topic: "State law · Affordable housing finance",
    articleType: "reporting",
    sourceUrl:
      "https://www.nbcbayarea.com/news/local/newsom-affordable-housing-bill-oakland/4113424/",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-15-016",
    publishedAt: "2026-07-15",
    title: "Alameda County supervisors approve sale of East Oakland property for affordable housing",
    publisher: "Local News Matters",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Public property transfer · Affordable housing",
    articleType: "reporting",
    sourceUrl:
      "https://localnewsmatters.org/2026/07/15/alameda-county-supervisors-approve-sale-of-east-oakland-property-for-affordable-housing/",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-16-018",
    publishedAt: "2026-07-16",
    title: "Encampments cover sidewalks in East Oakland, leaving school kids to walk in the street",
    publisher: "KTVU",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Sidewalks · School access · Safety",
    articleType: "reporting",
    sourceUrl:
      "https://news.google.com/rss/articles/CBMiakFVX3lxTE9XQkl0eHZSa0xMT3hMM21WbWV4VUMyQWZrX25BUk1PYWRWREl2SkRweWowUHM3Nms1cVdHcFE2eHJzY1NSVG0walB5Qjl3MFpvM3cySUwzUjdQdTMtcDExaENFZVRTMEEwekHSAW9BVV95cUxPZ0VKVVpZZGhTS0pWOUgwRk1saVlfTFpWQV9Vc0xnek9NX05XYTJsazE4ZTVSWHltWDItZXFfWmdTT0dqalI3T1QySkJIRjlZc0FUcUxDWFJpOHgwVm5XTnJIRE42S2g4Q3QyV3hhREU?oc=5",
    intakeSource: "IFTTT · Google News RSS",
  },
  {

    id: "NA-2026-07-20-020",
    publishedAt: "2026-07-20",
    title: "Court Certifies Class of Unhoused People with Disabilities in Lawsuit Challenging Berkeley's Encampment Sweep Practices",
    publisher: "Disability Rights Advocates",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Civil-rights litigation · Disability accommodation · Encampment policy",
    articleType: "reporting",
    sourceUrl: "https://dralegal.org/press/berkeley-encampment-sweeps-class-certification/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote: "Advocacy press release; class certification is procedural and not a merits judgment.",
  },
  {
    id: "NA-2026-07-14-021",
    publishedAt: "2026-07-14",
    title: "California allocates dedicated funding to identify homeless students",
    publisher: "EdSource",
    geography: "California statewide",
    county: "California",
    topic: "Student homelessness · State budget · Identification",
    articleType: "reporting",
    sourceUrl: "https://edsource.org/2026/california-schools-allocate-dedicated-funding-to-identify-homeless-students/762013",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-07-13-022",
    publishedAt: "2026-07-13",
    title: "In 'Wood Street,' Encampment Residents Fight to Remain",
    publisher: "KQED",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Wood Street · Documentary review · Displacement",
    articleType: "analysis",
    sourceUrl: "https://www.kqed.org/arts/13991605/wood-street-oakland-documentary-caron-creighton",
    intakeSource: "IFTTT · Google News RSS",
    editorNote: "Distinct critical review of the documentary, not a duplicate of the existing Oaklandside archive entry.",
  },
  {
    id: "NA-2026-07-01-024",
    publishedAt: "2026-07-01",
    title: "California Debuts the California Housing and Homelessness Agency (CHHA)",
    publisher: "California Housing and Homelessness Agency",
    geography: "California statewide",
    county: "California",
    topic: "State governance · Agency restructuring · Primary source",
    articleType: "reporting",
    sourceUrl: "https://housing.ca.gov/news/california-debuts-the-chha/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote: "Government announcement; performance claims require independent verification.",
  },
  {
    id: "NA-2026-06-25-026",
    publishedAt: "2026-06-25",
    title: "What is the California Legislature doing about homelessness this year? These are the bills to watch",
    publisher: "CalMatters",
    geography: "California statewide",
    county: "California",
    topic: "State legislation · Prevention · Sober housing · Reporting",
    articleType: "analysis",
    sourceUrl: "https://calmatters.org/housing/homelessness/2026/06/legislature-homelessness-bills-2026/",
    intakeSource: "IFTTT · Google News RSS",
  },
  {
    id: "NA-2026-06-25-027",
    publishedAt: "2026-06-25",
    title: "San Rafael's city-sanctioned homeless encampment closes; council takes steps to prevent new arrivals",
    publisher: "Northern California Public Media / Bay City News",
    geography: "San Rafael · Marin County",
    county: "Marin",
    topic: "Sanctioned encampment · Interim cabins · Camping restrictions",
    articleType: "reporting",
    sourceUrl: "https://norcalpublicmedia.org/20260625101344/news-feed/san-rafaels-city-sanctioned-homeless-encampment-closes-council-takes-steps-to-prevent-new-arrivals",
    intakeSource: "IFTTT · Google News RSS",
    editorNote: "Related to existing Top Development No. 24; archive as source coverage without creating a duplicate development.",
  },
  // ---------- REVIEWED FROM JULY 29–AUGUST 1 IFTTT DIGESTS ----------
  {
    id: "NA-2026-07-06-029",
    publishedAt: "2026-07-06",
    title: "$900M in homelessness funding restored to California local governments",
    publisher: "Smart Cities Dive",
    geography: "California statewide",
    county: "California",
    topic: "HHAP · State budget · Local accountability",
    articleType: "reporting",
    sourceUrl:
      "https://www.smartcitiesdive.com/news/900m-in-homeless-funding-restored-to-california-local-governments/824480/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "State-budget reporting; funding availability, allocations, and compliance conditions should be checked against final state budget and HHAP program records before reuse in a Bay Evidence finding.",
  },
  {
    id: "NA-2026-07-29-030",
    publishedAt: "2026-07-29",
    title: "Homelessness in California Declined in 2025",
    publisher: "Public Policy Institute of California",
    geography: "California statewide · Bay Area counties included",
    county: "California",
    topic: "Point-in-time counts · Sheltered and unsheltered trends · HHAP",
    articleType: "analysis",
    sourceUrl:
      "https://www.ppic.org/blog/homelessness-in-california-declined-in-2025/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Secondary analysis of federal PIT data. County counts reflect local PIT methodologies and are not a causal evaluation of state spending or enforcement policy.",
  },
  {
    id: "NA-2026-07-30-031",
    publishedAt: "2026-07-30",
    title: "City of Antioch turns down homelessness funding from state. Here's why.",
    publisher: "CBS News Bay Area",
    geography: "Antioch · Contra Costa County",
    county: "Contra Costa",
    topic: "Homekey+ · City council · State grant",
    articleType: "reporting",
    sourceUrl:
      "https://www.cbsnews.com/sanfrancisco/video/city-of-antioch-turns-down-homelessness-funding-from-state-heres-why/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Video report on a council funding decision; confirm the adopted motion, vote, grant amount, and any application deadline in Antioch meeting records before presenting the outcome as a verified finding.",
  },
  {
    id: "NA-2026-07-07-033",
    publishedAt: "2026-07-07",
    title: "California can move the needle on homelessness — if local governments deliver",
    publisher: "San Francisco Chronicle · Open Forum",
    geography: "California statewide · San Francisco example",
    county: "California",
    topic: "Proposition 1 · Behavioral health housing · County implementation",
    articleType: "commentary",
    sourceUrl:
      "https://www.sfchronicle.com/opinion/openforum/article/homelessness-california-mental-health-newsom-22328865.php",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Contributor commentary by former Newsom administration officials Mark Ghaly and Jason Elliott. Retained as an implementation argument and source of claims to test; not treated as an independent evaluation of Proposition 1 outcomes.",
  },

  // ---------- REVIEWED FROM AUGUST 2026 IFTTT DIGESTS ----------
  {
    id: "NA-2026-08-24-035",
    publishedAt: "2026-08-24",
    title: "Lurie rejects core reforms of homelessness oversight audit",
    publisher: "The San Francisco Standard",
    geography: "San Francisco",
    county: "San Francisco",
    topic: "Civil grand jury · Contract oversight · Supportive-housing safety",
    articleType: "reporting",
    sourceUrl: "https://sfstandard.com/2026/08/24/lurie-homelessness-oversight/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Reporting on the mayor's formal response to a civil grand jury report. The underlying grand jury recommendations and city response are the controlling primary records.",
  },
  {
    id: "NA-2026-08-21-036",
    publishedAt: "2026-08-21",
    title: "Cops say shelter staffers harbored a gunman; the nonprofit says they defused a standoff",
    publisher: "The San Francisco Standard",
    geography: "San Francisco",
    county: "San Francisco",
    topic: "Navigation-center operations · Staff conduct · Public safety",
    articleType: "reporting",
    sourceUrl:
      "https://sfstandard.com/2026/08/21/two-shelter-staffers-arrested-allegedly-harboring-man-who-shot-sfpd-officer/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "The employees were arrested and the operator disputes the police account. Allegations are not findings; retain for provider-governance and shelter-safety follow-up.",
  },
  {
    id: "NA-2026-08-25-037",
    publishedAt: "2026-08-25",
    title: "Student homelessness increases 10% in California",
    publisher: "UCLA Newsroom",
    geography: "California statewide · Bay Area districts included",
    county: "California",
    topic: "Student homelessness · McKinney-Vento · Administrative data",
    articleType: "analysis",
    sourceUrl:
      "https://newsroom.ucla.edu/releases/student-homelessness-increases-10-percent-california",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Research release based on California Department of Education administrative data. McKinney-Vento student homelessness includes doubled-up and motel situations and is not comparable to the HUD PIT definition.",
  },
  {
    id: "NA-2026-08-14-038",
    publishedAt: "2026-08-14",
    title: "City must hit the streets to find homeless tent sites, judge says",
    publisher: "The Berkeley Scanner",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Encampment litigation · Disability accommodation · Court-ordered process",
    articleType: "reporting",
    sourceUrl:
      "https://www.berkeleyscanner.com/2026/08/15/community/berkeley-harrison-homeless-camp-tent-survey/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Procedural development in the Harrison Street litigation. The court-directed site search does not resolve the underlying merits or establish durable housing placements.",
  },
  {
    id: "NA-2026-08-06-039",
    publishedAt: "2026-08-06",
    title: "Why did a judge halt Harrison encampment closure?",
    publisher: "The Berkeley Scanner",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "Encampment litigation · Fire safety · Disability accommodation",
    articleType: "reporting",
    sourceUrl:
      "https://www.berkeleyscanner.com/2026/08/06/community/harrison-encampment-closure-update/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Earlier procedural stage of the same litigation, retained because it documents the factual and legal questions that preceded the August 14 court-directed process.",
  },
  {
    id: "NA-2026-08-06-040",
    publishedAt: "2026-08-06",
    title: "The battle over People's Park is over. Berkeley hasn't yet kept its promise",
    publisher: "The San Francisco Standard",
    geography: "Berkeley · Alameda County",
    county: "Alameda",
    topic: "People's Park · Student housing · Supportive-housing commitment",
    articleType: "reporting",
    sourceUrl:
      "https://sfstandard.com/2026/08/06/peoples-park-berkeley-dorm-unhoused/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Compares construction progress on the student dormitory with the status of separately promised supportive housing. A construction timetable is not an occupancy outcome.",
  },
  {
    id: "NA-2026-08-11-041",
    publishedAt: "2026-08-11",
    title: "Report finds weak oversight may put San Francisco supportive housing residents at risk",
    publisher: "ABC7 Bay Area",
    geography: "San Francisco",
    county: "San Francisco",
    topic: "Permanent supportive housing · Safety · Contract oversight",
    articleType: "reporting",
    sourceUrl:
      "https://abc7news.com/post/san-francisco-grand-jury-report-raises-safety-concerns-supportive-housing-system/19625009/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Broadcast coverage of a San Francisco Civil Grand Jury report. Safety statistics and recommendations should be traced to the report and agency records before reuse as findings.",
  },
  {
    id: "NA-2026-07-23-042",
    publishedAt: "2026-07-23",
    title: "Oakland revives controversial plan to pay unhoused residents to clean areas around encampments",
    publisher: "ABC7 Bay Area",
    geography: "Oakland · Alameda County",
    county: "Alameda",
    topic: "Encampment sanitation · Paid work · Pilot program",
    articleType: "reporting",
    sourceUrl:
      "https://abc7news.com/post/oakland-mayor-revives-controversial-sanitation-first-homeless-encampment-pilot-program/19558856/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Reports the July proposal and anticipated announcement. Superseded on program stage by Oakland Resolution 91319 C.M.S., passed September 15: the city has now accepted and appropriated up to $1 million for setup, while final design, partner awards, enrollment, expenditure, displacement effects, employment, and housing outcomes remain pending.",
  },
  {
    id: "NA-2026-07-28-043",
    publishedAt: "2026-07-28",
    title: "Governor Newsom expands statewide partnerships with additional cities to clean up encampments on highways",
    publisher: "Governor of California",
    geography: "California statewide",
    county: "California",
    topic: "Highway encampments · State-local agreements · Enforcement and services",
    articleType: "reporting",
    sourceUrl:
      "https://www.gov.ca.gov/2026/07/28/governor-newsom-expands-statewide-partnerships-with-additional-cities-to-clean-up-encampments-on-highways/",
    intakeSource: "IFTTT · Google News RSS",
    editorNote:
      "Government announcement describing agreements and program activity. Cleanup counts and service contacts do not by themselves establish permanent-housing placements or retention.",
  },
];


export const NEWS_ARCHIVE_COUNTIES = Array.from(
  new Set(NEWS_ARCHIVE.map((item) => item.county)),
).sort();

export const NEWS_ARCHIVE_ARTICLE_TYPES: NewsArticleType[] = [
  "reporting",
  "analysis",
  "commentary",
  "documentary",
];

export function newsArchiveMonthKey(item: NewsArchiveItem): string {
  return item.publishedAt.slice(0, 7); // YYYY-MM
}

export function formatNewsArchiveMonth(monthKey: string): string {
  const [y, m] = monthKey.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(
    new Date(y, m - 1, 1),
  );
}
