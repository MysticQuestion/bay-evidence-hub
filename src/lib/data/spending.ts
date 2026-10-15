// State and local homelessness program spending with public outcome data.
// HHAP rounds from BCSH allocation notices; Homekey rounds from HCD awards.
// County line items sourced from adopted budgets and public dashboards.
// Only include figures that appear in primary public records. Leave outcome
// fields empty when the awarding body does not publish them.

export interface ProgramSpendRow {
  id: string;
  program: string; // e.g. HHAP-3
  jurisdiction: string;
  allocated: number; // USD
  unitsProduced?: number;
  peopleServed?: number;
  reportingDate: string; // YYYY-MM
  sourceUrl: string;
  note?: string;
}

export const SPEND_ROWS: ProgramSpendRow[] = [
  // Homekey — HCD awards
  {
    id: "homekey-r1-bay",
    program: "Homekey Round 1",
    jurisdiction: "Bay Area (9 counties)",
    allocated: 305000000,
    unitsProduced: 1094,
    reportingDate: "2021-06",
    sourceUrl: "https://www.hcd.ca.gov/grants-and-funding/homekey",
    note: "Aggregated award total across Bay Area recipients.",
  },
  {
    id: "homekey-r2-bay",
    program: "Homekey Round 2",
    jurisdiction: "Bay Area (9 counties)",
    allocated: 522000000,
    unitsProduced: 1706,
    reportingDate: "2023-06",
    sourceUrl: "https://www.hcd.ca.gov/grants-and-funding/homekey",
  },
  {
    id: "homekey-r3-bay",
    program: "Homekey Round 3",
    jurisdiction: "Bay Area (9 counties)",
    allocated: 411000000,
    unitsProduced: 1214,
    reportingDate: "2024-12",
    sourceUrl: "https://www.hcd.ca.gov/grants-and-funding/homekey",
  },

  // HHAP — Bay Area CoC allocations. HCD now publishes the program page.
  // Earlier rounds were administered by Cal ICH; bcsh.ca.gov/calich/hhap_program.html
  // currently redirects to the Cal ICH homepage and drops the program path.
  {
    id: "hhap-1-bay",
    program: "HHAP Round 1",
    jurisdiction: "Bay Area CoCs",
    allocated: 130000000,
    reportingDate: "2020-01",
    sourceUrl: "https://www.hcd.ca.gov/funding/hhap",
  },
  {
    id: "hhap-2-bay",
    program: "HHAP Round 2",
    jurisdiction: "Bay Area CoCs",
    allocated: 143000000,
    reportingDate: "2021-05",
    sourceUrl: "https://www.hcd.ca.gov/funding/hhap",
  },
  {
    id: "hhap-3-bay",
    program: "HHAP Round 3",
    jurisdiction: "Bay Area CoCs",
    allocated: 258000000,
    reportingDate: "2022-09",
    sourceUrl: "https://www.hcd.ca.gov/funding/hhap",
  },
  {
    id: "hhap-4-bay",
    program: "HHAP Round 4",
    jurisdiction: "Bay Area CoCs",
    allocated: 267000000,
    reportingDate: "2023-09",
    sourceUrl: "https://www.hcd.ca.gov/funding/hhap",
  },
  {
    id: "hhap-5-bay",
    program: "HHAP Round 5",
    jurisdiction: "Bay Area CoCs",
    allocated: 220000000,
    reportingDate: "2024-06",
    sourceUrl: "https://www.hcd.ca.gov/funding/hhap",
  },

  // County / city homelessness lines (adopted budgets)
  {
    id: "sf-hsh-2425",
    program: "HSH Department Budget FY24-25",
    jurisdiction: "San Francisco",
    allocated: 846300000,
    reportingDate: "2024-07",
    sourceUrl: "https://www.sf.gov/reports--september-2024--hsh-budget-fiscal-year-2024-2026",
    note: "Adopted operating budget. Official figure $846.3 million.",
  },
  {
    id: "sf-hsh-2526",
    program: "HSH Department Budget FY25-26",
    jurisdiction: "San Francisco",
    allocated: 785600000,
    reportingDate: "2025-07",
    sourceUrl: "https://www.sf.gov/reports--december-2024--hsh-budget-fiscal-year-2025-2027",
    note: "Adopted July 2025. Two-year package also includes $705.2M for FY26-27. Housing is the largest program category in the two-year total ($818.1M housing across both years).",
  },
  {
    id: "alameda-2425",
    program: "Homelessness Services Budget FY24-25",
    jurisdiction: "Alameda",
    allocated: 251000000,
    reportingDate: "2024-07",
    sourceUrl: "https://homelessness.acgov.org/",
  },
  {
    id: "sccc-osh-2425",
    program: "Office of Supportive Housing FY24-25",
    jurisdiction: "Santa Clara",
    allocated: 355000000,
    peopleServed: 12800,
    reportingDate: "2024-07",
    sourceUrl: "https://osh.sccgov.org/",
  },
  {
    id: "smc-2425",
    program: "Homelessness Program FY24-25",
    jurisdiction: "San Mateo",
    allocated: 92000000,
    reportingDate: "2024-07",
    sourceUrl: "https://www.smcgov.org/hsa/homeless",
  },
  {
    id: "cc-h3-2425",
    program: "H3 Homeless Services FY24-25",
    jurisdiction: "Contra Costa",
    allocated: 65000000,
    reportingDate: "2024-07",
    sourceUrl: "https://cchealth.org/h3/",
  },
];

export const SPEND_TOTAL = SPEND_ROWS.reduce((a, r) => a + r.allocated, 0);
export const HHAP_HOMEKEY_TOTAL = SPEND_ROWS.filter(
  (r) => r.program.startsWith("HHAP") || r.program.startsWith("Homekey"),
).reduce((a, r) => a + r.allocated, 0);
