/**
 * Local 2026 Point-in-Time notes for Bay Area counties that had released
 * official results by 24 July 2026.
 *
 * These figures are taken from the SF Chronicle regional synthesis of the
 * county releases (24 July 2026) and the project’s own Breaking Development
 * BE-2026-07-24-031. They are **not** part of the standardized HUD CoC
 * series in pit-counts.ts. Methodology, timing, and enumeration practice
 * differ across counties; San Francisco changed its 2026 enumeration to a
 * morning count. Treat every number as a local estimate, not a finalized
 * comparable census.
 *
 * Alameda was corrected against the county initial-results sheet on 19 October 2026
 * and confirmed against the county's full 2026 PIT report on 28 October 2026.
 * Other county entries retain their July verification dates.
 * Source of record for the remaining entries:
 * https://www.sfchronicle.com/bayarea/article/homelessness-decline-san-mateo-rise-22354832.php
 *
 * Counties still pending release as of that date: Marin, Solano, Santa Clara.
 */

export type Local2026Status = "released" | "pending" | "not-reported";

export interface LocalPit2026Note {
  county: string;
  slug: string;
  status: Local2026Status;
  total?: number;
  priorComparator?: string;
  directionNote?: string;
  methodologyNote?: string;
  sourceLabel: string;
  sourceUrl: string;
  asOf: string;
}

export const PIT_LOCAL_2026: LocalPit2026Note[] = [
  {
    county: "Alameda",
    slug: "alameda",
    status: "released",
    total: 8201,
    priorComparator: "9,450 (2024)",
    directionNote:
      "The full county report (October 2026) confirms a 13% decline from 2024: 5,202 unsheltered (down 18%) and 2,999 sheltered (down about 3%).",
    methodologyNote:
      "Sheltered count for the night of January 21, 2026; unsheltered enumeration the morning of January 22 (the report uses both dates). Single-night estimate, not a census or causal evaluation. The survey was extended to sheltered people for the first time, and the chronic-homelessness method changed between 2024 and 2026. Corrected October 19 from 9,200 (COR-006); confirmed against the full report October 28.",
    sourceLabel: "Alameda County 2026 Point-in-Time Count report (full report)",
    sourceUrl:
      "https://weblink.alamedacountyca.gov/ACHHS/DocView.aspx?id=2520&dbid=0&repo=ACH-DocumentLibrary",
    asOf: "2026-10-28",
  },
  {
    county: "Contra Costa",
    slug: "contra-costa",
    status: "released",
    total: 2260,
    priorComparator: "~2,120 (2025 low); peak near 3,100 in 2022",
    directionNote:
      "Remained below the 2022 peak but rose from the 2025 low.",
    methodologyNote:
      "Single-night January count. Local release; not yet standardized into the HUD CoC series.",
    sourceLabel: "SF Chronicle synthesis of Contra Costa County release",
    sourceUrl:
      "https://www.sfchronicle.com/bayarea/article/homelessness-decline-san-mateo-rise-22354832.php",
    asOf: "2026-07-24",
  },
  {
    county: "Napa",
    slug: "napa",
    status: "released",
    total: 428,
    priorComparator: "414 (2024)",
    directionNote: "Slight increase from 2024.",
    methodologyNote:
      "Single-night January count. Local release; not yet standardized into the HUD CoC series.",
    sourceLabel: "SF Chronicle synthesis of Napa County release",
    sourceUrl:
      "https://www.sfchronicle.com/bayarea/article/homelessness-decline-san-mateo-rise-22354832.php",
    asOf: "2026-07-24",
  },
  {
    county: "San Mateo",
    slug: "san-mateo",
    status: "released",
    total: 2200,
    priorComparator: "just over 2,100 (2024)",
    directionNote: "Slight increase from 2024.",
    methodologyNote:
      "Single-night January count. Local release; not yet standardized into the HUD CoC series.",
    sourceLabel: "SF Chronicle synthesis of San Mateo County release",
    sourceUrl:
      "https://www.sfchronicle.com/bayarea/article/homelessness-decline-san-mateo-rise-22354832.php",
    asOf: "2026-07-24",
  },
  {
    county: "Sonoma",
    slug: "sonoma",
    status: "released",
    total: 1951,
    priorComparator: "1,952 (2025); ~2,890 (2022)",
    directionNote:
      "Essentially flat from 2025 after a larger multi-year decline.",
    methodologyNote:
      "Single-night January count. Local release; not yet standardized into the HUD CoC series.",
    sourceLabel: "SF Chronicle synthesis of Sonoma County release",
    sourceUrl:
      "https://www.sfchronicle.com/bayarea/article/homelessness-decline-san-mateo-rise-22354832.php",
    asOf: "2026-07-24",
  },
  {
    county: "San Francisco",
    slug: "san-francisco",
    status: "released",
    // Exact county total not extracted as a standalone figure in the
    // Chronicle synthesis; included in the six-county regional total.
    directionNote:
      "Part of the six-county regional synthesis (~23,000). Exact standalone total requires the final SF methodology appendix.",
    methodologyNote:
      "2026 enumeration shifted to a morning count (change from prior night counts). Comparability with earlier SF cycles requires the official methodology note.",
    sourceLabel: "SF Chronicle synthesis of San Francisco release",
    sourceUrl:
      "https://www.sfchronicle.com/bayarea/article/homelessness-decline-san-mateo-rise-22354832.php",
    asOf: "2026-07-24",
  },
  {
    county: "Marin",
    slug: "marin",
    status: "pending",
    directionNote: "Count held; official results not yet released as of 24 July 2026.",
    sourceLabel: "SF Chronicle regional synthesis",
    sourceUrl:
      "https://www.sfchronicle.com/bayarea/article/homelessness-decline-san-mateo-rise-22354832.php",
    asOf: "2026-07-24",
  },
  {
    county: "Solano",
    slug: "solano",
    status: "pending",
    directionNote: "Count held; official results not yet released as of 24 July 2026.",
    sourceLabel: "SF Chronicle regional synthesis",
    sourceUrl:
      "https://www.sfchronicle.com/bayarea/article/homelessness-decline-san-mateo-rise-22354832.php",
    asOf: "2026-07-24",
  },
  {
    county: "Santa Clara",
    slug: "santa-clara",
    status: "pending",
    directionNote: "Official 2026 results not yet included in the 24 July 2026 regional synthesis.",
    sourceLabel: "SF Chronicle regional synthesis",
    sourceUrl:
      "https://www.sfchronicle.com/bayarea/article/homelessness-decline-san-mateo-rise-22354832.php",
    asOf: "2026-07-24",
  },
];

export function local2026BySlug(slug: string): LocalPit2026Note | undefined {
  return PIT_LOCAL_2026.find((n) => n.slug === slug);
}

/** Six-county regional total reported in the same synthesis. */
export const REGIONAL_2026_SYNTHESIS = {
  totalApprox: 23000,
  priorApprox: 25700,
  countiesIncluded: [
    "Alameda",
    "Contra Costa",
    "Napa",
    "San Francisco",
    "San Mateo",
    "Sonoma",
  ],
  asOf: "2026-07-24",
  sourceUrl:
    "https://www.sfchronicle.com/bayarea/article/homelessness-decline-san-mateo-rise-22354832.php",
  caveat:
    "PIT estimates, not a complete census or causal evaluation. County methods and schedules differ; San Francisco changed enumeration timing.",
} as const;
