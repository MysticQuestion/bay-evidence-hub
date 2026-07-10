// Typed evidence library. Architected so it can migrate to Supabase later
// without UI redesign: every record has stable id + shape matching a DB row.

export type EvidenceTier = "A" | "B" | "C" | "D" | "E";
export type Medium =
  | "report"
  | "dataset"
  | "peer-reviewed"
  | "audit"
  | "news"
  | "brief"
  | "documentary"
  | "podcast"
  | "video"
  | "radio"
  | "government-page"
  | "grand-jury";
export type InstitutionalPosition =
  | "government-audit"
  | "government-agency"
  | "university-research"
  | "nonprofit-policy"
  | "business-policy"
  | "newsroom"
  | "advocacy"
  | "court-legal";
export type AccessStatus = "open" | "paywalled" | "registration" | "pdf";
export type LinkStatus = "verified" | "unverified" | "archived";
/**
 * Governance audit state of the record / destination link.
 * Distinct from evidence quality:
 *  - live: destination retrieved and confirmed reachable.
 *  - platform-unverified: platform blocks automated verification (paywall,
 *    robots, JS shell) but record is human-catalogued.
 *  - fetch-limited: retrieval intermittently rate-limited or geo-limited.
 *  - moved-or-unconfirmed: URL uncertain / moved; retained pending review.
 */
export type AuditStatus =
  | "live"
  | "platform-unverified"
  | "fetch-limited"
  | "moved-or-unconfirmed";
/** Broad institutional class — coarser than `position`, drives filter facets. */
export type SourceClass =
  | "government-data"
  | "government-audit"
  | "peer-reviewed"
  | "university-research"
  | "policy-institute"
  | "business-policy"
  | "grand-jury"
  | "court-legal"
  | "newsroom"
  | "documentary"
  | "podcast-radio"
  | "advocacy"
  | "candidate";

export type County =
  | "San Francisco"
  | "Alameda"
  | "Santa Clara"
  | "San Mateo"
  | "Contra Costa"
  | "Marin"
  | "Sonoma"
  | "Napa"
  | "Solano"
  | "Regional (Bay Area)"
  | "California"
  | "United States";

export type Topic =
  | "causes-pathways"
  | "regional-burden-shifting"
  | "encampments-sweeps"
  | "money-contracts-accountability"
  | "permanent-supportive-housing"
  | "aging"
  | "youth-family-gender-lgbtq"
  | "health-mortality"
  | "behavioral-health-substance-use"
  | "race-equity"
  | "vehicle-homelessness"
  | "prevention-inflow"
  | "data-methodology"
  | "shelter-system"
  | "public-funding";

export interface Source {
  id: string;
  title: string;
  publisher: string;
  institution?: string;
  position: InstitutionalPosition;
  year: number;
  date?: string; // ISO, if known
  medium: Medium;
  tier: EvidenceTier;
  jurisdictions: County[];
  topics: Topic[];
  url: string;
  access: AccessStatus;
  linkStatus: LinkStatus;
  annotation: string;
  whyItMatters?: string;
  bestUsedFor?: string;

  // ------------------------------------------------------------------
  // Corpus governance extensions (Bay Evidence public research observatory).
  // Optional through the 2027-01-01 cutover.
  // ------------------------------------------------------------------
  /** Numeric legacy corpus ID (from the pre-Bay-Evidence 127-record ledger). */
  legacyId?: number;
  /** Broad institutional class (coarser than `position`). */
  sourceClass?: SourceClass;
  /** Governance-level audit state of the record / destination link. */
  auditStatus?: AuditStatus;
  /** ISO date the record was last verified by a human. */
  verifiedDate?: string;
  /** Authors, when identifiable. */
  authors?: string[];
  /** Population studied (peer-reviewed and mixed-methods only). */
  populationStudied?: string;
  /** Study method (e.g. cross-sectional, longitudinal, ethnographic). */
  studyMethod?: string;
  /** Sample size, when reported. */
  sampleSize?: string;
  /** Single-sentence major claim, verbatim-adjacent where possible. */
  majorClaim?: string;
  /** Known counterevidence or competing findings. */
  counterevidence?: string;
  /** Data source(s) the record draws on (e.g. HMIS, CoC PIT). */
  dataSource?: string;
  /** Funding source or sponsor. */
  fundingSource?: string;
  /** Follow-up required from the editor / researcher. */
  followUpRequired?: string;
  /** Public-record request target (PRA/CPRA/FOIA), when applicable. */
  publicRecordTarget?: string;



  // ------------------------------------------------------------------
  // Evidence / freshness governance (DATA_GOVERNANCE.md §1–3).
  // All optional through the 2027-01-01 cutover; see
  // scripts/validate-evidence-schema.mjs and DESIGN_CONSTITUTION.md.
  // ------------------------------------------------------------------
  /** ID linking to data/source-registry.json (fills in gaps). */
  registryId?: string;
  /** ISO date the source was published. */
  publishedAt?: string;
  /** ISO date BAHEC last retrieved the source. */
  retrievedAt?: string;
  /** ISO date a human last reviewed this record. */
  lastReviewedAt?: string;
  /** Time window the underlying data describes. */
  referencePeriod?: { start: string; end: string };
  /** Expected publication cadence. */
  expectedCadence?:
    | "daily"
    | "weekly"
    | "monthly"
    | "quarterly"
    | "annual"
    | "biennial"
    | "event-driven"
    | "irregular";
  /** Explicit freshness override (else derived from publishedAt + cadence). */
  freshness?:
    | "CURRENT"
    | "DUE_SOON"
    | "OVERDUE"
    | "SUPERSEDED"
    | "HISTORICAL"
    | "UNKNOWN_CADENCE";
  /** Evidence quality state. */
  quality?:
    | "VERIFIED"
    | "PARTIALLY_SUBSTANTIATED"
    | "CONTESTED"
    | "INCOMPLETE"
    | "RETRACTED"
    | "PENDING_REVIEW";
  /** Free-text methodology notes / version. */
  methodologyNote?: string;
  /** Known limitations that must be preserved downstream. */
  limitations?: string;
  /** Record IDs this source supersedes. */
  supersedes?: string[];
  /** Record ID that supersedes this one, if any. */
  supersededBy?: string;
  /** Intentionally retained for longitudinal analysis. */
  isHistorical?: boolean;
}

export const TOPIC_LABEL: Record<Topic, string> = {
  "causes-pathways": "Causes & Pathways",
  "regional-burden-shifting": "Regional Burden-Shifting",
  "encampments-sweeps": "Encampments & Sweeps",
  "money-contracts-accountability": "Money, Contracts & Accountability",
  "permanent-supportive-housing": "Permanent Supportive Housing",
  "aging": "Aging",
  "youth-family-gender-lgbtq": "Youth, Family, Gender & LGBTQ",
  "health-mortality": "Health & Mortality",
  "behavioral-health-substance-use": "Behavioral Health & Substance Use",
  "race-equity": "Race & Equity",
  "vehicle-homelessness": "Vehicle Homelessness",
  "prevention-inflow": "Prevention & Inflow",
  "data-methodology": "Data & Methodology",
  "shelter-system": "Shelter System",
  "public-funding": "Public Funding",
};

export const TIER_DESCRIPTION: Record<EvidenceTier, string> = {
  A: "Primary government data, official audits, or peer-reviewed research.",
  B: "Institutional research from universities or established policy centers.",
  C: "Nonprofit or business-policy analysis with disclosed methodology.",
  D: "Accountability or explanatory reporting from established newsrooms.",
  E: "Advocacy, opinion, or documentary work; useful with disclosed framing.",
};

export const POSITION_LABEL: Record<InstitutionalPosition, string> = {
  "government-audit": "Government audit",
  "government-agency": "Government agency",
  "university-research": "University research",
  "nonprofit-policy": "Nonprofit policy group",
  "business-policy": "Business policy group",
  "newsroom": "Newsroom",
  "advocacy": "Advocacy outlet",
  "court-legal": "Court / legal primary",
};

export const COUNTIES: County[] = [
  "San Francisco",
  "Alameda",
  "Santa Clara",
  "San Mateo",
  "Contra Costa",
  "Marin",
  "Sonoma",
  "Napa",
  "Solano",
];

const CORE_SOURCES: Source[] = [
  // === PRIMARY / INSTITUTIONAL ===
  {
    id: "hud-ahar-2024",
    title: "2024 AHAR Part 1: PIT & HIC Estimates of Homelessness in the U.S.",
    publisher: "HUD USER",
    institution: "U.S. Department of Housing and Urban Development",
    position: "government-agency",
    year: 2024,
    medium: "dataset",
    tier: "A",
    jurisdictions: ["United States", "California", "Regional (Bay Area)"],
    topics: ["data-methodology", "shelter-system"],
    url: "https://www.huduser.gov/portal/datasets/ahar/2024-ahar-part-1-pit-estimates-of-homelessness-in-the-us.html",
    access: "open",
    linkStatus: "verified",
    annotation:
      "Federal Annual Homeless Assessment Report Part 1 with single-night PIT and Housing Inventory Count estimates by Continuum of Care.",
    whyItMatters:
      "Baseline federal series used to compare Bay Area CoCs against national and California trends.",
    bestUsedFor: "PIT / HIC comparisons across CoCs; cross-year trend framing.",
  },
  {
    id: "ucsf-caspeh",
    title: "California Statewide Study of People Experiencing Homelessness (CASPEH)",
    publisher: "UCSF Benioff Homelessness and Housing Initiative",
    institution: "University of California, San Francisco",
    position: "university-research",
    year: 2023,
    medium: "report",
    tier: "A",
    jurisdictions: ["California", "Regional (Bay Area)"],
    topics: ["causes-pathways", "health-mortality", "behavioral-health-substance-use", "aging"],
    url: "https://homelessness.ucsf.edu/our-impact/studies/california-statewide-study-people-experiencing-homelessness",
    access: "open",
    linkStatus: "verified",
    annotation:
      "Largest representative study of adults experiencing homelessness in California in decades, combining survey and in-depth interviews.",
    whyItMatters: "Population-level evidence on causes, income, health, and pathways into homelessness.",
    bestUsedFor: "Grounding claims about statewide drivers and demographics.",
  },
  {
    id: "spur-2017",
    title: "Homelessness in the Bay Area",
    publisher: "SPUR",
    position: "nonprofit-policy",
    year: 2017,
    medium: "report",
    tier: "C",
    jurisdictions: ["Regional (Bay Area)"],
    topics: ["causes-pathways", "regional-burden-shifting"],
    url: "https://www.spur.org/publications/urbanist-article/2017-10-23/homelessness-bay-area",
    access: "open",
    linkStatus: "verified",
    annotation:
      "Regional framing of homelessness across the nine counties, arguing for coordinated response.",
    bestUsedFor: "Historical baseline for regional-response arguments.",
  },
  {
    id: "bacei-2019",
    title: "Bay Area Homelessness: A Regional View of a Regional Crisis",
    publisher: "Bay Area Council Economic Institute",
    position: "business-policy",
    year: 2019,
    medium: "report",
    tier: "C",
    jurisdictions: ["Regional (Bay Area)"],
    topics: ["regional-burden-shifting", "public-funding"],
    url: "https://www.bayareaeconomy.org/report/bay-area-homelessness/",
    access: "open",
    linkStatus: "verified",
    annotation: "Business-policy assessment of scale, spending, and system fragmentation across the region.",
  },
  {
    id: "bacei-2021",
    title: "Bay Area Homelessness: New Urgency, New Solutions",
    publisher: "Bay Area Council Economic Institute",
    position: "business-policy",
    year: 2021,
    medium: "report",
    tier: "C",
    jurisdictions: ["Regional (Bay Area)"],
    topics: ["regional-burden-shifting", "public-funding"],
    url: "https://www.bayareaeconomy.org/report/bay-area-homelessness-2/",
    access: "open",
    linkStatus: "verified",
    annotation: "Update to the 2019 regional assessment with pandemic-era data and policy recommendations.",
  },
  {
    id: "terner-foundations",
    title: "Addressing the Structural Foundations of Homelessness in the Bay Area",
    publisher: "Terner Center for Housing Innovation",
    institution: "UC Berkeley",
    position: "university-research",
    year: 2023,
    medium: "brief",
    tier: "B",
    jurisdictions: ["Regional (Bay Area)"],
    topics: ["causes-pathways", "prevention-inflow"],
    url: "https://ternercenter.berkeley.edu/blog/addressing-foundations-homelessness-bay-area/",
    access: "open",
    linkStatus: "verified",
    annotation: "Structural analysis linking housing cost and supply to homelessness inflow.",
  },
  {
    id: "terner-edge",
    title: "On the Edge of Homelessness: Extremely Low-Income Bay Area Renters",
    publisher: "Terner Center for Housing Innovation",
    institution: "UC Berkeley",
    position: "university-research",
    year: 2023,
    medium: "report",
    tier: "B",
    jurisdictions: ["Regional (Bay Area)"],
    topics: ["prevention-inflow", "causes-pathways"],
    url: "https://ternercenter.berkeley.edu/research-and-policy/edge-of-homelessness-extremely-low-income-bay-area/",
    access: "open",
    linkStatus: "verified",
    annotation: "Quantifies ELI renter cost burden and eviction risk feeding inflow to homelessness.",
  },
  {
    id: "mckinsey-bayarea",
    title: "The Ongoing Crisis of Homelessness in the Bay Area: What's Working, What's Not",
    publisher: "McKinsey & Company",
    position: "business-policy",
    year: 2023,
    medium: "report",
    tier: "C",
    jurisdictions: ["Regional (Bay Area)"],
    topics: ["money-contracts-accountability", "regional-burden-shifting"],
    url: "https://www.mckinsey.com/industries/public-sector/our-insights/the-ongoing-crisis-of-homelessness-in-the-bay-area-whats-working-whats-not",
    access: "open",
    linkStatus: "verified",
    annotation: "Consultancy-authored diagnostic on regional response capacity.",
  },
  {
    id: "csa-2023-102-1",
    title: "Homelessness in California — Report 2023-102.1",
    publisher: "California State Auditor",
    position: "government-audit",
    year: 2024,
    medium: "audit",
    tier: "A",
    jurisdictions: ["California"],
    topics: ["money-contracts-accountability", "public-funding"],
    url: "https://information.auditor.ca.gov/reports/2023-102.1/index.html",
    access: "open",
    linkStatus: "verified",
    annotation: "State audit of homelessness spending and outcome tracking across California.",
    whyItMatters: "Primary source for the widely-cited finding that California cannot track outcomes of billions in spending.",
  },
  {
    id: "csa-2023-102-2",
    title: "Homelessness in California — Report 2023-102.2",
    publisher: "California State Auditor",
    position: "government-audit",
    year: 2024,
    medium: "audit",
    tier: "A",
    jurisdictions: ["California"],
    topics: ["money-contracts-accountability", "public-funding"],
    url: "https://www.auditor.ca.gov/reports/2023-102-2/",
    access: "open",
    linkStatus: "verified",
    annotation: "Follow-on state audit examining local implementation and cost-effectiveness.",
  },
  {
    id: "terner-public-funding",
    title: "Bay Area Housing Public Funding",
    publisher: "Terner Center for Housing Innovation",
    institution: "UC Berkeley",
    position: "university-research",
    year: 2024,
    medium: "brief",
    tier: "B",
    jurisdictions: ["Regional (Bay Area)"],
    topics: ["public-funding"],
    url: "https://ternercenter.berkeley.edu/research-and-policy/bay-area-housing-public-funding/",
    access: "open",
    linkStatus: "verified",
    annotation: "Maps public funding sources for housing across the Bay Area.",
  },
  {
    id: "allhome-rap-2024",
    title: "Regional Action Plan (2024 update)",
    publisher: "All Home",
    position: "nonprofit-policy",
    year: 2024,
    medium: "report",
    tier: "C",
    jurisdictions: ["Regional (Bay Area)"],
    topics: ["regional-burden-shifting", "prevention-inflow"],
    url: "https://www.allhomeca.org/regionalactionplan/",
    access: "open",
    linkStatus: "verified",
    annotation: "Nine-county regional targets for prevention, interim, and permanent housing.",
  },
  {
    id: "bayarea-equity-atlas",
    title: "Experiencing Homelessness — Bay Area Equity Atlas",
    publisher: "Bay Area Equity Atlas",
    position: "nonprofit-policy",
    year: 2024,
    medium: "dataset",
    tier: "B",
    jurisdictions: ["Regional (Bay Area)"],
    topics: ["race-equity", "data-methodology"],
    url: "https://www.bayareaequityatlas.org/indicators/experiencing-homelessness",
    access: "open",
    linkStatus: "verified",
    annotation: "Regional indicator with racial disparity breakdowns.",
  },
  {
    id: "oak-audit-2022",
    title: "Performance Audit: The City of Oakland's Homelessness Services",
    publisher: "Oakland City Auditor",
    position: "government-audit",
    year: 2022,
    medium: "audit",
    tier: "A",
    jurisdictions: ["Alameda"],
    topics: ["money-contracts-accountability", "encampments-sweeps"],
    url: "https://www.oaklandauditor.com/wp-content/uploads/2022/09/20220919_Performance-Audit_The-City-of-Oaklands-Homelessness-Services_Final.pdf",
    access: "pdf",
    linkStatus: "verified",
    annotation: "City audit of Oakland's homelessness services delivery and encampment response.",
  },
  {
    id: "oak-audit-followup-2024",
    title: "Audit Recommendation Follow-Up Report (as of June 30, 2024)",
    publisher: "Oakland City Auditor",
    position: "government-audit",
    year: 2024,
    medium: "audit",
    tier: "A",
    jurisdictions: ["Alameda"],
    topics: ["money-contracts-accountability"],
    url: "https://www.oaklandauditor.com/wp-content/uploads/2024/10/20241016_Audit-Recommendation-Follow-Up-Report-as-of-June-30-2024.pdf",
    access: "pdf",
    linkStatus: "verified",
    annotation: "Follow-up on Oakland audit recommendations, tracking implementation status.",
  },
  {
    id: "sf-controller-shelter-2024",
    title: "Assessment of the San Francisco Shelter System",
    publisher: "San Francisco Controller's Office",
    position: "government-audit",
    year: 2024,
    date: "2024-12-01",
    medium: "audit",
    tier: "A",
    jurisdictions: ["San Francisco"],
    topics: ["shelter-system", "money-contracts-accountability"],
    url: "https://www.sf.gov/reports--december-2024--assessment-san-francisco-shelter-system",
    access: "open",
    linkStatus: "verified",
    annotation: "City Controller's structural assessment of SF's shelter portfolio and utilization.",
  },
  {
    id: "terner-psh",
    title: "Permanent Supportive Housing: Building on What Works to End Chronic Homelessness",
    publisher: "Terner Center for Housing Innovation",
    institution: "UC Berkeley",
    position: "university-research",
    year: 2024,
    medium: "report",
    tier: "B",
    jurisdictions: ["California", "Regional (Bay Area)"],
    topics: ["permanent-supportive-housing"],
    url: "https://ternercenter.berkeley.edu/research-and-policy/permanent-supportive-housing-building-on-what-works-to-end-chronic-homelessness/",
    access: "open",
    linkStatus: "verified",
    annotation: "Synthesizes PSH evidence and cost drivers for scale-up decisions.",
  },
  {
    id: "siepr-brief",
    title: "Homelessness in California: Recent Challenges and New Horizons",
    publisher: "Stanford Institute for Economic Policy Research (SIEPR)",
    institution: "Stanford University",
    position: "university-research",
    year: 2024,
    medium: "brief",
    tier: "B",
    jurisdictions: ["California"],
    topics: ["causes-pathways", "public-funding"],
    url: "https://siepr.stanford.edu/publications/policy-brief/homelessness-california-recent-challenges-and-new-horizons",
    access: "open",
    linkStatus: "verified",
    annotation: "Policy brief on California-specific drivers and intervention leverage points.",
  },
  {
    id: "sf-cgj-2026",
    title: "At Scale, At Risk: Upgrading Data and Oversight to Improve Homelessness Services",
    publisher: "San Francisco Civil Grand Jury",
    position: "court-legal",
    year: 2026,
    medium: "grand-jury",
    tier: "A",
    jurisdictions: ["San Francisco"],
    topics: ["money-contracts-accountability", "data-methodology"],
    url: "https://media.api.sf.gov/documents/2026_CGJ_Rpt_At_Scale_At_Risk_-_Upgrading_Data_and_Oversight_to_Improve_Homele_woZ0ksh.pdf",
    access: "pdf",
    linkStatus: "verified",
    annotation: "Civil Grand Jury findings on SF homelessness data infrastructure and oversight gaps.",
  },
  {
    id: "sf-hsh-trends-2026",
    title: "Homelessness System Trends: 2024 vs 2026",
    publisher: "San Francisco Department of Homelessness and Supportive Housing",
    position: "government-agency",
    year: 2026,
    medium: "report",
    tier: "A",
    jurisdictions: ["San Francisco"],
    topics: ["data-methodology", "shelter-system"],
    url: "https://media.api.sf.gov/documents/Agenda_Item_12_Data_Officer_Report.pdf",
    access: "pdf",
    linkStatus: "verified",
    annotation: "HSH Data Officer report comparing 2024 and 2026 system indicators.",
  },

  // === COUNTY DATA ROOMS ===
  {
    id: "sf-pit",
    title: "San Francisco Point-in-Time Count",
    publisher: "City and County of San Francisco",
    position: "government-agency",
    year: 2024,
    medium: "government-page",
    tier: "A",
    jurisdictions: ["San Francisco"],
    topics: ["data-methodology"],
    url: "https://www.sf.gov/san-francisco-point-time-pit-count",
    access: "open",
    linkStatus: "verified",
    annotation: "Official landing page for San Francisco PIT counts and methodology.",
  },
  {
    id: "alameda-pit",
    title: "Alameda County Point-in-Time Count",
    publisher: "Alameda County Health",
    position: "government-agency",
    year: 2024,
    medium: "government-page",
    tier: "A",
    jurisdictions: ["Alameda"],
    topics: ["data-methodology"],
    url: "https://health.alamedacountyca.gov/data-and-reports/point-in-time-count/",
    access: "open",
    linkStatus: "verified",
    annotation: "Alameda County PIT data and reports.",
  },
  {
    id: "scc-pit",
    title: "Santa Clara County Point-in-Time Count",
    publisher: "Santa Clara County Office of Supportive Housing",
    position: "government-agency",
    year: 2024,
    medium: "government-page",
    tier: "A",
    jurisdictions: ["Santa Clara"],
    topics: ["data-methodology"],
    url: "https://osh.santaclaracounty.gov/data-and-reports/point-time-count",
    access: "open",
    linkStatus: "verified",
    annotation: "Santa Clara County PIT data hub.",
  },
  {
    id: "marin-reports",
    title: "Marin County Homelessness Surveys and Reports",
    publisher: "Marin County Health & Human Services",
    position: "government-agency",
    year: 2024,
    medium: "government-page",
    tier: "A",
    jurisdictions: ["Marin"],
    topics: ["data-methodology"],
    url: "https://hhs.marincounty.gov/divisions/homelessness-and-coordinated-care/read-surveys-and-reports",
    access: "open",
    linkStatus: "verified",
    annotation: "Marin County survey and report library.",
  },
  {
    id: "cc-count",
    title: "Contra Costa Homeless Count Reporting",
    publisher: "Contra Costa Health",
    position: "government-agency",
    year: 2024,
    medium: "news",
    tier: "A",
    jurisdictions: ["Contra Costa"],
    topics: ["data-methodology"],
    url: "https://together.cchealth.org/news-updates/news_feed/homeless-count-sees-25-percent-drop-from-a-year-ago",
    access: "open",
    linkStatus: "verified",
    annotation: "Contra Costa county count reporting.",
  },
  {
    id: "sm-count",
    title: "San Mateo County Releases 2024 One-Day Homeless Count Data",
    publisher: "County of San Mateo",
    position: "government-agency",
    year: 2024,
    medium: "government-page",
    tier: "A",
    jurisdictions: ["San Mateo"],
    topics: ["data-methodology"],
    url: "https://www.smcgov.org/ceo/news/county-releases-data-2024-one-day-homeless-count",
    access: "open",
    linkStatus: "verified",
    annotation: "San Mateo County official 2024 PIT release.",
  },
  {
    id: "napa-count",
    title: "Napa County Official Homeless Count",
    publisher: "County of Napa",
    position: "government-agency",
    year: 2024,
    medium: "government-page",
    tier: "A",
    jurisdictions: ["Napa"],
    topics: ["data-methodology"],
    url: "https://www.napacounty.gov/m/newsflash/Home/Detail/732",
    access: "open",
    linkStatus: "verified",
    annotation: "Napa County official PIT release.",
  },
  {
    id: "solano-pit-2024",
    title: "2024 Solano Point-in-Time Count Report",
    publisher: "CAP Solano JPA",
    position: "government-agency",
    year: 2024,
    medium: "report",
    tier: "A",
    jurisdictions: ["Solano"],
    topics: ["data-methodology"],
    url: "https://www.capsolanojpa.gov/wp-content/uploads/2025/02/2024-Solano-Point-in-Time-Count-Report-FINAL-REVISED-optimized-8-19-24.pdf",
    access: "pdf",
    linkStatus: "verified",
    annotation: "Solano County full 2024 PIT report PDF.",
  },

  // === PEER-REVIEWED / ACADEMIC ===
  {
    id: "plos-2016-pathways",
    title: "Pathways to Homelessness Among Older Homeless Adults",
    publisher: "PLOS One",
    position: "university-research",
    year: 2016,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["Alameda"],
    topics: ["aging", "causes-pathways"],
    url: "https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0155065",
    access: "open",
    linkStatus: "verified",
    annotation: "Peer-reviewed study identifying two dominant late-life pathways into homelessness.",
  },
  {
    id: "pmc-family-stays",
    title: "Barriers and Facilitators to Family Homeless Shelter Stays",
    publisher: "PubMed Central",
    position: "university-research",
    year: 2023,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["California"],
    topics: ["youth-family-gender-lgbtq", "shelter-system"],
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10746129/",
    access: "open",
    linkStatus: "verified",
    annotation: "Qualitative peer-reviewed study of family shelter access barriers.",
  },
  {
    id: "pmc-symptom-burden",
    title: "Symptom Burden Among Older Homeless Adults",
    publisher: "PubMed Central",
    position: "university-research",
    year: 2018,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["Alameda"],
    topics: ["aging", "health-mortality"],
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6050110/",
    access: "open",
    linkStatus: "verified",
    annotation: "Documents high symptom burden among older adults experiencing homelessness.",
  },
  {
    id: "escholarship-caregiving",
    title: "Caregiving Needs Among Older Homeless Adults",
    publisher: "eScholarship (University of California)",
    position: "university-research",
    year: 2020,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["Alameda"],
    topics: ["aging", "health-mortality"],
    url: "https://escholarship.org/uc/item/5bg662mz",
    access: "open",
    linkStatus: "verified",
    annotation: "Peer-reviewed evidence on unmet caregiving needs.",
  },
  {
    id: "ucsf-aging",
    title: "UCSF Benioff Homelessness and Housing Initiative Findings on Aging",
    publisher: "UCSF BHHI",
    institution: "University of California, San Francisco",
    position: "university-research",
    year: 2023,
    medium: "brief",
    tier: "B",
    jurisdictions: ["California"],
    topics: ["aging", "health-mortality"],
    url: "https://homelessness.ucsf.edu/resources/press-release/ucsf-benioff-homelessness-and-housing-initiative-releases-findings-aging",
    access: "open",
    linkStatus: "verified",
    annotation: "Institutional summary of aging findings from CASPEH and related work.",
  },
  {
    id: "jama-hf-access",
    title: "Health Care Access and Use Among Adults Experiencing Homelessness",
    publisher: "JAMA Health Forum",
    position: "university-research",
    year: 2025,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["California"],
    topics: ["health-mortality"],
    url: "https://jamanetwork.com/journals/jama-health-forum/fullarticle/2834280",
    access: "open",
    linkStatus: "verified",
    annotation: "Peer-reviewed analysis of health-care access gaps.",
  },
  {
    id: "jamano-mortality-sf-covid",
    title: "Mortality Among People Experiencing Homelessness in San Francisco During COVID-19",
    publisher: "JAMA Network Open",
    position: "university-research",
    year: 2022,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["San Francisco"],
    topics: ["health-mortality"],
    url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2789907",
    access: "open",
    linkStatus: "verified",
    annotation: "Excess mortality analysis in SF during the pandemic.",
  },
  {
    id: "jamaim-mortality-older",
    title: "Factors Associated With Mortality Among Homeless Older Adults in California",
    publisher: "JAMA Internal Medicine",
    position: "university-research",
    year: 2022,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["California"],
    topics: ["aging", "health-mortality"],
    url: "https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2795475",
    access: "open",
    linkStatus: "verified",
    annotation: "Mortality risk factors among older adults experiencing homelessness.",
  },
  {
    id: "jamaim-sudden-death",
    title: "Homelessness and Incidence and Causes of Sudden Death",
    publisher: "JAMA Internal Medicine",
    position: "university-research",
    year: 2023,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["San Francisco"],
    topics: ["health-mortality"],
    url: "https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2811089",
    access: "open",
    linkStatus: "verified",
    annotation: "Sudden death incidence among the SF homeless population.",
  },
  {
    id: "pmc-violent-victimization",
    title: "Persistent Homelessness and Violent Victimization",
    publisher: "PubMed Central",
    position: "university-research",
    year: 2022,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["California"],
    topics: ["health-mortality", "encampments-sweeps"],
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8715865/",
    access: "open",
    linkStatus: "verified",
    annotation: "Evidence on violent victimization exposure among persistently homeless adults.",
  },
  {
    id: "jamano-depression-older",
    title: "Continued Homelessness and Depressive Symptoms in Older Adults",
    publisher: "JAMA Network Open",
    position: "university-research",
    year: 2024,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["California"],
    topics: ["aging", "behavioral-health-substance-use"],
    url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2822410",
    access: "open",
    linkStatus: "verified",
    annotation: "Longitudinal association between continued homelessness and depression.",
  },
  {
    id: "jama-illicit-treatment",
    title: "Illicit Substance Use and Treatment Access Among Adults Experiencing Homelessness",
    publisher: "JAMA",
    position: "university-research",
    year: 2024,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["California"],
    topics: ["behavioral-health-substance-use"],
    url: "https://jamanetwork.com/journals/jama/fullarticle/2830616",
    access: "open",
    linkStatus: "verified",
    annotation: "Prevalence and treatment access findings from CASPEH.",
  },
  {
    id: "ucsf-bhhi-drugs",
    title: "New UCSF BHHI Report Examines Relationship Between Homelessness and Drug Use",
    publisher: "UCSF BHHI",
    institution: "University of California, San Francisco",
    position: "university-research",
    year: 2024,
    medium: "brief",
    tier: "B",
    jurisdictions: ["California"],
    topics: ["behavioral-health-substance-use"],
    url: "https://homelessness.ucsf.edu/resources/press-release/new-ucsf-bhhi-report-examines-relationship-between-homelessness-and-drug",
    access: "open",
    linkStatus: "verified",
    annotation: "Institutional summary of behavioral-health / substance-use findings.",
  },
  {
    id: "pmc-harm-reduction-psh",
    title: "Harm Reduction in Permanent Supportive Housing for Veterans",
    publisher: "PubMed Central",
    position: "university-research",
    year: 2025,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["California"],
    topics: ["permanent-supportive-housing", "behavioral-health-substance-use"],
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12865966/",
    access: "open",
    linkStatus: "verified",
    annotation: "Peer-reviewed evaluation of harm-reduction practice in veteran PSH.",
  },
  {
    id: "pmc-geospatial-sf",
    title: "Geospatial Evaluation of Homelessness in San Francisco",
    publisher: "PubMed Central",
    position: "university-research",
    year: 2025,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["San Francisco"],
    topics: ["data-methodology", "encampments-sweeps"],
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11835865/",
    access: "open",
    linkStatus: "verified",
    annotation: "Spatial analysis of homelessness patterns in San Francisco.",
  },
  {
    id: "pmc-nimby",
    title: "NIMBYism as a Barrier to Housing and Social Mix in San Francisco",
    publisher: "PubMed Central",
    position: "university-research",
    year: 2021,
    medium: "peer-reviewed",
    tier: "A",
    jurisdictions: ["San Francisco"],
    topics: ["causes-pathways", "permanent-supportive-housing"],
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8149917/",
    access: "open",
    linkStatus: "verified",
    annotation: "Peer-reviewed research on NIMBY resistance and its effect on supportive housing siting.",
  },
];

import { CORPUS_EXPANSION } from "@/lib/data/sources-corpus";

/**
 * The full audited source ledger. Bay Evidence's public research
 * observatory renders every route off this list. Do not silently drop
 * records; use `auditStatus` to surface uncertainty instead.
 */
export const SOURCES: Source[] = [...CORE_SOURCES, ...CORPUS_EXPANSION];

export const COLLECTIONS: {
  slug: Topic;
  title: string;
  description: string;
}[] = [
  { slug: "causes-pathways", title: "Causes & Pathways", description: "Structural and individual drivers of entry into homelessness across the region." },
  { slug: "regional-burden-shifting", title: "Regional Burden-Shifting", description: "Evidence on how the nine counties push, absorb, and share responsibility for homelessness response." },
  { slug: "encampments-sweeps", title: "Encampments & Sweeps", description: "Research and reporting on unsheltered communities, enforcement, and displacement cycles." },
  { slug: "money-contracts-accountability", title: "Money, Contracts & Accountability", description: "Audits, grand jury reports, and investigations into spending, contracts, and outcomes." },
  { slug: "permanent-supportive-housing", title: "Permanent Supportive Housing", description: "PSH design, cost, and effectiveness evidence." },
  { slug: "aging", title: "Aging", description: "The rapidly aging population of adults experiencing homelessness in the Bay Area and California." },
  { slug: "youth-family-gender-lgbtq", title: "Youth, Family, Gender & LGBTQ", description: "Family shelter access, youth homelessness, and gender / LGBTQ-specific evidence." },
  { slug: "health-mortality", title: "Health & Mortality", description: "Excess mortality, sudden death, and health-care access research." },
  { slug: "behavioral-health-substance-use", title: "Behavioral Health & Substance Use", description: "Peer-reviewed and institutional evidence on behavioral health and substance use." },
  { slug: "race-equity", title: "Race & Equity", description: "Racial disparities in inflow, services, and outcomes." },
  { slug: "vehicle-homelessness", title: "Vehicle Homelessness", description: "People living in cars, vans, and RVs across Bay Area jurisdictions." },
  { slug: "prevention-inflow", title: "Prevention & Inflow", description: "Evidence on preventing entries into homelessness at the population level." },
];

export function searchSources(query: string, list: Source[] = SOURCES): Source[] {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter((s) => {
    const hay = [
      s.title,
      s.publisher,
      s.institution ?? "",
      s.annotation,
      s.whyItMatters ?? "",
      s.bestUsedFor ?? "",
      ...s.jurisdictions,
      ...s.topics.map((t) => TOPIC_LABEL[t]),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

export const LAST_AUDIT_DATE = "July 7, 2026";
