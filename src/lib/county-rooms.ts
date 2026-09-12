export interface CountyRoom {
  slug: string;
  name: string;
  officialDataUrl: string;
  officialDataLabel: string;
  geographyNote: string;
  methodologyNote: string;
  coverageGaps: string[];
  publicRecordTargets: string[];
}

export const COUNTY_ROOMS: CountyRoom[] = [
  {
    slug: "alameda",
    name: "Alameda County",
    officialDataUrl: "https://health.alamedacountyca.gov/data-and-reports/point-in-time-count/",
    officialDataLabel: "Alameda County Point-in-Time Count Hub",
    geographyNote:
      "Includes Oakland, Berkeley, Emeryville, the Tri-Valley, and other municipalities with substantially different housing markets, shelter infrastructure, and enforcement practices.",
    methodologyNote:
      "Compare PIT cycles with explicit year labels and read count changes alongside shelter, housing-placement, HMIS flow, and intra-county geographic trends.",
    coverageGaps: [
      "Cross-city displacement pathways",
      "Measure W contract-level outcomes",
      "Vehicle homelessness",
      "Durable housing retention across providers",
    ],
    publicRecordTargets: [
      "Measure W awards and amendments",
      "Provider performance reports",
      "HMIS outcome definitions",
      "Encampment operation destinations",
    ],
  },
  {
    slug: "contra-costa",
    name: "Contra Costa County",
    officialDataUrl:
      "https://together.cchealth.org/news-updates/news_feed/homeless-count-sees-25-percent-drop-from-a-year-ago",
    officialDataLabel: "Contra Costa Health Count Reporting",
    geographyNote:
      "A geographically diverse county spanning inner-ring communities, industrial corridors, suburban municipalities, and more affluent jurisdictions.",
    methodologyNote:
      "County-level trends should be separated from municipal distribution and interpreted alongside service geography and housing production.",
    coverageGaps: [
      "City-level service burden",
      "Cross-county mobility",
      "Shelter access by subregion",
      "Prevention program durability",
    ],
    publicRecordTargets: [
      "Program contracts",
      "Shelter utilization",
      "Outreach outcomes",
      "Prevention assistance cohorts",
    ],
  },
  {
    slug: "marin",
    name: "Marin County",
    officialDataUrl:
      "https://hhs.marincounty.gov/divisions/homelessness-and-coordinated-care/read-surveys-and-reports",
    officialDataLabel: "Marin Homelessness Surveys and Reports",
    geographyNote:
      "A high-cost county where homelessness and service access must be examined alongside limited affordable housing supply and uneven municipal capacity.",
    methodologyNote:
      "Small-population changes can produce large percentage swings; preserve denominators and methodology notes.",
    coverageGaps: [
      "Hidden homelessness",
      "Vehicle residency",
      "Municipal responsibility distribution",
      "Affordable housing pipeline outcomes",
    ],
    publicRecordTargets: [
      "Coordinated-entry wait times",
      "Voucher lease-up",
      "Safe parking utilization",
      "Housing retention",
    ],
  },
  {
    slug: "napa",
    name: "Napa County",
    officialDataUrl: "https://www.napacounty.gov/m/newsflash/Home/Detail/732",
    officialDataLabel: "Napa County PIT Count Reporting",
    geographyNote:
      "Research should connect high housing costs, tourism labor markets, disaster exposure, and a smaller service system.",
    methodologyNote:
      "Pair PIT findings with disaster displacement, workforce housing, shelter capacity, and annual service data where available.",
    coverageGaps: [
      "Disaster-linked housing instability",
      "Seasonal and service labor vulnerability",
      "Hidden homelessness",
      "Cross-county service mobility",
    ],
    publicRecordTargets: [
      "Shelter operations",
      "Prevention spending",
      "Disaster rehousing",
      "Voucher and affordable housing waitlists",
    ],
  },
  {
    slug: "san-francisco",
    name: "San Francisco",
    officialDataUrl: "https://www.sf.gov/san-francisco-point-time-pit-count",
    officialDataLabel: "San Francisco PIT Count Hub",
    geographyNote:
      "A city and county with unusually dense administrative, service, shelter, supportive-housing, enforcement, contracting, and public-health systems.",
    methodologyNote:
      "The 2026 count cycle requires explicit comparability cautions. PIT snapshots should be read alongside ONE System or HMIS-derived annual service flow and system trends.",
    coverageGaps: [
      "Contract-level cost per durable outcome",
      "Mortality after placement",
      "Supportive-housing safety and quality",
      "Long-term sweep outcomes",
    ],
    publicRecordTargets: [
      "Contract amendments",
      "Critical incident records",
      "PSH vacancy and referral timelines",
      "Provider corrective-action plans",
    ],
  },
  {
    slug: "san-mateo",
    name: "San Mateo County",
    officialDataUrl:
      "https://www.smcgov.org/ceo/news/county-releases-data-2024-one-day-homeless-count",
    officialDataLabel: "San Mateo County Official Count Reporting",
    geographyNote:
      "A wealthy, high-cost county where regional housing pressure, employment geography, transit, and service distribution require joint analysis.",
    methodologyNote:
      "County-level count reporting should be connected to municipal housing production, shelter geography, prevention, and cross-county mobility.",
    coverageGaps: [
      "Suburban displacement origin",
      "Service concentration",
      "Vehicle residency",
      "Employer and workforce housing instability",
    ],
    publicRecordTargets: [
      "Municipal referrals",
      "Shelter turnaways",
      "Prevention outcomes",
      "Housing placement geography",
    ],
  },
  {
    slug: "santa-clara",
    name: "Santa Clara County",
    officialDataUrl: "https://osh.santaclaracounty.gov/data-and-reports/point-time-count",
    officialDataLabel: "Santa Clara County PIT Data and Methodology",
    geographyNote:
      "A major technology economy with high housing costs, substantial homelessness investment, prevention strategy innovation, and significant unsheltered homelessness.",
    methodologyNote:
      "Evaluate prevention, housing investments, and count trends together; avoid using any single PIT cycle as a complete program-effectiveness measure.",
    coverageGaps: [
      "Prevention causal evaluation",
      "Prioritization disparities",
      "Youth and LGBTQ+ outcomes",
      "Cross-city burden distribution",
    ],
    publicRecordTargets: [
      "Prevention cohort outcomes",
      "Interim housing prioritization rules",
      "Contract performance",
      "Coordinated-entry referral expiry",
    ],
  },
  {
    slug: "solano",
    name: "Solano County",
    officialDataUrl:
      "https://www.capsolanojpa.gov/wp-content/uploads/2025/02/2024-Solano-Point-in-Time-Count-Report-FINAL-REVISED-optimized-8-19-24.pdf",
    officialDataLabel: "2024 Solano County PIT Count Report",
    geographyNote:
      "A regional edge county where housing costs, military and veteran systems, transportation, and cross-county movement deserve greater research attention.",
    methodologyNote:
      "Use official count methodology and pair it with annual system-flow and housing-market evidence when available.",
    coverageGaps: [
      "Cross-county mobility",
      "Veteran housing trajectories",
      "Vehicle homelessness",
      "Service access geography",
    ],
    publicRecordTargets: [
      "CoC governance records",
      "Provider contracts",
      "Shelter utilization",
      "Housing retention",
    ],
  },
  {
    slug: "sonoma",
    name: "Sonoma County",
    officialDataUrl:
      "https://sonomacounty.gov/preliminary-2025-point-in-time-homeless-count-numbers-show-steep-decline",
    officialDataLabel: "Sonoma County Count Reporting — stable hub replacement pending",
    geographyNote:
      "A county where homelessness research should include wildfire and disaster displacement, rural service access, housing recovery, and high-cost housing pressure.",
    methodologyNote:
      "The canonical ledger currently flags the stable official destination as moved-or-unconfirmed; preserve that audit status until a replacement hub is verified.",
    coverageGaps: [
      "Disaster displacement trajectories",
      "Rural homelessness",
      "Cross-jurisdictional service mobility",
      "Housing recovery durability",
    ],
    publicRecordTargets: [
      "Disaster rehousing programs",
      "Shelter access geography",
      "Prevention outcomes",
      "County-provider contracts",
    ],
  },
];

export function countyRoomBySlug(slug: string) {
  return COUNTY_ROOMS.find((room) => room.slug === slug);
}
