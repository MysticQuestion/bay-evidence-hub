// Entity registry — organizations, people, places, properties.
// The public knowledge-graph substrate. Only relationships that exist in
// structured records are surfaced; everything else is explicitly marked
// "relationship not yet documented".

export type EntityCoverage = "documented" | "developing" | "coverage-developing";

export interface Organization {
  slug: string;
  name: string;
  kind: "state-agency" | "coc" | "county-agency" | "city-agency" | "nonprofit" | "policy-institute" | "audit-body" | "regional-body" | "federal-agency";
  jurisdiction: string;
  mandate: string;
  coverage: EntityCoverage;
  homepage?: string;
  publicRecordsContact?: string;
  notes?: string;
}

export const ORGANIZATIONS: Organization[] = [
  { slug: "hud", name: "U.S. Department of Housing and Urban Development", kind: "federal-agency", jurisdiction: "United States", mandate: "Federal housing policy, CoC administration, PIT/HIC data collection.", coverage: "documented", homepage: "https://www.hud.gov/" },
  { slug: "cal-hcd", name: "California Housing and Community Development", kind: "state-agency", jurisdiction: "California", mandate: "State housing programs, RHNA administration, Homekey.", coverage: "documented", homepage: "https://www.hcd.ca.gov/" },
  { slug: "cal-bcsh", name: "California Business, Consumer Services and Housing Agency", kind: "state-agency", jurisdiction: "California", mandate: "HHAP administration, Cal ICH oversight.", coverage: "documented", homepage: "https://bcsh.ca.gov/" },
  { slug: "cal-ich", name: "California Interagency Council on Homelessness", kind: "state-agency", jurisdiction: "California", mandate: "Statewide coordination, HDIS data system.", coverage: "documented", homepage: "https://bcsh.ca.gov/calich/" },
  { slug: "cal-auditor", name: "California State Auditor", kind: "audit-body", jurisdiction: "California", mandate: "Independent state audits — including the 2024 homelessness accountability audits.", coverage: "documented", homepage: "https://www.auditor.ca.gov/" },
  { slug: "sf-hsh", name: "San Francisco Department of Homelessness and Supportive Housing", kind: "city-agency", jurisdiction: "San Francisco", mandate: "SF CoC lead, PSH portfolio, HMIS custodian.", coverage: "documented", homepage: "https://hsh.sfgov.org/" },
  { slug: "sf-controller", name: "San Francisco Office of the Controller", kind: "audit-body", jurisdiction: "San Francisco", mandate: "City audits — including HSH performance and Prop C accountability.", coverage: "documented", homepage: "https://sfcontroller.org/" },
  { slug: "sf-civil-grand-jury", name: "San Francisco Civil Grand Jury", kind: "audit-body", jurisdiction: "San Francisco", mandate: "Independent oversight — recurring reports on homelessness spending.", coverage: "documented" },
  { slug: "alameda-oakland-continuum", name: "EveryOne Home (Alameda County CoC)", kind: "coc", jurisdiction: "Alameda", mandate: "Alameda County continuum-of-care lead.", coverage: "documented", homepage: "https://everyonehome.org/" },
  { slug: "santa-clara-oshc", name: "Santa Clara County Office of Supportive Housing", kind: "county-agency", jurisdiction: "Santa Clara", mandate: "PSH development, contracts, and county homelessness response.", coverage: "documented" },
  { slug: "destination-home", name: "Destination: Home (Santa Clara County)", kind: "nonprofit", jurisdiction: "Santa Clara", mandate: "Public-private homelessness prevention and system funder.", coverage: "documented", homepage: "https://destinationhomesv.org/" },
  { slug: "abag", name: "Association of Bay Area Governments (ABAG)", kind: "regional-body", jurisdiction: "Regional (Bay Area)", mandate: "Regional planning body — RHNA allocation.", coverage: "documented", homepage: "https://abag.ca.gov/" },
  { slug: "mtc", name: "Metropolitan Transportation Commission", kind: "regional-body", jurisdiction: "Regional (Bay Area)", mandate: "Regional transportation and housing coordination.", coverage: "developing", homepage: "https://mtc.ca.gov/" },
  { slug: "ucsf-benioff-hi", name: "UCSF Benioff Homelessness and Housing Initiative", kind: "policy-institute", jurisdiction: "California", mandate: "CASPEH lead — California Statewide Study of People Experiencing Homelessness.", coverage: "documented", homepage: "https://homelessness.ucsf.edu/" },
  { slug: "pppic", name: "Public Policy Institute of California", kind: "policy-institute", jurisdiction: "California", mandate: "Non-partisan policy research.", coverage: "documented", homepage: "https://www.ppic.org/" },
  { slug: "spur", name: "SPUR", kind: "policy-institute", jurisdiction: "Regional (Bay Area)", mandate: "Bay Area urban policy research and advocacy.", coverage: "documented", homepage: "https://www.spur.org/" },
];

export interface PersonRecord {
  slug: string;
  name: string;
  role: string;
  organizationSlug?: string;
  jurisdiction: string;
  // Institutional responsibility only. No biographical details, no personality
  // framing. Fields per the mandate: role, tenure, appointing authority,
  // decision power, committees, public votes, policy initiatives.
  tenure?: string;
  appointingAuthority?: string;
  decisionPower?: string;
  coverage: EntityCoverage;
  notes?: string;
}

export const PEOPLE: PersonRecord[] = [
  // Coverage developing — role slots are documented; occupants of elected /
  // appointed roles rotate and must be verified before publication.
  {
    slug: "sf-mayor",
    name: "San Francisco Mayor (role)",
    role: "Mayor, City and County of San Francisco",
    jurisdiction: "San Francisco",
    appointingAuthority: "Elected by SF voters",
    decisionPower: "Executive authority over HSH; annual budget proposal.",
    coverage: "coverage-developing",
    notes: "Role documented. Current occupant not published here until independently verified.",
  },
  {
    slug: "cal-auditor-role",
    name: "California State Auditor (role)",
    role: "Head of California State Auditor's Office",
    organizationSlug: "cal-auditor",
    jurisdiction: "California",
    appointingAuthority: "Joint Legislative Audit Committee",
    decisionPower: "Independent audits, including recurring homelessness accountability audits.",
    coverage: "coverage-developing",
  },
];

export interface PlaceRecord {
  slug: string;
  name: string;
  kind: "county" | "city" | "coc" | "district" | "neighborhood" | "corridor";
  parentSlug?: string;
  coverage: EntityCoverage;
  notes?: string;
}

// Nine counties are the primary place hierarchy. Cities/neighborhoods are
// scaffolded but explicitly coverage-developing until per-place records exist.
export const PLACES: PlaceRecord[] = [
  { slug: "alameda", name: "Alameda County", kind: "county", coverage: "documented" },
  { slug: "contra-costa", name: "Contra Costa County", kind: "county", coverage: "documented" },
  { slug: "marin", name: "Marin County", kind: "county", coverage: "documented" },
  { slug: "napa", name: "Napa County", kind: "county", coverage: "documented" },
  { slug: "san-francisco", name: "San Francisco (County / CoC)", kind: "county", coverage: "documented" },
  { slug: "san-mateo", name: "San Mateo County", kind: "county", coverage: "documented" },
  { slug: "santa-clara", name: "Santa Clara County", kind: "county", coverage: "documented" },
  { slug: "solano", name: "Solano County", kind: "county", coverage: "documented" },
  { slug: "sonoma", name: "Sonoma County", kind: "county", coverage: "documented" },
  { slug: "oakland", name: "Oakland", kind: "city", parentSlug: "alameda", coverage: "developing" },
  { slug: "berkeley", name: "Berkeley", kind: "city", parentSlug: "alameda", coverage: "coverage-developing" },
  { slug: "san-jose", name: "San Jose", kind: "city", parentSlug: "santa-clara", coverage: "developing" },
];

export interface PropertyRecord {
  slug: string;
  name: string;
  kind: "psh" | "interim" | "shelter" | "navigation-center" | "safe-parking" | "tiny-home-village";
  jurisdictionSlug: string;
  coverage: EntityCoverage;
  notes?: string;
}

// No parcel-level records ingested yet; the schema is live so records can
// be added without further data-model change.
export const PROPERTIES: PropertyRecord[] = [];
