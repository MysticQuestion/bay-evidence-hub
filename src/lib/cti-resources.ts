export type CtiResource = {
  name: string;
  url: string;
  description: string;
  category:
    | "Public records"
    | "Bay Area"
    | "Government data"
    | "Courts & law"
    | "Money & influence"
    | "Companies & property"
    | "OSINT tools"
    | "Credit & identity"
    | "Background reports";
  level: "Local" | "Regional" | "California" | "Federal" | "General";
  access: "Official" | "Independent";
  note?: string;
};

export const CTI_RESOURCES: CtiResource[] = [
  {
    name: "FOIA.gov",
    url: "https://www.foia.gov/",
    description:
      "Find the correct federal agency, learn the federal process, search existing releases, and begin a request.",
    category: "Public records",
    level: "Federal",
    access: "Official",
  },
  {
    name: "FOIA request wizard",
    url: "https://www.foia.gov/wizard.html",
    description:
      "A guided federal tool for identifying the agency likely to hold the records you need.",
    category: "Public records",
    level: "Federal",
    access: "Official",
  },
  {
    name: "DOJ Office of Information Policy",
    url: "https://www.justice.gov/oip",
    description:
      "Federal FOIA policy, guidance, reports, training materials, and agency compliance resources.",
    category: "Public records",
    level: "Federal",
    access: "Official",
  },
  {
    name: "National Archives",
    url: "https://www.archives.gov/research",
    description:
      "Research permanently valuable federal records, military service files, historical records, and archival catalogs.",
    category: "Public records",
    level: "Federal",
    access: "Official",
  },
  {
    name: "California Public Records Act guide",
    url: "https://oag.ca.gov/system/files/media/pra-guidelines.pdf",
    description:
      "California DOJ guidance on access to state and local agency records under the CPRA.",
    category: "Public records",
    level: "California",
    access: "Official",
  },
  {
    name: "California open-government resources",
    url: "https://oag.ca.gov/government",
    description:
      "State resources covering the Public Records Act, Brown Act, and Bagley-Keene open-meeting law.",
    category: "Public records",
    level: "California",
    access: "Official",
  },
  {
    name: "MuckRock",
    url: "https://www.muckrock.com/",
    description:
      "Independent request filing, tracking, document hosting, and public examples from other requesters.",
    category: "Public records",
    level: "General",
    access: "Independent",
    note: "Some services require payment.",
  },
  {
    name: "Reporters Committee Open Government Guide",
    url: "https://www.rcfp.org/open-government-guide/",
    description:
      "State-by-state access-law and open-meetings reference prepared for journalists and the public.",
    category: "Public records",
    level: "General",
    access: "Independent",
  },
  {
    name: "City of Oakland public records",
    url: "https://www.oaklandca.gov/Government/Public-Records",
    description:
      "Search prior releases, find departmental liaisons, submit Oakland requests, and check request status.",
    category: "Bay Area",
    level: "Local",
    access: "Official",
  },
  {
    name: "Oakland public-records mediation",
    url: "https://www.oaklandca.gov/Government/Boards-Commissions/Public-Ethics-Commission/Request-Mediation-of-your-Public-Records-Request",
    description:
      "Ask the Oakland Public Ethics Commission to mediate a disputed or delayed city records request.",
    category: "Bay Area",
    level: "Local",
    access: "Official",
  },
  {
    name: "Oakland OPD records",
    url: "https://www.oaklandca.gov/Public-Safety-Streets/Police/Records-Division",
    description:
      "Request Oakland Police Department reports and other records through the listed portal and records unit.",
    category: "Bay Area",
    level: "Local",
    access: "Official",
  },
  {
    name: "Oakland legislation and meetings",
    url: "https://oakland.legistar.com/",
    description:
      "Search agendas, minutes, staff reports, legislation, votes, and meeting video for City Council and committees.",
    category: "Bay Area",
    level: "Local",
    access: "Official",
  },
  {
    name: "Oakland campaign finance",
    url: "https://public.netfile.com/pub2/?aid=COAK",
    description:
      "Search Oakland campaign statements, committees, donors, expenditures, and elected-official filings.",
    category: "Money & influence",
    level: "Local",
    access: "Official",
  },
  {
    name: "Oakland open data",
    url: "https://data.oaklandca.gov/",
    description:
      "City datasets covering service requests, public safety, infrastructure, budgets, permits, and other operations.",
    category: "Bay Area",
    level: "Local",
    access: "Official",
  },
  {
    name: "Alameda County services and records",
    url: "https://www.acgov.org/services/",
    description:
      "Directory for county public records, property taxes, purchasing events, permits, and service systems.",
    category: "Bay Area",
    level: "Regional",
    access: "Official",
  },
  {
    name: "Alameda County Clerk-Recorder",
    url: "https://www.acgov.org/auditor/clerk/opr/",
    description:
      "Locate and order recorded deeds, liens, fictitious business names, and other official county records.",
    category: "Companies & property",
    level: "Regional",
    access: "Official",
  },
  {
    name: "Alameda County Superior Court records",
    url: "https://www.alameda.courts.ca.gov/online-services/domain-web",
    description:
      "Search available civil, criminal, family, probate, and traffic case information for Alameda County.",
    category: "Courts & law",
    level: "Regional",
    access: "Official",
  },
  {
    name: "San Francisco public records",
    url: "https://www.sf.gov/public-records-requests",
    description:
      "Find departmental portals and procedures for requesting San Francisco city and county records.",
    category: "Bay Area",
    level: "Local",
    access: "Official",
  },
  {
    name: "San Francisco legislation",
    url: "https://sfgov.legistar.com/",
    description:
      "Search Board of Supervisors agendas, files, votes, minutes, and supporting documents.",
    category: "Bay Area",
    level: "Local",
    access: "Official",
  },
  {
    name: "BART public records",
    url: "https://www.bart.gov/about/bod/publicrecords",
    description:
      "Request records from the Bay Area Rapid Transit District and review access instructions.",
    category: "Bay Area",
    level: "Regional",
    access: "Official",
  },
  {
    name: "Metropolitan Transportation Commission open data",
    url: "https://opendata.mtc.ca.gov/",
    description:
      "Regional transportation, land-use, housing, equity, and planning datasets for the Bay Area.",
    category: "Bay Area",
    level: "Regional",
    access: "Official",
  },
  {
    name: "Bay Area Air Quality data",
    url: "https://www.baaqmd.gov/about-air-quality/current-air-quality/air-monitoring-data",
    description: "Official regional air-monitoring measurements and station information.",
    category: "Bay Area",
    level: "Regional",
    access: "Official",
  },
  {
    name: "California State Controller public pay",
    url: "https://publicpay.ca.gov/",
    description:
      "Search compensation reported by California cities, counties, special districts, and public employers.",
    category: "Money & influence",
    level: "California",
    access: "Official",
  },
  {
    name: "California State Auditor",
    url: "https://www.auditor.ca.gov/reports/",
    description:
      "Search state and local audit reports, high-risk findings, recommendations, and follow-up status.",
    category: "Government data",
    level: "California",
    access: "Official",
  },
  {
    name: "California open data",
    url: "https://data.ca.gov/",
    description: "Statewide datasets published by California departments and agencies.",
    category: "Government data",
    level: "California",
    access: "Official",
  },
  {
    name: "California Secretary of State business search",
    url: "https://bizfileonline.sos.ca.gov/search/business",
    description:
      "Search corporations, LLCs, limited partnerships, statements of information, and filing status.",
    category: "Companies & property",
    level: "California",
    access: "Official",
  },
  {
    name: "California campaign finance search",
    url: "https://cal-access.sos.ca.gov/",
    description:
      "Search state campaign committees, contributions, expenditures, lobbying, and financial disclosures.",
    category: "Money & influence",
    level: "California",
    access: "Official",
  },
  {
    name: "California courts case information",
    url: "https://selfhelp.courts.ca.gov/court-basics/look-up-case",
    description:
      "Official guidance and links for finding California state court case information by county.",
    category: "Courts & law",
    level: "California",
    access: "Official",
  },
  {
    name: "California legislation",
    url: "https://leginfo.legislature.ca.gov/",
    description:
      "Search bills, votes, analyses, committee materials, statutes, and the California Constitution.",
    category: "Courts & law",
    level: "California",
    access: "Official",
  },
  {
    name: "Data.gov",
    url: "https://data.gov/",
    description:
      "Search the federal government's catalog of datasets, APIs, and agency data resources.",
    category: "Government data",
    level: "Federal",
    access: "Official",
  },
  {
    name: "USAspending",
    url: "https://www.usaspending.gov/",
    description:
      "Trace federal awards, contracts, grants, loans, recipients, agencies, places, and spending accounts.",
    category: "Money & influence",
    level: "Federal",
    access: "Official",
  },
  {
    name: "SAM.gov contract opportunities",
    url: "https://sam.gov/content/opportunities",
    description:
      "Search federal solicitations, contract opportunities, notices, exclusions, and entity registrations.",
    category: "Money & influence",
    level: "Federal",
    access: "Official",
  },
  {
    name: "Federal Audit Clearinghouse",
    url: "https://fac.gov/",
    description:
      "Search Single Audit submissions for governments and nonprofit recipients of federal awards.",
    category: "Money & influence",
    level: "Federal",
    access: "Official",
  },
  {
    name: "Federal Election Commission",
    url: "https://www.fec.gov/data/",
    description:
      "Search federal candidates, committees, donors, receipts, spending, filings, and enforcement matters.",
    category: "Money & influence",
    level: "Federal",
    access: "Official",
  },
  {
    name: "SEC EDGAR",
    url: "https://www.sec.gov/search-filings",
    description:
      "Search public-company filings, ownership reports, exhibits, financial statements, and enforcement disclosures.",
    category: "Companies & property",
    level: "Federal",
    access: "Official",
  },
  {
    name: "Federal Register",
    url: "https://www.federalregister.gov/",
    description:
      "Search proposed and final rules, notices, executive documents, and public-comment deadlines.",
    category: "Government data",
    level: "Federal",
    access: "Official",
  },
  {
    name: "Regulations.gov",
    url: "https://www.regulations.gov/",
    description:
      "Search federal rulemaking dockets, supporting documents, agency comments, and public submissions.",
    category: "Government data",
    level: "Federal",
    access: "Official",
  },
  {
    name: "Congress.gov",
    url: "https://www.congress.gov/",
    description:
      "Search federal bills, votes, committee reports, hearings, nominations, and the Congressional Record.",
    category: "Government data",
    level: "Federal",
    access: "Official",
  },
  {
    name: "GovInfo",
    url: "https://www.govinfo.gov/",
    description: "Authenticated publications from all three branches of the federal government.",
    category: "Government data",
    level: "Federal",
    access: "Official",
  },
  {
    name: "U.S. Census data",
    url: "https://data.census.gov/",
    description:
      "Population, housing, economic, demographic, and geographic tables from Census programs.",
    category: "Government data",
    level: "Federal",
    access: "Official",
  },
  {
    name: "Government Accountability Office",
    url: "https://www.gao.gov/reports-testimonies",
    description:
      "Federal audits, evaluations, legal decisions, recommendations, and agency implementation status.",
    category: "Government data",
    level: "Federal",
    access: "Official",
  },
  {
    name: "Council of the Inspectors General",
    url: "https://www.ignet.gov/content/inspectors-general-directory",
    description:
      "Directory of federal inspectors general for audits, investigations, hotlines, and oversight reports.",
    category: "Government data",
    level: "Federal",
    access: "Official",
  },
  {
    name: "PACER",
    url: "https://pacer.uscourts.gov/find-case",
    description:
      "Nationwide federal appellate, district, and bankruptcy case locator and docket system.",
    category: "Courts & law",
    level: "Federal",
    access: "Official",
    note: "Registration required; fees may apply, subject to exemptions and quarterly waiver rules.",
  },
  {
    name: "CourtListener and RECAP",
    url: "https://www.courtlistener.com/",
    description:
      "Free independent search for opinions, oral arguments, judges, and many federal docket documents collected through RECAP.",
    category: "Courts & law",
    level: "Federal",
    access: "Independent",
  },
  {
    name: "Supreme Court opinions",
    url: "https://www.supremecourt.gov/opinions/opinions.aspx",
    description:
      "Official opinions, orders, calendars, transcripts, audio, docket information, and rules.",
    category: "Courts & law",
    level: "Federal",
    access: "Official",
  },
  {
    name: "Internet Archive Wayback Machine",
    url: "https://web.archive.org/",
    description:
      "Retrieve archived versions of public web pages and preserve a dated public webpage snapshot.",
    category: "OSINT tools",
    level: "General",
    access: "Independent",
  },
  {
    name: "Google advanced search",
    url: "https://www.google.com/advanced_search",
    description:
      "Constrain public-web searches by exact phrase, domain, file type, excluded words, language, and date.",
    category: "OSINT tools",
    level: "General",
    access: "Independent",
  },
  {
    name: "Google Lens",
    url: "https://lens.google/",
    description:
      "Reverse-search public images and examine visually similar or previously published material.",
    category: "OSINT tools",
    level: "General",
    access: "Independent",
  },
  {
    name: "TinEye",
    url: "https://tineye.com/",
    description:
      "Reverse image search focused on prior appearances, modified copies, and publication history.",
    category: "OSINT tools",
    level: "General",
    access: "Independent",
  },
  {
    name: "InVID verification plugin",
    url: "https://www.invid-project.eu/tools-and-services/invid-verification-plugin/",
    description:
      "Browser tools for extracting video keyframes and supporting image and video verification work.",
    category: "OSINT tools",
    level: "General",
    access: "Independent",
  },
  {
    name: "ICANN Registration Data Lookup",
    url: "https://lookup.icann.org/",
    description:
      "Search public domain-registration data, registrar details, nameservers, and registration dates.",
    category: "OSINT tools",
    level: "General",
    access: "Independent",
  },
  {
    name: "OpenStreetMap",
    url: "https://www.openstreetmap.org/",
    description:
      "Open geographic data for streets, buildings, land uses, infrastructure, and map-based verification.",
    category: "OSINT tools",
    level: "General",
    access: "Independent",
  },
  {
    name: "Mapillary",
    url: "https://www.mapillary.com/app/",
    description:
      "Crowdsourced street-level imagery that can help establish place conditions and visual chronology.",
    category: "OSINT tools",
    level: "General",
    access: "Independent",
  },
  {
    name: "SunCalc",
    url: "https://www.suncalc.org/",
    description:
      "Check historical sun position and shadows when verifying the likely time or orientation of imagery.",
    category: "OSINT tools",
    level: "General",
    access: "Independent",
  },
  {
    name: "ExifTool",
    url: "https://exiftool.org/",
    description:
      "Inspect metadata embedded in files you lawfully possess; preserve originals because platforms often strip metadata.",
    category: "OSINT tools",
    level: "General",
    access: "Independent",
  },
  {
    name: "AnnualCreditReport.com",
    url: "https://www.annualcreditreport.com/index.action",
    description:
      "The federally authorized source for free reports from Equifax, Experian, and TransUnion.",
    category: "Credit & identity",
    level: "Federal",
    access: "Official",
  },
  {
    name: "CFPB credit-report dispute guide",
    url: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/",
    description:
      "Steps for disputing inaccurate information with both the reporting company and the data furnisher.",
    category: "Credit & identity",
    level: "Federal",
    access: "Official",
  },
  {
    name: "CFPB dispute sample letters",
    url: "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/sample-letters-dispute-credit-report-information/",
    description:
      "Downloadable letters for disputes to consumer reporting companies and information furnishers.",
    category: "Credit & identity",
    level: "Federal",
    access: "Official",
  },
  {
    name: "CFPB consumer-reporting company list",
    url: "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/consumer-reporting-companies/companies-list/",
    description:
      "Request and dispute specialty reports covering tenants, employment, insurance, banking, utilities, and more.",
    category: "Background reports",
    level: "Federal",
    access: "Official",
  },
  {
    name: "FTC credit freezes and fraud alerts",
    url: "https://consumer.ftc.gov/articles/credit-freezes-and-fraud-alerts",
    description:
      "Official instructions for freezing credit files and placing fraud alerts after identity-theft risk.",
    category: "Credit & identity",
    level: "Federal",
    access: "Official",
  },
  {
    name: "IdentityTheft.gov",
    url: "https://www.identitytheft.gov/",
    description:
      "Create a recovery plan, report identity theft, and generate letters and documentation for creditors.",
    category: "Credit & identity",
    level: "Federal",
    access: "Official",
  },
  {
    name: "California consumer privacy rights",
    url: "https://oag.ca.gov/privacy/ccpa",
    description:
      "Learn how covered businesses must handle California requests to know, delete, correct, limit, or opt out of certain uses of personal information.",
    category: "Credit & identity",
    level: "California",
    access: "Official",
  },
  {
    name: "HHS right of access to health records",
    url: "https://www.hhs.gov/hipaa/for-individuals/medical-records/index.html",
    description:
      "Federal guidance for inspecting, obtaining, and requesting corrections to health information covered by HIPAA.",
    category: "Credit & identity",
    level: "Federal",
    access: "Official",
  },
  {
    name: "California DMV driver record",
    url: "https://www.dmv.ca.gov/portal/customer-service/request-vehicle-or-driver-records/online-driver-record-request/",
    description:
      "Request your California driver record and review the official history maintained by DMV.",
    category: "Background reports",
    level: "California",
    access: "Official",
  },
  {
    name: "ChexSystems consumer disclosure",
    url: "https://www.chexsystems.com/request-reports/consumer-disclosure",
    description:
      "Request the checking-account consumer report used by many banks and credit unions.",
    category: "Background reports",
    level: "General",
    access: "Independent",
  },
  {
    name: "LexisNexis consumer disclosure",
    url: "https://consumer.risk.lexisnexis.com/request",
    description:
      "Request a personal disclosure containing public-record and consumer-reporting information held by LexisNexis Risk Solutions.",
    category: "Background reports",
    level: "General",
    access: "Independent",
  },
  {
    name: "The Work Number employment data report",
    url: "https://employees.theworknumber.com/employment-data-report",
    description:
      "Request employment and income information maintained by Equifax Workforce Solutions about you.",
    category: "Background reports",
    level: "General",
    access: "Independent",
  },
  {
    name: "NCTUE consumer report",
    url: "https://nctue.com/consumers/",
    description:
      "Request or freeze telecommunications, pay-TV, and utility exchange information associated with you.",
    category: "Background reports",
    level: "General",
    access: "Independent",
  },
  {
    name: "MIB consumer file",
    url: "https://www.mib.com/request_your_record.html",
    description:
      "Request the medical-information report used in some life, health, disability, and long-term-care underwriting.",
    category: "Background reports",
    level: "General",
    access: "Independent",
  },
  {
    name: "FBI Identity History Summary",
    url: "https://www.fbi.gov/how-we-can-help-you/more-fbi-services-and-information/identity-history-summary-checks",
    description:
      "Request your own FBI identity-history summary and learn how to challenge inaccurate federal criminal-history information.",
    category: "Background reports",
    level: "Federal",
    access: "Official",
    note: "Fingerprint submission and fee generally required; waiver instructions are available.",
  },
  {
    name: "California DOJ record review",
    url: "https://oag.ca.gov/fingerprints/record-review",
    description:
      "Request a copy of your California criminal-history record and challenge errors or omissions.",
    category: "Background reports",
    level: "California",
    access: "Official",
  },
  {
    name: "FTC employment background checks",
    url: "https://consumer.ftc.gov/articles/employer-background-checks-your-rights",
    description:
      "Understand notice, authorization, disclosure, and adverse-action rights when employers use background reports.",
    category: "Background reports",
    level: "Federal",
    access: "Official",
  },
  {
    name: "California Civil Rights Department fair chance guidance",
    url: "https://calcivilrights.ca.gov/fair-chance-act/",
    description:
      "California rights and complaint options concerning criminal-history questions and employment decisions.",
    category: "Background reports",
    level: "California",
    access: "Official",
  },
  {
    name: "Social Security earnings record",
    url: "https://www.ssa.gov/myaccount/",
    description:
      "Review the earnings history used to calculate Social Security benefits and report errors.",
    category: "Credit & identity",
    level: "Federal",
    access: "Official",
  },
  {
    name: "IRS tax transcripts",
    url: "https://www.irs.gov/individuals/get-transcript",
    description:
      "Retrieve official tax-return, account, wage-and-income, and verification-of-nonfiling transcripts.",
    category: "Credit & identity",
    level: "Federal",
    access: "Official",
  },
];

export const CTI_CATEGORIES = [
  "All",
  ...new Set(CTI_RESOURCES.map((resource) => resource.category)),
] as const;
