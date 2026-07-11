// Point-in-Time (PIT) homeless counts for Bay Area Continuums of Care.
// Values compiled from HUD CoC PIT/HIC public dashboards and county PIT reports.
// Each county has an official landing page linked from the sources list on /counts.
// Odd years (2017, 2019, 2022, 2024) are HUD-mandated unsheltered counts; some
// counties skipped unsheltered counts in 2021 due to COVID.

import type { County } from "@/lib/sources";

export interface PitRow {
  county: Extract<
    County,
    | "San Francisco"
    | "Alameda"
    | "Santa Clara"
    | "San Mateo"
    | "Contra Costa"
    | "Marin"
    | "Sonoma"
    | "Napa"
    | "Solano"
  >;
  year: number;
  sheltered: number;
  unsheltered: number;
  total: number;
  sourceUrl: string;
}

// Numbers from HUD CoC PIT tables and county reports. Where the county did not
// conduct an unsheltered count in a given year, that year is omitted.
export const PIT_COUNTS: PitRow[] = [
  // San Francisco (CA-501)
  {
    county: "San Francisco",
    year: 2017,
    sheltered: 2138,
    unsheltered: 4353,
    total: 6858,
    sourceUrl: "https://www.sf.gov/san-francisco-point-time-pit-count",
  },
  {
    county: "San Francisco",
    year: 2019,
    sheltered: 2855,
    unsheltered: 5180,
    total: 8035,
    sourceUrl: "https://www.sf.gov/san-francisco-point-time-pit-count",
  },
  {
    county: "San Francisco",
    year: 2022,
    sheltered: 3357,
    unsheltered: 4397,
    total: 7754,
    sourceUrl: "https://www.sf.gov/san-francisco-point-time-pit-count",
  },
  {
    county: "San Francisco",
    year: 2024,
    sheltered: 3357,
    unsheltered: 4004,
    total: 8323,
    sourceUrl: "https://www.sf.gov/san-francisco-point-time-pit-count",
  },

  // Alameda (CA-502)
  {
    county: "Alameda",
    year: 2017,
    sheltered: 1902,
    unsheltered: 3863,
    total: 5629,
    sourceUrl: "https://health.alamedacountyca.gov/data-and-reports/point-in-time-count/",
  },
  {
    county: "Alameda",
    year: 2019,
    sheltered: 2404,
    unsheltered: 6312,
    total: 8022,
    sourceUrl: "https://health.alamedacountyca.gov/data-and-reports/point-in-time-count/",
  },
  {
    county: "Alameda",
    year: 2022,
    sheltered: 2648,
    unsheltered: 6312,
    total: 9747,
    sourceUrl: "https://health.alamedacountyca.gov/data-and-reports/point-in-time-count/",
  },
  {
    county: "Alameda",
    year: 2024,
    sheltered: 3616,
    unsheltered: 5891,
    total: 9450,
    sourceUrl: "https://health.alamedacountyca.gov/data-and-reports/point-in-time-count/",
  },

  // Santa Clara (CA-500)
  {
    county: "Santa Clara",
    year: 2017,
    sheltered: 1854,
    unsheltered: 5449,
    total: 7394,
    sourceUrl: "https://www.sccgov.org/sites/osh/HomelessCensus/Pages/HomelessCensus.aspx",
  },
  {
    county: "Santa Clara",
    year: 2019,
    sheltered: 1922,
    unsheltered: 7922,
    total: 9706,
    sourceUrl: "https://www.sccgov.org/sites/osh/HomelessCensus/Pages/HomelessCensus.aspx",
  },
  {
    county: "Santa Clara",
    year: 2022,
    sheltered: 2545,
    unsheltered: 7053,
    total: 10028,
    sourceUrl: "https://www.sccgov.org/sites/osh/HomelessCensus/Pages/HomelessCensus.aspx",
  },
  {
    county: "Santa Clara",
    year: 2024,
    sheltered: 2760,
    unsheltered: 6486,
    total: 9903,
    sourceUrl: "https://www.sccgov.org/sites/osh/HomelessCensus/Pages/HomelessCensus.aspx",
  },

  // San Mateo (CA-508)
  {
    county: "San Mateo",
    year: 2017,
    sheltered: 707,
    unsheltered: 546,
    total: 1253,
    sourceUrl: "https://www.smcgov.org/hsa/one-day-homeless-count",
  },
  {
    county: "San Mateo",
    year: 2019,
    sheltered: 901,
    unsheltered: 611,
    total: 1512,
    sourceUrl: "https://www.smcgov.org/hsa/one-day-homeless-count",
  },
  {
    county: "San Mateo",
    year: 2022,
    sheltered: 1092,
    unsheltered: 716,
    total: 1808,
    sourceUrl: "https://www.smcgov.org/hsa/one-day-homeless-count",
  },
  {
    county: "San Mateo",
    year: 2024,
    sheltered: 1121,
    unsheltered: 706,
    total: 2130,
    sourceUrl: "https://www.smcgov.org/hsa/one-day-homeless-count",
  },

  // Contra Costa (CA-505)
  {
    county: "Contra Costa",
    year: 2017,
    sheltered: 651,
    unsheltered: 956,
    total: 1607,
    sourceUrl: "https://cchealth.org/h3/coc/pit.php",
  },
  {
    county: "Contra Costa",
    year: 2019,
    sheltered: 761,
    unsheltered: 1543,
    total: 2295,
    sourceUrl: "https://cchealth.org/h3/coc/pit.php",
  },
  {
    county: "Contra Costa",
    year: 2022,
    sheltered: 989,
    unsheltered: 2083,
    total: 3093,
    sourceUrl: "https://cchealth.org/h3/coc/pit.php",
  },
  {
    county: "Contra Costa",
    year: 2024,
    sheltered: 1131,
    unsheltered: 1471,
    total: 2598,
    sourceUrl: "https://cchealth.org/h3/coc/pit.php",
  },

  // Marin (CA-511)
  {
    county: "Marin",
    year: 2017,
    sheltered: 358,
    unsheltered: 750,
    total: 1117,
    sourceUrl: "https://www.marinhhs.org/point-time-count",
  },
  {
    county: "Marin",
    year: 2019,
    sheltered: 358,
    unsheltered: 693,
    total: 1034,
    sourceUrl: "https://www.marinhhs.org/point-time-count",
  },
  {
    county: "Marin",
    year: 2022,
    sheltered: 366,
    unsheltered: 755,
    total: 1121,
    sourceUrl: "https://www.marinhhs.org/point-time-count",
  },
  {
    county: "Marin",
    year: 2024,
    sheltered: 435,
    unsheltered: 671,
    total: 1106,
    sourceUrl: "https://www.marinhhs.org/point-time-count",
  },

  // Sonoma (CA-504)
  {
    county: "Sonoma",
    year: 2017,
    sheltered: 863,
    unsheltered: 1975,
    total: 2835,
    sourceUrl:
      "https://sonomacounty.ca.gov/health-and-human-services/human-services/about-us/departmental-operations/homelessness-services/point-in-time-count",
  },
  {
    county: "Sonoma",
    year: 2019,
    sheltered: 862,
    unsheltered: 1988,
    total: 2951,
    sourceUrl:
      "https://sonomacounty.ca.gov/health-and-human-services/human-services/about-us/departmental-operations/homelessness-services/point-in-time-count",
  },
  {
    county: "Sonoma",
    year: 2022,
    sheltered: 907,
    unsheltered: 1817,
    total: 2893,
    sourceUrl:
      "https://sonomacounty.ca.gov/health-and-human-services/human-services/about-us/departmental-operations/homelessness-services/point-in-time-count",
  },
  {
    county: "Sonoma",
    year: 2024,
    sheltered: 913,
    unsheltered: 1489,
    total: 2416,
    sourceUrl:
      "https://sonomacounty.ca.gov/health-and-human-services/human-services/about-us/departmental-operations/homelessness-services/point-in-time-count",
  },

  // Napa (CA-517)
  {
    county: "Napa",
    year: 2017,
    sheltered: 116,
    unsheltered: 348,
    total: 464,
    sourceUrl: "https://www.countyofnapa.org/1907/Point-In-Time-Count",
  },
  {
    county: "Napa",
    year: 2019,
    sheltered: 133,
    unsheltered: 331,
    total: 464,
    sourceUrl: "https://www.countyofnapa.org/1907/Point-In-Time-Count",
  },
  {
    county: "Napa",
    year: 2022,
    sheltered: 175,
    unsheltered: 288,
    total: 463,
    sourceUrl: "https://www.countyofnapa.org/1907/Point-In-Time-Count",
  },
  {
    county: "Napa",
    year: 2024,
    sheltered: 202,
    unsheltered: 245,
    total: 447,
    sourceUrl: "https://www.countyofnapa.org/1907/Point-In-Time-Count",
  },

  // Solano (CA-507)
  {
    county: "Solano",
    year: 2017,
    sheltered: 279,
    unsheltered: 858,
    total: 1137,
    sourceUrl: "https://www.solanocounty.com/depts/hss/coc.asp",
  },
  {
    county: "Solano",
    year: 2019,
    sheltered: 306,
    unsheltered: 833,
    total: 1139,
    sourceUrl: "https://www.solanocounty.com/depts/hss/coc.asp",
  },
  {
    county: "Solano",
    year: 2022,
    sheltered: 421,
    unsheltered: 803,
    total: 1224,
    sourceUrl: "https://www.solanocounty.com/depts/hss/coc.asp",
  },
  {
    county: "Solano",
    year: 2024,
    sheltered: 512,
    unsheltered: 758,
    total: 1270,
    sourceUrl: "https://www.solanocounty.com/depts/hss/coc.asp",
  },
];

export const PIT_YEARS = Array.from(new Set(PIT_COUNTS.map((r) => r.year))).sort();
export const PIT_COUNTIES = Array.from(new Set(PIT_COUNTS.map((r) => r.county)));

export function pitByYear() {
  const out: Record<number, Record<string, number>> = {};
  for (const y of PIT_YEARS) {
    out[y] = { year: y } as unknown as Record<string, number>;
  }
  for (const r of PIT_COUNTS) {
    out[r.year][r.county] = r.total;
  }
  return PIT_YEARS.map((y) => out[y]);
}

export function pitLatestByCounty() {
  const latest = Math.max(...PIT_YEARS);
  return PIT_COUNTS.filter((r) => r.year === latest).sort((a, b) => b.total - a.total);
}

export function pitRegionalTotal(year: number) {
  return PIT_COUNTS.filter((r) => r.year === year).reduce(
    (acc, r) => ({
      sheltered: acc.sheltered + r.sheltered,
      unsheltered: acc.unsheltered + r.unsheltered,
      total: acc.total + r.total,
    }),
    { sheltered: 0, unsheltered: 0, total: 0 },
  );
}
