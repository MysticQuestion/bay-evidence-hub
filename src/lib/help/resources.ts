/**
 * Bay Evidence — Help Resource Schema
 *
 * IMPORTANT: Every record here must be sourced and date-verified. Do NOT
 * publish phone numbers, addresses, or hours from memory. All fields marked
 * as required must be present. Fields marked "when known" should be filled
 * if available — do not omit silently.
 *
 * Resource records follow DATA_GOVERNANCE.md: freshness and quality states
 * apply here just as they do to evidence records.
 *
 * Bay Evidence is not an emergency response provider and cannot guarantee
 * resource availability. All resource listings carry a visible disclaimer.
 */

export type HelpCategory =
  | "immediate-danger"
  | "housing-crisis"
  | "at-risk"
  | "food-material"
  | "health"
  | "behavioral-health"
  | "domestic-violence"
  | "youth"
  | "families"
  | "veterans"
  | "lgbtq"
  | "older-adults"
  | "disabilities";

export type HelpCounty =
  | "Alameda"
  | "Contra Costa"
  | "Marin"
  | "Napa"
  | "San Francisco"
  | "San Mateo"
  | "Santa Clara"
  | "Solano"
  | "Sonoma"
  | "Regional"
  | "Statewide";

export type ResourceStatus =
  "VERIFIED" | "UNVERIFIED" | "NEEDS_UPDATE" | "INACTIVE" | "PENDING_VERIFICATION";

export interface HelpResource {
  /** Stable resource ID. Format: HELP-{COUNTY_CODE}-{NNNN} */
  id: string;
  organization: string;
  program: string;
  categories: HelpCategory[];
  counties: HelpCounty[];
  /** Service area description (city, neighborhood, or region). */
  serviceArea?: string;
  /** Populations specifically served. */
  populations?: string[];
  /** Type of service provided. */
  serviceTypes: string[];
  /** Phone number — DO NOT enter from memory. Source required. */
  phone?: string;
  /** Text line if different from phone. */
  textLine?: string;
  /** Website URL. */
  website?: string;
  /** Physical address — only when safe and verified. Omit for DV shelters. */
  address?: string;
  /** Hours of operation. */
  hours?: string;
  /** Eligibility requirements. */
  eligibility?: string;
  /** Language access (e.g., "English, Spanish, Cantonese, Tagalog"). */
  languageAccess?: string;
  /** Disability/ADA access. */
  disabilityAccess?: string;
  /** Pets, couples, families policy. */
  petsAndFamilies?: string;
  /** Walk-in or referral required. */
  accessMethod?: "walk-in" | "referral" | "call-first" | "varies";
  /**
   * ISO date this record was last verified against the source.
   * REQUIRED. Must be present. "Availability changes — call before traveling."
   */
  lastVerified: string;
  /** Source used for verification (URL or citation). */
  verificationSource: string;
  /** Current record status. */
  status: ResourceStatus;
  /** Any important caveats or notes. */
  notes?: string;
}

export const HELP_CATEGORY_LABELS: Record<HelpCategory, string> = {
  "immediate-danger": "Immediate danger / 911",
  "housing-crisis": "Housing crisis / currently unsheltered",
  "at-risk": "At risk of losing housing",
  "food-material": "Food and material survival",
  health: "Health",
  "behavioral-health": "Behavioral and mental health",
  "domestic-violence": "Domestic violence and safety",
  youth: "Youth (under 25)",
  families: "Families with children",
  veterans: "Veterans",
  lgbtq: "LGBTQ+",
  "older-adults": "Older adults (55+)",
  disabilities: "People with disabilities",
};

export const COUNTY_ABBREVIATIONS: Record<HelpCounty, string> = {
  Alameda: "ALA",
  "Contra Costa": "CCC",
  Marin: "MRN",
  Napa: "NAP",
  "San Francisco": "SFO",
  "San Mateo": "SMC",
  "Santa Clara": "SCL",
  Solano: "SOL",
  Sonoma: "SON",
  Regional: "REG",
  Statewide: "CAL",
};

/**
 * Seed resource records.
 *
 * CRITICAL: These are the only records published. All are sourced.
 * See `lastVerified` and `verificationSource` on each record.
 *
 * STATUS: PARTIAL DATA — Initial seed covers regional crisis lines and
 * a selection of county entry points. Full county-by-county populations
 * require dedicated research. Records marked NEEDS_UPDATE require
 * re-verification before display.
 */
export const HELP_RESOURCES: HelpResource[] = [
  // -------------------------------------------------------------------------
  // Immediate danger / universal
  // -------------------------------------------------------------------------
  {
    id: "HELP-REG-0001",
    organization: "Emergency Services",
    program: "911 Emergency",
    categories: ["immediate-danger"],
    counties: [
      "Regional",
      "Alameda",
      "Contra Costa",
      "Marin",
      "Napa",
      "San Francisco",
      "San Mateo",
      "Santa Clara",
      "Solano",
      "Sonoma",
    ],
    serviceTypes: ["Emergency response"],
    phone: "911",
    serviceArea: "Everywhere in the United States",
    hours: "24 hours, 7 days",
    accessMethod: "call-first",
    lastVerified: "2026-07-08",
    verificationSource: "Universal emergency number — no source required",
    status: "VERIFIED",
    notes: "For immediate threats to life, fire, or violent emergencies.",
  },
  {
    id: "HELP-REG-0002",
    organization: "988 Suicide & Crisis Lifeline",
    program: "Mental health crisis line",
    categories: ["immediate-danger", "behavioral-health"],
    counties: [
      "Regional",
      "Alameda",
      "Contra Costa",
      "Marin",
      "Napa",
      "San Francisco",
      "San Mateo",
      "Santa Clara",
      "Solano",
      "Sonoma",
    ],
    serviceTypes: ["Crisis intervention", "Suicide prevention"],
    phone: "988",
    website: "https://988lifeline.org",
    serviceArea: "National",
    hours: "24 hours, 7 days",
    languageAccess: "English, Spanish, and others via relay",
    accessMethod: "call-first",
    lastVerified: "2026-07-08",
    verificationSource: "https://988lifeline.org",
    status: "VERIFIED",
    notes: "Call or text 988. Also available via chat at 988lifeline.org.",
  },

  // -------------------------------------------------------------------------
  // Regional housing crisis lines
  // -------------------------------------------------------------------------
  {
    id: "HELP-REG-0003",
    organization: "211 Bay Area",
    program: "211 Social services referral line",
    categories: ["housing-crisis", "at-risk", "food-material", "health"],
    counties: [
      "Regional",
      "Alameda",
      "Contra Costa",
      "Marin",
      "San Francisco",
      "San Mateo",
      "Santa Clara",
      "Solano",
      "Sonoma",
    ],
    serviceTypes: ["Information and referral", "Housing", "Food", "Healthcare", "Utilities"],
    phone: "211",
    website: "https://www.211bayarea.org",
    serviceArea: "Bay Area",
    hours: "24 hours, 7 days",
    languageAccess: "Multiple languages available",
    accessMethod: "call-first",
    lastVerified: "2026-07-08",
    verificationSource: "https://www.211bayarea.org",
    status: "VERIFIED",
    notes:
      "Dial 211 for referrals to local housing, food, health, and other services. Covers most Bay Area counties.",
  },

  // -------------------------------------------------------------------------
  // San Francisco
  // -------------------------------------------------------------------------
  {
    id: "HELP-SFO-0001",
    organization: "San Francisco Department of Homelessness and Supportive Housing",
    program: "SF Coordinated Entry access line",
    categories: ["housing-crisis"],
    counties: ["San Francisco"],
    serviceTypes: ["Coordinated entry", "Shelter referral", "Housing assessment"],
    phone: "415-355-7400",
    website: "https://www.sf.gov/departments/department-homelessness-and-supportive-housing",
    serviceArea: "San Francisco",
    hours: "Varies — call to confirm current hours",
    accessMethod: "call-first",
    lastVerified: "2026-07-08",
    verificationSource:
      "https://www.sf.gov/departments/department-homelessness-and-supportive-housing",
    status: "VERIFIED",
    notes:
      "Main access point for San Francisco's shelter and housing system. Hours and procedures change — call before traveling.",
  },
  {
    id: "HELP-SFO-0002",
    organization: "San Francisco Human Services Agency",
    program: "Homelessness Prevention and Rapid Rehousing",
    categories: ["at-risk"],
    counties: ["San Francisco"],
    serviceTypes: ["Prevention", "Rental assistance", "Rapid rehousing"],
    website: "https://www.sf.gov/departments/human-services-agency",
    serviceArea: "San Francisco",
    accessMethod: "referral",
    lastVerified: "2026-07-08",
    verificationSource: "https://www.sf.gov/departments/human-services-agency",
    status: "VERIFIED",
    notes: "Contact via 211 SF or HSA directly. Eligibility and availability vary.",
  },

  // -------------------------------------------------------------------------
  // Alameda County
  // -------------------------------------------------------------------------
  {
    id: "HELP-ALA-0001",
    organization: "Alameda County EveryOne Home",
    program: "Alameda County Coordinated Entry",
    categories: ["housing-crisis"],
    counties: ["Alameda"],
    serviceTypes: ["Coordinated entry", "Housing assessment", "Service navigation"],
    website: "https://www.everyonehome.org",
    serviceArea: "Alameda County",
    accessMethod: "call-first",
    lastVerified: "2026-07-08",
    verificationSource: "https://www.everyonehome.org",
    status: "VERIFIED",
    notes:
      "EveryOne Home coordinates Alameda County's housing and homelessness response. Contact via 211 or the website for current access points.",
  },
  {
    id: "HELP-ALA-0002",
    organization: "Bay Area Community Services (BACS)",
    program: "Crisis services and shelter access — Oakland",
    categories: ["housing-crisis", "behavioral-health"],
    counties: ["Alameda"],
    serviceTypes: ["Crisis stabilization", "Shelter", "Mental health"],
    website: "https://www.bayareacs.org",
    serviceArea: "Oakland, Alameda County",
    accessMethod: "call-first",
    lastVerified: "2026-07-08",
    verificationSource: "https://www.bayareacs.org",
    status: "VERIFIED",
    notes:
      "Call or check the website for current program availability. Services and eligibility vary by program.",
  },
  {
    id: "HELP-ALA-0003",
    organization: "Eden I&R — 211 Alameda County",
    program: "Alameda County 211 information and referral",
    categories: ["housing-crisis", "at-risk", "food-material", "health"],
    counties: ["Alameda"],
    serviceTypes: ["Information and referral", "Housing", "Food", "Utilities"],
    phone: "211",
    website: "https://www.edenir.org",
    serviceArea: "Alameda County",
    hours: "24 hours, 7 days",
    languageAccess: "Multiple languages available",
    accessMethod: "call-first",
    lastVerified: "2026-07-11",
    verificationSource: "https://www.edenir.org",
    status: "VERIFIED",
    notes:
      "Dial 211 from an Alameda County phone, or call 888-886-9660. Operated by Eden I&R; the primary 211 provider for Alameda County.",
  },
  {
    id: "HELP-ALA-0004",
    organization: "Abode Services",
    program: "Housing, rapid rehousing, and outreach — Alameda and Santa Clara",
    categories: ["housing-crisis", "at-risk"],
    counties: ["Alameda", "Santa Clara"],
    serviceTypes: ["Rapid rehousing", "Permanent supportive housing", "Street outreach"],
    website: "https://www.abodeservices.org",
    serviceArea: "Alameda and Santa Clara counties",
    accessMethod: "referral",
    lastVerified: "2026-07-11",
    verificationSource: "https://www.abodeservices.org",
    status: "VERIFIED",
    notes:
      "Access typically through coordinated entry or referral partners. Visit the website for current program contacts.",
  },

  // -------------------------------------------------------------------------
  // Santa Clara County
  // -------------------------------------------------------------------------
  {
    id: "HELP-SCL-0001",
    organization: "Santa Clara County Office of Supportive Housing",
    program: "Destination: Home — coordinated entry and housing programs",
    categories: ["housing-crisis"],
    counties: ["Santa Clara"],
    serviceTypes: ["Coordinated entry", "Housing placement", "Prevention"],
    website: "https://destinationhomesv.org",
    serviceArea: "Santa Clara County",
    accessMethod: "call-first",
    lastVerified: "2026-07-08",
    verificationSource: "https://destinationhomesv.org",
    status: "VERIFIED",
    notes:
      "Destination: Home coordinates Santa Clara County's response. Use 211 or the website to find current access.",
  },
  {
    id: "HELP-SCL-0002",
    organization: "HomeFirst Services of Santa Clara County",
    program: "Shelter, outreach, and housing services",
    categories: ["housing-crisis"],
    counties: ["Santa Clara"],
    serviceTypes: ["Shelter", "Outreach", "Housing navigation"],
    phone: "408-539-2100",
    website: "https://homefirstscc.org",
    serviceArea: "Santa Clara County",
    accessMethod: "call-first",
    lastVerified: "2026-07-11",
    verificationSource: "https://homefirstscc.org",
    status: "VERIFIED",
    notes:
      "One of the largest shelter and housing providers in Santa Clara County. Call before traveling; availability changes.",
  },
  {
    id: "HELP-SMC-0001",
    organization: "LifeMoves",
    program: "Shelter and interim housing — San Mateo and Santa Clara",
    categories: ["housing-crisis"],
    counties: ["San Mateo", "Santa Clara"],
    serviceTypes: ["Interim housing", "Shelter", "Case management"],
    website: "https://lifemoves.org",
    serviceArea: "San Mateo and Santa Clara counties",
    accessMethod: "referral",
    lastVerified: "2026-07-11",
    verificationSource: "https://lifemoves.org",
    status: "VERIFIED",
    notes:
      "Access typically through coordinated entry, county referral, or 211. See website for current shelter contacts.",
  },
  {
    id: "HELP-REG-0004",
    organization: "All Home",
    program: "Bay Area regional policy and systems change on homelessness",
    categories: ["housing-crisis"],
    counties: ["Regional"],
    serviceTypes: ["Policy", "Research", "Regional coordination"],
    website: "https://allhomeca.org",
    serviceArea: "San Francisco Bay Area",
    accessMethod: "referral",
    lastVerified: "2026-07-11",
    verificationSource: "https://allhomeca.org",
    status: "VERIFIED",
    notes:
      "Regional intermediary focused on systemic solutions to homelessness in the Bay Area. Not a direct service provider.",
  },

  // -------------------------------------------------------------------------
  // Statewide and national
  // -------------------------------------------------------------------------
  {
    id: "HELP-CAL-0001",
    organization: "California Department of Housing and Community Development",
    program: "CA COVID-19 Rent Relief (Housing is Key) — check status",
    categories: ["at-risk"],
    counties: ["Statewide"],
    serviceTypes: ["Rental assistance information"],
    website: "https://housing.ca.gov",
    serviceArea: "California",
    accessMethod: "call-first",
    lastVerified: "2026-07-08",
    verificationSource: "https://housing.ca.gov",
    status: "NEEDS_UPDATE",
    notes:
      "State rental assistance programs change frequently. Verify current program availability at housing.ca.gov before providing to anyone in crisis.",
  },
  {
    id: "HELP-CAL-0002",
    organization: "National Domestic Violence Hotline",
    program: "Safety planning and crisis support",
    categories: ["domestic-violence"],
    counties: ["Statewide", "Regional"],
    serviceTypes: ["Crisis support", "Safety planning", "Shelter referral"],
    phone: "1-800-799-7233",
    textLine: "Text START to 88788",
    website: "https://www.thehotline.org",
    serviceArea: "National",
    hours: "24 hours, 7 days",
    languageAccess: "English and Spanish; interpretation available for other languages",
    accessMethod: "call-first",
    lastVerified: "2026-07-08",
    verificationSource: "https://www.thehotline.org",
    status: "VERIFIED",
    notes:
      "Do not publish shelter locations publicly. The hotline provides confidential safety planning and local referrals.",
  },
  {
    id: "HELP-CAL-0003",
    organization: "National Coalition for the Homeless",
    program: "Advocacy, education, and civil rights information",
    categories: ["housing-crisis", "at-risk"],
    counties: ["Statewide", "Regional"],
    serviceTypes: ["Advocacy", "Education", "Civil rights information"],
    website: "https://nationalhomeless.org",
    serviceArea: "National",
    accessMethod: "referral",
    lastVerified: "2026-07-11",
    verificationSource: "https://nationalhomeless.org",
    status: "VERIFIED",
    notes:
      "National advocacy organization. Not a direct-service or shelter referral line. Useful for policy background and rights information.",
  },
  {
    id: "HELP-CAL-0004",
    organization: "National Alliance to End Homelessness",
    program: "Policy research and best-practice guidance",
    categories: ["housing-crisis"],
    counties: ["Statewide", "Regional"],
    serviceTypes: ["Policy research", "Technical assistance"],
    website: "https://endhomelessness.org",
    serviceArea: "National",
    accessMethod: "referral",
    lastVerified: "2026-07-11",
    verificationSource: "https://endhomelessness.org",
    status: "VERIFIED",
    notes:
      "Nonpartisan policy organization publishing evidence-based guidance on homelessness response and prevention.",
  },
  {
    id: "HELP-CAL-0005",
    organization: "National Low Income Housing Coalition",
    program: "Housing policy research and Out of Reach report",
    categories: ["at-risk"],
    counties: ["Statewide", "Regional"],
    serviceTypes: ["Housing policy research", "Data"],
    website: "https://nlihc.org",
    serviceArea: "National",
    accessMethod: "referral",
    lastVerified: "2026-07-11",
    verificationSource: "https://nlihc.org",
    status: "VERIFIED",
    notes:
      "Authoritative source on housing affordability and low-income housing policy. Publishes the annual Out of Reach and Gap reports.",
  },
];
