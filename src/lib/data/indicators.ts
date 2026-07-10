// Indicator registry. An indicator is a definition + provenance, not a
// number. Where a value is genuinely available (PIT regional total, RHNA
// shortfall, HHAP+Homekey total) we point to the existing data module.
// Every other indicator is "data integration pending" — never fabricated.

export type IndicatorStatus =
  | "LIVE"
  | "DATA_INTEGRATION_PENDING"
  | "SOURCE_NEEDED"
  | "UNDER_REVIEW";

export interface Indicator {
  slug: string;
  name: string;
  definition: string;
  unit: string;
  geography: string;
  frequency: "annual" | "biennial" | "monthly" | "quarterly" | "irregular" | "event-driven";
  primarySource: string;
  comparabilityWarning?: string;
  status: IndicatorStatus;
  // Link to a route (or external primary source) where the current value
  // and history can be read. Absent when status is not LIVE.
  liveViewRoute?: "/counts" | "/spending" | "/housing-gap" | "/oak-311";
  liveViewNote?: string;
  domainSlug: string; // matches domains.ts slug
}

export const INDICATORS: Indicator[] = [
  {
    slug: "pit-regional-total",
    name: "Bay Area PIT total (nine counties)",
    definition: "Sum of federally reported point-in-time counts across nine CoCs on a single January night.",
    unit: "persons",
    geography: "Nine-county Bay Area",
    frequency: "biennial",
    primarySource: "HUD CoC PIT & HIC",
    comparabilityWarning: "Method breaks and cycle changes across CoCs limit strict year-over-year comparability.",
    status: "LIVE",
    liveViewRoute: "/counts",
    liveViewNote: "See PIT counts page for county-level detail.",
    domainSlug: "population-prevalence",
  },
  {
    slug: "rhna-6-shortfall",
    name: "RHNA 6th-cycle shortfall",
    definition: "Percent gap between state-allocated units and permits issued across the nine counties.",
    unit: "percent",
    geography: "Nine-county Bay Area",
    frequency: "annual",
    primarySource: "California HCD Annual Progress Reports",
    status: "LIVE",
    liveViewRoute: "/housing-gap",
    domainSlug: "housing-production",
  },
  {
    slug: "hhap-homekey-awards",
    name: "State awards — HHAP + Homekey to Bay Area",
    definition: "Cumulative HHAP and Homekey awards received by Bay Area jurisdictions across all rounds.",
    unit: "USD",
    geography: "Nine-county Bay Area",
    frequency: "irregular",
    primarySource: "California HCD / BCSH",
    status: "LIVE",
    liveViewRoute: "/spending",
    domainSlug: "fiscal-accountability",
  },
  {
    slug: "oak-311-encampment-reports",
    name: "OAK 311 encampment reports",
    definition: "Live count of open encampment-related 311 service requests in Oakland (via SeeClickFix).",
    unit: "reports",
    geography: "Oakland",
    frequency: "monthly",
    primarySource: "SeeClickFix / City of Oakland",
    status: "LIVE",
    liveViewRoute: "/oak-311",
    domainSlug: "encampment-operations",
  },
  {
    slug: "annual-system-flow",
    name: "Annual unique persons served (system flow)",
    definition: "Distinct persons touching the homelessness response system across a full federal fiscal year.",
    unit: "persons",
    geography: "By CoC",
    frequency: "annual",
    primarySource: "HUD Longitudinal System Analysis (LSA) via HMIS",
    comparabilityWarning: "Cross-CoC double-counting is not resolved at the regional level.",
    status: "DATA_INTEGRATION_PENDING",
    domainSlug: "population-prevalence",
  },
  {
    slug: "first-time-inflow-rate",
    name: "First-time homelessness inflow rate",
    definition: "Share of persons in HMIS in a given year whose first-ever HMIS enrollment falls in that year.",
    unit: "percent",
    geography: "By CoC",
    frequency: "annual",
    primarySource: "HMIS / LSA",
    status: "DATA_INTEGRATION_PENDING",
    domainSlug: "first-time-homelessness",
  },
  {
    slug: "return-to-homelessness-24mo",
    name: "Return-to-homelessness rate (24 months)",
    definition: "Share of positive exits followed by a re-entry within 24 months.",
    unit: "percent",
    geography: "By CoC",
    frequency: "annual",
    primarySource: "HMIS / SPM Measure 2",
    status: "DATA_INTEGRATION_PENDING",
    domainSlug: "returns",
  },
  {
    slug: "psh-12mo-retention",
    name: "PSH 12-month retention",
    definition: "Share of PSH move-ins still housed in the same PSH unit at 12 months.",
    unit: "percent",
    geography: "By CoC / provider",
    frequency: "annual",
    primarySource: "HMIS / provider APR",
    status: "DATA_INTEGRATION_PENDING",
    domainSlug: "psh",
  },
  {
    slug: "cost-per-durable-placement",
    name: "Cost per durable housing placement (12-month retention)",
    definition: "Program expenditure divided by placements retained at 12 months.",
    unit: "USD per person",
    geography: "By contract",
    frequency: "annual",
    primarySource: "County / state contract disclosures — often not published at this granularity.",
    status: "SOURCE_NEEDED",
    domainSlug: "fiscal-accountability",
  },
  {
    slug: "post-clearance-outcomes",
    name: "Post-clearance person outcomes (30/90/180/365 days)",
    definition: "Housing status of persons displaced by an encampment clearance at fixed post-event intervals.",
    unit: "percent by outcome category",
    geography: "By clearance site",
    frequency: "event-driven",
    primarySource: "No comprehensive public dataset currently exists.",
    status: "SOURCE_NEEDED",
    domainSlug: "encampment-operations",
  },
  {
    slug: "homeless-mortality-rate",
    name: "Homeless mortality rate (age-adjusted)",
    definition: "Deaths among persons experiencing homelessness per 100,000 person-years, age-adjusted.",
    unit: "per 100,000 person-years",
    geography: "By county",
    frequency: "annual",
    primarySource: "County Coroner / Medical Examiner reports",
    comparabilityWarning: "Definitions of 'homeless at time of death' differ across counties.",
    status: "DATA_INTEGRATION_PENDING",
    domainSlug: "mortality-observatory",
  },
  {
    slug: "eli-deficit",
    name: "Extremely low-income housing deficit",
    definition: "Gap between ELI renter households and rental units affordable and available to ELI households.",
    unit: "housing units",
    geography: "By metro / county",
    frequency: "annual",
    primarySource: "NLIHC / California Housing Partnership",
    status: "DATA_INTEGRATION_PENDING",
    domainSlug: "eli-deficit-vouchers",
  },
  {
    slug: "eviction-filings",
    name: "Unlawful-detainer filings (evictions)",
    definition: "Count of unlawful-detainer cases filed in Superior Court by county.",
    unit: "case filings",
    geography: "By county",
    frequency: "monthly",
    primarySource: "California Judicial Council / Eviction Research Network",
    status: "DATA_INTEGRATION_PENDING",
    domainSlug: "eviction-displacement",
  },
];

export const INDICATOR_STATUS_LABEL: Record<IndicatorStatus, string> = {
  LIVE: "Live",
  DATA_INTEGRATION_PENDING: "Data integration pending",
  SOURCE_NEEDED: "Source needed",
  UNDER_REVIEW: "Under review",
};
