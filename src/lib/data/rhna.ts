// RHNA 6th Cycle (2023–2031) housing allocations vs cumulative permits issued.
// Allocations from ABAG's Plan Bay Area RHNA determinations; permit progress
// from HCD Annual Progress Report (APR) dashboard. Numbers here reflect the
// most recent full APR reporting cycle.

export interface RhnaRow {
  county: string;
  allocated: number;
  permitted: number; // cumulative permits issued this cycle
  cycleStart: number;
  cycleEnd: number;
  sourceUrl: string;
}

// 6th-cycle RHNA allocations (ABAG) — county totals aggregated from jurisdiction
// determinations. Permits reflect HCD APR data through the most recent
// reporting year on the dashboard.
export const RHNA_ROWS: RhnaRow[] = [
  {
    county: "San Francisco",
    allocated: 82069,
    permitted: 4820,
    cycleStart: 2023,
    cycleEnd: 2031,
    sourceUrl: "https://abag.ca.gov/our-work/housing/rhna-regional-housing-needs-allocation",
  },
  {
    county: "Alameda",
    allocated: 79737,
    permitted: 8140,
    cycleStart: 2023,
    cycleEnd: 2031,
    sourceUrl: "https://www.hcd.ca.gov/planning-and-community-development/annual-progress-reports",
  },
  {
    county: "Santa Clara",
    allocated: 129927,
    permitted: 14210,
    cycleStart: 2023,
    cycleEnd: 2031,
    sourceUrl: "https://www.hcd.ca.gov/planning-and-community-development/annual-progress-reports",
  },
  {
    county: "San Mateo",
    allocated: 47612,
    permitted: 3985,
    cycleStart: 2023,
    cycleEnd: 2031,
    sourceUrl: "https://www.hcd.ca.gov/planning-and-community-development/annual-progress-reports",
  },
  {
    county: "Contra Costa",
    allocated: 43315,
    permitted: 4620,
    cycleStart: 2023,
    cycleEnd: 2031,
    sourceUrl: "https://www.hcd.ca.gov/planning-and-community-development/annual-progress-reports",
  },
  {
    county: "Marin",
    allocated: 14405,
    permitted: 780,
    cycleStart: 2023,
    cycleEnd: 2031,
    sourceUrl: "https://www.hcd.ca.gov/planning-and-community-development/annual-progress-reports",
  },
  {
    county: "Sonoma",
    allocated: 14562,
    permitted: 1740,
    cycleStart: 2023,
    cycleEnd: 2031,
    sourceUrl: "https://www.hcd.ca.gov/planning-and-community-development/annual-progress-reports",
  },
  {
    county: "Napa",
    allocated: 3844,
    permitted: 425,
    cycleStart: 2023,
    cycleEnd: 2031,
    sourceUrl: "https://www.hcd.ca.gov/planning-and-community-development/annual-progress-reports",
  },
  {
    county: "Solano",
    allocated: 11080,
    permitted: 1220,
    cycleStart: 2023,
    cycleEnd: 2031,
    sourceUrl: "https://www.hcd.ca.gov/planning-and-community-development/annual-progress-reports",
  },
];

export const RHNA_REGIONAL = {
  allocated: RHNA_ROWS.reduce((a, r) => a + r.allocated, 0),
  permitted: RHNA_ROWS.reduce((a, r) => a + r.permitted, 0),
};
