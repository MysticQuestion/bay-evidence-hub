// Standardized Point-in-Time (PIT) person counts for nine Bay Area Continuums of Care.
//
// Every value below comes from HUD's 2007–2024 Point-in-Time Estimates by CoC
// workbook. Local county reports are valuable contextual sources, but they are not
// numerically combined with this federal comparison series because county and CoC
// geography, shelter categories, timing, and local reporting conventions can differ.
//
// "County" is a reader-facing label. `cocCode` and `PIT_COC_NAMES` identify the
// underlying federal reporting geography. HUD labels CA-500's 2024 record as a
// "Sheltered-Only Count"; the workbook still contains an unsheltered estimate and
// overall total, so that row must not be interpreted as a newly enumerated full count.

import type { County } from "@/lib/sources";

export const HUD_PIT_WORKBOOK_URL =
  "https://www.huduser.gov/portal/sites/default/files/xls/2007-2024-PIT-Counts-by-CoC.xlsb";

export const HUD_AHAR_2024_URL =
  "https://www.huduser.gov/portal/datasets/ahar/2024-ahar-part-1-pit-estimates-of-homelessness-in-the-us.html";

export type PitCocCode =
  | "CA-500"
  | "CA-501"
  | "CA-502"
  | "CA-504"
  | "CA-505"
  | "CA-507"
  | "CA-512"
  | "CA-517"
  | "CA-518";

export type PitCountType = "Sheltered and Unsheltered Count" | "Sheltered-Only Count";

export const PIT_COC_NAMES: Record<PitCocCode, string> = {
  "CA-500": "San Jose/Santa Clara City & County CoC",
  "CA-501": "San Francisco CoC",
  "CA-502": "Oakland, Berkeley/Alameda County CoC",
  "CA-504": "Santa Rosa, Petaluma/Sonoma County CoC",
  "CA-505": "Richmond/Contra Costa County CoC",
  "CA-507": "Marin County CoC",
  "CA-512": "Daly/San Mateo County CoC",
  "CA-517": "Napa City & County CoC",
  "CA-518": "Vallejo/Solano County CoC",
};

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
  cocCode: PitCocCode;
  year: number;
  countType: PitCountType;
  emergencyShelter: number;
  transitionalHousing: number;
  safeHaven: number;
  sheltered: number;
  unsheltered: number;
  total: number;
  sourceUrl: string;
}

function hudCocReportUrl(cocCode: PitCocCode, year: number): string {
  return `https://files.hudexchange.info/reports/published/CoC_PopSub_CoC_${cocCode}-${year}_CA_${year}.pdf`;
}

const records: Omit<PitRow, "sourceUrl">[] = [
  {
    county: "Santa Clara",
    cocCode: "CA-500",
    year: 2017,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 1140,
    transitionalHousing: 806,
    safeHaven: 0,
    sheltered: 1946,
    unsheltered: 5448,
    total: 7394,
  },
  {
    county: "San Francisco",
    cocCode: "CA-501",
    year: 2017,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 2056,
    transitionalHousing: 434,
    safeHaven: 15,
    sheltered: 2505,
    unsheltered: 4353,
    total: 6858,
  },
  {
    county: "Alameda",
    cocCode: "CA-502",
    year: 2017,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 1022,
    transitionalHousing: 744,
    safeHaven: 0,
    sheltered: 1766,
    unsheltered: 3863,
    total: 5629,
  },
  {
    county: "Sonoma",
    cocCode: "CA-504",
    year: 2017,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 655,
    transitionalHousing: 333,
    safeHaven: 0,
    sheltered: 988,
    unsheltered: 1847,
    total: 2835,
  },
  {
    county: "Contra Costa",
    cocCode: "CA-505",
    year: 2017,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 502,
    transitionalHousing: 194,
    safeHaven: 0,
    sheltered: 696,
    unsheltered: 911,
    total: 1607,
  },
  {
    county: "Marin",
    cocCode: "CA-507",
    year: 2017,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 226,
    transitionalHousing: 183,
    safeHaven: 0,
    sheltered: 409,
    unsheltered: 708,
    total: 1117,
  },
  {
    county: "San Mateo",
    cocCode: "CA-512",
    year: 2017,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 211,
    transitionalHousing: 405,
    safeHaven: 0,
    sheltered: 616,
    unsheltered: 637,
    total: 1253,
  },
  {
    county: "Napa",
    cocCode: "CA-517",
    year: 2017,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 148,
    transitionalHousing: 51,
    safeHaven: 0,
    sheltered: 199,
    unsheltered: 116,
    total: 315,
  },
  {
    county: "Solano",
    cocCode: "CA-518",
    year: 2017,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 132,
    transitionalHousing: 183,
    safeHaven: 0,
    sheltered: 315,
    unsheltered: 917,
    total: 1232,
  },
  {
    county: "Santa Clara",
    cocCode: "CA-500",
    year: 2019,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 1080,
    transitionalHousing: 687,
    safeHaven: 17,
    sheltered: 1784,
    unsheltered: 7922,
    total: 9706,
  },
  {
    county: "San Francisco",
    cocCode: "CA-501",
    year: 2019,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 2412,
    transitionalHousing: 425,
    safeHaven: 18,
    sheltered: 2855,
    unsheltered: 5180,
    total: 8035,
  },
  {
    county: "Alameda",
    cocCode: "CA-502",
    year: 2019,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 1163,
    transitionalHousing: 519,
    safeHaven: 28,
    sheltered: 1710,
    unsheltered: 6312,
    total: 8022,
  },
  {
    county: "Sonoma",
    cocCode: "CA-504",
    year: 2019,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 728,
    transitionalHousing: 266,
    safeHaven: 0,
    sheltered: 994,
    unsheltered: 1957,
    total: 2951,
  },
  {
    county: "Contra Costa",
    cocCode: "CA-505",
    year: 2019,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 518,
    transitionalHousing: 150,
    safeHaven: 0,
    sheltered: 668,
    unsheltered: 1627,
    total: 2295,
  },
  {
    county: "Marin",
    cocCode: "CA-507",
    year: 2019,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 172,
    transitionalHousing: 154,
    safeHaven: 0,
    sheltered: 326,
    unsheltered: 708,
    total: 1034,
  },
  {
    county: "San Mateo",
    cocCode: "CA-512",
    year: 2019,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 266,
    transitionalHousing: 345,
    safeHaven: 0,
    sheltered: 611,
    unsheltered: 901,
    total: 1512,
  },
  {
    county: "Napa",
    cocCode: "CA-517",
    year: 2019,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 132,
    transitionalHousing: 40,
    safeHaven: 0,
    sheltered: 172,
    unsheltered: 150,
    total: 322,
  },
  {
    county: "Solano",
    cocCode: "CA-518",
    year: 2019,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 138,
    transitionalHousing: 81,
    safeHaven: 0,
    sheltered: 219,
    unsheltered: 932,
    total: 1151,
  },
  {
    county: "Santa Clara",
    cocCode: "CA-500",
    year: 2022,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 2004,
    transitionalHousing: 306,
    safeHaven: 10,
    sheltered: 2320,
    unsheltered: 7708,
    total: 10028,
  },
  {
    county: "San Francisco",
    cocCode: "CA-501",
    year: 2022,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 2933,
    transitionalHousing: 424,
    safeHaven: 0,
    sheltered: 3357,
    unsheltered: 4397,
    total: 7754,
  },
  {
    county: "Alameda",
    cocCode: "CA-502",
    year: 2022,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 2075,
    transitionalHousing: 513,
    safeHaven: 24,
    sheltered: 2612,
    unsheltered: 7135,
    total: 9747,
  },
  {
    county: "Sonoma",
    cocCode: "CA-504",
    year: 2022,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 575,
    transitionalHousing: 230,
    safeHaven: 0,
    sheltered: 805,
    unsheltered: 2088,
    total: 2893,
  },
  {
    county: "Contra Costa",
    cocCode: "CA-505",
    year: 2022,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 632,
    transitionalHousing: 132,
    safeHaven: 0,
    sheltered: 764,
    unsheltered: 2329,
    total: 3093,
  },
  {
    county: "Marin",
    cocCode: "CA-507",
    year: 2022,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 159,
    transitionalHousing: 132,
    safeHaven: 0,
    sheltered: 291,
    unsheltered: 830,
    total: 1121,
  },
  {
    county: "San Mateo",
    cocCode: "CA-512",
    year: 2022,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 582,
    transitionalHousing: 134,
    safeHaven: 0,
    sheltered: 716,
    unsheltered: 1092,
    total: 1808,
  },
  {
    county: "Napa",
    cocCode: "CA-517",
    year: 2022,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 113,
    transitionalHousing: 16,
    safeHaven: 0,
    sheltered: 129,
    unsheltered: 366,
    total: 495,
  },
  {
    county: "Solano",
    cocCode: "CA-518",
    year: 2022,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 125,
    transitionalHousing: 134,
    safeHaven: 0,
    sheltered: 259,
    unsheltered: 920,
    total: 1179,
  },
  {
    county: "Santa Clara",
    cocCode: "CA-500",
    year: 2024,
    countType: "Sheltered-Only Count",
    emergencyShelter: 2691,
    transitionalHousing: 298,
    safeHaven: 4,
    sheltered: 2993,
    unsheltered: 7401,
    total: 10394,
  },
  {
    county: "San Francisco",
    cocCode: "CA-501",
    year: 2024,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 3644,
    transitionalHousing: 325,
    safeHaven: 0,
    sheltered: 3969,
    unsheltered: 4354,
    total: 8323,
  },
  {
    county: "Alameda",
    cocCode: "CA-502",
    year: 2024,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 2271,
    transitionalHousing: 825,
    safeHaven: 11,
    sheltered: 3107,
    unsheltered: 6343,
    total: 9450,
  },
  {
    county: "Sonoma",
    cocCode: "CA-504",
    year: 2024,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 748,
    transitionalHousing: 197,
    safeHaven: 0,
    sheltered: 945,
    unsheltered: 1577,
    total: 2522,
  },
  {
    county: "Contra Costa",
    cocCode: "CA-505",
    year: 2024,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 685,
    transitionalHousing: 199,
    safeHaven: 0,
    sheltered: 884,
    unsheltered: 1959,
    total: 2843,
  },
  {
    county: "Marin",
    cocCode: "CA-507",
    year: 2024,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 186,
    transitionalHousing: 116,
    safeHaven: 0,
    sheltered: 302,
    unsheltered: 788,
    total: 1090,
  },
  {
    county: "San Mateo",
    cocCode: "CA-512",
    year: 2024,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 837,
    transitionalHousing: 148,
    safeHaven: 0,
    sheltered: 985,
    unsheltered: 1145,
    total: 2130,
  },
  {
    county: "Napa",
    cocCode: "CA-517",
    year: 2024,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 184,
    transitionalHousing: 27,
    safeHaven: 0,
    sheltered: 211,
    unsheltered: 203,
    total: 414,
  },
  {
    county: "Solano",
    cocCode: "CA-518",
    year: 2024,
    countType: "Sheltered and Unsheltered Count",
    emergencyShelter: 169,
    transitionalHousing: 120,
    safeHaven: 0,
    sheltered: 289,
    unsheltered: 1436,
    total: 1725,
  },
];

export const PIT_COUNTS: PitRow[] = records.map((record) => ({
  ...record,
  sourceUrl: hudCocReportUrl(record.cocCode, record.year),
}));

export const PIT_YEARS = Array.from(new Set(PIT_COUNTS.map((row) => row.year))).sort();
export const PIT_COUNTIES = Array.from(new Set(PIT_COUNTS.map((row) => row.county)));

export function pitByYear() {
  const out: Record<number, Record<string, number>> = {};
  for (const year of PIT_YEARS) {
    out[year] = { year } as unknown as Record<string, number>;
  }
  for (const row of PIT_COUNTS) {
    out[row.year][row.county] = row.total;
  }
  return PIT_YEARS.map((year) => out[year]);
}

export function pitLatestByCounty() {
  const latest = Math.max(...PIT_YEARS);
  return PIT_COUNTS.filter((row) => row.year === latest).sort(
    (a, b) => b.total - a.total,
  );
}

export function pitRegionalTotal(year: number) {
  return PIT_COUNTS.filter((row) => row.year === year).reduce(
    (acc, row) => ({
      sheltered: acc.sheltered + row.sheltered,
      unsheltered: acc.unsheltered + row.unsheltered,
      total: acc.total + row.total,
    }),
    { sheltered: 0, unsheltered: 0, total: 0 },
  );
}
