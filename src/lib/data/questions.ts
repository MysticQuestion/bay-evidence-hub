// Question-based entry points. Each question routes readers into the
// evidence graph, not into a single answer. Where an authoritative number
// exists in existing data (PIT, HHAP/Homekey), we surface it with citation.
// Where no synthesis exists yet we say so explicitly.

import type { Topic } from "@/lib/sources";
import type { ResearchDomain } from "./domains";

export interface QuestionPath {
  slug: string;
  question: string;
  lede: string;
  // What is (and isn't) known — plain-English, non-committal where evidence
  // is genuinely contested or missing.
  whatIsKnown: string;
  whatIsNotKnown: string;
  relatedTopics: Topic[];
  relatedDomains: ResearchDomain["slug"][];
  // Routes that carry the primary evidence for this question.
  evidenceRoutes: {
    to:
      | "/counts"
      | "/spending"
      | "/library"
      | "/corpus"
      | "/timeline"
      | "/counties"
      | "/collections"
      | "/documents"
      | "/unknowns"
      | "/claims-evidence"
      | "/data/indicators"
      | "/data/dashboards"
      | "/data/quality"
      | "/organizations"
      | "/programs"
      | "/changes";
    label: string;
    note?: string;
  }[];
}

export const QUESTION_PATHS: QuestionPath[] = [
  {
    slug: "how-many",
    question: "How many people are experiencing homelessness in the Bay Area?",
    lede:
      "The most common question — and the one where methodology matters most. PIT counts, HIC inventories, and HMIS annual counts all measure different things.",
    whatIsKnown:
      "A single-night point-in-time (PIT) count is conducted biennially in most Bay Area CoCs and produces the most-cited regional total. HIC captures the sheltered inventory. Both are federally standardized but structurally undercount unsheltered adults, families in cars, and hidden homelessness.",
    whatIsNotKnown:
      "The number of unique people who experience homelessness across a full year (system flow) is not consistently published for all nine CoCs. Cross-county double-counting has not been resolved at the regional level.",
    relatedTopics: ["data-methodology", "shelter-system"],
    relatedDomains: ["population-prevalence", "duration-chronicity", "research-methodology", "data-quality-observatory"],
    evidenceRoutes: [
      { to: "/counts", label: "PIT counts, methodology, and cycle warnings" },
      { to: "/collections", label: "Data & methodology collection" },
      { to: "/counties", label: "By county — nine county rooms" },
      { to: "/unknowns", label: "Unknowns registry — annual flow gap" },
    ],
  },
  {
    slug: "where-does-money-go",
    question: "Where does the money go?",
    lede:
      "Bay Evidence tracks the appropriation-to-outcome chain: state funding → agency → program → contract → contractor → deliverable → performance result.",
    whatIsKnown:
      "State appropriations (HHAP rounds, Homekey rounds), county General Fund allocations, and federal CoC award levels are public. Audits and grand-jury reports document contract structure, expenditure rate, and outcome reporting gaps.",
    whatIsNotKnown:
      "Cost per durable outcome — cost per housing placement retained at 12/24 months by contractor — is not systematically published for most contracts. Subcontractor-level flow-through is often invisible in public disclosures.",
    relatedTopics: ["money-contracts-accountability", "public-funding"],
    relatedDomains: ["fiscal-accountability", "provider-performance", "housing-production", "homekey"],
    evidenceRoutes: [
      { to: "/spending", label: "State awards — HHAP + Homekey" },
      { to: "/documents", label: "Audits, grand-jury reports, contracts" },
      { to: "/organizations", label: "Institutions that receive & manage funds" },
      { to: "/unknowns", label: "Unknowns — cost per durable outcome" },
    ],
  },
  {
    slug: "why-people-become-homeless",
    question: "Why are people becoming homeless?",
    lede:
      "The causes question is where research and rhetoric diverge most. Bay Evidence follows the peer-reviewed and grand-jury record — not the media narrative.",
    whatIsKnown:
      "CASPEH and related population studies find structural affordability — rent, income shocks, arrears — as the dominant proximate cause in California. Behavioral health and substance use are frequent co-factors but not primary causes at the population level.",
    whatIsNotKnown:
      "First-time homelessness rate by county (the true inflow denominator) is not published consistently. The share of Bay Area entries attributable to prior institutional discharge (jail, hospital, foster care) is under-measured.",
    relatedTopics: ["causes-pathways", "prevention-inflow", "behavioral-health-substance-use"],
    relatedDomains: ["pathways-into", "first-time-homelessness", "rent-affordability", "discharge-prevention"],
    evidenceRoutes: [
      { to: "/collections", label: "Causes & pathways collection" },
      { to: "/corpus", label: "Long-form reading of the peer-reviewed record" },
      { to: "/claims-evidence", label: "Claims-vs-evidence — the causes debate" },
      { to: "/unknowns", label: "Unknowns — first-time inflow denominator" },
    ],
  },
  {
    slug: "what-happens-after",
    question: "What happens after someone enters the system?",
    lede:
      "System flow — from coordinated entry through interim housing, PSH, or exit — is where accountability is weakest. Bay Evidence tracks what is measured, what is claimed, and what is missing.",
    whatIsKnown:
      "PSH retention studies (peer-reviewed) show strong 12- and 24-month outcomes when fidelity is preserved. Interim housing exit-to-permanent rates are reported in HMIS but vary widely by provider.",
    whatIsNotKnown:
      "Cross-county longitudinal tracking is largely absent — a person who exits Alameda into a Contra Costa unit typically disappears from Alameda's outcome data. 30/90/180/365-day person-level outcomes after encampment clearance are not systematically published anywhere in the region.",
    relatedTopics: ["permanent-supportive-housing", "shelter-system", "encampments-sweeps"],
    relatedDomains: ["psh", "returns", "interim-housing-performance", "cross-county-mobility"],
    evidenceRoutes: [
      { to: "/collections", label: "PSH and shelter collections" },
      { to: "/unknowns", label: "Unknowns — durable retention & clearance outcomes" },
      { to: "/claims-evidence", label: '"Sweeps solve encampments" — the evidence' },
      { to: "/timeline", label: "Chronology of program interventions" },
    ],
  },
];
