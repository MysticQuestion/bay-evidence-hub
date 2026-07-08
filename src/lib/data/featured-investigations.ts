// Curated list of primary-source investigations highlighted on the home page.
// Edit this file to change the "Featured investigations" section — no route
// logic changes required. Each entry references a source by ID from
// `src/lib/sources.ts`; the home page enriches these with the source's title,
// year, publisher, and URL at render time.

import type { Topic } from "@/lib/sources";

export type FeaturedInvestigation = {
  /** ID of a record in SOURCES (src/lib/sources.ts). */
  sourceId: string;
  /** Collection this source belongs to; used to deep-link into /sources. */
  collection: Topic;
  /** Editorial "why it matters" blurb shown on the card. */
  why: string;
  /** Optional evidence-metadata overrides for future filtering / ordering. */
  evidence?: {
    /** Highest evidence tier this document supports (1 = primary source). */
    tier?: 1 | 2 | 3;
    /** Free-form tags for future faceting (e.g. "audit", "grand-jury"). */
    tags?: string[];
    /** Optional display order override; lower = earlier. Defaults to array order. */
    priority?: number;
  };
};

export const FEATURED_INVESTIGATIONS: readonly FeaturedInvestigation[] = [
  {
    sourceId: "csa-2023-102-1",
    collection: "money-contracts-accountability",
    why: "The state auditor's finding that California can't track outcomes on billions in homelessness spending — the primary document behind most accountability reporting since 2024.",
    evidence: { tier: 1, tags: ["audit", "statewide", "spending"] },
  },
  {
    sourceId: "sf-cgj-2026",
    collection: "data-methodology",
    why: "A 2026 Civil Grand Jury report on the data and oversight gaps inside San Francisco's homelessness system, with specific findings on HSH's own systems.",
    evidence: { tier: 1, tags: ["grand-jury", "san-francisco", "data-quality"] },
  },
  {
    sourceId: "oak-audit-2022",
    collection: "money-contracts-accountability",
    why: "Oakland's own auditor on how the city delivers homelessness services and manages encampments — read alongside the 2024 follow-up on which recommendations were implemented.",
    evidence: { tier: 1, tags: ["audit", "oakland", "encampments"] },
  },
  {
    sourceId: "sf-controller-shelter-2024",
    collection: "shelter-system",
    why: "The SF Controller's structural assessment of the shelter portfolio and its utilization — the source for most claims about shelter capacity in San Francisco.",
    evidence: { tier: 1, tags: ["controller", "san-francisco", "shelter"] },
  },
  {
    sourceId: "ucsf-caspeh",
    collection: "causes-pathways",
    why: "The largest representative study of California adults experiencing homelessness in decades. Underpins nearly every population-level claim on causes, income, and health.",
    evidence: { tier: 1, tags: ["academic", "statewide", "causes"] },
  },
  {
    sourceId: "terner-edge",
    collection: "prevention-inflow",
    why: "Quantifies extremely-low-income Bay Area renters' cost burden and eviction risk — the pipeline into homelessness that inflow-prevention arguments turn on.",
    evidence: { tier: 2, tags: ["academic", "bay-area", "inflow"] },
  },
] as const;
