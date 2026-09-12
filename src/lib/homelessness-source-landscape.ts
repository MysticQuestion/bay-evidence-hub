export type LandscapeLink = { label: string; url: string };

export type LandscapeSource = {
  name: string;
  category: string;
  sourceClass: string;
  scope: string;
  url: string;
  role: string;
  caution: string;
  links?: LandscapeLink[];
};

export const LANDSCAPE_CATEGORIES = [
  "Federal data, policy, and programs",
  "California data, policy, and programs",
  "Research institutes and academic centers",
  "Nonprofits, advocacy, and service systems",
  "Newsrooms and accountability reporting",
  "Legal, health, youth, and veteran resources",
  "International definitions and comparison",
] as const;

export const LANDSCAPE_SOURCES: LandscapeSource[] = [
  {
    name: "HUD USER — Annual Homelessness Assessment Report",
    category: LANDSCAPE_CATEGORIES[0],
    sourceClass: "Official administrative estimate",
    scope: "United States · state · CoC",
    url: "https://www.huduser.gov/portal/datasets/ahar.html",
    role: "Official PIT and Housing Inventory Count series, with national, state, and Continuum of Care estimates and subgroup tables.",
    caution:
      "A one-night estimate; unsheltered enumeration is method-sensitive and is not an annual service-use total.",
    links: [
      {
        label: "2025 AHAR Part 1",
        url: "https://www.huduser.gov/portal/datasets/ahar/2025-ahar-part-1-pit-estimates-of-homelessness-in-the-us.html",
      },
    ],
  },
  {
    name: "HUD Exchange — Homelessness Data",
    category: LANDSCAPE_CATEGORIES[0],
    sourceClass: "Official program data and guidance",
    scope: "United States · CoC",
    url: "https://www.hudexchange.info/homelessness-assistance/data/",
    role: "Practitioner hub for PIT/HIC, HMIS, System Performance Measures, Stella, and AHAR materials.",
    caution: "Tools use different universes and time windows; do not combine them as one series.",
    links: [
      { label: "PIT and HIC", url: "https://www.hudexchange.info/programs/hdx/pit-hic/" },
      {
        label: "System Performance Measures",
        url: "https://www.hudexchange.info/programs/coc/system-performance-measures/",
      },
      {
        label: "Stella",
        url: "https://www.hudexchange.info/homelessness-assistance/stella-and-system-modeling/",
      },
      { label: "HMIS", url: "https://www.hudexchange.info/programs/hmis/" },
    ],
  },
  {
    name: "U.S. Interagency Council on Homelessness",
    category: LANDSCAPE_CATEGORIES[0],
    sourceClass: "Federal coordination and policy",
    scope: "United States",
    url: "https://www.usich.gov/",
    role: "Federal strategy, interagency coordination, implementation guidance, and evidence-to-action materials.",
    caution:
      "Administration priorities and staffing can change. Archived plans should be identified as historical rather than current policy.",
    links: [
      {
        label: "Federal strategic plan",
        url: "https://www.usich.gov/federal-strategic-plan/overview",
      },
      {
        label: "Data and evidence",
        url: "https://www.usich.gov/federal-strategic-plan/use-data-and-evidence-make-decisions",
      },
    ],
  },
  {
    name: "U.S. Department of Housing and Urban Development",
    category: LANDSCAPE_CATEGORIES[0],
    sourceClass: "Federal agency",
    scope: "United States",
    url: "https://www.hud.gov/",
    role: "Grant notices, program rules, waivers, press releases, and policy changes affecting CoC and ESG systems.",
    caution:
      "Agency announcements are authoritative for policy action, not independent proof of program outcomes.",
  },
  {
    name: "HHS Homelessness Resources",
    category: LANDSCAPE_CATEGORIES[0],
    sourceClass: "Federal program directory",
    scope: "United States",
    url: "https://www.hhs.gov/programs/social-services/homelessness/resources/index.html",
    role: "Entry point to SAMHSA, HRSA, youth, family, Medicaid, health-center, SOAR, and behavioral-health resources.",
    caution:
      "A directory across agencies; evaluate the underlying program or study rather than citing the directory as outcome evidence.",
  },
  {
    name: "Congressional Research Service",
    category: LANDSCAPE_CATEGORIES[0],
    sourceClass: "Nonpartisan legislative analysis",
    scope: "United States",
    url: "https://www.congress.gov/crs-products",
    role: "Cited primers on federal statutes, appropriations, housing programs, and congressional policy choices.",
    caution:
      "Use publication and update dates; CRS explains the federal landscape but does not replace current statutory or regulatory text.",
  },
  {
    name: "California Interagency Council on Homelessness",
    category: LANDSCAPE_CATEGORIES[1],
    sourceClass: "State coordination and policy",
    scope: "California",
    url: "https://www.bcsh.ca.gov/calich/",
    role: "State action plan, HHAP guidance, encampment policy, tribal materials, and statewide coordination.",
    caution:
      "Targets are not outcomes. Label baselines, targets, reported results, and time periods separately.",
    links: [
      { label: "Action Plan 2025–2027", url: "https://www.bcsh.ca.gov/calich/action_plan.html" },
    ],
  },
  {
    name: "Homeless Data Integration System",
    category: LANDSCAPE_CATEGORIES[1],
    sourceClass: "State administrative service-use data",
    scope: "California · CoC",
    url: "https://www.bcsh.ca.gov/calich/hdis.html",
    role: "Annualized HMIS records from California CoCs: people served, demographics, first-time homelessness, and exits.",
    caution:
      "Counts people who interact with participating systems. Coverage, deduplication, HMIS participation, and missingness differ from PIT.",
  },
  {
    name: "California Open Data — Homelessness Demographics",
    category: LANDSCAPE_CATEGORIES[1],
    sourceClass: "State open data",
    scope: "California · CoC",
    url: "https://data.ca.gov/dataset/homelessness-demographics",
    role: "Downloadable demographic tables for statewide and CoC analysis.",
    caution:
      "Inspect data dictionaries, suppression, update dates, and the population universe before comparison.",
  },
  {
    name: "California System Performance Measures",
    category: LANDSCAPE_CATEGORIES[1],
    sourceClass: "State performance data",
    scope: "California · CoC",
    url: "https://data.ca.gov/dataset/ca-system-performance-measures-statewide-and-by-coc",
    role: "State-defined measures for exits, returns, length of time homeless, and related system performance.",
    caution:
      "Performance measures can change with coverage, record quality, and client mix; they do not by themselves establish causal program impact.",
  },
  {
    name: "HHAP Outcomes Dashboard",
    category: LANDSCAPE_CATEGORIES[1],
    sourceClass: "State grant reporting dashboard",
    scope: "California · grantee",
    url: "https://public.tableau.com/app/profile/california.business.consumer.services.and.housing.agency/viz/HHAPReport/Overview",
    role: "Reported Homeless Housing, Assistance and Prevention allocations, activities, and outcomes.",
    caution:
      "Award, obligation, expenditure, service, placement, and retained housing are separate fiscal and outcome stages.",
  },
  {
    name: "California Department of Housing and Community Development",
    category: LANDSCAPE_CATEGORIES[1],
    sourceClass: "State housing agency",
    scope: "California",
    url: "https://www.hcd.ca.gov/",
    role: "Housing production, planning law, RHNA, funding notices, Homekey, awards, and monitoring materials.",
    caution:
      "A funded or announced unit is not necessarily complete, occupied, or retained as affordable housing.",
    links: [{ label: "Homekey and Homekey+", url: "https://www.hcd.ca.gov/funding/homekey" }],
  },
  {
    name: "California Business, Consumer Services and Housing Agency",
    category: LANDSCAPE_CATEGORIES[1],
    sourceClass: "State cabinet agency",
    scope: "California",
    url: "https://www.bcsh.ca.gov/",
    role: "Parent-agency policy, implementation records, dashboards, and Cal ICH materials.",
    caution:
      "Cabinet-level summaries should be checked against program records and underlying data.",
  },
  {
    name: "Governor of California — Homelessness and Housing Announcements",
    category: LANDSCAPE_CATEGORIES[1],
    sourceClass: "Executive-branch communication",
    scope: "California",
    url: "https://www.gov.ca.gov/",
    role: "Official announcements about state actions, preliminary counts, awards, reorganizations, and policy priorities.",
    caution:
      "Administration framing is a claim source. Verify count universes, implementation dates, and outcomes with program records.",
  },
  {
    name: "UCSF Benioff Homelessness and Housing Initiative",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Academic research center",
    scope: "California · national",
    url: "https://homelessness.ucsf.edu/",
    role: "Representative survey research and policy translation on pathways, health, aging, race, encampments, and services.",
    caution:
      "CASPEH is cross-sectional. It supports population estimates and associations, not individual longitudinal causal claims.",
    links: [
      {
        label: "California Statewide Study",
        url: "https://homelessness.ucsf.edu/our-impact/studies/california-statewide-study-people-experiencing-homelessness",
      },
      {
        label: "Black Californians report",
        url: "https://homelessness.ucsf.edu/resources/reports/toward-equity-understanding-black-californians-experiences-homelessness",
      },
    ],
  },
  {
    name: "Public Policy Institute of California",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Nonpartisan policy research",
    scope: "California",
    url: "https://www.ppic.org/",
    role: "State-level empirical analysis of housing, homelessness, drug use, disability benefits, demographics, and public opinion.",
    caution:
      "Separate cross-sectional associations from changes over time and from causal identification.",
    links: [
      {
        label: "Homelessness and Drug Use in California",
        url: "https://www.ppic.org/publication/homelessness-and-drug-use-in-california/",
      },
    ],
  },
  {
    name: "Terner Center for Housing Innovation",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Academic housing policy center",
    scope: "California · national",
    url: "https://ternercenter.berkeley.edu/research-and-policy/",
    role: "Research on housing supply, land use, construction cost, vouchers, supportive housing, conversions, and subsidy design.",
    caution:
      "Policy briefs vary in design and evidence strength; cite the specific study, methods, geography, and period.",
  },
  {
    name: "California Housing Partnership",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Legislatively created nonprofit research and technical-assistance organization",
    scope: "California",
    url: "https://chpc.net/",
    role: "Affordable-housing needs dashboards, county reports, preservation risk, subsidy gaps, maps, and finance analysis.",
    caution:
      "Institutional policy analysis, not a state agency. Review assumptions behind shortfall and financing estimates.",
  },
  {
    name: "UCLA Luskin School of Public Affairs",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Academic research and policy",
    scope: "Los Angeles · California",
    url: "https://luskin.ucla.edu/areas-of-expertise/homelessness/",
    role: "Research, events, and policy analysis spanning housing, health, governance, and homelessness.",
    caution:
      "The topic page aggregates multiple authors and methods; cite the underlying study rather than the institutional landing page.",
  },
  {
    name: "USC Homelessness Policy Research Institute",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Academic research network",
    scope: "Los Angeles · California",
    url: "https://hpri.usc.edu/",
    role: "Research catalog, practitioner–researcher coordination, policy briefs, and Los Angeles system studies.",
    caution:
      "Products range from convening materials to original research; label the design and funder of each item.",
    links: [
      {
        label: "Research catalog",
        url: "https://hpri.usc.edu/price-center-social-innovation/homelessness-policy-research-institute/research/",
      },
    ],
  },
  {
    name: "USC Center for Homelessness, Housing and Health Equity",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Academic research center",
    scope: "Los Angeles · national",
    url: "https://dworakpeck.usc.edu/research/centers/homelessness-housing-health-equity",
    role: "Housing, health, behavioral health, service delivery, and equity research.",
    caution:
      "Distinguish peer-reviewed findings from center news, project descriptions, and training materials.",
  },
  {
    name: "Stanford Institute for Economic Policy Research",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Academic economic policy research",
    scope: "California · national",
    url: "https://siepr.stanford.edu/publications/policy-brief/homelessness-california-recent-challenges-and-new-horizons",
    role: "Economic and policy syntheses on California homelessness, housing markets, and policy responses.",
    caution:
      "Policy briefs synthesize selected evidence; use their cited studies for precise causal or quantitative claims.",
  },
  {
    name: "UC Davis Center for Poverty and Inequality Research",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Academic research center",
    scope: "California · national",
    url: "https://poverty.ucdavis.edu/",
    role: "Poverty, labor-market, safety-net, and inequality research relevant to housing insecurity and prevention.",
    caution:
      "Homelessness is one part of a broader portfolio; select only directly relevant studies.",
  },
  {
    name: "RAND Center on Housing and Homelessness",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Nonprofit research institute",
    scope: "United States · local systems",
    url: "https://www.rand.org/education-employment-infrastructure/centers/housing-and-homelessness/rand-research.html",
    role: "Program evaluation, system research, housing policy, unsheltered counts, and implementation studies.",
    caution:
      "RAND reports differ in sponsor, geography, and design. Cite the specific report and funding disclosure.",
  },
  {
    name: "Urban Institute",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Nonprofit policy research institute",
    scope: "United States · state · local",
    url: "https://www.urban.org/tags/homelessness",
    role: "Evaluations, data tools, housing program trends, supportive-housing research, and state/local policy analysis.",
    caution:
      "Tools and reports use different source data and assumptions; avoid treating modeled estimates as administrative counts.",
    links: [{ label: "Housing Matters", url: "https://housingmatters.urban.org/" }],
  },
  {
    name: "AIR National Center on Family Homelessness",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Research center and archive",
    scope: "United States",
    url: "https://www.air.org/centers/national-center-family-homelessness",
    role: "Foundational research and practice resources on families, children, trauma, and service systems.",
    caution:
      "Some flagship materials are older; publication date and current applicability must be explicit.",
  },
  {
    name: "Institute for Children, Poverty, and Homelessness",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Nonprofit research and policy institute",
    scope: "New York · national relevance",
    url: "https://www.icph.org/",
    role: "Family and student homelessness data, GIS, shelter-system analysis, methodology, and policy research.",
    caution:
      "Many analyses are New York-specific and school definitions are broader than HUD PIT definitions.",
  },
  {
    name: "Brookings Institution",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Policy research institution",
    scope: "United States",
    url: "https://www.brookings.edu/topic/housing/",
    role: "Housing-market, place, poverty, zoning, safety-net, and federal policy analysis relevant to homelessness.",
    caution:
      "Use specific author, methods, date, and disclosed perspective; the topic page is not a dataset.",
  },
  {
    name: "Pew Research Center and Pew Charitable Trusts",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Nonprofit research and state-policy analysis",
    scope: "United States · state",
    url: "https://www.pew.org/en/topics/housing-policy",
    role: "Housing affordability, state policy, and explanatory analysis connecting housing costs with homelessness.",
    caution:
      "Pew Research Center and Pew Charitable Trusts are distinct entities; identify the actual publisher and methods.",
    links: [
      {
        label: "Housing costs and homelessness",
        url: "https://www.pew.org/en/research-and-analysis/articles/2023/08/22/how-housing-costs-drive-levels-of-homelessness",
      },
    ],
  },
  {
    name: "Abt Global",
    category: LANDSCAPE_CATEGORIES[2],
    sourceClass: "Research and implementation contractor",
    scope: "United States",
    url: "https://www.abtglobal.com/",
    role: "Federal research, technical assistance, and contracted production of homelessness and housing evidence, including AHAR-related work.",
    caution:
      "A contractor's work may be official when published by an agency, but the agency release and methods remain the controlling record.",
  },
  {
    name: "National Alliance to End Homelessness — Homelessness Research Institute",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Nonprofit research and advocacy",
    scope: "United States · state",
    url: "https://endhomelessness.org/about-us/research/",
    role: "Annual state dashboards, policy analysis, unsheltered research, workforce studies, and research translation.",
    caution:
      "A research-and-advocacy hybrid. Use HUD or local primary data for official counts and label Alliance interpretation.",
    links: [
      {
        label: "2026 dashboards",
        url: "https://endhomelessness.org/resources/toolkits-and-training-materials/2026-homelessness-data-dashboards/",
      },
      {
        label: "Research and analysis",
        url: "https://endhomelessness.org/resources/research-and-analysis/",
      },
    ],
  },
  {
    name: "National Coalition for the Homeless",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Lived-experience and civil-rights advocacy",
    scope: "United States",
    url: "https://nationalhomeless.org/",
    role: "Lived-experience leadership, civil-rights advocacy, grassroots networks, and public education.",
    caution:
      "Use as advocacy and lived-experience evidence, not as a substitute for official administrative totals.",
  },
  {
    name: "National Homelessness Law Center",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Legal advocacy and analysis",
    scope: "United States",
    url: "https://homelesslaw.org/",
    role: "Litigation, legal briefs, criminalization research, education rights, model policies, and case tracking.",
    caution:
      "Legal analysis reflects an advocacy position; cite court opinions, statutes, and dockets as primary legal authority.",
    links: [
      { label: "Publications", url: "https://homelesslaw.org/publications/" },
      { label: "Court cases", url: "https://homelesslaw.org/court-cases/" },
    ],
  },
  {
    name: "National Health Care for the Homeless Council",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Clinical membership, research, and advocacy",
    scope: "United States",
    url: "https://nhchc.org/",
    role: "Clinical guidance, medical respite, health-center practice, research, and health policy.",
    caution:
      "Clinical guidance and policy advocacy answer different questions; note evidence grade and target population.",
    links: [{ label: "Research", url: "https://nhchc.org/research/" }],
  },
  {
    name: "National Network for Youth",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Youth policy advocacy and network",
    scope: "United States",
    url: "https://nn4youth.org/",
    role: "Runaway and homeless youth policy, youth participation, training, research summaries, and federal advocacy.",
    caution:
      "Youth definitions and age ranges differ across HUD, education, child-welfare, and provider systems.",
    links: [{ label: "Resources", url: "https://nn4youth.org/resources/" }],
  },
  {
    name: "SchoolHouse Connection",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Education policy advocacy and technical assistance",
    scope: "United States",
    url: "https://schoolhouseconnection.org/",
    role: "McKinney–Vento implementation, student homelessness data, higher-education access, FAFSA, and practitioner tools.",
    caution:
      "School homelessness includes some doubled-up and motel situations outside HUD's PIT universe.",
  },
  {
    name: "National Coalition for Homeless Veterans",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Veteran policy and provider network",
    scope: "United States",
    url: "https://nchv.org/",
    role: "Veteran homelessness policy, provider capacity, technical assistance, and interpretation of federal veteran data.",
    caution:
      "Use HUD and VA releases for official counts and label coalition recommendations as advocacy.",
  },
  {
    name: "True Colors United",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "LGBTQ+ youth advocacy and technical assistance",
    scope: "United States",
    url: "https://truecolorsunited.org/",
    role: "LGBTQ+ youth homelessness research translation, toolkits, training, and systems-change advocacy.",
    caution:
      "Prevalence estimates depend on youth definition, sampling frame, and whether the measure covers instability beyond HUD homelessness.",
    links: [{ label: "Issue overview", url: "https://truecolorsunited.org/our-issue/" }],
  },
  {
    name: "Pathways Housing First",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Model developer and training organization",
    scope: "United States · international",
    url: "https://www.pathwayshousingfirst.org/",
    role: "Origin, fidelity, implementation, and training materials for the Pathways Housing First clinical model.",
    caution:
      "A model-origin source is useful for defining the intervention; independent evaluations are stronger for comparative effectiveness.",
  },
  {
    name: "Funders Together for Housing Justice",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Philanthropy network and advocacy",
    scope: "United States",
    url: "https://www.funderstogether.org/",
    role: "Funding strategy, policy frameworks, equity guidance, and philanthropic coordination.",
    caution:
      "Funding guidance is not a neutral effectiveness review; disclose philanthropic and policy perspective.",
  },
  {
    name: "Cicero Institute",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Ideological policy advocacy",
    scope: "United States · state",
    url: "https://ciceroinstitute.org/issues/homelessness/",
    role: "Arguments for treatment, camping restrictions, performance contracts, and alternatives to Housing First dominance.",
    caution:
      "Use as a clearly labeled policy position. Verify factual claims against primary data and independent research.",
  },
  {
    name: "Housing California",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Statewide housing and homelessness coalition",
    scope: "California",
    url: "https://housingca.org/",
    role: "State legislation, coalition policy, Roadmap Home, conference materials, and resident organizing.",
    caution:
      "Coalition priorities and legislative positions are advocacy; cite official bill text and fiscal analyses for legal effects.",
    links: [
      { label: "Roadmap Home", url: "https://housingca.org/our-work/roadmap/" },
      { label: "Residents United Network", url: "https://housingca.org/our-work/run/" },
    ],
  },
  {
    name: "Non-Profit Housing Association of Northern California",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Regional affordable-housing coalition",
    scope: "Northern California · Bay Area",
    url: "https://nonprofithousing.org/",
    role: "Regional housing policy, research, developer network, legislation, and production-gap analysis.",
    caution:
      "Member and sector perspective should be explicit; verify production and finance claims with primary records.",
  },
  {
    name: "California Coalition for Youth",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Statewide youth advocacy and provider network",
    scope: "California",
    url: "https://calyouth.org/",
    role: "Youth homelessness policy, crisis-line resources, legislative advocacy, and provider coordination.",
    caution:
      "Service and advocacy materials are valuable but do not replace independently evaluated outcomes.",
  },
  {
    name: "Catholic Charities of California",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Statewide provider network",
    scope: "California",
    url: "https://catholiccharitiesca.org/",
    role: "Network-level information on prevention, rental assistance, shelter, immigration, and diocesan services.",
    caution:
      "Programs are locally operated and not uniform; verify services and results with the relevant member agency.",
  },
  {
    name: "All Home",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Regional systems and policy organization",
    scope: "Bay Area",
    url: "https://allhomeca.org/",
    role: "Regional housing-security strategy, policy, data framing, and cross-sector coordination.",
    caution:
      "Regional strategy and self-reported initiatives require project-level verification for outcome claims.",
  },
  {
    name: "Destination: Home",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Regional public-private systems organization",
    scope: "Santa Clara County",
    url: "https://destinationhomesv.org/",
    role: "System strategy, philanthropic investment, policy, and homelessness-prevention and housing initiatives.",
    caution:
      "Separate grantmaking, program operation, claimed placements, and independently measured county outcomes.",
  },
  {
    name: "PATH",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Multi-county service provider",
    scope: "California",
    url: "https://epath.org/",
    role: "Outreach, shelter, interim housing, supportive housing, and service-program information.",
    caution:
      "Provider reports describe operations and self-reported results; independent evaluation needs a comparison design and retention data.",
  },
  {
    name: "Abode Services",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Regional service and housing provider",
    scope: "Bay Area",
    url: "https://www.abodeservices.org/",
    role: "Housing, shelter, outreach, and support-program descriptions across multiple counties.",
    caution:
      "Verify program geography, contract terms, enrollment universe, exits, and housing retention.",
  },
  {
    name: "HomeFirst",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Regional service provider",
    scope: "Santa Clara County",
    url: "https://www.homefirstscc.org/",
    role: "Shelter, outreach, interim housing, and housing-program information.",
    caution:
      "Operational claims should be reconciled with county contracts, HMIS definitions, and retention measures.",
  },
  {
    name: "The People Concern",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Regional service provider",
    scope: "Los Angeles County",
    url: "https://www.thepeopleconcern.org/",
    role: "Housing, health, outreach, shelter, domestic violence, and supportive-service information.",
    caution:
      "Use for program description and provider perspective; use independent records for comparative effectiveness.",
  },
  {
    name: "Illumination Foundation",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Regional health and housing provider",
    scope: "Southern California",
    url: "https://www.ifhomeless.org/",
    role: "Medical respite, health services, housing, and family-program information.",
    caution:
      "Clinical and housing outputs need clear denominators, follow-up periods, and independent validation.",
  },
  {
    name: "Episcopal Community Services of San Francisco",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Local service and housing provider",
    scope: "San Francisco",
    url: "https://ecs-sf.org/",
    role: "Shelter, navigation, supportive housing, workforce, and behavioral-health program information.",
    caution: "Provider program pages establish service design, not countywide causal impact.",
  },
  {
    name: "Union Station Homeless Services",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Regional service provider",
    scope: "Los Angeles County",
    url: "https://unionstationhs.org/",
    role: "Outreach, shelter, housing, and service-system program information.",
    caution: "Distinguish provider outputs from system-wide outcomes and verify retention windows.",
  },
  {
    name: "Cause IQ",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Nonprofit directory and financial aggregator",
    scope: "United States · state",
    url: "https://www.causeiq.com/",
    role: "Discovery of organizations, filings, and sector lists for follow-up research.",
    caution:
      "A lead-generation directory, not a quality rating or evidence source. Verify against IRS filings and organization records.",
  },
  {
    name: "Philanthropy.org",
    category: LANDSCAPE_CATEGORIES[3],
    sourceClass: "Philanthropy directory",
    scope: "United States",
    url: "https://philanthropy.org/",
    role: "Discovery of funders, grantees, and nonprofit information.",
    caution:
      "Directory inclusion and rankings are not program evaluation; verify financial claims with original filings.",
  },
  {
    name: "CalMatters",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "Nonprofit accountability newsroom",
    scope: "California",
    url: "https://calmatters.org/tag/homelessness/",
    role: "Sustained state-policy reporting, legislative tracking, data explanation, investigations, and public-record reporting.",
    caution:
      "Journalism is secondary evidence; follow links to statutes, audits, budgets, and datasets for core factual claims.",
    links: [
      {
        label: "Crisis explainer",
        url: "https://calmatters.org/explainers/californias-homelessness-crisis-explained/",
      },
    ],
  },
  {
    name: "KQED",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "Public-media newsroom",
    scope: "Bay Area · California",
    url: "https://www.kqed.org/",
    role: "Bay Area counts, housing policy, courts, public systems, and reported lived experience.",
    caution:
      "Use linked official releases and source documents for series values and legal holdings.",
  },
  {
    name: "Los Angeles Times",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "Regional accountability newsroom",
    scope: "Los Angeles · California",
    url: "https://www.latimes.com/",
    role: "Long-form investigations, local system accountability, count reporting, budgets, and historical analysis.",
    caution:
      "Paywall and corrections status should be recorded; underlying documents remain preferable for reproducible claims.",
  },
  {
    name: "San Francisco Chronicle",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "Regional accountability newsroom",
    scope: "Bay Area",
    url: "https://www.sfchronicle.com/",
    role: "San Francisco and regional housing, homelessness, encampment, budget, and governance reporting.",
    caution:
      "Distinguish reported preliminary figures from final agency releases and corrected datasets.",
  },
  {
    name: "Mercury News / Bay Area News Group",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "Regional accountability newsroom",
    scope: "Bay Area",
    url: "https://www.mercurynews.com/tag/homelessness/",
    role: "County counts, housing development, regional policy, litigation, and local accountability reporting.",
    caution: "Verify syndicated copies, dates, updates, and source-document links.",
  },
  {
    name: "Sacramento Bee",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "State-capital newsroom",
    scope: "California",
    url: "https://www.sacbee.com/",
    role: "State budget, legislation, executive action, Sacramento systems, and investigative reporting.",
    caution: "Use legislative text, fiscal analyses, and agency records for final policy details.",
  },
  {
    name: "CapRadio",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "Public-media newsroom",
    scope: "Sacramento · California",
    url: "https://www.capradio.org/",
    role: "State policy and Sacramento-region housing and homelessness reporting.",
    caution:
      "Confirm whether pages are current, archived, corrected, or produced with a partner newsroom.",
  },
  {
    name: "LAist",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "Public-media newsroom",
    scope: "Los Angeles",
    url: "https://laist.com/",
    role: "Local government, homelessness counts, encampments, shelters, housing, and service-system reporting.",
    caution: "For count and budget claims, retain the underlying LAHSA or government document.",
  },
  {
    name: "Associated Press",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "National news cooperative",
    scope: "United States · international",
    url: "https://apnews.com/hub/homelessness",
    role: "National count coverage, multi-state reporting, breaking policy news, and investigations.",
    caution:
      "Wire versions can be republished or shortened; cite the canonical AP version and update timestamp.",
  },
  {
    name: "The New York Times",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "National newsroom",
    scope: "United States",
    url: "https://www.nytimes.com/topic/subject/homeless-persons",
    role: "National investigations, policy analysis, local case studies, and narrative reporting.",
    caution:
      "Use as reporting and synthesis; validate core quantitative claims with linked primary sources.",
  },
  {
    name: "The Washington Post",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "National newsroom",
    scope: "United States",
    url: "https://www.washingtonpost.com/",
    role: "Federal policy, national investigations, courts, housing, and local-system reporting.",
    caution:
      "Topic coverage is intermittent; record access, publication, update, and correction dates.",
  },
  {
    name: "The Atlantic",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "National magazine",
    scope: "United States",
    url: "https://www.theatlantic.com/",
    role: "Long-form argument, policy synthesis, and national context.",
    caution:
      "Analysis and reported essays are not administrative data; inspect cited studies and distinguish argument from finding.",
  },
  {
    name: "ProPublica",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "Nonprofit investigative newsroom",
    scope: "United States",
    url: "https://www.propublica.org/",
    role: "Public-record investigations into housing, displacement, health systems, policing, and government accountability.",
    caution:
      "Use supporting documents and methodology when available; a single investigation may not generalize beyond its cases.",
  },
  {
    name: "Stateline",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "Nonprofit state-policy newsroom",
    scope: "United States · state",
    url: "https://stateline.org/",
    role: "Cross-state policy comparison, legislation, budgets, and implementation reporting.",
    caution:
      "State rules and definitions differ; follow state-specific links before comparing outcomes.",
  },
  {
    name: "Governing",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "State and local government newsroom",
    scope: "United States",
    url: "https://www.governing.com/",
    role: "State and local policy, management, finance, housing, and public-administration reporting.",
    caution:
      "Trade and analysis coverage should be separated from peer-reviewed evaluation and official records.",
  },
  {
    name: "Route Fifty",
    category: LANDSCAPE_CATEGORIES[4],
    sourceClass: "State and local government newsroom",
    scope: "United States",
    url: "https://www.route-fifty.com/",
    role: "Local-government operations, federal grants, state policy, infrastructure, and public management reporting.",
    caution: "Use as a lead and contextual source; confirm program claims in agency documents.",
  },
  {
    name: "ACLU of Northern California",
    category: LANDSCAPE_CATEGORIES[5],
    sourceClass: "Civil-rights legal advocacy",
    scope: "Northern California",
    url: "https://www.aclunorcal.org/",
    role: "Litigation and advocacy concerning sweeps, property seizure, disability, due process, and policing.",
    caution:
      "For legal holdings, cite the docket and opinion. Complaints state allegations, not adjudicated facts.",
  },
  {
    name: "ACLU of Southern California",
    category: LANDSCAPE_CATEGORIES[5],
    sourceClass: "Civil-rights legal advocacy",
    scope: "Southern California",
    url: "https://www.aclusocal.org/",
    role: "Litigation and advocacy on encampments, property destruction, policing, disability, and civil rights.",
    caution: "Separate allegations, preliminary orders, settlements, and final judgments.",
  },
  {
    name: "Homeless Action",
    category: LANDSCAPE_CATEGORIES[5],
    sourceClass: "Advocacy directory",
    scope: "United States",
    url: "https://homelessaction.net/homeless-advocacy-organizations/",
    role: "Jumping-off index for advocacy organizations and local networks.",
    caution:
      "Uneven and not quality-rated. Verify organizations, links, status, and claims independently.",
  },
  {
    name: "SAMHSA Homeless and Housing Resource Center",
    category: LANDSCAPE_CATEGORIES[5],
    sourceClass: "Federally supported training and technical assistance",
    scope: "United States",
    url: "https://hhrctraining.org/",
    role: "Training on homelessness, housing, behavioral health, recovery, equity, and cross-system practice.",
    caution:
      "Training materials summarize evidence; use cited research and current federal guidance for formal claims.",
  },
  {
    name: "California CalAIM Community Supports",
    category: LANDSCAPE_CATEGORIES[5],
    sourceClass: "State Medicaid policy and implementation",
    scope: "California",
    url: "https://www.dhcs.ca.gov/CalAIM/Pages/Community-Supports.aspx",
    role: "Medi-Cal policy for housing-related community supports, recuperative care, transitions, and local plan implementation.",
    caution:
      "An authorized benefit is not the same as uptake, adequate provider capacity, or stable housing; use plan-level utilization data.",
  },
  {
    name: "California Department of Education — Homeless Education",
    category: LANDSCAPE_CATEGORIES[5],
    sourceClass: "State education administration",
    scope: "California · school district",
    url: "https://www.cde.ca.gov/sp/hs/",
    role: "McKinney–Vento implementation, local liaisons, student data, guidance, and educational rights.",
    caution:
      "The education definition includes living arrangements not counted in HUD PIT; never merge the series without labels.",
  },
  {
    name: "National Center for Homeless Education",
    category: LANDSCAPE_CATEGORIES[5],
    sourceClass: "Federal technical-assistance center",
    scope: "United States",
    url: "https://nche.ed.gov/",
    role: "McKinney–Vento law, data, briefs, training, and liaison resources.",
    caution:
      "Education-system counts answer a different question from HUD sheltered and unsheltered estimates.",
  },
  {
    name: "VA Homeless Programs",
    category: LANDSCAPE_CATEGORIES[5],
    sourceClass: "Federal veteran program administration",
    scope: "United States",
    url: "https://www.va.gov/homeless/",
    role: "Veteran housing, outreach, health, prevention, SSVF, and program-performance information.",
    caution:
      "VA program contacts, service-use records, HUD veteran PIT counts, and long-term housing retention are distinct measures.",
    links: [{ label: "HUD–VASH", url: "https://www.va.gov/homeless/hud-vash.asp" }],
  },
  {
    name: "USAFacts — Homelessness",
    category: LANDSCAPE_CATEGORIES[5],
    sourceClass: "Secondary data explainer",
    scope: "United States · state",
    url: "https://usafacts.org/topics/homelessness/",
    role: "Plain-language presentation of federal data and trends for public orientation.",
    caution:
      "A secondary aggregator. Cite HUD or the underlying agency release for authoritative values and revisions.",
  },
  {
    name: "Supreme Court of the United States — Grants Pass v. Johnson",
    category: LANDSCAPE_CATEGORIES[5],
    sourceClass: "Primary legal authority",
    scope: "United States",
    url: "https://www.supremecourt.gov/opinions/23pdf/23-175_19m2.pdf",
    role: "Controlling 2024 Supreme Court opinion concerning enforcement of generally applicable public-camping laws under the Eighth Amendment.",
    caution:
      "The decision does not answer every due-process, disability, property, state-law, or local-policy question raised by encampment enforcement.",
  },
  {
    name: "OECD Toolkit to Combat Homelessness",
    category: LANDSCAPE_CATEGORIES[6],
    sourceClass: "Intergovernmental comparative policy review",
    scope: "OECD countries",
    url: "https://www.oecd.org/en/publications/oecd-toolkit-to-combat-homelessness_0fec780e-en.html",
    role: "Nine-part framework covering measurement, prevention, housing-led responses, services, governance, finance, and evaluation.",
    caution:
      "Institutional arrangements and definitions vary across countries; international lessons require U.S. and California translation.",
  },
  {
    name: "Institute of Global Homelessness",
    category: LANDSCAPE_CATEGORIES[6],
    sourceClass: "International research and practice network",
    scope: "Global",
    url: "https://ighomelessness.org/",
    role: "Global definition framework, data map, count methodologies, city networks, publications, and resource hub.",
    caution:
      "Cross-national estimates may not share definitions, enumeration methods, or administrative coverage.",
  },
  {
    name: "FEANTSA ETHOS Typology",
    category: LANDSCAPE_CATEGORIES[6],
    sourceClass: "International definitional framework",
    scope: "Europe · comparative use",
    url: "https://www.feantsa.org/ethos",
    role: "Framework distinguishing rooflessness, houselessness, insecure housing, and inadequate housing.",
    caution:
      "ETHOS is not a U.S. legal definition and should not be substituted for HUD or McKinney–Vento eligibility rules.",
    links: [
      { label: "What is homelessness?", url: "https://www.feantsa.org/what-is-homelessness" },
    ],
  },
];

export const LANDSCAPE_REVIEWED_AT = "2026-09-01";
