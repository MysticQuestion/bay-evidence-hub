export type DeskSource = {
  title: string;
  publisher: string;
  url: string;
  kind: "Primary data" | "Official record" | "Audit" | "Research" | "Reporting" | "Tool";
  use: string;
};

export type EditorialDesk = {
  slug: string;
  name: string;
  shortName: string;
  scope: string;
  mandate: string;
  centralQuestions: string[];
  beats: string[];
  recurringProducts: { name: string; description: string }[];
  sources: DeskSource[];
  standards: string[];
};

export const EDITORIAL_DESKS: EditorialDesk[] = [
  {
    slug: "housing-displacement",
    name: "Housing, Displacement & Homelessness",
    shortName: "Housing",
    scope: "Housing loss, displacement, homelessness, shelter, prevention, placement, retention, mortality, and the regional systems responsible for each stage.",
    mandate: "Maintain a regional account of how people lose housing, what happens after housing loss, which interventions alter that course, and where measurement obscures the result.",
    centralQuestions: [
      "Which conditions are producing new episodes of homelessness in each county?",
      "How many people enter, exit, and return to homelessness during a year?",
      "Do placements remain stable at 6, 12, and 24 months?",
      "Which populations and geographies are missing from PIT and HMIS measures?",
      "How do evictions, rent burden, institutional discharge, income loss, and family-network exhaustion interact?",
      "Are apparent reductions caused by durable housing outcomes, added shelter, geographic movement, or changes in enumeration?",
    ],
    beats: ["PIT and HMIS measurement", "Eviction and prevention", "Shelter and interim housing", "Permanent supportive housing", "Vehicle and hidden homelessness", "Mortality and health", "Regional displacement", "Affordable-housing preservation"],
    recurringProducts: [
      { name: "Regional Housing Loss Ledger", description: "County-level inflow, exits, returns, evictions, rent burden, shelter capacity, and verified housing placements." },
      { name: "The Geography of Displacement", description: "Evidence on movement across neighborhoods and county boundaries without treating migration claims as established fact." },
      { name: "Count Methods Review", description: "A methods-first analysis of every major PIT, HMIS, school, health, and administrative estimate." },
      { name: "Housing Retention Monitor", description: "Placement type, verified move-in, retention interval, exit destination, and return to homelessness." },
    ],
    sources: [
      { title: "HUD PIT and Housing Inventory Count datasets", publisher: "U.S. Department of Housing and Urban Development", url: "https://www.huduser.gov/portal/datasets/ahar.html", kind: "Primary data", use: "Nationally standardized PIT and HIC files, definitions, and annual reporting." },
      { title: "2026 PIT Count initial results", publisher: "Alameda County Health", url: "https://health.alamedacountyca.gov/data-and-reports/point-in-time-count/", kind: "Official record", use: "Alameda County preliminary totals and source materials." },
      { title: "2026 PIT Count preliminary results", publisher: "City and County of San Francisco", url: "https://www.sf.gov/2026-point-in-time-count-preliminary-results", kind: "Official record", use: "San Francisco totals, sheltered share, and stated comparison with 2024." },
      { title: "American Community Survey", publisher: "U.S. Census Bureau", url: "https://data.census.gov/", kind: "Primary data", use: "Rent burden, income, tenure, vacancy, household composition, and demographic denominators." },
      { title: "Homeless Data Integration System", publisher: "California Interagency Council on Homelessness", url: "https://bcsh.ca.gov/calich/hdis.html", kind: "Primary data", use: "Statewide HMIS integration, inflow, exits, and cross-jurisdiction analysis." },
      { title: "California Housing Partnership resources", publisher: "California Housing Partnership", url: "https://chpc.net/resources/", kind: "Research", use: "County housing need, affordable-home shortfalls, and preservation analysis." },
    ],
    standards: ["Separate prevalence, inflow, stock, and annual service use.", "Publish denominators and time intervals.", "Do not compare counts without a methods check.", "Do not treat housing placement as proof of retention.", "Use person-respecting descriptions and minimize unnecessary identification."],
  },
  {
    slug: "bay-money",
    name: "Bay Money",
    shortName: "Money",
    scope: "Campaign finance, municipal budgets, grants, contracts, lobbying, public assets, political influence, and measurable results.",
    mandate: "Trace money from its origin through authorization, obligation, payment, recipient, delivery, and verified public result.",
    centralQuestions: [
      "Who supplied the money, who authorized it, who received it, and what was delivered?",
      "Which vendors, executives, lobbyists, committees, subsidiaries, and subcontractors are connected?",
      "How often do contract value and scope expand after the initial award?",
      "Which announced funds remain unspent, delayed, recaptured, or impossible to reconcile?",
      "How geographically and demographically concentrated are public investments?",
      "What is the cost per durable outcome rather than the cost per activity?",
    ],
    beats: ["Campaign finance", "Budgets and appropriations", "Procurement and amendments", "Grant pass-throughs", "Lobbying and gifts", "Public land and subsidies", "Bond finance", "Vendor networks"],
    recurringProducts: [
      { name: "Promise-to-Payment Ledger", description: "Announcement, legal authority, appropriation, obligation, payment, delivery, and outcome in one record." },
      { name: "Donor-to-Decision Timeline", description: "Contributions, meetings, appointments, votes, awards, and land-use decisions with careful limits on causal inference." },
      { name: "Contract Amendment Monitor", description: "Changes in price, scope, duration, deliverables, and procurement method after initial approval." },
      { name: "Vendor Concentration Index", description: "Share of public spending controlled by recurring firms, nonprofits, consultants, and related entities." },
    ],
    sources: [
      { title: "Cal-Access", publisher: "California Secretary of State", url: "https://cal-access.sos.ca.gov/", kind: "Primary data", use: "State campaign committees, contributions, expenditures, and lobbying filings." },
      { title: "Campaign finance data", publisher: "California Fair Political Practices Commission", url: "https://www.fppc.ca.gov/transparency/campaign-finance.html", kind: "Tool", use: "State disclosure rules, filing systems, and campaign-finance interpretation." },
      { title: "USASpending", publisher: "U.S. Department of the Treasury", url: "https://www.usaspending.gov/", kind: "Primary data", use: "Federal awards, recipients, subawards, agencies, and place-based spending." },
      { title: "Open Disclosure Oakland", publisher: "City of Oakland Public Ethics Commission", url: "https://www.opendisclosure.io/", kind: "Tool", use: "Oakland campaign-finance exploration and committee activity." },
      { title: "Oakland legislation and contracts", publisher: "Oakland City Council", url: "https://oakland.legistar.com/", kind: "Official record", use: "Agenda files, staff reports, resolutions, contracts, amendments, and voting history." },
      { title: "California State Controller public pay and financial data", publisher: "California State Controller", url: "https://publicpay.ca.gov/", kind: "Primary data", use: "Local government compensation and fiscal comparison." },
    ],
    standards: ["Label appropriation, obligation, expenditure, and payment separately.", "Resolve aliases before calculating vendor totals.", "Treat temporal proximity as a lead, not proof of influence.", "Request comment before publishing findings about a person or organization.", "Disclose Bay Evidence funders and conflicts beside relevant coverage."],
  },
  {
    slug: "land-development",
    name: "Land, Development & Public Assets",
    shortName: "Land",
    scope: "Public land, development agreements, affordable-housing obligations, property ownership, tax benefits, planning decisions, and long-term public value.",
    mandate: "Create a property-level record of who owns consequential land, what government approved or contributed, what was promised, and what exists now.",
    centralQuestions: ["Which public parcels are vacant, underused, leased, or pending disposition?", "What affordability, labor, infrastructure, or community benefits accompanied approval?", "Which affordability covenants are approaching expiration?", "Who ultimately controls a project despite layered LLC ownership?", "How do assessed value, subsidy, sale price, and public benefit compare?", "Which promised units or amenities were delayed, reduced, or removed?"],
    beats: ["Public land", "Ownership networks", "Planning approvals", "Development agreements", "Affordable-housing covenants", "Tax increment and bonds", "Code enforcement", "Historic properties"],
    recurringProducts: [
      { name: "Public Land Atlas", description: "Parcel, owner, agency, disposition status, restrictions, approvals, and public documents." },
      { name: "Community Benefits Ledger", description: "Promised benefit, responsible party, deadline, delivery status, and verification source." },
      { name: "Affordability Expiration Watch", description: "Properties with expiring restrictions, unit counts, subsidy history, and preservation action." },
      { name: "Property History File", description: "Ownership, permits, financing, enforcement, tenants, covenants, and major decisions across time." },
    ],
    sources: [
      { title: "California Surplus Land Act resources", publisher: "California Department of Housing and Community Development", url: "https://www.hcd.ca.gov/planning-and-community-development/surplus-land-act", kind: "Official record", use: "Rules and notices governing disposition of surplus public land." },
      { title: "Bay Area Housing Finance Authority", publisher: "Metropolitan Transportation Commission", url: "https://mtc.ca.gov/about-mtc/authorities/bay-area-housing-finance-authority-bahfa", kind: "Official record", use: "Regional housing finance programs, measures, meetings, and implementation." },
      { title: "California property data portal", publisher: "California State Board of Equalization", url: "https://www.boe.ca.gov/proptaxes/countycontacts.htm", kind: "Tool", use: "County assessor and recorder access points for parcel and transfer research." },
      { title: "California Environmental Quality Act documents", publisher: "California Governor’s Office of Planning and Research", url: "https://ceqanet.opr.ca.gov/", kind: "Primary data", use: "Environmental review records for development and infrastructure projects." },
    ],
    standards: ["Identify beneficial ownership separately from record ownership.", "Archive controlling documents, not only project summaries.", "Distinguish proposed, entitled, financed, started, completed, and occupied units.", "Record covenant duration and enforcement authority.", "Avoid publishing resident-level information that does not serve a clear public interest."],
  },
  {
    slug: "government-performance",
    name: "Government Performance",
    shortName: "Performance",
    scope: "Public promises, implementation, service delivery, audits, backlogs, staffing, contracting, and resident-observable outcomes.",
    mandate: "Maintain a dated account of what public institutions promised, what authority and resources they received, what they delivered, and what remains unresolved.",
    centralQuestions: ["What exact result did the agency promise and by what date?", "Was responsibility assigned to a named office or contractor?", "Which output is publicly measurable?", "Did the condition improve after an agency marked a case closed?", "What do audits repeatedly identify without resolution?", "Where do staffing vacancies or procurement delays explain implementation failure?"],
    beats: ["Public promises", "Audit findings", "Service backlogs", "Staffing and vacancies", "Procurement performance", "311 closure versus resolution", "Emergency response", "Program implementation"],
    recurringProducts: [
      { name: "Public Promises Tracker", description: "Claim, authority, funding, responsible institution, deadline, status, result, and supporting record." },
      { name: "Audit Finding Follow-Up", description: "Recommendations, agency agreement, corrective action, due date, and subsequent verification." },
      { name: "Closure Fallacy Review", description: "Whether administrative case closure corresponds to a resolved public condition." },
      { name: "Implementation Delay Log", description: "Programs and capital projects delayed after authorization, with documented causes and consequences." },
    ],
    sources: [
      { title: "California State Auditor reports", publisher: "California State Auditor", url: "https://www.auditor.ca.gov/reports/", kind: "Audit", use: "State and local program audits, recommendations, and agency responses." },
      { title: "Oakland City Auditor", publisher: "City of Oakland", url: "https://www.oaklandca.gov/Departments/Office-of-the-City-Auditor", kind: "Audit", use: "Performance audits, recommendations, and whistleblower findings." },
      { title: "San Francisco Controller audits", publisher: "City and County of San Francisco", url: "https://www.sf.gov/departments/controller", kind: "Audit", use: "Performance, financial, and public-integrity reviews." },
      { title: "Civil Grand Jury reports", publisher: "California Courts", url: "https://www.courts.ca.gov/civilgrandjury.htm", kind: "Official record", use: "County-level institutional investigations and mandated agency responses." },
    ],
    standards: ["Define the promised result before judging performance.", "Record the date and status of every assertion.", "Separate output, outcome, and long-term effect.", "Treat agency dashboards as claims requiring methods review.", "Publish unresolved questions and response status."],
  },
  {
    slug: "democracy-power",
    name: "Democracy & Institutional Power",
    shortName: "Power",
    scope: "Elections, appointments, boards, commissions, lobbying, ethics, public-records compliance, political consulting, and the institutions shaping decisions before a vote.",
    mandate: "Show how formal authority and informal influence operate across Bay Area government while applying a disciplined evidentiary standard to allegations of misconduct.",
    centralQuestions: ["Who appoints, funds, advises, lobbies, or contracts with decision-makers?", "Which boards exercise consequential authority with little public attention?", "Who attends, abstains, recuses, or repeatedly misses votes?", "How quickly and completely do agencies answer public-records requests?", "Which political consultants work across candidates, measures, vendors, and advocacy campaigns?", "What decisions occur through consent calendars, committees, or closed sessions?"],
    beats: ["Campaigns and ballot measures", "Boards and commissions", "Appointments", "Lobbying and consulting", "Ethics and conflicts", "Public-records compliance", "Closed sessions", "Regional governance"],
    recurringProducts: [
      { name: "Institutional Power Map", description: "Appointments, committee roles, clients, donations, contracts, and disclosed organizational relationships." },
      { name: "Board and Commission Watch", description: "Authority, membership, vacancies, attendance, recusals, votes, and pending decisions." },
      { name: "Records Compliance Index", description: "Acknowledgment, production time, exemptions, fees, completeness, and appeal process by agency." },
      { name: "Decision Timeline", description: "Proposal, committee action, lobbying, public comment, amendments, vote, implementation, and legal challenge." },
    ],
    sources: [
      { title: "California campaign and lobbying disclosures", publisher: "California Secretary of State", url: "https://cal-access.sos.ca.gov/", kind: "Primary data", use: "State-level committees, lobbying employers, and financial activity." },
      { title: "FPPC advice, enforcement, and disclosure", publisher: "California Fair Political Practices Commission", url: "https://www.fppc.ca.gov/", kind: "Official record", use: "Conflict rules, enforcement matters, forms, and filing guidance." },
      { title: "California Public Records Act", publisher: "California Legislative Information", url: "https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?division=10.&chapter=1.&part=5.&lawCode=GOV&title=1.", kind: "Official record", use: "Controlling statutory text for state and local records access." },
      { title: "Oakland Public Ethics Commission", publisher: "City of Oakland", url: "https://www.oaklandca.gov/Departments/Public-Ethics-Commission", kind: "Official record", use: "Oakland ethics rules, enforcement, campaign disclosure, and public meetings." },
    ],
    standards: ["Do not equate association, access, or contribution with corruption.", "State whether a relationship is documented, associated, temporally correlated, disputed, or unverified.", "Give subjects a fair opportunity to respond.", "Publish underlying filings and meeting records.", "Correct identity-resolution errors promptly and visibly."],
  },
  {
    slug: "environment-infrastructure",
    name: "Environment, Infrastructure & Surveillance",
    shortName: "Environment",
    scope: "Pollution, illegal dumping, climate exposure, transit, utilities, public works, surveillance technology, public-sector AI, and environmental justice.",
    mandate: "Connect environmental and infrastructure conditions to spending, geography, maintenance, enforcement, technology, and public health without turning affected residents into enforcement targets.",
    centralQuestions: ["Which neighborhoods carry disproportionate environmental and infrastructure burdens?", "Do cleanup and repair programs produce durable results?", "How are cameras, drones, sensors, and AI systems procured and governed?", "What data do public technologies collect, retain, share, or use for enforcement?", "Which capital projects remain delayed or over budget?", "How do freight, ports, highways, shoreline risk, and housing interact?"],
    beats: ["Illegal dumping", "Air and water quality", "Port and freight impacts", "Transit reliability", "Public works", "Climate and shoreline risk", "Surveillance technology", "Government AI procurement"],
    recurringProducts: [
      { name: "Environmental Conditions Monitor", description: "Verified conditions, agency response, service event, recurrence, severity, and geographic equity." },
      { name: "Public Technology Register", description: "Vendor, contract, use policy, data collected, retention, access, testing, complaints, and audit history." },
      { name: "Capital Project Delay Log", description: "Original scope and budget, amendments, schedule changes, responsible parties, and current status." },
      { name: "Environmental Justice Evidence Map", description: "Pollution and infrastructure indicators joined to demographic and public-investment data at responsible geographic scales." },
    ],
    sources: [
      { title: "CalEnviroScreen 4.0", publisher: "California Office of Environmental Health Hazard Assessment", url: "https://oehha.ca.gov/calenviroscreen/report/calenviroscreen-40", kind: "Primary data", use: "Environmental burden and population-vulnerability indicators." },
      { title: "Air quality data and plans", publisher: "Bay Area Air Quality Management District", url: "https://www.baaqmd.gov/about-air-quality", kind: "Primary data", use: "Regional monitoring, emissions, rules, plans, and incident information." },
      { title: "Oakland surveillance technology reports", publisher: "City of Oakland", url: "https://www.oaklandca.gov/boards-commissions/privacy-advisory-commission", kind: "Official record", use: "Use policies, surveillance impact reports, annual reports, and public review." },
      { title: "Oakland Aerbits legislation", publisher: "Oakland City Council", url: "https://oakland.legistar.com/gateway.aspx?id=%2Fmatter.aspx%3Fkey%3D37105&m=l", kind: "Official record", use: "Contract authority, staff materials, approval history, and governing documents for the aerial-detection pilot." },
      { title: "BCDC shoreline adaptation resources", publisher: "San Francisco Bay Conservation and Development Commission", url: "https://www.bcdc.ca.gov/climate-change/", kind: "Research", use: "Bay shoreline risk, adaptation planning, and regional policy." },
    ],
    standards: ["Document conditions rather than identifying vulnerable people.", "Separate detection, enforcement, service delivery, and durable outcome.", "Publish technology use policies and contract terms.", "State geographic resolution and privacy limits.", "Require before-and-after evidence for condition-resolution claims."],
  },
];

export const EDITORIAL_REVIEW_QUEUE = [
  {
    id: "pit-2026-comparability",
    desk: "housing-displacement",
    status: "Reporting",
    urgency: "High",
    title: "Did Bay Area homelessness decline—or did the region measure a different system in 2026?",
    question: "How much of the reported change reflects housing exits, shelter expansion, geographic movement, enumeration design, weather, volunteer coverage, or changed methodology?",
    whyNow: "Alameda County and San Francisco have released preliminary 2026 results; detailed technical reports and additional county releases remain uneven.",
    known: ["Alameda County reports 8,201 people in its preliminary count, down from 9,450 in 2024.", "San Francisco reports 7,973 people, down from 8,323 in 2024, with 57% sheltered.", "PIT is a one-night estimate and cannot measure annual inflow or all hidden homelessness."],
    obtain: ["County-level methodology and training manuals", "Enumeration-area coverage and imputation files", "Shelter-bed changes from 2024 to 2026", "Annual HMIS inflow, exit, return, and active-client measures", "City-level and subpopulation tables"],
    formats: ["Regional comparison", "Methods audit", "County profiles", "Interactive change ledger"],
    sources: ["https://health.alamedacountyca.gov/data-and-reports/point-in-time-count/", "https://www.sf.gov/2026-point-in-time-count-preliminary-results"],
  },
  {
    id: "oakland-dumping-money",
    desk: "environment-infrastructure",
    status: "Records needed",
    urgency: "High",
    title: "What will Oakland’s $9.275 million illegal-dumping investment purchase—and how will the public know whether it worked?",
    question: "Can each grant-funded intervention be connected to a baseline, delivery record, geographic distribution, verified resolution, recurrence interval, and cost per clean site-day?",
    whyNow: "Oakland announced the three-year Crankstart investment in June 2026 while a separate aerial-detection pilot and camera expansion were moving into implementation.",
    known: ["The city describes a $9.275 million three-year investment.", "The announced program includes prevention, cleanup, enforcement, camera expansion, aerial detection, and larger-bin testing.", "Detection volume and closed service requests do not establish durable condition improvement."],
    obtain: ["Grant agreement and payment schedule", "Program budget by intervention", "Baseline illegal-dumping workload and recurrence", "Camera and drone performance measures", "Route-level cleanup and disposal records", "Public reporting and independent evaluation requirements"],
    formats: ["Promise-to-Payment Ledger", "Contract review", "Outcome dashboard", "Six-month verification report"],
    sources: ["https://www.oaklandca.gov/News-Releases/Mayor-Babara-Lee/MAYOR-LEE-CRANKSTART-ANNOUNCE-HISTORIC-9.2M-INVESTMENT-TO-COMBAT-ILLEGAL-DUMPING-IN-OAKLAND", "https://oakland.legistar.com/gateway.aspx?id=%2Fmatter.aspx%3Fkey%3D37105&m=l"],
  },
  {
    id: "sanitation-first-labor",
    desk: "government-performance",
    status: "Scoping",
    urgency: "High",
    title: "Oakland’s sanitation-first employment proposal: jobs program, encampment policy, or both?",
    question: "What are the program’s labor protections, voluntary-participation rules, compensation, sanitation objectives, enforcement boundaries, outcome measures, and paths to permanent employment or housing?",
    whyNow: "Mayor Barbara Lee said in July that an announcement was expected; the operating documents and implementation timetable require confirmation.",
    known: ["The proposal has been described publicly as paid cleanup work involving people living in encampments.", "Prior political disagreement concerned program design and encampment policy.", "No complete public implementation record has yet been assembled by Bay Evidence."],
    obtain: ["Program design and budget", "Contracts and partner agreements", "Eligibility and consent documents", "Wage, benefits, safety, and workers’ compensation terms", "Encampment enforcement protocol", "Housing and employment follow-up measures"],
    formats: ["Policy explainer", "Document file", "Worker-rights review", "Outcome tracker"],
    sources: ["https://abc7news.com/post/oakland-mayor-revives-controversial-sanitation-first-homeless-encampment-pilot-program/19558856/"],
  },
  {
    id: "public-ai-register",
    desk: "democracy-power",
    status: "Scoping",
    urgency: "Medium",
    title: "Who is selling AI and automated decision systems to Bay Area governments?",
    question: "Which agencies use automated systems, what decisions or operations do they affect, what data enter them, which vendors control them, and what testing or appeal rights exist?",
    whyNow: "Aerial detection, camera networks, automated triage, analytics, and generative tools are entering public operations through separate procurement channels.",
    known: ["Oakland requires public review for defined surveillance technologies.", "Regional procurement terminology is inconsistent and can obscure algorithmic functions.", "Contract inventories alone do not establish how a tool is used in practice."],
    obtain: ["Technology and software contracts", "Surveillance use policies and impact reports", "Algorithmic impact or validation materials", "Training, prompt, and model documentation", "Data-retention and sharing policies", "Complaint, error, and appeal records"],
    formats: ["Regional technology register", "Vendor profiles", "Policy comparison", "Risk and rights guide"],
    sources: ["https://www.oaklandca.gov/boards-commissions/privacy-advisory-commission"],
  },
  {
    id: "housing-health-care",
    desk: "housing-displacement",
    status: "Monitor",
    urgency: "Medium",
    title: "Can Oakland’s housing-as-health-care pilot demonstrate health and housing effects for pediatric families?",
    question: "What intervention is provided, which families qualify, how housing stability is verified, and which health outcomes are evaluated over time?",
    whyNow: "Oakland Housing Authority announced the pilot in April 2026 with Alameda Alliance for Health and UCSF Benioff Children’s Hospitals.",
    known: ["The program connects pediatric care and housing assistance.", "A launch announcement does not yet establish participation, housing retention, or health outcomes."],
    obtain: ["Program protocol and enrollment target", "Funding and partner agreements", "Outcome definitions and evaluation plan", "Privacy and consent documents", "Interim enrollment and housing results"],
    formats: ["Program profile", "Evidence brief", "One-year outcome review"],
    sources: ["https://www.oakha.org/housing-as-health-care-new-oakland-housing-authority-pilot-program-helps-pediatric-families-secure-stable-housing/"],
  },
] as const;

export const OPEN_MEDIA = [
  {
    id: "oakland-skyline-2025",
    title: "Oakland skyline from Kensington, 2025",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Oakland skyline from Kensington, CA (2025).jpg?width=1600",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Oakland_skyline_from_Kensington,_CA_(2025).jpg",
    creator: "Ligocsicnarf89",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    use: "Regional overview, Oakland, housing market, land, infrastructure",
    alt: "Oakland skyline viewed from Kensington, California",
  },
  {
    id: "bart-sfo-2003",
    title: "BART train at San Francisco International Airport, 2003",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/BART train at SFIA station, 2003.jpg?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:BART_train_at_SFIA_station,_2003.jpg",
    creator: "San Francisco Bay Area Rapid Transit District",
    license: "Public domain / California government work",
    licenseUrl: "https://commons.wikimedia.org/wiki/Template:PD-CAGov",
    use: "Transit, infrastructure, regional mobility, public assets",
    alt: "BART train at San Francisco International Airport station",
  },
  {
    id: "oakland-city-hall-1917",
    title: "Oakland City Hall, circa 1917",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Oakland City Hall 1917.jpg?width=1200",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Oakland_City_Hall_1917.jpg",
    creator: "Oakland Chamber of Commerce Publicity Bureau / Cheney Photo Advertising Co.",
    license: "Public domain; no known restrictions",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:Oakland_City_Hall_1917.jpg",
    use: "Oakland government, institutional history, public assets",
    alt: "Historic photograph of Oakland City Hall around 1917",
  },
  {
    id: "sf-city-hall",
    title: "San Francisco City Hall",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/San Francisco City Hall.jpg?width=1600",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:San_Francisco_City_Hall.jpg",
    creator: "JaGa",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    use: "San Francisco government, democracy, budgets, public records",
    alt: "San Francisco City Hall and Civic Center Plaza",
  },
  {
    id: "bart-west-oakland",
    title: "BART train beneath Interstate 880 in West Oakland, 2018",
    imageUrl: "https://commons.wikimedia.org/wiki/Special:Redirect/file/BART train under I-880 viaduct, February 2018.JPG?width=1600",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:BART_train_under_I-880_viaduct,_February_2018.JPG",
    creator: "Pi.1415926535",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    use: "West Oakland, transit, highways, environmental justice",
    alt: "BART train traveling beneath Interstate 880 in West Oakland",
  },
] as const;

export function getDesk(slug: string) {
  return EDITORIAL_DESKS.find((desk) => desk.slug === slug);
}
