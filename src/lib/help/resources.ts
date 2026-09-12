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
 * National policy organizations that are not direct help providers are
 * intentionally excluded from this directory.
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
  | "disabilities"
  | "legal"
  | "reentry"
  | "employment"
  | "navigation";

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

export type AccessMethod = "walk-in" | "referral" | "call-first" | "call-or-email" | "varies";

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
  /** Email address for referrals or intake. */
  email?: string;
  /** Website URL. */
  website?: string;
  /** Physical address — only when safe and verified. Omit for DV shelters. */
  address?: string;
  /** Hours of operation. */
  hours?: string;
  /** Eligibility requirements. */
  eligibility?: string;
  /** Referral requirements (who can refer, how). */
  referralRequirement?: string;
  /** Language access (e.g., "English, Spanish, Cantonese, Tagalog"). */
  languageAccess?: string;
  /** Disability/ADA access. */
  disabilityAccess?: string;
  /** Pets, couples, families policy. */
  petsAndFamilies?: string;
  /** Walk-in or referral required. */
  accessMethod?: AccessMethod;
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
  legal: "Legal assistance",
  reentry: "Reentry from incarceration",
  employment: "Employment and job training",
  navigation: "Coordinated entry / housing navigation",
};

export const ACCESS_METHOD_LABELS: Record<AccessMethod, string> = {
  "walk-in": "Walk-in during hours",
  referral: "Referral required",
  "call-first": "Call first",
  "call-or-email": "Call or email",
  varies: "Access varies by program",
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
 * All records include lastVerified and verificationSource. National policy
 * organizations (National Coalition for the Homeless, National Alliance to
 * End Homelessness, NLIHC, All Home) are intentionally excluded — they are
 * not direct help providers. See /resources for policy references.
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
    lastVerified: "2026-07-27",
    verificationSource: "Universal emergency number",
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
    textLine: "Text 988",
    website: "https://988lifeline.org",
    serviceArea: "National",
    hours: "24 hours, 7 days",
    languageAccess: "English, Spanish, and others via relay",
    accessMethod: "call-first",
    lastVerified: "2026-07-27",
    verificationSource: "https://988lifeline.org",
    status: "VERIFIED",
    notes: "Call or text 988. Also available via chat at 988lifeline.org.",
  },
  {
    id: "HELP-CAL-0002",
    organization: "National Domestic Violence Hotline",
    program: "Safety planning and crisis support",
    categories: ["domestic-violence", "immediate-danger"],
    counties: ["Statewide", "Regional"],
    serviceTypes: ["Crisis support", "Safety planning", "Confidential shelter referral"],
    phone: "1-800-799-7233",
    textLine: "Text START to 88788",
    website: "https://www.thehotline.org",
    serviceArea: "National",
    hours: "24 hours, 7 days",
    languageAccess: "English and Spanish; interpretation for other languages",
    accessMethod: "call-first",
    lastVerified: "2026-07-27",
    verificationSource: "https://www.thehotline.org",
    status: "VERIFIED",
    notes:
      "Bay Evidence does not publish domestic-violence shelter locations. The hotline provides confidential safety planning and connects callers to local shelters directly.",
  },

  // -------------------------------------------------------------------------
  // Regional entry
  // -------------------------------------------------------------------------
  {
    id: "HELP-REG-0003",
    organization: "211 Bay Area",
    program: "211 information and referral (regional)",
    categories: ["housing-crisis", "at-risk", "food-material", "health", "navigation"],
    counties: [
      "Regional",
      "Contra Costa",
      "Marin",
      "Napa",
      "San Francisco",
      "San Mateo",
      "Solano",
      "Sonoma",
    ],
    serviceTypes: [
      "Information and referral",
      "Housing",
      "Food",
      "Healthcare",
      "Utilities",
      "Coordinated-entry navigation",
    ],
    phone: "211",
    website: "https://www.211bayarea.org",
    serviceArea: "Bay Area (most counties)",
    hours: "24 hours, 7 days",
    languageAccess: "300+ languages via interpreter",
    accessMethod: "call-first",
    lastVerified: "2026-07-27",
    verificationSource: "https://www.211bayarea.org",
    status: "VERIFIED",
    notes:
      "Dial 211 for referrals to local housing, food, health, and other services. 211 does not itself guarantee a shelter placement — it navigates callers to the appropriate coordinated-entry system.",
  },

  // -------------------------------------------------------------------------
  // Alameda County — start here
  // -------------------------------------------------------------------------
  {
    id: "HELP-ALA-0003",
    organization: "Eden I&R — 211 Alameda County",
    program: "Alameda County 211 (dial 211 or 1-888-886-9660)",
    categories: [
      "housing-crisis",
      "at-risk",
      "food-material",
      "health",
      "legal",
      "employment",
      "reentry",
      "navigation",
    ],
    counties: ["Alameda"],
    serviceTypes: [
      "Information and referral",
      "Coordinated Entry navigation",
      "Housing",
      "Shelter",
      "Food",
      "Transportation",
      "Healthcare",
      "Legal assistance",
      "Childcare",
      "Job training",
      "Utilities",
      "Reentry",
    ],
    phone: "1-888-886-9660",
    website: "https://211alamedacounty.org/",
    serviceArea: "Alameda County",
    hours: "24 hours, 7 days",
    languageAccess: "More than 300 languages via live interpreter",
    disabilityAccess: "TTY and relay accepted",
    accessMethod: "call-first",
    lastVerified: "2026-07-27",
    verificationSource: "https://211alamedacounty.org/",
    status: "VERIFIED",
    notes:
      "Dial 211 from any Alameda County phone; if you cannot dial 211, call 1-888-886-9660. Free, confidential, 24/7. 211 can explain Alameda County Coordinated Entry and connect callers to current openings — it is the primary first step for most people seeking housing or shelter in the county. 211 does not itself guarantee a shelter bed.",
  },
  {
    id: "HELP-ALA-0001",
    organization: "Alameda County EveryOne Home",
    program: "Alameda County continuum of care (planning body)",
    categories: ["navigation"],
    counties: ["Alameda"],
    serviceTypes: ["System coordination", "Coordinated Entry planning"],
    website: "https://www.everyonehome.org",
    serviceArea: "Alameda County",
    accessMethod: "referral",
    lastVerified: "2026-07-27",
    verificationSource: "https://www.everyonehome.org",
    status: "VERIFIED",
    notes:
      "EveryOne Home coordinates Alameda County's homelessness response system. It is not a direct-service or intake line. People seeking help should call 211 or 1-888-886-9660.",
  },

  // -------------------------------------------------------------------------
  // Bay Area Community Services (BACS) — Alameda
  // -------------------------------------------------------------------------
  {
    id: "HELP-ALA-0002",
    organization: "Bay Area Community Services (BACS)",
    program: "BACS main intake and information",
    categories: ["housing-crisis", "behavioral-health", "navigation"],
    counties: ["Alameda", "Contra Costa", "Solano"],
    serviceTypes: ["Information", "Referral", "Program intake"],
    phone: "510-613-0330",
    email: "bacs@bayareacs.org",
    website: "https://bayareacs.org/get-help/",
    serviceArea: "Alameda, Contra Costa, and Solano counties",
    hours: "Business hours; call or email for current details",
    accessMethod: "call-or-email",
    lastVerified: "2026-07-27",
    verificationSource: "https://bayareacs.org/get-help/",
    status: "VERIFIED",
    notes:
      "General entry point for BACS. Most housing programs are accessed through Coordinated Entry (call 211) rather than directly through BACS. The Shallow Subsidy Program is closed to new participants.",
  },
  {
    id: "HELP-ALA-0005",
    organization: "Bay Area Community Services (BACS)",
    program: "Fremont Homeless Wellness Center",
    categories: ["housing-crisis", "behavioral-health", "navigation"],
    counties: ["Alameda"],
    serviceTypes: [
      "Supportive housing services",
      "Peer support",
      "Classes",
      "Daytime safe space",
      "South Alameda County Coordinated Entry access point",
    ],
    phone: "510-657-7425",
    email: "bacs@bayareacs.org",
    website: "https://bayareacs.org/alameda-county/",
    address: "40963 Grimmer Blvd, Fremont, CA",
    serviceArea: "South Alameda County",
    hours: "Business hours — call before visiting",
    accessMethod: "walk-in",
    lastVerified: "2026-07-27",
    verificationSource: "https://bayareacs.org/alameda-county/",
    status: "VERIFIED",
    notes:
      "Daytime safe space and Coordinated Entry access point for South Alameda County. Visit during business hours or email BACS to confirm current schedule.",
  },
  {
    id: "HELP-ALA-0006",
    organization: "Bay Area Community Services (BACS)",
    program: "Hedco Wellness Center — Hayward",
    categories: ["behavioral-health", "housing-crisis", "employment", "navigation"],
    counties: ["Alameda"],
    serviceTypes: ["Behavioral health", "Employment", "Housing resources", "Peer groups"],
    phone: "510-247-8235",
    website: "https://bayareacs.org/alameda-county/",
    address: "590 B Street, Hayward, CA",
    serviceArea: "Hayward and surrounding communities",
    hours: "Business hours — call before visiting",
    accessMethod: "walk-in",
    lastVerified: "2026-07-27",
    verificationSource: "https://bayareacs.org/alameda-county/",
    status: "VERIFIED",
    notes: "Visit during business hours. Call ahead to confirm current program availability.",
  },
  {
    id: "HELP-ALA-0007",
    organization: "Bay Area Community Services (BACS)",
    program: "Amber House Crisis Stabilization Unit — Oakland",
    categories: ["behavioral-health", "immediate-danger"],
    counties: ["Alameda"],
    serviceTypes: [
      "Under-24-hour psychiatric assessment",
      "Triage for active psychiatric distress",
    ],
    phone: "510-379-4179",
    website: "https://bayareacs.org/alameda-county/",
    address: "516 31st Street, Oakland, CA",
    serviceArea: "Alameda County",
    hours: "24 hours, 7 days (call before arriving when possible)",
    accessMethod: "walk-in",
    eligibility:
      "Adults in active psychiatric distress needing short-term triage and stabilization",
    lastVerified: "2026-07-27",
    verificationSource: "https://bayareacs.org/alameda-county/",
    status: "VERIFIED",
    notes:
      "Under-24-hour crisis assessment and triage. Phone and door triage supported. For life-threatening emergencies call 911.",
  },
  {
    id: "HELP-ALA-0008",
    organization: "Bay Area Community Services (BACS)",
    program: "Amber House Crisis Residential Treatment",
    categories: ["behavioral-health"],
    counties: ["Alameda"],
    serviceTypes: ["Short-term crisis residential treatment"],
    phone: "510-613-0330",
    email: "referrals@bayareacs.org",
    website: "https://bayareacs.org/alameda-county/",
    serviceArea: "Alameda County",
    accessMethod: "referral",
    referralRequirement: "Referral by email to referrals@bayareacs.org. No walk-ins accepted.",
    lastVerified: "2026-07-27",
    verificationSource: "https://bayareacs.org/alameda-county/",
    status: "VERIFIED",
    notes: "Address not published. Referral only — no walk-in access.",
  },
  {
    id: "HELP-ALA-0009",
    organization: "Bay Area Community Services (BACS)",
    program: "Medical Respite Oakland",
    categories: ["health", "housing-crisis"],
    counties: ["Alameda"],
    serviceTypes: ["Post-hospital medical respite for people experiencing homelessness"],
    phone: "510-759-4289",
    website: "https://bayareacs.org/alameda-county/",
    serviceArea: "Alameda County",
    accessMethod: "referral",
    referralRequirement: "Referral by a hospital case manager or social worker. No walk-ins.",
    lastVerified: "2026-07-27",
    verificationSource: "https://bayareacs.org/alameda-county/",
    status: "VERIFIED",
    notes:
      "Access is only through hospital case managers or social workers. Address not published to protect residents.",
  },

  // -------------------------------------------------------------------------
  // Operation Dignity — Alameda (veterans + outreach)
  // -------------------------------------------------------------------------
  {
    id: "HELP-ALA-0010",
    organization: "Operation Dignity",
    program: "Veteran shelter, transitional and permanent supportive housing",
    categories: ["veterans", "housing-crisis"],
    counties: ["Alameda"],
    populations: ["Veterans and veteran families"],
    serviceTypes: [
      "Veteran shelter",
      "Transitional housing",
      "Permanent supportive housing",
      "Community cabins",
    ],
    phone: "510-287-8465",
    website: "https://operationdignity.org/our-programs/",
    address: "318 Harrison St., Suite 302, Oakland, CA",
    serviceArea: "Alameda County",
    hours: "Business hours",
    eligibility: "Priority for veterans and veteran families",
    accessMethod: "call-first",
    lastVerified: "2026-07-27",
    verificationSource: "https://operationdignity.org/our-programs/",
    status: "VERIFIED",
    notes:
      "Veteran-focused housing and shelter with case management. Non-veterans should generally begin with 211 (or 1-888-886-9660) for direct housing access.",
  },
  {
    id: "HELP-ALA-0011",
    organization: "Operation Dignity",
    program: "Mobile street outreach and encampment engagement",
    categories: ["housing-crisis", "navigation"],
    counties: ["Alameda"],
    serviceTypes: [
      "Mobile street outreach",
      "Encampment engagement",
      "Referrals to shelter and housing",
    ],
    phone: "510-287-8465",
    website: "https://operationdignity.org/contact-us/",
    serviceArea: "Alameda County, with focus on people living in encampments",
    accessMethod: "varies",
    lastVerified: "2026-07-27",
    verificationSource: "https://operationdignity.org/contact-us/",
    status: "VERIFIED",
    notes:
      "Non-veteran direct services are primarily information and referral. Direct housing placement for non-veterans typically begins with 211.",
  },

  // -------------------------------------------------------------------------
  // Abode Services — Alameda
  // -------------------------------------------------------------------------
  {
    id: "HELP-ALA-0004",
    organization: "Abode Services",
    program: "Shelter, outreach, and rapid rehousing — Alameda County",
    categories: ["housing-crisis", "at-risk", "navigation"],
    counties: ["Alameda", "Santa Clara"],
    serviceTypes: [
      "Emergency shelter",
      "Rapid Re-Housing",
      "Permanent supportive housing",
      "Affordable housing",
      "Supportive services",
    ],
    website: "https://abode.org/need-help",
    serviceArea: "Alameda County (and Santa Clara County)",
    accessMethod: "referral",
    referralRequirement:
      "Abode emergency shelter and Rapid Re-Housing programs do not accept direct calls or referrals. For Alameda County shelter and housing help, start with 211 or 1-888-886-9660.",
    lastVerified: "2026-07-27",
    verificationSource: "https://abode.org/alameda-county",
    status: "VERIFIED",
    notes:
      "Access to Abode housing programs is through Coordinated Entry (call 211). Abode does not take walk-ins or direct calls for shelter.",
  },
  {
    id: "HELP-ALA-0012",
    organization: "Abode Services",
    program: "Home Together Move-In Assistance Fund (MAF)",
    categories: ["at-risk", "housing-crisis"],
    counties: ["Alameda"],
    serviceTypes: ["One-time move-in assistance (up to $5,000)"],
    website: "https://abode.org/maf",
    serviceArea: "Alameda County",
    eligibility:
      "Alameda County households currently experiencing homelessness, or who exited homelessness within the past 60 days with confirmed housing. Household income at or below 30% AMI.",
    accessMethod: "referral",
    referralRequirement:
      "Applications must come through the participant's service provider. Individuals cannot apply directly to Abode.",
    lastVerified: "2026-07-27",
    verificationSource: "https://abode.org/maf",
    status: "VERIFIED",
    notes:
      "One-time assistance up to $5,000 for move-in costs. Ask your existing case manager or service provider to submit on your behalf. If you do not have a provider, start with 211.",
  },
  {
    id: "HELP-ALA-0014",
    organization: "Abode Services",
    program: "Street outreach — Alameda County",
    categories: ["housing-crisis", "health", "behavioral-health", "navigation"],
    counties: ["Alameda"],
    serviceTypes: [
      "Street outreach",
      "Connection to housing",
      "Healthcare linkage",
      "Mental health treatment linkage",
    ],
    website: "https://abode.org/outreach",
    serviceArea: "Most of Alameda County",
    accessMethod: "varies",
    lastVerified: "2026-07-27",
    verificationSource: "https://abode.org/outreach",
    status: "VERIFIED",
    notes:
      "Outreach teams meet people where they are. To reach outreach directly, call 211 (or 1-888-886-9660) for dispatch to the appropriate team.",
  },

  // -------------------------------------------------------------------------
  // BOSS — Berkeley / Alameda
  // -------------------------------------------------------------------------
  {
    id: "HELP-ALA-0013",
    organization: "Building Opportunities for Self-Sufficiency (BOSS)",
    program: "Main office and housing information",
    categories: ["housing-crisis", "navigation", "behavioral-health", "reentry", "employment"],
    counties: ["Alameda"],
    serviceTypes: [
      "Shelter (network)",
      "Housing navigation",
      "Reentry support",
      "Employment support",
    ],
    phone: "510-649-1930",
    website: "https://www.self-sufficiency.org/",
    address: "1918 University Ave, Suite 2A, Berkeley, CA",
    serviceArea: "Berkeley, Albany, Emeryville, Oakland (with some Alameda County reach)",
    hours: "Business hours",
    accessMethod: "call-first",
    lastVerified: "2026-07-27",
    verificationSource: "https://www.self-sufficiency.org/housing",
    status: "VERIFIED",
    notes:
      "BOSS's housing network includes Ursula Sherman Village, Casa Maria Safe Haven, South County Homeless Project, and Washington Inn, plus supported independent living sites. Most shelter beds are not available by walk-in — see the housing navigation record for entry pathways.",
  },
  {
    id: "HELP-ALA-0015",
    organization: "Building Opportunities for Self-Sufficiency (BOSS)",
    program: "Housing Navigation",
    categories: ["housing-crisis", "at-risk", "navigation"],
    counties: ["Alameda"],
    serviceTypes: [
      "Housing assessment",
      "Listings",
      "Landlord advocacy",
      "Applications",
      "Subsidy connection",
      "Stabilization",
    ],
    phone: "510-649-1930",
    website: "https://www.self-sufficiency.org/housingnavigation",
    serviceArea:
      "Primarily Berkeley, Albany, Emeryville, and Oakland; other Alameda County residents routed via 211",
    eligibility:
      "Generally people currently in BOSS shelters or PATH, or referred through 211 Coordinated Entry",
    accessMethod: "referral",
    referralRequirement:
      "Eligibility generally requires being in a BOSS shelter/PATH program or a 211 Coordinated Entry referral. Shelter Plus Care and several housing/community-support programs require agency or county referral — there are no open walk-in shelter beds.",
    lastVerified: "2026-07-27",
    verificationSource: "https://www.self-sufficiency.org/housing-and-community-supports",
    status: "VERIFIED",
    notes:
      "BOSS directs residents in Berkeley, Albany, Emeryville, or Oakland to Alameda County Housing Resource Centers. Residents elsewhere in Alameda County should start with 211.",
  },

  // -------------------------------------------------------------------------
  // San Francisco
  // -------------------------------------------------------------------------
  {
    id: "HELP-SFO-0001",
    organization: "San Francisco Department of Homelessness and Supportive Housing",
    program: "SF Coordinated Entry access line",
    categories: ["housing-crisis", "navigation"],
    counties: ["San Francisco"],
    serviceTypes: ["Coordinated entry", "Shelter referral", "Housing assessment"],
    phone: "415-355-7400",
    website: "https://www.sf.gov/departments/department-homelessness-and-supportive-housing",
    serviceArea: "San Francisco",
    hours: "Varies — call to confirm current hours",
    accessMethod: "call-first",
    lastVerified: "2026-07-27",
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
    referralRequirement:
      "Access typically via 211 SF, HSA directly, or through an existing service provider.",
    lastVerified: "2026-07-27",
    verificationSource: "https://www.sf.gov/departments/human-services-agency",
    status: "VERIFIED",
    notes: "Eligibility and availability vary.",
  },

  // -------------------------------------------------------------------------
  // Santa Clara / San Mateo
  // -------------------------------------------------------------------------
  {
    id: "HELP-SCL-0001",
    organization: "Santa Clara County Office of Supportive Housing",
    program: "Destination: Home — coordinated entry and housing programs",
    categories: ["housing-crisis", "navigation"],
    counties: ["Santa Clara"],
    serviceTypes: ["Coordinated entry", "Housing placement", "Prevention"],
    website: "https://destinationhomesv.org",
    serviceArea: "Santa Clara County",
    accessMethod: "call-first",
    lastVerified: "2026-07-27",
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
    lastVerified: "2026-07-27",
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
    referralRequirement: "Access typically through Coordinated Entry, county referral, or 211.",
    lastVerified: "2026-07-27",
    verificationSource: "https://lifemoves.org",
    status: "VERIFIED",
    notes: "See website for current shelter contacts.",
  },

  // -------------------------------------------------------------------------
  // Statewide
  // -------------------------------------------------------------------------
  {
    id: "HELP-CAL-0001",
    organization: "California Department of Housing and Community Development",
    program: "State housing programs — current program list",
    categories: ["at-risk", "housing-crisis"],
    counties: ["Statewide"],
    serviceTypes: ["State housing programs", "Program information"],
    website: "https://www.hcd.ca.gov/grants-and-funding",
    serviceArea: "California",
    accessMethod: "referral",
    lastVerified: "2026-07-27",
    verificationSource: "https://www.hcd.ca.gov/grants-and-funding",
    status: "VERIFIED",
    notes:
      "HCD administers state housing programs. The historical statewide COVID-19 Rent Relief program is closed and is not accepting new applications. For current rental assistance, contact 211 or the local Housing Resource Center.",
  },

  {
    id: "HELP-ALA-0101",
    organization: "Keep Oakland Housed",
    program: "Oakland housing-stability and eviction-prevention access",
    categories: ["at-risk", "legal", "navigation"],
    counties: ["Alameda"],
    serviceArea: "Oakland",
    serviceTypes: [
      "Eviction prevention",
      "Tenant legal services",
      "Housing stabilization",
      "Supportive services",
    ],
    phone: "510-899-9289",
    email: "KeepOaklandHoused@bayareacs.org",
    website: "https://www.keepoaklandhoused.org/howtogethelp",
    accessMethod: "call-or-email",
    lastVerified: "2026-08-14",
    verificationSource: "https://www.keepoaklandhoused.org/howtogethelp",
    status: "VERIFIED",
    notes:
      "The official access page lists multiple legal and supportive-service partners. Program funding, hours, and eligibility can change; contact the program before traveling.",
  },
  {
    id: "HELP-ALA-0102",
    organization: "Bay Area Legal Aid",
    program: "Housing preservation and civil legal assistance",
    categories: ["at-risk", "legal", "domestic-violence"],
    counties: ["Alameda"],
    serviceArea: "Alameda County and the Bay Area",
    serviceTypes: [
      "Tenant legal advice",
      "Housing preservation",
      "Consumer protection",
      "Domestic-violence legal assistance",
    ],
    phone: "1-800-551-5554",
    website: "https://baylegal.org/",
    accessMethod: "call-first",
    lastVerified: "2026-08-14",
    verificationSource:
      "https://www.oaklandcityattorney.org/about/community-initiatives/neighborhood-law-corps/find-legal-assistance/",
    status: "VERIFIED",
    notes:
      "The Oakland City Attorney’s legal-assistance directory identifies Bay Area Legal Aid and its Legal Advice Line. Call for current intake hours and case eligibility.",
  },
  {
    id: "HELP-ALA-0103",
    organization: "Centro Legal de la Raza",
    program: "Tenant and low-income community legal services",
    categories: ["at-risk", "legal", "employment"],
    counties: ["Alameda"],
    serviceArea: "Oakland and the East Bay",
    populations: ["Low-income tenants", "Immigrant communities", "Workers"],
    serviceTypes: [
      "Tenant rights",
      "Housing legal services",
      "Immigration legal services",
      "Workers' rights",
    ],
    phone: "510-437-1554",
    email: "cctr@centrolegal.org",
    website: "https://www.centrolegal.org/",
    accessMethod: "call-or-email",
    lastVerified: "2026-08-14",
    verificationSource: "https://www.keepoaklandhoused.org/howtogethelp",
    status: "VERIFIED",
    notes:
      "The current Keep Oakland Housed access page directs people to call, email, or leave voicemail for legal assistance. Confirm the appropriate intake unit before visiting.",
  },
  {
    id: "HELP-ALA-0104",
    organization: "East Oakland Community Project",
    program: "Residential and community-based homelessness services",
    categories: ["housing-crisis", "families", "youth", "navigation"],
    counties: ["Alameda"],
    serviceArea: "Oakland and Alameda County",
    populations: ["Individual adults", "Families with children", "Young adults"],
    serviceTypes: [
      "Emergency housing",
      "Transitional support",
      "Family programs",
      "Housing navigation",
    ],
    website: "https://www.eocp.net/residential-services/",
    accessMethod: "call-first",
    lastVerified: "2026-08-14",
    verificationSource: "https://www.eocp.net/residential-services/",
    status: "VERIFIED",
    notes:
      "EOCP describes multiple residential programs serving adults, families, and young adults. Openings and referral paths vary by program; call 211 or contact EOCP through its official site before traveling.",
  },
  {
    id: "HELP-ALA-0105",
    organization: "St. Mary’s Center",
    program: "Housing and food assistance for seniors",
    categories: ["older-adults", "housing-crisis", "food-material", "at-risk"],
    counties: ["Alameda"],
    serviceArea: "West Oakland",
    populations: ["Older adults", "Preschool families"],
    serviceTypes: ["Housing assistance", "Food assistance", "Senior support"],
    phone: "510-923-9600 ext. 297",
    website: "https://stmaryscenter.org/",
    accessMethod: "call-first",
    lastVerified: "2026-08-14",
    verificationSource: "https://stmaryscenter.org/",
    status: "VERIFIED",
    notes:
      "The official site directs seniors seeking housing or food assistance to extension 297 and directs people seeking shelter to 211. Confirm current service hours before traveling.",
  },
  {
    id: "HELP-ALA-0106",
    organization: "Covenant House California",
    program: "Oakland shelter and support for young adults",
    categories: [
      "youth",
      "housing-crisis",
      "health",
      "behavioral-health",
      "employment",
      "legal",
      "lgbtq",
    ],
    counties: ["Alameda"],
    serviceArea: "Oakland",
    populations: ["Young people ages 18–24", "LGBTQ+ young people"],
    serviceTypes: [
      "Emergency shelter",
      "Drop-in services",
      "Transitional housing",
      "Healthcare",
      "Education and employment",
      "Case management",
    ],
    phone: "510-379-1010",
    website: "https://www.covenanthouse.org/homeless-shelters/oakland-california",
    address: "200 Harrison Street, Oakland, CA 94607",
    hours: "Emergency services available 24 hours, 7 days",
    eligibility: "Young people ages 18–24",
    accessMethod: "call-first",
    lastVerified: "2026-08-14",
    verificationSource: "https://www.covenanthouse.org/homeless-shelters/oakland-california",
    status: "VERIFIED",
    notes:
      "The official Oakland location page identifies the site as a safe space for LGBTQ+ youth. Call before traveling to confirm current bed and drop-in availability.",
  },
  {
    id: "HELP-ALA-0107",
    organization: "Swords to Plowshares",
    program: "Oakland Veterans Center",
    categories: [
      "veterans",
      "housing-crisis",
      "at-risk",
      "legal",
      "employment",
      "behavioral-health",
      "navigation",
    ],
    counties: ["Alameda"],
    serviceArea: "Oakland and the East Bay",
    populations: ["Veterans"],
    serviceTypes: [
      "Housing assistance",
      "Benefits and legal support",
      "Employment",
      "Case management",
      "Wellness services",
    ],
    phone: "510-844-7500",
    website: "https://www.swords-to-plowshares.org/",
    address: "330 Franklin Street, Suite 100, Oakland, CA 94607",
    hours: "Monday–Friday, 8:30 AM–4:30 PM",
    accessMethod: "walk-in",
    lastVerified: "2026-08-14",
    verificationSource: "https://www.swords-to-plowshares.org/",
    status: "VERIFIED",
    notes:
      "The official site lists the Oakland Veterans Center, address, phone, and current weekday hours. Call before traveling in case of schedule changes.",
  },
  {
    id: "HELP-ALA-0108",
    organization: "Building Futures",
    program: "Housing and domestic-violence support",
    categories: ["domestic-violence", "housing-crisis", "families", "navigation"],
    counties: ["Alameda"],
    serviceArea: "Alameda County",
    populations: ["Survivors of domestic violence", "Individuals", "Families"],
    serviceTypes: ["Emergency shelter", "Housing support", "Domestic-violence services"],
    website: "https://bfwc.org/",
    accessMethod: "call-first",
    lastVerified: "2026-08-14",
    verificationSource: "https://bfwc.org/",
    status: "VERIFIED",
    notes:
      "Building Futures serves people facing homelessness and domestic violence. Protected shelter locations are intentionally not published here; use the official site or a confidential hotline for current access.",
  },
];
