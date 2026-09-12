export type CtiSource = {
  name: string;
  url: string;
  authority: string;
  note: string;
};

export type CtiGuide = {
  slug: string;
  eyebrow: string;
  title: string;
  dek: string;
  useWhen: string[];
  notFor: string[];
  checklist: string[];
  steps: { title: string; text: string; decision?: string }[];
  evidence: string[];
  failures: { problem: string; response: string }[];
  examples: { title: string; text: string }[];
  sources: CtiSource[];
  related: { label: string; to: string }[];
};

export const CTI_NAV = [
  ["Start", "/citizens-transparency"],
  ["Projects", "/citizens-transparency/projects"],
  ["Records request", "/citizens-transparency/records-request"],
  ["OSINT method", "/citizens-transparency/osint"],
  ["Your data", "/citizens-transparency/your-data"],
  ["Resource library", "/citizens-transparency/resources"],
  ["Safety & ethics", "/citizens-transparency/safety"],
] as const;

export const PROJECTS = [
  {
    slug: "open-records-workbench",
    status: "Public beta",
    title: "Open Records Workbench",
    problem:
      "Public-records laws are powerful, but procedural ambiguity and weak tracking routinely turn a valid request into an indefinite correspondence chain.",
    purpose:
      "A browser-local request builder, deadline guide, response ledger, appeal kit, and records-production workflow for California and federal requests.",
    users:
      "Residents, journalists, researchers, advocates, neighborhood groups, and small organizations seeking identifiable public records.",
    deliverables: [
      "Jurisdiction-aware request builder",
      "Request and production tracker",
      "Appeal and clarification language",
      "Evidence-log export",
      "Custodian and exemption research method",
    ],
    workflow: [
      "Define the decision or claim the records must answer.",
      "Identify the agency, custodian, system, record type, and date range.",
      "Submit a narrow request and preserve proof of delivery.",
      "Log determinations, extensions, productions, fees, and exemption claims.",
      "Review completeness, request segregable portions, and escalate with specificity.",
    ],
    limitations:
      "CTI does not submit requests, guarantee production dates, or provide legal representation. Local laws and agency procedures vary.",
    roadmap:
      "Add jurisdiction modules, a browser-local deadline calculator, exemption annotations, and printable correspondence packets after legal and accessibility review.",
    guide: "/citizens-transparency/records-request",
  },
  {
    slug: "citizen-data-audit",
    status: "Public beta",
    title: "Citizen Data Audit",
    problem:
      "Eligibility, employment, housing, banking, insurance, and identity decisions can rely on files people have never seen and errors they cannot correct until they locate the reporting company.",
    purpose:
      "A structured self-audit of credit, tenant, employment, banking, insurance, criminal-history, utility, identity, income, and government files.",
    users:
      "People preparing for housing, employment, banking, benefits, insurance, or identity-theft recovery.",
    deliverables: [
      "Personal-data inventory",
      "Specialty-report checklist",
      "Dispute letter builder",
      "Response and deadline tracker",
      "Adverse-action evidence checklist",
    ],
    workflow: [
      "Start with the decision or adverse-action notice.",
      "Identify every reporting company and data source named.",
      "Request your file directly through verified channels.",
      "Compare identifiers, accounts, dates, dispositions, balances, and sources.",
      "Dispute documented errors and preserve the investigation result.",
    ],
    limitations:
      "Request channels and identity-document rules change. CTI stores no entered information and cannot access a consumer file on anyone’s behalf.",
    roadmap:
      "Add state-specific screening-rights notes, accessible printable checklists, and a browser-local audit progress board.",
    guide: "/citizens-transparency/your-data",
  },
  {
    slug: "open-source-verification-lab",
    status: "Public beta",
    title: "Open-Source Verification Lab",
    problem:
      "Search results collapse primary records, copied allegations, later corrections, and inference into one undifferentiated stream.",
    purpose:
      "A reproducible method for defining claims, resolving entities, preserving public material, corroborating findings, testing contrary evidence, and publishing qualified conclusions.",
    users:
      "Journalists, civic researchers, community historians, policy analysts, students, and document-led investigators.",
    deliverables: [
      "Investigation brief",
      "Source and entity map",
      "Evidence log CSV",
      "Confidence vocabulary",
      "Correction and version record",
    ],
    workflow: [
      "Write a falsifiable question.",
      "Resolve people, entities, jurisdictions, dates, and identifiers.",
      "Map primary record systems before broad searching.",
      "Preserve provenance and distinguish leads from evidence.",
      "Corroborate independently and seek contrary records.",
      "Publish the support, limits, and correction route.",
    ],
    limitations:
      "Open sources can be incomplete, stale, decontextualized, or misidentified. CTI prohibits unauthorized access, pretexting, stalking, and doxxing.",
    roadmap:
      "Add verification exercises, source-quality rubrics, redaction demonstrations, and peer-review checklists.",
    guide: "/citizens-transparency/osint",
  },
  {
    slug: "accountability-casebook",
    status: "Developing",
    title: "Accountability Casebook",
    problem:
      "Budgets, contracts, performance claims, audits, and corrections are usually published in separate systems, preventing the public from testing whether spending produced the represented capacity or outcome.",
    purpose:
      "A case-file architecture connecting claim, appropriation, contract, vendor, capacity, output, outcome, audit, contradiction, correction, and unresolved question.",
    users:
      "Investigative reporters, oversight bodies, civic organizations, funders, and residents examining public programs.",
    deliverables: [
      "Case chronology",
      "Claim-to-record matrix",
      "Appropriation and contract ledger",
      "Vendor and responsible-official map",
      "Contradiction and unknowns register",
    ],
    workflow: [
      "Define the public claim and accountable institution.",
      "Locate legal authority and appropriations.",
      "Connect procurements, contracts, amendments, invoices, and vendors.",
      "Compare purchased capacity and reported outputs with outcomes.",
      "Add audits, disputes, corrections, contrary evidence, and unresolved questions.",
    ],
    limitations:
      "The architecture supports investigation; it does not establish wrongdoing. Absence from a public system is not proof that a record or event does not exist.",
    roadmap:
      "Pilot the schema in Bay Evidence reporting, publish a reusable casebook specification, and add exportable relationship tables.",
    guide: "/documents",
  },
  {
    slug: "oakland-public-assets-contracts",
    status: "Scoping",
    title: "Oakland Public Assets & Contracts File",
    problem:
      "Major public-asset decisions develop across council files, closed-session reporting, procurement systems, deeds, financing documents, amendments, and long-term fiscal obligations.",
    purpose:
      "A document-led research file for Oakland procurement, grants, real-property transfers, public-private agreements, the Coliseum disposition, and continuing fiscal responsibility.",
    users:
      "Oakland residents, journalists, neighborhood organizations, researchers, and public-finance observers.",
    deliverables: [
      "Asset and agreement register",
      "Council-action chronology",
      "Counterparty and beneficial-interest research",
      "Payment and obligation schedule",
      "Records-request plan and missing-document register",
    ],
    workflow: [
      "Define the asset, authority, parties, and decision history.",
      "Collect staff reports, ordinances, resolutions, agreements, amendments, deeds, and financing records.",
      "Trace consideration, contingencies, deadlines, liabilities, and enforcement terms.",
      "Compare public statements with executed instruments and subsequent performance.",
      "Publish confirmed facts separately from disputes and missing records.",
    ],
    limitations:
      "This project is in scoping. Its inclusion here does not allege misconduct or represent that the Coliseum or any other investigation is complete.",
    roadmap:
      "Complete source inventory, prioritize CPRA requests, publish a document index, and release the first reviewed case chronology.",
    guide: "/follow-the-money",
  },
] as const;

const sharedRelated = [
  { label: "Resource library", to: "/citizens-transparency/resources" },
  { label: "Safety & ethics", to: "/citizens-transparency/safety" },
];

export const CTI_GUIDES: Record<string, CtiGuide> = {
  "records-request": {
    slug: "records-request",
    eyebrow: "Open Records Workbench",
    title: "Request records that can actually be found, reviewed, and challenged.",
    dek: "A complete method for identifying the custodian, describing existing records, controlling format and cost, tracking the response, and escalating an inadequate search or withholding.",
    useWhen: [
      "The answer should exist in an agency record, dataset, message, contract, policy, log, calendar, audit, complaint, or recording.",
      "You can identify a government body or contractor likely to possess the record.",
      "You need a durable source rather than an informal explanation.",
    ],
    notFor: [
      "Questions asking an agency to create an analysis or explain its motives.",
      "Emergency service, discovery in active litigation, or records governed by a different access statute.",
      "Requests for private records that the government does not possess.",
    ],
    checklist: [
      "A one-sentence research question",
      "Correct agency and likely custodian",
      "Record types and systems",
      "Narrow date range",
      "Names, identifiers, addresses, contract numbers, or search terms",
      "Preferred native format",
      "Delivery proof and response log",
    ],
    steps: [
      {
        title: "Define the record-producing question",
        text: "Translate the issue into existing artifacts. Instead of asking why a program failed, request the relevant contracts, performance reports, invoices, correspondence, complaint logs, and audits.",
      },
      {
        title: "Choose the governing route",
        text: "Use federal FOIA for federal executive-branch agencies; California CPRA for California state and local bodies; check special statutes for courts, police records, education, health, or your own records.",
        decision:
          "If the custodian is unclear, search staff directories, retention schedules, prior-request logs, meeting packets, and data dictionaries before submitting.",
      },
      {
        title: "Describe identifiable records",
        text: "Name record type, custodian or office, system, subject, date range, identifiers, and search terms. Prefer bounded categories to ‘all records relating to.’",
      },
      {
        title: "Control production",
        text: "Ask for native electronic files and nonexempt metadata, rolling production, searchable text, a fee estimate before charges, and release of reasonably segregable portions.",
      },
      {
        title: "Log the procedural record",
        text: "Preserve submission, acknowledgment, determination, extension, fee communication, production, redaction code, appeal, and every promised date.",
      },
      {
        title: "Audit the search and production",
        text: "Compare response dates, custodians, systems, attachments, page ranges, redaction consistency, missing intervals, and referenced-but-unproduced records.",
      },
      {
        title: "Escalate precisely",
        text: "Seek clarification, a supplemental search, exemption-by-exemption explanation, segregable portions, administrative appeal, OGIS mediation for federal matters, or qualified counsel where stakes justify it.",
      },
    ],
    evidence: [
      "The agency’s dated correspondence and submission receipt",
      "Native files retaining useful metadata",
      "A complete production index with Bates or stable filenames",
      "Specific exemption citations tied to withheld categories",
      "A described search covering reasonable custodians and systems",
      "A ledger separating received, withheld, missing, disputed, and pending records",
    ],
    failures: [
      {
        problem: "The agency says the request is overbroad.",
        response:
          "Ask which terms, custodians, systems, or periods create the burden; propose prioritized categories and rolling production without surrendering the original date.",
      },
      {
        problem: "No response by the statutory determination period.",
        response:
          "Send a dated follow-up citing the request and receipt. CPRA generally requires an initial determination within 10 calendar days, with a written extension up to 14 days for defined unusual circumstances. Federal FOIA generally provides 20 working days for a determination. Neither is necessarily the final production date.",
      },
      {
        problem: "Records are heavily redacted or categorically withheld.",
        response:
          "Request the precise legal basis, segregable nonexempt portions, the foreseeable-harm explanation where applicable, and an index or description adequate to evaluate the withholding.",
      },
      {
        problem: "The agency reports no responsive records.",
        response:
          "Ask which custodians, accounts, systems, search terms, archives, and date fields were searched; compare that answer with retention schedules and references in other records.",
      },
    ],
    examples: [
      {
        title: "Contracts",
        text: "Executed agreement, solicitation, proposal, scoring sheets, amendments, invoices, payment ledger, deliverables, monitoring reports, cure notices, and closeout records for contract [number], [date range].",
      },
      {
        title: "Email",
        text: "Messages and attachments sent or received by [named custodians] containing [bounded terms] between [dates], including archived and deleted items retained by the agency.",
      },
      {
        title: "Dataset",
        text: "Export the named system table or report in CSV/XLSX with data dictionary, field definitions, code values, refresh date, suppressed-field explanation, and nonexempt metadata.",
      },
    ],
    sources: [
      {
        name: "FOIA.gov",
        url: "https://www.foia.gov/",
        authority: "Official · U.S. Department of Justice",
        note: "Federal agency finder, request basics, data, and agency FOIA contact points.",
      },
      {
        name: "California DOJ Public Records guidance",
        url: "https://oag.ca.gov/consumers/general/pra",
        authority: "Official · California Department of Justice",
        note: "California Public Records Act overview and state DOJ request information.",
      },
      {
        name: "Office of Government Information Services",
        url: "https://www.archives.gov/ogis",
        authority: "Official · National Archives",
        note: "Federal FOIA ombuds and nonbinding dispute-resolution services.",
      },
      {
        name: "Reporters Committee Open Government Guide",
        url: "https://www.rcfp.org/open-government-guide/",
        authority: "Secondary legal guide · RCFP",
        note: "State-by-state open-records and open-meetings research; verify current law and obtain counsel when needed.",
      },
      {
        name: "MuckRock FOIA resources",
        url: "https://www.muckrock.com/foi/",
        authority: "Secondary practical resource · MuckRock",
        note: "Request examples, agency records, and filing support; not an official legal authority.",
      },
    ],
    related: [
      {
        label: "Open Records Workbench project",
        to: "/citizens-transparency/projects/open-records-workbench",
      },
      { label: "Verify an institution", to: "/citizens-transparency/institution-check" },
      ...sharedRelated,
    ],
  },
  osint: {
    slug: "osint",
    eyebrow: "Open-Source Verification Method",
    title: "Turn public information into a reproducible evidence file.",
    dek: "A lawful research protocol for testing claims, resolving identities and institutions, preserving provenance, corroborating independently, and stating conclusions at the strength the record permits.",
    useWhen: [
      "Testing a public claim, institutional representation, event, document, image, ownership link, expenditure, or timeline.",
      "The work has a legitimate public, journalistic, academic, or personal-protection purpose.",
      "The necessary sources are public or lawfully accessible to you.",
    ],
    notFor: [
      "Tracking a private person without a legitimate and proportionate purpose.",
      "Circumventing authentication, purchasing illicit data, using leaked credentials, pretexting, harassment, or publishing sensitive personal information.",
      "Treating facial similarity, a shared name, or an address match as identity proof.",
    ],
    checklist: [
      "Falsifiable question",
      "Time and jurisdiction bounds",
      "Known names, aliases, identifiers, domains, and addresses",
      "Primary-source map",
      "Evidence log and storage plan",
      "Safety and publication-risk assessment",
      "Disconfirming-evidence plan",
    ],
    steps: [
      {
        title: "Frame the claim",
        text: "Write what is alleged, who or what it concerns, the date and jurisdiction, what would confirm it, and what would disprove it.",
      },
      {
        title: "Resolve entities",
        text: "Separate people and organizations with similar names. Record legal names, aliases, registration numbers, domains, addresses, officers, agencies, programs, and relationship dates.",
      },
      {
        title: "Map primary systems",
        text: "Prioritize statutes, filings, contracts, deeds, dockets, agency data, meeting records, audits, and original media before summaries or reposts.",
      },
      {
        title: "Collect with provenance",
        text: "Record URL, publisher, access time, publication or record date, identifier, local filename, context, and hash for consequential files. Preserve the original separately from working copies.",
      },
      {
        title: "Verify media and context",
        text: "Inspect the earliest available upload, metadata when legitimately present, landmarks, weather, shadows, signage, language, edits, and whether the media predates the claimed event.",
      },
      {
        title: "Corroborate independently",
        text: "Confirm central facts through sources that did not copy one another. Search for later amendments, corrected dockets, superseding filings, alternate names, and contrary witnesses or records.",
      },
      {
        title: "Grade the conclusion",
        text: "Label each item as lead, supporting source, primary record, independently corroborated fact, inference, contested claim, or unresolved claim.",
      },
      {
        title: "Publish reproducibly",
        text: "Cite decisive records, explain limits, minimize personal data, invite right of reply, and keep a dated correction/version log.",
      },
    ],
    evidence: [
      "Stable record identifiers and original publisher URLs",
      "Contemporaneous primary records",
      "Independent corroboration rather than repeated publication",
      "A chain from claim to supporting and contrary records",
      "Explicit identity-resolution notes",
      "Qualified language separating observation, inference, and unresolved fact",
    ],
    failures: [
      {
        problem: "Several sites repeat the same claim.",
        response:
          "Trace citations and timestamps to the earliest source. Repetition is not independent corroboration.",
      },
      {
        problem: "A person or company name matches.",
        response:
          "Require multiple consistent identifiers such as registration number, jurisdiction, date, address, officer, domain, or docket context; document uncertainty.",
      },
      {
        problem: "A page changed or disappeared.",
        response:
          "Check official archives, web archives, dockets, feeds, and contemporaneous captures. Record that an archived copy is historical and may not reflect the current page.",
      },
      {
        problem: "The strongest evidence is private or sensitive.",
        response:
          "Do not evade access controls. Test whether the public-interest fact can be established through safer primary records or publish only the necessary, redacted proposition after review.",
      },
    ],
    examples: [
      {
        title: "Contract claim",
        text: "Join the procurement notice, executed contract, amendments, payment data, deliverables, performance report, audit, and vendor registration—then test whether each refers to the same scope and period.",
      },
      {
        title: "Image claim",
        text: "Find earliest appearance, compare crops and edits, inspect visible geographic and time cues, seek independent imagery, and state what the image alone cannot prove.",
      },
      {
        title: "Corporate relationship",
        text: "Use official registrations and dated filings to establish legal roles; use websites and reporting as leads, not substitutes for the filing.",
      },
    ],
    sources: [
      {
        name: "SEC EDGAR",
        url: "https://www.sec.gov/edgar/search/",
        authority: "Official · U.S. Securities and Exchange Commission",
        note: "Public-company filings; names and disclosures can change across filing periods.",
      },
      {
        name: "FEC campaign-finance data",
        url: "https://www.fec.gov/data/",
        authority: "Official · Federal Election Commission",
        note: "Federal committees, candidates, receipts, disbursements, and filing records.",
      },
      {
        name: "SAM.gov",
        url: "https://sam.gov/",
        authority: "Official · U.S. General Services Administration",
        note: "Federal registrations, contract opportunities, assistance listings, and exclusions.",
      },
      {
        name: "USAspending",
        url: "https://www.usaspending.gov/",
        authority: "Official · U.S. Treasury",
        note: "Federal award and recipient data; reconcile summaries with award records and source systems.",
      },
      {
        name: "CourtListener",
        url: "https://www.courtlistener.com/",
        authority: "Public-interest legal database · Free Law Project",
        note: "Searchable opinions and dockets; coverage is extensive but not complete.",
      },
      {
        name: "PACER",
        url: "https://pacer.uscourts.gov/",
        authority: "Official · U.S. Courts",
        note: "Federal court records; registration and fees may apply, and sealed records are unavailable.",
      },
      {
        name: "Internet Archive Wayback Machine",
        url: "https://web.archive.org/",
        authority: "Independent archive",
        note: "Historical web captures; absence of a capture is not proof a page never existed.",
      },
      {
        name: "Bellingcat Online Investigation Toolkit",
        url: "https://bellingcat.gitbook.io/toolkit",
        authority: "Independent methodology resource",
        note: "Curated research tools; review legality, coverage, and source reliability for each tool.",
      },
      {
        name: "ExifTool",
        url: "https://exiftool.org/",
        authority: "Official project site",
        note: "Reads file metadata; metadata may be absent, altered, stripped, or misleading.",
      },
    ],
    related: [
      {
        label: "Verification Lab project",
        to: "/citizens-transparency/projects/open-source-verification-lab",
      },
      { label: "Verify an institution", to: "/citizens-transparency/institution-check" },
      ...sharedRelated,
    ],
  },
  "your-data": {
    slug: "your-data",
    eyebrow: "Citizen Data Audit",
    title: "Find, inspect, and correct the files used to judge you.",
    dek: "A personal-data audit for credit, housing, employment, banking, insurance, criminal-history, utility, identity, income, and government records—with documentation strong enough to support a dispute.",
    useWhen: [
      "Preparing for housing, employment, banking, credit, insurance, licensing, or benefits.",
      "Responding to an adverse-action notice, identity theft, a mixed file, or unexplained denial.",
      "Establishing what a consumer reporting company or government body holds about you.",
    ],
    notFor: [
      "Requesting another person’s consumer report without a permissible purpose and authorization.",
      "Sending identity documents through unverified email, search ads, or third-party sites.",
      "Disputing accurate negative information solely because it is unfavorable.",
    ],
    checklist: [
      "Secure email and device",
      "Government identification only when the verified provider requires it",
      "Recent addresses and name variants",
      "Adverse-action notices",
      "Account/application dates and reference numbers",
      "Encrypted or otherwise protected storage",
      "Calendar for response deadlines",
    ],
    steps: [
      {
        title: "Start with the decision",
        text: "Read every adverse-action notice. It should identify the consumer reporting company used and explain dispute rights; the decision-maker and reporting company have different roles.",
      },
      {
        title: "Inventory report families",
        text: "Request nationwide credit reports, then applicable tenant, employment, check/banking, utility, insurance, medical-underwriting, criminal-history, identity, and income files.",
      },
      {
        title: "Use verified channels",
        text: "Navigate from official regulator or company pages, confirm the domain, and provide only identity material required for your own file.",
      },
      {
        title: "Audit fields systematically",
        text: "Check name, date of birth, SSN fragments, addresses, employers, accounts, balances, dates, inquiries, court disposition, source, and whether data belong to someone else.",
      },
      {
        title: "Build the dispute packet",
        text: "Identify each item, state the specific error, request correction or deletion, attach only relevant evidence, keep originals, and preserve delivery proof.",
      },
      {
        title: "Track reinvestigation",
        text: "A consumer reporting company generally investigates within 30 days; some circumstances permit 45 days. Review the result and revised report rather than assuming the correction propagated.",
      },
      {
        title: "Escalate the documented failure",
        text: "Dispute with the furnisher where appropriate, contact the CFPB or relevant regulator after completing the direct process, and consult qualified counsel for consequential or repeated violations.",
      },
    ],
    evidence: [
      "The complete file disclosure and report number",
      "Adverse-action notice naming the reporting company",
      "Primary account, court, identity, or payment record showing the error",
      "A precise dispute with proof of delivery",
      "Investigation result and revised report",
      "A timeline of reinsertion, recurrence, or continuing harm",
    ],
    failures: [
      {
        problem: "You do not know which report was used.",
        response:
          "Begin with the adverse-action notice and application correspondence. Then consult the CFPB consumer-reporting company list for the relevant market.",
      },
      {
        problem: "The company cannot verify your identity.",
        response:
          "Use its official instructions, confirm address/name variations, submit only requested documentation, and retain a redacted copy and delivery receipt.",
      },
      {
        problem: "A dispute returns ‘verified’ without resolving the evidence.",
        response:
          "Request the description of procedure used where available, dispute directly with the furnisher, identify the precise contradiction, and preserve the result for regulator or counsel review.",
      },
      {
        problem: "Identity theft affects multiple systems.",
        response:
          "Create an IdentityTheft.gov recovery plan, place appropriate fraud alerts or freezes, contact affected furnishers, and track each report separately.",
      },
    ],
    examples: [
      {
        title: "Mixed tenant file",
        text: "Compare full identifiers, jurisdiction, case number, filing and disposition, addresses, and screening-company source. A name match is not enough.",
      },
      {
        title: "Employment discrepancy",
        text: "Compare the employer, dates, title, status, and compensation fields with payroll records, tax forms, and the source identified by the screening company.",
      },
      {
        title: "Freeze versus fraud alert",
        text: "A security freeze restricts access to a credit file until lifted; a fraud alert asks creditors to take added identity-verification steps. Select based on the threat and planned applications.",
      },
    ],
    sources: [
      {
        name: "AnnualCreditReport.com",
        url: "https://www.annualcreditreport.com/",
        authority: "Official federally authorized source",
        note: "Access reports from Equifax, Experian, and TransUnion through the authorized channel.",
      },
      {
        name: "CFPB consumer reporting company list",
        url: "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/consumer-reporting-companies/",
        authority: "Official · Consumer Financial Protection Bureau",
        note: "Directory of nationwide and specialty reporting companies by market.",
      },
      {
        name: "CFPB dispute guidance",
        url: "https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/",
        authority: "Official · Consumer Financial Protection Bureau",
        note: "Steps for disputing report errors with reporting companies and furnishers.",
      },
      {
        name: "IdentityTheft.gov",
        url: "https://www.identitytheft.gov/",
        authority: "Official · Federal Trade Commission",
        note: "Personal recovery plans and identity-theft reporting.",
      },
      {
        name: "FBI Identity History Summary",
        url: "https://www.fbi.gov/how-we-can-help-you/more-fbi-services-and-information/identity-history-summary-checks",
        authority: "Official · Federal Bureau of Investigation",
        note: "How to request your FBI identity-history summary and challenge it.",
      },
      {
        name: "California DOJ record review",
        url: "https://oag.ca.gov/fingerprints/record-review",
        authority: "Official · California Department of Justice",
        note: "California criminal-history record review and claimed-inaccuracy process.",
      },
      {
        name: "Social Security earnings record",
        url: "https://www.ssa.gov/myaccount/",
        authority: "Official · Social Security Administration",
        note: "Review earnings and benefit information through a secure account.",
      },
      {
        name: "IRS tax transcripts",
        url: "https://www.irs.gov/individuals/get-transcript",
        authority: "Official · Internal Revenue Service",
        note: "Request tax-account and return transcript information through verified IRS channels.",
      },
    ],
    related: [
      {
        label: "Citizen Data Audit project",
        to: "/citizens-transparency/projects/citizen-data-audit",
      },
      ...sharedRelated,
    ],
  },
  safety: {
    slug: "safety",
    eyebrow: "Safety, Privacy & Ethics",
    title: "Investigate the matter without creating a second harm.",
    dek: "A default-deny research doctrine for lawful access, necessity, proportionality, personal-data minimization, source protection, secure handling, fair publication, and correction.",
    useWhen: [
      "Planning any records, OSINT, field, personal-data, or institutional investigation.",
      "Research touches vulnerable people, allegations, private addresses, identity records, active proceedings, or consequential claims.",
      "You must decide what to collect, retain, share, redact, or publish.",
    ],
    notFor: [
      "Rationalizing access-control bypass, pretexting, harassment, surveillance, or publication of irrelevant personal details.",
      "Replacing professional legal, cybersecurity, safeguarding, or emergency advice.",
      "Assuming that public availability makes publication necessary or harmless.",
    ],
    checklist: [
      "Legitimate purpose",
      "Legal and contractual authority",
      "Necessity and less-intrusive alternatives",
      "Data minimization plan",
      "Source and account security",
      "Threat model",
      "Right-of-reply and correction process",
      "Retention and deletion date",
    ],
    steps: [
      {
        title: "State the public-interest purpose",
        text: "Define the decision, harm, institution, or verifiable claim at issue. Exclude curiosity, retaliation, humiliation, and identity exposure from scope.",
      },
      {
        title: "Apply legality and access controls",
        text: "Use public or authorized access only. Respect sealed records, authentication, license terms, court orders, and statutory restrictions.",
      },
      {
        title: "Minimize collection",
        text: "Collect the least sensitive data needed. Generalize location, redact identifiers, separate contact information, and avoid re-identification across unrelated systems.",
      },
      {
        title: "Secure the work",
        text: "Use unique passwords, multifactor authentication, patched devices, phishing resistance, protected backups, restricted sharing, and cautious handling of unknown files and macros.",
      },
      {
        title: "Test identity and inference",
        text: "Require multiple consistent identifiers and record uncertainty. Never convert similarity or proximity into accusation.",
      },
      {
        title: "Review publication harm",
        text: "Separate necessary proof from unnecessary PII, offer a meaningful right of reply, review legal and safety risks, and avoid live location or operational details that create danger.",
      },
      {
        title: "Correct and retire data",
        text: "Publish a correction route, date material changes, preserve the evidentiary record appropriately, and delete sensitive working data when its justified retention period ends.",
      },
    ],
    evidence: [
      "Documented lawful source and access time",
      "A reason each sensitive field is necessary",
      "Independent identity confirmation",
      "Redaction and publication-review record",
      "Source-consent or confidentiality terms",
      "Dated correction and version history",
    ],
    failures: [
      {
        problem: "A source sends an unexpected attachment.",
        response:
          "Do not open it on a primary device. Verify the sender through another channel, scan and isolate the file, disable active content, and preserve the original securely if legitimate.",
      },
      {
        problem: "A finding identifies a vulnerable person.",
        response:
          "Pause. Test necessity, public interest, alternatives, location generalization, consent, and likely downstream harm before any sharing.",
      },
      {
        problem: "An account or source may be compromised.",
        response:
          "Stop collection, preserve relevant logs, rotate credentials from a clean device, revoke sessions, enable MFA, and obtain specialist help when risk is material.",
      },
      {
        problem: "The subject disputes the finding.",
        response:
          "Preserve the response, test its documents and timeline with the same rigor, correct factual error promptly, and distinguish unresolved disagreement from established contradiction.",
      },
    ],
    examples: [
      {
        title: "Public address",
        text: "A home address in a filing may help distinguish entities, but publication may be unnecessary. Cite the filing and state the relationship without reproducing the address.",
      },
      {
        title: "Field observation",
        text: "Document conditions, not vulnerable people. Avoid faces, plates, live routines, private conversations, and precise locations unless essential and ethically justified.",
      },
      {
        title: "Document metadata",
        text: "Inspect and remove author names, comments, revision history, hidden sheets, geolocation, and embedded identifiers from copies intended for public release.",
      },
    ],
    sources: [
      {
        name: "CISA Secure Our World",
        url: "https://www.cisa.gov/secure-our-world",
        authority: "Official · Cybersecurity and Infrastructure Security Agency",
        note: "Practical account, phishing, password, MFA, and software-update guidance.",
      },
      {
        name: "NIST Privacy Framework",
        url: "https://www.nist.gov/privacy-framework",
        authority: "Official · National Institute of Standards and Technology",
        note: "Risk-based framework for identifying and managing privacy risk.",
      },
      {
        name: "Freedom of the Press Foundation guides",
        url: "https://freedom.press/training/",
        authority: "Independent press-safety resource",
        note: "Digital-security training for journalists; adapt recommendations to the actual threat model.",
      },
      {
        name: "Global Investigative Journalism Network safety",
        url: "https://gijn.org/resource/digital-security/",
        authority: "Independent journalism resource",
        note: "Operational and digital-safety materials for investigative work.",
      },
    ],
    related: [
      { label: "OSINT method", to: "/citizens-transparency/osint" },
      { label: "Your data", to: "/citizens-transparency/your-data" },
      { label: "Records request", to: "/citizens-transparency/records-request" },
    ],
  },
  "institution-check": {
    slug: "institution-check",
    eyebrow: "Institution Due Diligence",
    title: "Verify the institution, the authority, the money, and the record.",
    dek: "A public-interest due-diligence method joining legal identity, governance, public money, property, litigation, regulation, audits, web history, and responsible officials without confusing warning signs with proof.",
    useWhen: [
      "Evaluating a government body, contractor, nonprofit, company, landlord entity, campaign organization, or public-private partnership.",
      "Testing claims about authority, ownership, spending, performance, conflicts, or enforcement history.",
      "Preparing an interview, records request, partnership decision, or accountability report.",
    ],
    notFor: [
      "Declaring misconduct from a single filing, lawsuit, address, donation, or association.",
      "Beneficial-ownership or identity claims unsupported by reliable records.",
      "Private-person targeting unrelated to institutional accountability.",
    ],
    checklist: [
      "Exact legal and operating names",
      "Jurisdiction and registration identifiers",
      "Claim and review period",
      "Programs, contracts, awards, and properties",
      "Known officers and responsible officials",
      "Source map and contradiction log",
      "Right-of-reply plan",
    ],
    steps: [
      {
        title: "Resolve legal identity",
        text: "Record legal name, assumed names, entity number, formation jurisdiction, status, registered agent, addresses, parent/subsidiary relationships, and effective dates.",
      },
      {
        title: "Map governance and authority",
        text: "Identify officers, directors, governing body, authorizing statute, licenses, tax-exempt status, delegations, and officials responsible during the period.",
      },
      {
        title: "Trace public money",
        text: "Join appropriations, solicitations, bids, scoring, contracts, amendments, grants, subawards, invoices, payment data, deliverables, and monitoring.",
      },
      {
        title: "Trace influence and assets",
        text: "Review campaign finance, lobbying, ethics disclosures, property records, deeds, liens, leases, and public-asset agreements with jurisdictional caveats.",
      },
      {
        title: "Review disputes and oversight",
        text: "Search court dockets, regulatory actions, licensing discipline, inspector-general work, audits, tax filings, council records, and documented corrective actions.",
      },
      {
        title: "Test history",
        text: "Use archived official pages and dated policies to establish what the institution represented at the relevant time; distinguish later change from earlier fact.",
      },
      {
        title: "Build the accountability matrix",
        text: "Connect claim, legal duty, appropriation, agreement, responsible party, purchased capacity, output, outcome, audit finding, response, contradiction, and unknown.",
      },
      {
        title: "Seek contrary evidence and reply",
        text: "List benign explanations, coverage gaps, name collisions, changed control, reporting lags, and superseding records. Send precise findings for response before consequential publication.",
      },
    ],
    evidence: [
      "Official registration and stable entity identifier",
      "Executed instrument rather than announcement",
      "Appropriation and payment records tied to the same scope and period",
      "Court or regulator record with current disposition",
      "Dated organizational authority and responsible official",
      "A matrix distinguishing confirmed fact, inference, red flag, response, and unknown",
    ],
    failures: [
      {
        problem: "Names differ across systems.",
        response:
          "Build an alias table and match entity numbers, jurisdictions, dates, addresses, officers, and successor records before joining data.",
      },
      {
        problem: "An award appears in a spending database but not locally.",
        response:
          "Check prime/subaward relationships, assistance versus procurement, fiscal years, recipient identifiers, amendments, and reporting lag; request the executed instrument.",
      },
      {
        problem: "A lawsuit or enforcement entry appears.",
        response:
          "Read the docket and disposition. Filing is an allegation; settlement, dismissal, judgment, appeal, and consent order have different meanings.",
      },
      {
        problem: "A pattern looks suspicious but direct proof is absent.",
        response:
          "Label it as a research lead or red flag, document plausible alternatives, request the missing records, and avoid asserting intent or wrongdoing.",
      },
    ],
    examples: [
      {
        title: "Public contractor",
        text: "Verify legal entity and principals; join solicitation, bid, scoring, executed agreement, amendments, invoices, deliverables, performance reports, audits, and enforcement history.",
      },
      {
        title: "Nonprofit grantee",
        text: "Join state registration, IRS Form 990, board and key staff, grant agreement, restricted purpose, payment schedule, reported outputs, monitoring, and related-party disclosures.",
      },
      {
        title: "Public asset disposition",
        text: "Build a dated record of authority, appraisal, procurement or negotiation process, counterparties, executed agreements, deposits, contingencies, deeds, financing, amendments, and continuing obligations.",
      },
    ],
    sources: [
      {
        name: "SEC EDGAR",
        url: "https://www.sec.gov/edgar/search/",
        authority: "Official · SEC",
        note: "Public-company filings and issuer disclosures.",
      },
      {
        name: "IRS Tax Exempt Organization Search",
        url: "https://apps.irs.gov/app/eos/",
        authority: "Official · Internal Revenue Service",
        note: "Tax-exempt status and available filings; state charity records are separate.",
      },
      {
        name: "SAM.gov",
        url: "https://sam.gov/",
        authority: "Official · U.S. General Services Administration",
        note: "Federal entity registrations, opportunities, assistance listings, and exclusions.",
      },
      {
        name: "USAspending",
        url: "https://www.usaspending.gov/",
        authority: "Official · U.S. Treasury",
        note: "Federal prime and subaward research; reconcile with source awards.",
      },
      {
        name: "FEC Data",
        url: "https://www.fec.gov/data/",
        authority: "Official · Federal Election Commission",
        note: "Federal campaign committees, receipts, and disbursements; state/local systems differ.",
      },
      {
        name: "California Secretary of State business search",
        url: "https://bizfileonline.sos.ca.gov/search/business",
        authority: "Official · California Secretary of State",
        note: "California entity records and filings; verify status dates and filing images.",
      },
      {
        name: "Federal Audit Clearinghouse",
        url: "https://www.fac.gov/",
        authority: "Official · U.S. General Services Administration",
        note: "Single Audit submissions for covered entities receiving federal awards.",
      },
    ],
    related: [
      {
        label: "Accountability Casebook",
        to: "/citizens-transparency/projects/accountability-casebook",
      },
      { label: "Records request", to: "/citizens-transparency/records-request" },
      { label: "OSINT method", to: "/citizens-transparency/osint" },
      ...sharedRelated,
    ],
  },
};
