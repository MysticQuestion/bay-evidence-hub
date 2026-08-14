export type HomeFeedKind = "Research report" | "News" | "Legal development" | "Data";

export interface HomeFeedItem {
  id: string;
  kind: HomeFeedKind;
  publishedAt: string;
  title: string;
  publisher: string;
  geography: string;
  summary: string;
  url: string;
  imageUrl?: string;
  imageAlt?: string;
  imageCredit?: string;
  fallbackImage: "region" | "housing" | "records" | "civic" | "city" | "construction";
}

/**
 * Curated, human-reviewed front-page feed.
 * IFTTT discovery is not publication: duplicates, wrong-geography matches,
 * and records without a verified destination URL are excluded.
 */
export const HOME_RESEARCH_AND_REPORTING: HomeFeedItem[] = [
  {
    id: "home-2026-08-11-la-count-method",
    kind: "Data",
    publishedAt: "2026-08-11",
    title: "An accounting glitch caused nearly half of L.A.’s increase in the homeless count",
    publisher: "Los Angeles Times",
    geography: "California · methodology",
    summary:
      "A reporting-based examination of how inconsistent treatment of long-used shelter beds distorted year-over-year change. Included for its implications for count comparability, not as a Bay Area population estimate.",
    url: "https://www.latimes.com/california/story/2026-08-11/accounting-glitch-caused-nearly-half-of-l-a-s-increase-in-homeless-count",
    fallbackImage: "city",
  },
  {
    id: "home-2026-07-20-berkeley-class",
    kind: "Legal development",
    publishedAt: "2026-07-20",
    title: "Court certifies a class of unhoused people with disabilities in Berkeley sweep litigation",
    publisher: "Disability Rights Advocates",
    geography: "Berkeley · Alameda County",
    summary:
      "A federal class-certification development concerning disability accommodation, property seizure, and vehicle-movement rules. The court order remains the controlling primary record.",
    url: "https://dralegal.org/press/berkeley-encampment-sweeps-class-certification/",
    fallbackImage: "records",
  },
  {
    id: "home-2026-07-13-wood-street",
    kind: "News",
    publishedAt: "2026-07-13",
    title: "In ‘Wood Street,’ encampment residents fight to remain",
    publisher: "KQED",
    geography: "West Oakland · Alameda County",
    summary:
      "Documentary reporting centered on residents’ experience of the Wood Street clearance, temporary shelter displacement, and the distance between nominal and deeply affordable housing.",
    url: "https://www.kqed.org/arts/13991605/wood-street-oakland-documentary-caron-creighton",
    imageUrl: "https://cdn.kqed.org/wp-content/uploads/sites/10/2023/02/RS62562_IMG_4157-qut-1-1536x1152.jpg",
    imageAlt: "Wood Street Commons residents embrace before an Oakland encampment clearance",
    imageCredit: "Erin Baldassari · KQED",
    fallbackImage: "housing",
  },
  {
    id: "home-2026-07-13-ab179",
    kind: "News",
    publishedAt: "2026-07-13",
    title: "Newsom signs housing legislation changing where California directs development financing",
    publisher: "ABC7 Bay Area",
    geography: "California · Bay Area implications",
    summary:
      "Reporting on AB 179 and changes intended to accelerate housing production. Statutory text, financing guidance, and project delivery will determine practical effect.",
    url: "https://abc7news.com/post/california-governor-gavin-newsom-signs-affordable-housing-bill-changing-where-state-directs-financing-build-developments/19501847/",
    fallbackImage: "construction",
  },
  {
    id: "home-2026-pit-demographic-divergence",
    kind: "Research report",
    publishedAt: "2026-07-30",
    title: "PIT demographic divergence across the Bay Area",
    publisher: "Bay Evidence · Citizens Transparency Institute",
    geography: "Nine-county Bay Area",
    summary:
      "A Bay Evidence report comparing who appears in local counts, where demographic patterns diverge, and which apparent differences require methodological caution.",
    url: "/reports/2026-pit-demographic-divergence",
    fallbackImage: "region",
  },
  {
    id: "home-2026-housing-crisis-review",
    kind: "Research report",
    publishedAt: "2026-07-21",
    title: "California at the edge of the American housing crisis",
    publisher: "Bay Evidence · Citizens Transparency Institute",
    geography: "California · United States",
    summary:
      "A literature review of poverty, housing insecurity, and homelessness, with California treated as a national stress test rather than an isolated exception.",
    url: "/reports/california-at-edge-of-the-american-housing-crisis",
    fallbackImage: "civic",
  },
];
