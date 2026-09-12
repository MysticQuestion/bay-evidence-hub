export interface ResearchCollection {
  slug: string;
  title: string;
  description: string;
  researchQuestion: string;
  keywords: string[];
}

export const RESEARCH_COLLECTIONS: ResearchCollection[] = [
  {
    slug: "causes-and-pathways",
    title: "Causes and Pathways",
    description:
      "Entry into homelessness, housing precarity, eviction, rent burden, income shock, family conflict, institutional discharge, job loss, and the events immediately preceding housing loss.",
    researchQuestion:
      "What pathways lead into homelessness, and where could prevention have interrupted them?",
    keywords: [
      "pathways",
      "edge of homelessness",
      "structural foundations",
      "causes",
      "painful path",
      "prevention",
    ],
  },
  {
    slug: "regional-burden-shifting",
    title: "Regional Burden Shifting",
    description:
      "The geographic relationship among displacement origin, visible homelessness, service concentration, enforcement, housing production, and fiscal responsibility.",
    researchQuestion:
      "Where does housing loss originate, where does homelessness become visible, where are services located, and which governments bear the cost?",
    keywords: [
      "regional",
      "bay area",
      "east bay suburbs",
      "tri-valley",
      "county",
      "oakland’s homeless count",
    ],
  },
  {
    slug: "encampments-and-sweeps",
    title: "Encampments and Sweeps",
    description:
      "Wood Street, Berkeley, San Francisco litigation, Grants Pass, displacement effects, property loss, health consequences, enforcement, and post-clearance outcomes.",
    researchQuestion:
      "What happens to people and sites 30, 90, 180, and 365 days after an encampment operation?",
    keywords: ["encampment", "sweep", "wood street", "grants pass", "camping", "clear encampments"],
  },
  {
    slug: "money-contracts-accountability",
    title: "Money, Contracts, and Accountability",
    description:
      "Appropriations, agency allocations, contracts, subcontractors, program capacity, utilization, audits, performance measures, and durable outcomes.",
    researchQuestion:
      "Can public spending be traced from appropriation to cost per durable outcome?",
    keywords: [
      "audit",
      "spending",
      "money",
      "oversight",
      "at scale",
      "controller",
      "measure w",
      "funding",
    ],
  },
  {
    slug: "permanent-supportive-housing",
    title: "Permanent Supportive Housing",
    description:
      "PSH financing, vacancies, referrals, operations, harm reduction, resident health and safety, retention, mortality, maintenance, and contractor accountability.",
    researchQuestion:
      "Which PSH conditions produce durable housing, safety, health, and quality of life?",
    keywords: [
      "permanent supportive",
      "supportive housing",
      "homes for the homeless sit vacant",
      "housing retention",
      "harm reduction",
    ],
  },
  {
    slug: "aging-and-homelessness",
    title: "Aging and Homelessness",
    description:
      "Later-life pathways into homelessness, disability, falls, caregiving, symptom burden, depression, loneliness, mortality, exits, and returns.",
    researchQuestion: "How must homelessness systems change as the population they serve ages?",
    keywords: [
      "older",
      "aging",
      "falls",
      "caregiving",
      "loneliness",
      "mortality among homeless older",
    ],
  },
  {
    slug: "youth-family-gender-lgbtq",
    title: "Youth, Family, Gender, and LGBTQ+ Homelessness",
    description:
      "Youth homelessness, family instability, pregnancy, intimate partner violence, LGBTQ+ experiences, family shelter access, and populations poorly captured by universal systems.",
    researchQuestion:
      "Where do universal homelessness systems systematically fail distinct populations?",
    keywords: ["youth", "family", "lgbtq", "pregnancy", "violence", "hidden in plain sight"],
  },
  {
    slug: "health-and-mortality",
    title: "Health and Mortality",
    description:
      "Chronic illness, disability, health-care access, emergency services, overdose, sudden death, injury, psychiatric systems, and premature mortality.",
    researchQuestion:
      "How does homelessness change exposure to illness, injury, care failure, and death?",
    keywords: ["mortality", "death", "health care", "health risk", "symptom burden", "depressive"],
  },
  {
    slug: "behavioral-health-substance-use",
    title: "Behavioral Health and Substance Use",
    description:
      "Conditions preceding housing loss, conditions aggravated by homelessness, duration bias, treatment access, harm reduction, recovery, and the temporal relationship between homelessness and behavioral health.",
    researchQuestion:
      "Which behavioral-health conditions precede homelessness, which worsen during it, and which interventions improve durable outcomes?",
    keywords: ["substance", "drug", "behavioral health", "treatment", "mental", "harm reduction"],
  },
  {
    slug: "race-and-equity",
    title: "Race and Equity",
    description:
      "Racial disproportionality, exclusionary housing systems, wealth inequality, eviction exposure, discrimination, criminal-legal interaction, service access, and differential outcomes.",
    researchQuestion:
      "How do historical and current systems produce unequal exposure, access, and outcomes?",
    keywords: ["equity", "racial", "black", "latine", "disparity"],
  },
  {
    slug: "vehicle-homelessness",
    title: "Vehicle Homelessness",
    description:
      "Vehicle and RV residency, towing, impoundment, registration barriers, safe parking, working households, families, suburban geography, vehicle loss, and housing exits.",
    researchQuestion:
      "How large is vehicle homelessness, and what happens when the vehicle itself is lost?",
    keywords: ["vehicle", "rv", "parking", "cars"],
  },
  {
    slug: "prevention-and-inflow",
    title: "Prevention and Inflow",
    description:
      "Rental assistance, rent arrears, eviction prevention, shallow subsidies, legal intervention, family stabilization, income shock, benefit interruption, and coordinated prevention.",
    researchQuestion:
      "Which interventions prevent housing loss before a household enters the homelessness system?",
    keywords: [
      "prevention",
      "inflow",
      "edge of homelessness",
      "rental",
      "eviction",
      "regional action plan",
    ],
  },
];

export function collectionBySlug(slug: string) {
  return RESEARCH_COLLECTIONS.find((collection) => collection.slug === slug);
}
