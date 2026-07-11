export type IndicatorState = "PARTIAL" | "PLANNED";

export interface IndicatorDefinition {
  slug: string;
  name: string;
  definition: string;
  unit: string;
  geography: string;
  frequency: string;
  primarySource: string;
  knownLimitations: string;
  comparabilityWarning: string;
  state: IndicatorState;
}

export const INDICATOR_REGISTRY: IndicatorDefinition[] = [
  {
    slug: "pit-total",
    name: "Point-in-Time homelessness estimate",
    definition:
      "People identified as experiencing homelessness during the jurisdiction's designated PIT enumeration window.",
    unit: "Persons",
    geography: "CoC, county, and selected city geographies where published",
    frequency: "Annual or biennial depending on jurisdiction and cycle",
    primarySource: "HUD / local CoC PIT reports",
    knownLimitations:
      "Single-night estimate; unsheltered enumeration is sensitive to coverage, weather, volunteer capacity, timing, classification, and survey method.",
    comparabilityWarning:
      "Method changes can create breaks in trend. Do not interpret PIT stock as annual incidence.",
    state: "PARTIAL",
  },
  {
    slug: "unsheltered-share",
    name: "Unsheltered share of PIT homelessness",
    definition: "Unsheltered PIT estimate divided by total PIT estimate.",
    unit: "Percent",
    geography: "CoC / county / city where methodologically supportable",
    frequency: "PIT cycle",
    primarySource: "Local PIT reports and HUD PIT files",
    knownLimitations:
      "Inherits PIT enumeration limitations and local sheltered/unsheltered classification rules.",
    comparabilityWarning:
      "A changing denominator can alter the rate even when one component is stable.",
    state: "PARTIAL",
  },
  {
    slug: "annual-system-flow",
    name: "Annual homelessness service-system population",
    definition:
      "Unique people interacting with participating homelessness services during a defined annual period.",
    unit: "Unique persons",
    geography: "HMIS / CoC / county system",
    frequency: "Annual",
    primarySource: "HMIS, LSA, local system-trend reports, and HDIS where applicable",
    knownLimitations:
      "Excludes people who do not interact with participating systems and depends on deduplication and data completeness.",
    comparabilityWarning:
      "Service-system utilization is not interchangeable with PIT stock or population prevalence.",
    state: "PLANNED",
  },
  {
    slug: "first-time-homelessness",
    name: "First-time homelessness entry",
    definition:
      "People entering the homelessness-response system without a prior recorded homelessness episode under the system's lookback rules.",
    unit: "Persons and rate",
    geography: "CoC / county",
    frequency: "Annual or quarterly",
    primarySource: "HUD System Performance Measures / HMIS",
    knownLimitations: "First recorded system entry may not equal first lifetime homelessness.",
    comparabilityWarning:
      "Lookback windows, system coverage, and deduplication affect interpretation.",
    state: "PLANNED",
  },
  {
    slug: "length-of-time-homeless",
    name: "Length of time homeless",
    definition:
      "Duration of homelessness measured continuously, cumulatively, or through system episodes depending on the data source.",
    unit: "Days",
    geography: "CoC / county",
    frequency: "Annual or rolling",
    primarySource: "HMIS / System Performance Measures / longitudinal research",
    knownLimitations:
      "Administrative episode data may miss unsheltered periods or system disengagement.",
    comparabilityWarning: "Continuous, cumulative, and episode-based measures are not equivalent.",
    state: "PLANNED",
  },
  {
    slug: "returns-to-homelessness",
    name: "Returns to homelessness",
    definition:
      "Share of people exiting to permanent destinations who subsequently re-enter recorded homelessness within defined follow-up windows.",
    unit: "Percent",
    geography: "CoC / program / intervention",
    frequency: "Cohort-based",
    primarySource: "HUD System Performance Measures / HMIS",
    knownLimitations: "Returns outside participating systems or geographies may be missed.",
    comparabilityWarning:
      "Always display intervention, cohort denominator, and follow-up interval.",
    state: "PLANNED",
  },
  {
    slug: "rent-burden",
    name: "Renter cost burden",
    definition:
      "Share of renter households paying more than the selected threshold of household income toward housing costs.",
    unit: "Percent of renter households",
    geography: "County, city, census tract where ACS estimates support use",
    frequency: "Annual ACS release cycle",
    primarySource: "U.S. Census Bureau ACS",
    knownLimitations: "Margins of error can be large for small geographies and small subgroups.",
    comparabilityWarning: "Preserve ACS vintage and estimate type.",
    state: "PLANNED",
  },
  {
    slug: "severe-rent-burden",
    name: "Severe renter cost burden",
    definition:
      "Share of renter households paying more than half of household income toward housing costs.",
    unit: "Percent of renter households",
    geography: "County, city, tract where reliable",
    frequency: "Annual ACS release cycle",
    primarySource: "U.S. Census Bureau ACS",
    knownLimitations: "Does not directly measure eviction risk or residual income needs.",
    comparabilityWarning: "Use consistent table definitions and ACS vintages.",
    state: "PLANNED",
  },
  {
    slug: "eviction-filings",
    name: "Eviction filing rate",
    definition:
      "Eviction or unlawful-detainer filings relative to the relevant renter-household universe.",
    unit: "Filings per renter households or persons",
    geography: "County, city, court jurisdiction, neighborhood where records permit",
    frequency: "Monthly / quarterly / annual",
    primarySource: "Court administrative records and validated local sources",
    knownLimitations: "Informal displacement and many pre-filing pressure tactics are absent.",
    comparabilityWarning:
      "Court systems and access rules vary; filing and completed eviction are different measures.",
    state: "PLANNED",
  },
  {
    slug: "shelter-capacity",
    name: "Emergency shelter capacity",
    definition:
      "Year-round and seasonal emergency shelter beds or units available for defined populations.",
    unit: "Beds / units",
    geography: "CoC / county / city / facility",
    frequency: "Inventory date plus local operational updates",
    primarySource: "HIC and local shelter inventories",
    knownLimitations:
      "Capacity does not establish accessibility, occupancy, quality, or suitability.",
    comparabilityWarning:
      "Separate beds from units and year-round from seasonal or overflow capacity.",
    state: "PLANNED",
  },
  {
    slug: "shelter-utilization",
    name: "Shelter utilization",
    definition:
      "Occupied shelter capacity relative to available eligible capacity during the observation period.",
    unit: "Percent",
    geography: "Facility / program / jurisdiction",
    frequency: "Nightly to monthly",
    primarySource: "Operator and agency administrative data",
    knownLimitations:
      "Reported vacancies can coexist with ineligibility, location, rule, disability, family, pet, or transportation barriers.",
    comparabilityWarning: "Denominator must reflect actually available eligible capacity.",
    state: "PLANNED",
  },
  {
    slug: "housing-referral-to-move-in",
    name: "Housing referral-to-move-in time",
    definition: "Elapsed time from documented housing referral to verified move-in.",
    unit: "Days",
    geography: "Program / provider / system",
    frequency: "Cohort-based",
    primarySource: "Coordinated-entry, provider, and housing-placement administrative records",
    knownLimitations: "Referral date definitions and pauses can differ across systems.",
    comparabilityWarning: "Preserve referral type, program model, and eligibility population.",
    state: "PLANNED",
  },
  {
    slug: "psh-vacancy",
    name: "Permanent supportive housing vacancy",
    definition: "Units physically and administratively vacant relative to the operating inventory.",
    unit: "Units and vacancy rate",
    geography: "Property / provider / jurisdiction",
    frequency: "Monthly or quarterly",
    primarySource: "Agency and provider administrative records",
    knownLimitations:
      "Units can be offline for rehabilitation or administrative reasons; vacancy categories must be explicit.",
    comparabilityWarning: "Do not treat every offline unit as immediately move-in ready.",
    state: "PLANNED",
  },
  {
    slug: "housing-retention-12m",
    name: "Twelve-month housing retention",
    definition:
      "Share of a placement cohort remaining in stable housing twelve months after verified move-in.",
    unit: "Percent of cohort",
    geography: "Program / provider / jurisdiction",
    frequency: "Cohort-based",
    primarySource: "HMIS and provider follow-up records",
    knownLimitations:
      "Cross-jurisdiction moves and incomplete follow-up can create false loss to follow-up.",
    comparabilityWarning: "Always show denominator, placement type, and censoring rules.",
    state: "PLANNED",
  },
  {
    slug: "voucher-lease-up",
    name: "Voucher lease-up rate",
    definition:
      "Issued vouchers that result in an executed lease within the valid or extended search period.",
    unit: "Percent of issued vouchers",
    geography: "Housing authority / jurisdiction",
    frequency: "Monthly / quarterly / annual",
    primarySource: "Housing authority administrative data",
    knownLimitations: "Issuance cohorts differ by population and local rental market conditions.",
    comparabilityWarning:
      "Preserve payment standard, extension rules, portability, and cohort dates.",
    state: "PLANNED",
  },
  {
    slug: "encampment-durable-outcome",
    name: "Encampment operation durable outcome",
    definition:
      "Disposition and housing status of residents at defined follow-up intervals after an encampment operation.",
    unit: "Persons and percent by outcome",
    geography: "Operation / city / jurisdiction",
    frequency: "Event cohort with 30/90/180/365-day follow-up",
    primarySource: "City operations, outreach, shelter, HMIS, and housing records",
    knownLimitations:
      "Person-level linkage and cross-jurisdiction follow-up are frequently incomplete.",
    comparabilityWarning: "Site clearance and person-level housing outcome are different measures.",
    state: "PLANNED",
  },
  {
    slug: "homeless-mortality-rate",
    name: "Homeless mortality rate",
    definition:
      "Deaths among people experiencing homelessness relative to a clearly defined person-time or population denominator.",
    unit: "Deaths and rate",
    geography: "County / city / cohort",
    frequency: "Annual / study period",
    primarySource:
      "Medical examiner, public health, linked administrative data, and peer-reviewed research",
    knownLimitations:
      "Denominator uncertainty and housing-status ascertainment complicate population rates.",
    comparabilityWarning: "Age adjustment and denominator construction must be explicit.",
    state: "PLANNED",
  },
  {
    slug: "public-spending-obligated-expended",
    name: "Appropriated, obligated, and expended homelessness funding",
    definition:
      "Separate fiscal measures for authorized appropriation, legal obligation, and actual expenditure.",
    unit: "Dollars",
    geography: "Program / agency / recipient / jurisdiction",
    frequency: "Fiscal reporting cycle",
    primarySource: "Budgets, grant dashboards, contracts, payment records, and audits",
    knownLimitations:
      "Different fiscal systems and reporting lags can prevent real-time reconciliation.",
    comparabilityWarning: "Never use appropriation, obligation, and expenditure as synonyms.",
    state: "PARTIAL",
  },
  {
    slug: "cost-per-durable-placement",
    name: "Cost per durable housing placement",
    definition:
      "Relevant program or contract costs divided by verified placements retained through the defined follow-up interval.",
    unit: "Dollars per retained placement",
    geography: "Program / provider / contract",
    frequency: "Cohort and fiscal-period based",
    primarySource: "Contracts, expenditures, HMIS, and retention records",
    knownLimitations:
      "Shared overhead, capital costs, mixed populations, and attribution require transparent allocation rules.",
    comparabilityWarning:
      "Do not compare unlike intervention models without risk and service-intensity context.",
    state: "PLANNED",
  },
  {
    slug: "data-completeness",
    name: "Data completeness and comparability coverage",
    definition:
      "Share of required fields, periods, geographies, and methodology metadata available for a defined evidence product.",
    unit: "Percent and categorical status",
    geography: "Dataset / jurisdiction / indicator",
    frequency: "At ingestion and re-audit",
    primarySource: "Bay Evidence provenance and schema validation logs",
    knownLimitations: "A complete schema does not guarantee that source values are accurate.",
    comparabilityWarning: "Separate completeness, timeliness, validity, and comparability.",
    state: "PARTIAL",
  },
];
