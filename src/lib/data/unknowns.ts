// Unknowns Registry. What we do not know, why it matters, and what would
// resolve it. Never invent partial evidence.

export type UnknownPriority = "high" | "medium" | "low";
export type UnknownStatus = "open" | "records-requested" | "partial-evidence" | "methodologically-blocked";

export interface UnknownItem {
  slug: string;
  question: string;
  whyItMatters: string;
  agenciesLikelyToPossess: string[];
  recordsRequested?: string;
  requestStatus?: string;
  partialEvidence?: string;
  methodologicalObstacle?: string;
  whatWouldResolve: string;
  relatedSourceIds?: string[]; // ids in SOURCES
  geography: string;
  priority: UnknownPriority;
  status: UnknownStatus;
}

export const UNKNOWNS: UnknownItem[] = [
  {
    slug: "cross-county-durable-retention",
    question: "What share of Bay Area PSH and RRH placements are retained at 12 and 24 months across county lines?",
    whyItMatters: "Every county reports on its own placements; a person who exits Alameda into a Contra Costa unit is often lost from Alameda outcome data. Regional retention is unknown.",
    agenciesLikelyToPossess: ["Each Bay Area CoC HMIS lead", "Cal ICH (HDIS)"],
    whatWouldResolve: "A regional HDIS query that follows persons across CoC boundaries with de-identified linkage.",
    geography: "Nine-county Bay Area",
    priority: "high",
    status: "methodologically-blocked",
    methodologicalObstacle: "HDIS is designed for statewide aggregation, not regional cross-CoC cohort tracking.",
  },
  {
    slug: "post-clearance-outcomes",
    question: "What happens to people displaced by encampment clearances at 30, 90, 180, and 365 days?",
    whyItMatters: "Clearance is the single most public homelessness intervention. Its outcomes are not measured anywhere in the region.",
    agenciesLikelyToPossess: ["City encampment operations teams", "County outreach teams", "CoC HMIS leads"],
    recordsRequested: "PRA requests for pre-clearance outreach lists and HMIS enrollment records for named persons.",
    requestStatus: "pending / partial",
    whatWouldResolve: "Site-linked person-level HMIS records for pre-clearance rosters at fixed post-event intervals.",
    geography: "Bay Area cities",
    priority: "high",
    status: "records-requested",
  },
  {
    slug: "suburban-vs-urban-origin",
    question: "How much of urban Bay Area unsheltered population lost housing in the same city vs. was displaced from suburban jurisdictions?",
    whyItMatters: "'People come here for services' is a recurring political claim; the population-origin evidence is thin.",
    agenciesLikelyToPossess: ["CoC HMIS custodians", "CASPEH follow-on cohort"],
    partialEvidence: "CASPEH statewide finding: majority lost housing in California; last-stable-residence detail limited.",
    whatWouldResolve: "Bay-Area-representative survey with last-stable-residence at census-tract granularity.",
    geography: "Nine-county Bay Area",
    priority: "high",
    status: "partial-evidence",
  },
  {
    slug: "vehicle-homelessness",
    question: "How many Bay Area residents are living in vehicles, and where?",
    whyItMatters: "PIT sight-based counting systematically underestimates vehicle residency.",
    agenciesLikelyToPossess: ["CoC PIT teams", "Cities operating safe-parking programs"],
    partialEvidence: "Safe-parking program rosters exist in some cities.",
    whatWouldResolve: "Vehicle-specific enumeration methodology adopted regionally, plus safe-parking waitlists.",
    geography: "Nine-county Bay Area",
    priority: "high",
    status: "open",
  },
  {
    slug: "hidden-homelessness",
    question: "How many Bay Area residents are couch-surfing, doubled-up, or otherwise hidden from PIT?",
    whyItMatters: "PIT categorically excludes doubled-up households; policy that only responds to PIT-visible homelessness misses this cohort.",
    agenciesLikelyToPossess: ["Census Bureau (American Community Survey)", "School districts (McKinney-Vento)"],
    partialEvidence: "McKinney-Vento student counts provide a lower bound for families.",
    whatWouldResolve: "Bay-Area sample survey using a hidden-homelessness definition consistent across counties.",
    geography: "Nine-county Bay Area",
    priority: "medium",
    status: "partial-evidence",
  },
  {
    slug: "mortality-after-placement",
    question: "What is the mortality rate of Bay Area residents after housing placement, by placement type?",
    whyItMatters: "PSH is often justified by mortality reduction; regional mortality-after-placement is not published.",
    agenciesLikelyToPossess: ["County coroners", "CDPH", "HMIS custodians"],
    whatWouldResolve: "HMIS-coroner data linkage under a public-health authority.",
    geography: "Nine-county Bay Area",
    priority: "high",
    status: "open",
  },
  {
    slug: "cost-per-durable-outcome",
    question: "What is the cost per durable housing outcome (12-month retention), by contractor?",
    whyItMatters: "Every large public homelessness contract is justified on outcomes; comparative cost-per-durable-outcome is not published.",
    agenciesLikelyToPossess: ["County procurement / auditor offices", "State auditor"],
    whatWouldResolve: "Contract-level expenditure joined to HMIS retention outcomes at 12 months.",
    geography: "Nine-county Bay Area",
    priority: "high",
    status: "open",
  },
  {
    slug: "individual-longitudinal",
    question: "Can a single person be tracked across all Bay Area homelessness systems over multiple years?",
    whyItMatters: "Return-to-homelessness measurement is CoC-scoped; a person can 'exit' one CoC and re-enter another without appearing as a return.",
    agenciesLikelyToPossess: ["Cal ICH / HDIS", "Individual CoC HMIS custodians"],
    methodologicalObstacle: "De-duplication across CoCs requires state-level authority; HDIS structure limits cohort follow-up.",
    whatWouldResolve: "Regional HMIS master-index with governance authority to run person-level longitudinal queries.",
    geography: "Nine-county Bay Area",
    priority: "high",
    status: "methodologically-blocked",
  },
];

export const UNKNOWN_STATUS_LABEL: Record<UnknownStatus, string> = {
  open: "Open",
  "records-requested": "Records requested",
  "partial-evidence": "Partial evidence",
  "methodologically-blocked": "Methodologically blocked",
};
