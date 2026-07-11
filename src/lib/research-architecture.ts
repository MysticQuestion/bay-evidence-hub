export const EVIDENCE_TIERS = [
  {
    tier: "A",
    name: "Primary evidence",
    use: "Counts, budgets, contracts, program outputs, official findings, methodology, legal text, and documented administrative failures.",
  },
  {
    tier: "B",
    name: "Peer-reviewed empirical research",
    use: "Causal inference, epidemiology, mortality, behavioral health, aging, housing trajectories, victimization, service access, and longitudinal analysis.",
  },
  {
    tier: "C",
    name: "University and institutional research",
    use: "Structural interpretation, policy design, regional comparison, hypothesis development, and competing institutional frameworks.",
  },
  {
    tier: "D",
    name: "Accountability and explanatory journalism",
    use: "Chronology, implementation, local accountability, institutional consequences, interviews, and public-record leads.",
  },
  {
    tier: "E",
    name: "Documentary, audio, video, and first-person evidence",
    use: "Environmental observation, institutional culture, lived experience, spatial analysis, rhetoric, and longitudinal narrative evidence.",
  },
] as const;

export const QUESTION_PATHWAYS = [
  {
    slug: "how-many-people",
    question: "How many people are experiencing homelessness?",
    path: [
      "PIT counts",
      "HIC",
      "HMIS enrollment",
      "annual service flow",
      "inflow and outflow",
      "unsheltered trends",
      "methodology disputes",
      "county comparisons",
    ],
  },
  {
    slug: "where-money-goes",
    question: "Where does the money go?",
    path: [
      "appropriations",
      "agency allocations",
      "grants",
      "contracts",
      "vendors",
      "subcontractors",
      "program capacity",
      "utilization",
      "durable outcomes",
    ],
  },
  {
    slug: "why-people-become-homeless",
    question: "Why are people becoming homeless?",
    path: [
      "rent burden",
      "eviction",
      "income shock",
      "family conflict",
      "domestic violence",
      "institutional discharge",
      "disability",
      "housing precarity",
      "longitudinal research",
    ],
  },
  {
    slug: "what-happens-in-system",
    question: "What happens after someone enters the system?",
    path: [
      "outreach",
      "coordinated entry",
      "assessment",
      "interim housing",
      "PSH",
      "rapid rehousing",
      "housing exits",
      "retention",
      "returns to homelessness",
    ],
  },
] as const;

export const RESEARCH_DOMAINS = [
  "Population size and prevalence",
  "Pathways into homelessness",
  "First-time homelessness and prevention failure",
  "Duration and chronicity",
  "Returns to homelessness",
  "Rent and affordability pressure",
  "Extremely low-income housing deficit and vouchers",
  "Eviction and displacement",
  "Rent arrears and household financial fragility",
  "Housing production and land-use governance",
  "Coordinated entry",
  "Street outreach",
  "Navigation centers and access points",
  "Documentation barriers",
  "Cross-county service mobility",
  "Emergency shelter capacity",
  "Interim housing performance",
  "Tiny homes, cabins, safe sleeping, and sanctioned sites",
  "Safe parking and vehicle residency",
  "Shelter quality and civil conditions",
  "Permanent supportive housing",
  "Rapid rehousing",
  "Housing Choice Vouchers",
  "Homekey and property acquisition",
  "Housing retention and tenant experience",
  "Rental assistance",
  "Legal defense and tenant protection",
  "Diversion and problem solving",
  "Institutional discharge prevention",
  "Early-warning indicators",
  "Physical health",
  "Behavioral health and substance use",
  "Homeless Mortality Observatory",
  "Medi-Cal and CalAIM",
  "Disability systems",
  "Arrests and citations",
  "Encampment operations",
  "Victimization and personal safety",
  "Courts, civil rights, and litigation",
  "Public-space governance",
  "Race and structural inequality",
  "Older adults",
  "Youth and transition-age youth",
  "Families, children, and pregnancy",
  "Population-specific system gaps",
  "Employment and labor participation",
  "Income and benefits",
  "Material survival infrastructure",
  "Digital exclusion",
  "Education and human-capital disruption",
  "Fiscal accountability",
  "Provider performance",
  "Facilities and property dossiers",
  "Geographic research",
  "Governance and institutional architecture",
  "Climate and environmental exposure",
  "Public opinion, politics, and media",
  "Research methodology",
  "Data Quality Observatory",
] as const;

export const UNKNOWN_REGISTRY = [
  {
    question:
      "How many people placed into housing remain housed at 12 and 24 months, measured consistently across all nine counties?",
    why: "Placement counts without retention cannot establish durable resolution.",
    likelyHolders: [
      "Continuums of Care",
      "HMIS leads",
      "county homelessness departments",
      "housing providers",
    ],
    obstacle:
      "Incompatible definitions, privacy restrictions, and weak cross-county longitudinal linkage.",
    resolution:
      "Harmonized cohort definitions and privacy-preserving cross-system longitudinal analysis.",
    priority: "Critical",
  },
  {
    question: "What happens to people 30, 90, 180, and 365 days after an encampment clearance?",
    why: "Site closure is not equivalent to ending homelessness.",
    likelyHolders: [
      "cities",
      "counties",
      "outreach contractors",
      "shelter operators",
      "HMIS leads",
    ],
    obstacle:
      "Operations are usually measured as site events rather than person-level longitudinal outcomes.",
    resolution:
      "Person- and site-level follow-up with documented destinations and recurrence checks.",
    priority: "Critical",
  },
  {
    question:
      "Where does housing displacement originate compared with where homelessness becomes visible and services are concentrated?",
    why: "Regional displacement may be produced in one jurisdiction while fiscal and service burdens are concentrated elsewhere.",
    likelyHolders: [
      "CoCs",
      "counties",
      "cities",
      "HMIS leads",
      "court systems",
      "housing agencies",
    ],
    obstacle:
      "Last stable address, displacement location, first unsheltered location, and service geography are rarely linked.",
    resolution: "Regional longitudinal mobility dataset with harmonized geographic fields.",
    priority: "Critical",
  },
  {
    question:
      "How many people are living in vehicles, and what happens after towing, impoundment, or vehicle loss?",
    why: "Vehicle homelessness is strategically important in suburban geographies, working households, and families, but is poorly measured.",
    likelyHolders: [
      "PIT teams",
      "parking agencies",
      "police departments",
      "tow contractors",
      "safe parking providers",
    ],
    obstacle: "Enumeration difficulty and fragmented administrative records.",
    resolution: "Linked vehicle-residency, towing, safe-parking, and housing-outcome records.",
    priority: "High",
  },
  {
    question:
      "What is the scale of hidden homelessness across couch surfing, doubled-up households, unstable motel residence, and informal occupancy?",
    why: "Street-centered measurement misses substantial housing precarity and prevention opportunity.",
    likelyHolders: [
      "schools",
      "Census products",
      "tenant organizations",
      "social services",
      "motel programs",
    ],
    obstacle: "No single operational definition or complete administrative universe.",
    resolution:
      "Mixed-method estimation using survey, education, service, and local administrative data.",
    priority: "High",
  },
  {
    question:
      "What are mortality, morbidity, isolation, safety, and care-access outcomes after housing placement?",
    why: "Housing placement is an important outcome but not the endpoint of health analysis.",
    likelyHolders: [
      "public health departments",
      "medical examiners",
      "managed care plans",
      "PSH providers",
    ],
    obstacle: "Housing and health systems are analyzed in separate silos.",
    resolution:
      "Privacy-preserving linkage of placement, retention, health utilization, and mortality data.",
    priority: "Critical",
  },
  {
    question: "What is the cost per durable outcome for major contracts and providers?",
    why: "Appropriation and activity counts do not establish cost-effectiveness.",
    likelyHolders: ["contracting agencies", "auditors", "providers", "HMIS leads"],
    obstacle:
      "Expenditures, unique persons, exits, retention, and returns are rarely joined at contract level.",
    resolution:
      "Contract-to-outcome data model with common retention intervals and transparent denominators.",
    priority: "Critical",
  },
  {
    question:
      "Can individual homelessness trajectories be followed across county and CoC boundaries?",
    why: "Administrative boundaries can create false narratives about migration, duplication, and responsibility.",
    likelyHolders: ["HDIS", "CoCs", "HMIS leads", "counties"],
    obstacle: "Privacy, identifier matching, and fragmented governance.",
    resolution:
      "State-supported privacy-preserving linkage with transparent governance and research access controls.",
    priority: "Critical",
  },
] as const;

export const CLAIMS_EVIDENCE = [
  {
    claim: "People come here for services.",
    evidenceNeeded:
      "Prior stable residence, displacement origin, timing of migration, and service-use chronology.",
  },
  {
    claim: "Housing First failed.",
    evidenceNeeded:
      "Program fidelity, intervention dosage, placement type, comparison group, retention, exits, and returns to homelessness.",
  },
  {
    claim: "Sweeps solve encampments.",
    evidenceNeeded:
      "Person-level and site-level outcomes at 30, 90, and 180 days, including shelter, housing, relocation, incarceration, and recurrence.",
  },
  {
    claim: "Mental illness causes the crisis.",
    evidenceNeeded:
      "Longitudinal timing of symptoms relative to housing loss, duration bias, and comparison with similarly vulnerable housed populations.",
  },
  {
    claim: "We spent X billion dollars.",
    evidenceNeeded:
      "Appropriation, obligation, expenditure, recapture, timing, geography, and eligible-use distinctions.",
  },
  {
    claim: "We housed X people.",
    evidenceNeeded:
      "Unique persons, placement type, move-in verification, retention interval, exits, and return-to-homelessness rate.",
  },
  {
    claim: "Homelessness fell.",
    evidenceNeeded:
      "Methodology-consistent PIT trends plus annual service-flow data, inflow, exits, and geographic displacement checks.",
  },
] as const;

export const DASHBOARD_ROADMAP = [
  "Regional Crisis Overview",
  "Nine-County Comparison",
  "PIT/HIC Explorer",
  "Annual System Flow",
  "Inflow and First-Time Homelessness",
  "Length of Time Homeless",
  "Returns to Homelessness",
  "Demographic Equity",
  "Older Adult Housing Instability",
  "Youth and Family Housing Instability",
  "Eviction and Displacement",
  "Rent Burden and Housing Pressure",
  "Affordable Housing Deficit",
  "Shelter Capacity and Utilization",
  "Interim Housing Performance",
  "Permanent Supportive Housing",
  "Rapid Rehousing Outcomes",
  "Voucher Access and Lease-Up",
  "Homekey Project Tracker",
  "Prevention Programs",
  "Encampment Operations and Outcomes",
  "Homeless Mortality Observatory",
  "Health and Care Access",
  "Justice-System Intersection",
  "Funding Flow Explorer",
  "Contracts and Providers",
  "Facility and Property Atlas",
  "Housing Pipeline",
  "Research Evidence Map",
  "Data Quality and Methodology Observatory",
] as const;
