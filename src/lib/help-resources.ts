export type HelpResourceStatus = "VERIFIED" | "PARTIAL_DIRECTORY" | "SOURCE_NEEDED";

export interface HelpResource {
  id: string;
  organization: string;
  program: string;
  county: string;
  cityOrServiceArea: string;
  population: string[];
  serviceTypes: string[];
  phone?: string;
  text?: string;
  website: string;
  hours?: string;
  eligibility?: string;
  languageAccess?: string;
  disabilityAccess?: string;
  accessMode: string;
  lastVerified: string;
  verificationSource: string;
  status: HelpResourceStatus;
  notes: string;
}

export const REGIONAL_HELP_RESOURCES: HelpResource[] = [
  {
    id: "HELP-REG-211",
    organization: "211",
    program: "Local information and referral network",
    county: "Regional / national routing",
    cityOrServiceArea: "Connects callers to local 211 services where available",
    population: ["General public", "People seeking housing, food, health, utility, and social-service referrals"],
    serviceTypes: ["Housing navigation", "Homelessness referrals", "Food", "Utilities", "Health", "Caregiver resources", "Disaster recovery"],
    phone: "211",
    website: "https://www.211.org/",
    accessMode: "Call 211 or use the local-211 finder on 211.org.",
    lastVerified: "2026-07-10",
    verificationSource: "United Way Worldwide 211 official site",
    status: "VERIFIED",
    notes: "211 connects people to local information and referral services. Availability, hours, and program inventory vary by local 211 provider.",
  },
  {
    id: "HELP-SCC-H4Y",
    organization: "County of Santa Clara Office of Supportive Housing",
    program: "Here4You hotline",
    county: "Santa Clara County",
    cityOrServiceArea: "Santa Clara County",
    population: ["Singles", "Couples", "Families seeking temporary housing"],
    serviceTypes: ["Emergency shelter matching", "Transportation to shelter", "Rental-assistance referral", "Community-resource referral"],
    phone: "(408) 385-2400",
    website: "https://osh.santaclaracounty.gov/shelter-and-housing-support/temporary-and-emergency-shelter/find-shelter",
    hours: "Daily, 9:00 AM–7:00 PM",
    accessMode: "Call the Here4You hotline for centralized temporary-housing referrals.",
    lastVerified: "2026-07-10",
    verificationSource: "County of Santa Clara Office of Supportive Housing official Find Shelter page",
    status: "VERIFIED",
    notes: "The official county page says Here4You centralizes referrals to temporary housing and serves singles, couples, and families.",
  },
];

export const COUNTY_HELP_DIRECTORY = [
  {
    slug: "alameda",
    county: "Alameda County",
    status: "PARTIAL_DIRECTORY" as const,
    primaryAction: "Call 211 for current local navigation; use the county room for official system and data sources.",
  },
  {
    slug: "contra-costa",
    county: "Contra Costa County",
    status: "PARTIAL_DIRECTORY" as const,
    primaryAction: "Call 211 for current local navigation; use the county room for official county evidence and system context.",
  },
  {
    slug: "marin",
    county: "Marin County",
    status: "PARTIAL_DIRECTORY" as const,
    primaryAction: "Call 211 for current local navigation; use the county room for official county homelessness sources.",
  },
  {
    slug: "napa",
    county: "Napa County",
    status: "PARTIAL_DIRECTORY" as const,
    primaryAction: "Call 211 for current local navigation; use the county room for official county homelessness sources.",
  },
  {
    slug: "san-francisco",
    county: "San Francisco",
    status: "PARTIAL_DIRECTORY" as const,
    primaryAction: "Use 911 for immediate danger or urgent medical emergencies. Bay Evidence is still verifying the complete current city-specific shelter and non-emergency access directory before publishing it here.",
  },
  {
    slug: "san-mateo",
    county: "San Mateo County",
    status: "PARTIAL_DIRECTORY" as const,
    primaryAction: "Call 211 for current local navigation; use the county room for official county homelessness sources.",
  },
  {
    slug: "santa-clara",
    county: "Santa Clara County",
    status: "VERIFIED" as const,
    primaryAction: "For temporary housing referrals, call the county Here4You hotline at (408) 385-2400, daily 9:00 AM–7:00 PM.",
  },
  {
    slug: "solano",
    county: "Solano County",
    status: "PARTIAL_DIRECTORY" as const,
    primaryAction: "Call 211 for current local navigation; use the county room for official county homelessness sources.",
  },
  {
    slug: "sonoma",
    county: "Sonoma County",
    status: "PARTIAL_DIRECTORY" as const,
    primaryAction: "Call 211 for current local navigation; use the county room for official county homelessness sources.",
  },
] as const;

export function helpDirectoryForCounty(slug: string) {
  return COUNTY_HELP_DIRECTORY.find((entry) => entry.slug === slug);
}
