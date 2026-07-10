// Claims vs Evidence Ledger. We do NOT adjudicate. For each frequently
// repeated claim, we describe:
//  - what evidence would establish the claim
//  - what evidence would undermine it
//  - what the peer-reviewed / government record currently shows

export type ClaimStance = "supported" | "undermined" | "mixed" | "insufficient-evidence";

export interface Claim {
  slug: string;
  claim: string;
  whoSaysIt: string;
  whatWouldEstablish: string;
  whatWouldUndermine: string;
  currentEvidence: string;
  currentStance: ClaimStance;
  relatedSourceIds?: string[]; // ids in SOURCES
  relatedUnknownSlugs?: string[]; // slugs in UNKNOWNS
  relatedDomainSlugs?: string[];
}

export const CLAIMS: Claim[] = [
  {
    slug: "come-for-services",
    claim: "People come to the Bay Area to receive homelessness services.",
    whoSaysIt: "Recurring political and media framing across Bay Area cities.",
    whatWouldEstablish: "Regional cohort data showing majority of persons entering unsheltered status arrived from outside California with residency < 1 year and cited services as reason.",
    whatWouldUndermine: "Population-representative data showing majority lost housing in California with long prior state residency.",
    currentEvidence: "CASPEH statewide sample finds the substantial majority of adults experiencing homelessness in California lost housing in California; comparable Bay-Area-specific origin data is limited.",
    currentStance: "undermined",
    relatedDomainSlugs: ["pathways-into"],
    relatedUnknownSlugs: ["suburban-vs-urban-origin"],
  },
  {
    slug: "housing-first-failed",
    claim: "Housing First has failed.",
    whoSaysIt: "State and national political commentary; some policy institutes.",
    whatWouldEstablish: "Comparative retention data showing Housing-First-fidelity PSH under-performs comparable interventions at 12/24 months at population scale.",
    whatWouldUndermine: "Peer-reviewed retention studies showing fidelity-consistent PSH retains a large majority of tenants at 12 and 24 months.",
    currentEvidence: "Peer-reviewed PSH retention literature and Bay Area PSH studies show high 12- and 24-month retention when fidelity is preserved.",
    currentStance: "undermined",
    relatedDomainSlugs: ["psh"],
  },
  {
    slug: "sweeps-solve",
    claim: "Encampment clearances solve encampments.",
    whoSaysIt: "Recurring political framing.",
    whatWouldEstablish: "Person-level and site-level data showing durable reduction in unsheltered status at 30/90/180 days post-clearance without displacement.",
    whatWouldUndermine: "Site-level data showing reformation nearby and person-level data showing return to unsheltered status.",
    currentEvidence: "No comprehensive Bay Area dataset measures 30/90/180-day person outcomes after clearance. Journalism and outreach reports document reformation and displacement.",
    currentStance: "insufficient-evidence",
    relatedDomainSlugs: ["encampment-operations"],
    relatedUnknownSlugs: ["post-clearance-outcomes"],
  },
  {
    slug: "mental-illness-cause",
    claim: "Mental illness causes the homelessness crisis.",
    whoSaysIt: "Public discourse; some elected officials.",
    whatWouldEstablish: "Longitudinal data showing serious mental illness precedes and predicts entry at the population scale, controlling for structural factors.",
    whatWouldUndermine: "Population-representative data showing structural factors (income, arrears, eviction) dominate proximate causes, with SMI as a frequent co-factor.",
    currentEvidence: "CASPEH and related literature find behavioral health as a common co-factor but not the primary population-level cause; structural affordability dominates.",
    currentStance: "undermined",
    relatedDomainSlugs: ["behavioral-health", "pathways-into"],
  },
  {
    slug: "we-spent-x-billion",
    claim: "California has spent $X billion on homelessness.",
    whoSaysIt: "Media, elected officials of all positions.",
    whatWouldEstablish: "Reconciled appropriation-vs-obligation-vs-expenditure ledger by program and fiscal year.",
    whatWouldUndermine: "Evidence that headline figures conflate appropriated but unspent funds with actual expenditure.",
    currentEvidence: "California State Auditor findings document gaps between appropriation and expenditure and inconsistent outcome reporting.",
    currentStance: "mixed",
    relatedDomainSlugs: ["fiscal-accountability"],
  },
  {
    slug: "we-housed-x-people",
    claim: "We housed X people last year.",
    whoSaysIt: "Agencies and providers across jurisdictions.",
    whatWouldEstablish: "Unique-person counts by placement type, with retention duration and a consistent definition of 'housed'.",
    whatWouldUndermine: "Evidence that reported counts double-count episodes, include short-term stays, or omit retention data.",
    currentEvidence: "Definitions of 'housed' vary. Retention duration is rarely published contemporaneously with placement counts.",
    currentStance: "insufficient-evidence",
    relatedDomainSlugs: ["psh", "rapid-rehousing"],
  },
  {
    slug: "homelessness-fell",
    claim: "Homelessness fell in [city / county] this year.",
    whoSaysIt: "Local officials citing PIT changes.",
    whatWouldEstablish: "Method-consistent PIT counts across cycles plus annual system-flow data showing consistent decline.",
    whatWouldUndermine: "Evidence that methodology changed between cycles, or annual flow data trending upward while PIT declined.",
    currentEvidence: "PIT method changes and cycle timing routinely limit year-over-year comparability; annual flow data is not consistently published across CoCs.",
    currentStance: "insufficient-evidence",
    relatedDomainSlugs: ["population-prevalence", "data-quality-observatory"],
  },
];

export const CLAIM_STANCE_LABEL: Record<ClaimStance, string> = {
  supported: "Evidence supports",
  undermined: "Evidence undermines",
  mixed: "Mixed evidence",
  "insufficient-evidence": "Insufficient evidence",
};
