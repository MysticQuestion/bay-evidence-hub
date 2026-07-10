// Master Research Universe — the 59-domain taxonomy that powers filters,
// dashboards, and the research agenda. Do not delete a domain because
// coverage is thin; use `coverage` to say so honestly.

export type DomainCoverage =
  | "developed"   // multiple records + interpretive layer exist
  | "developing"  // records exist, interpretation pending
  | "seeded"      // registry entry only, no records yet
  | "planned";    // registered as a target, not yet ingested

export interface ResearchDomain {
  n: number;
  slug: string;
  name: string;
  coverage: DomainCoverage;
  // Free-text pointer to related Topic() slugs on the existing Source model.
  // Never invents mapping where none exists.
  relatedTopics?: string[];
}

export const RESEARCH_DOMAINS: ResearchDomain[] = [
  { n: 1, slug: "population-prevalence", name: "Population size & prevalence", coverage: "developed", relatedTopics: ["data-methodology"] },
  { n: 2, slug: "pathways-into", name: "Pathways into homelessness", coverage: "developed", relatedTopics: ["causes-pathways"] },
  { n: 3, slug: "first-time-homelessness", name: "First-time homelessness & prevention failure", coverage: "developing", relatedTopics: ["prevention-inflow"] },
  { n: 4, slug: "duration-chronicity", name: "Duration & chronicity", coverage: "developing" },
  { n: 5, slug: "returns", name: "Returns to homelessness", coverage: "developing" },
  { n: 6, slug: "rent-affordability", name: "Rent & affordability pressure", coverage: "developed" },
  { n: 7, slug: "eli-deficit-vouchers", name: "ELI housing deficit & vouchers", coverage: "developing" },
  { n: 8, slug: "eviction-displacement", name: "Eviction & displacement", coverage: "developed" },
  { n: 9, slug: "arrears-financial-fragility", name: "Arrears & household financial fragility", coverage: "seeded" },
  { n: 10, slug: "housing-production", name: "Housing production & land use", coverage: "developed", relatedTopics: ["public-funding"] },
  { n: 11, slug: "coordinated-entry", name: "Coordinated entry", coverage: "developing" },
  { n: 12, slug: "street-outreach", name: "Street outreach", coverage: "developing" },
  { n: 13, slug: "navigation-centers", name: "Navigation centers / access points", coverage: "developing" },
  { n: 14, slug: "documentation-barriers", name: "Documentation barriers", coverage: "seeded" },
  { n: 15, slug: "cross-county-mobility", name: "Cross-county service mobility", coverage: "developing", relatedTopics: ["regional-burden-shifting"] },
  { n: 16, slug: "shelter-capacity", name: "Emergency shelter capacity", coverage: "developed", relatedTopics: ["shelter-system"] },
  { n: 17, slug: "interim-housing-performance", name: "Interim housing performance", coverage: "developing" },
  { n: 18, slug: "tiny-homes-cabins", name: "Tiny homes / cabins / sanctioned sites", coverage: "developing" },
  { n: 19, slug: "safe-parking-vehicle", name: "Safe parking & vehicle residency", coverage: "developing", relatedTopics: ["vehicle-homelessness"] },
  { n: 20, slug: "shelter-quality", name: "Shelter quality & civil conditions", coverage: "developing" },
  { n: 21, slug: "psh", name: "Permanent supportive housing", coverage: "developed", relatedTopics: ["permanent-supportive-housing"] },
  { n: 22, slug: "rapid-rehousing", name: "Rapid rehousing", coverage: "developing" },
  { n: 23, slug: "hcv", name: "Housing Choice Vouchers", coverage: "developing" },
  { n: 24, slug: "homekey", name: "Homekey / property acquisition", coverage: "developed", relatedTopics: ["public-funding"] },
  { n: 25, slug: "retention-tenant-experience", name: "Housing retention & tenant experience", coverage: "seeded" },
  { n: 26, slug: "rental-assistance", name: "Rental assistance", coverage: "developing" },
  { n: 27, slug: "legal-defense", name: "Legal defense & tenant protection", coverage: "developing" },
  { n: 28, slug: "diversion", name: "Diversion / problem solving", coverage: "seeded" },
  { n: 29, slug: "discharge-prevention", name: "Institutional discharge prevention", coverage: "seeded" },
  { n: 30, slug: "early-warning", name: "Early-warning indicators", coverage: "seeded" },
  { n: 31, slug: "physical-health", name: "Physical health", coverage: "developing", relatedTopics: ["health-mortality"] },
  { n: 32, slug: "behavioral-health", name: "Behavioral health / substance use", coverage: "developed", relatedTopics: ["behavioral-health-substance-use"] },
  { n: 33, slug: "mortality-observatory", name: "Homeless Mortality Observatory", coverage: "developed", relatedTopics: ["health-mortality"] },
  { n: 34, slug: "medi-cal-calaim", name: "Medi-Cal & CalAIM", coverage: "developing" },
  { n: 35, slug: "disability-systems", name: "Disability systems", coverage: "seeded" },
  { n: 36, slug: "arrests-citations", name: "Arrests & citations", coverage: "developing" },
  { n: 37, slug: "encampment-operations", name: "Encampment operations", coverage: "developed", relatedTopics: ["encampments-sweeps"] },
  { n: 38, slug: "victimization", name: "Victimization & personal safety", coverage: "developing" },
  { n: 39, slug: "courts-civil-rights", name: "Courts / civil rights / litigation", coverage: "developing" },
  { n: 40, slug: "public-space-governance", name: "Public-space governance", coverage: "developing" },
  { n: 41, slug: "race-structural-inequality", name: "Race & structural inequality", coverage: "developed", relatedTopics: ["race-equity"] },
  { n: 42, slug: "older-adults", name: "Older adults", coverage: "developed", relatedTopics: ["aging"] },
  { n: 43, slug: "youth-tay", name: "Youth / TAY", coverage: "developing", relatedTopics: ["youth-family-gender-lgbtq"] },
  { n: 44, slug: "families-children", name: "Families, children & pregnancy", coverage: "developing", relatedTopics: ["youth-family-gender-lgbtq"] },
  { n: 45, slug: "population-modules", name: "Population-specific modules", coverage: "seeded" },
  { n: 46, slug: "employment-labor", name: "Employment / labor participation", coverage: "seeded" },
  { n: 47, slug: "income-benefits", name: "Income & benefits", coverage: "seeded" },
  { n: 48, slug: "material-survival", name: "Material survival infrastructure", coverage: "developing" },
  { n: 49, slug: "digital-exclusion", name: "Digital exclusion", coverage: "seeded" },
  { n: 50, slug: "education-disruption", name: "Education / human-capital disruption", coverage: "seeded" },
  { n: 51, slug: "fiscal-accountability", name: "Fiscal accountability", coverage: "developed", relatedTopics: ["money-contracts-accountability", "public-funding"] },
  { n: 52, slug: "provider-performance", name: "Provider performance", coverage: "developing" },
  { n: 53, slug: "facilities-dossiers", name: "Facilities / property dossiers", coverage: "seeded" },
  { n: 54, slug: "geographic-research", name: "Geographic research", coverage: "developed" },
  { n: 55, slug: "governance-architecture", name: "Governance & institutional architecture", coverage: "developing" },
  { n: 56, slug: "climate-exposure", name: "Climate / environmental exposure", coverage: "seeded" },
  { n: 57, slug: "public-opinion-media", name: "Public opinion / politics / media", coverage: "developing" },
  { n: 58, slug: "research-methodology", name: "Research methodology", coverage: "developed", relatedTopics: ["data-methodology"] },
  { n: 59, slug: "data-quality-observatory", name: "Data Quality Observatory", coverage: "developing", relatedTopics: ["data-methodology"] },
];

export const COVERAGE_LABEL: Record<DomainCoverage, string> = {
  developed: "Developed",
  developing: "Developing",
  seeded: "Seeded",
  planned: "Planned",
};
