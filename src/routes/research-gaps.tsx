import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, SectionHeading } from "@/components/editorial";

export const Route = createFileRoute("/research-gaps")({
  head: () => ({
    meta: [
      { title: "Research gaps · Bay Evidence" },
      {
        name: "description",
        content:
          "Eight major research gaps in the Bay Area homelessness literature plus specialized blind spots. What the corpus does not yet answer well.",
      },
      { property: "og:title", content: "Research gaps · Bay Evidence" },
      { property: "og:description", content: "Eight major gaps and specialized blind spots." },
    ],
  }),
  component: GapsPage,
});

const MAJOR: { title: string; body: string }[] = [
  {
    title: "1. Suburban causation vs urban visibility",
    body: "Media coverage is dominated by urban encampments while most inflow evidence points to suburban rental-market pressure. There is no adequate longitudinal dataset linking suburban housing-cost shocks to downstream urban homelessness.",
  },
  {
    title: "2. Annual flow vs single-night population",
    body: "The gap between annual-flow estimates (AHAR Part 2, HDIS) and single-night PIT stock is systematically under-communicated in public reporting. A durable pipeline that publishes both alongside every county count is missing.",
  },
  {
    title: "3. Contract-level outcomes",
    body: "California State Auditor findings repeatedly show that outcome tracking at the contract level is missing or inconsistent. Individual PSH operators, shelter operators, and outreach contractors are rarely evaluated on placement, retention, and returns.",
  },
  {
    title: "4. Hidden homelessness",
    body: "Doubled-up households, vehicle-only populations, and short-cycle displacement are under-counted by design in PIT methodologies. The scale of hidden homelessness in the nine-county Bay Area is unknown within useful bounds.",
  },
  {
    title: "5. Mortality after placement",
    body: "Post-placement mortality is inconsistently reported across supportive-housing operators. Comparability studies are rare.",
  },
  {
    title: "6. Regional burden shifting",
    body: "Enforcement in one Bay Area jurisdiction displaces unhoused people into another. No public dataset tracks cross-jurisdictional flow at usable resolution.",
  },
  {
    title: "7. Youth, family, and LGBTQ pathways",
    body: "Youth and family homelessness sub-populations are under-represented in Bay Area longitudinal research relative to their population share.",
  },
  {
    title: "8. Vehicle homelessness",
    body: "Vehicle-based homelessness (RVs, vans, cars) is inconsistently counted and inconsistently defined across counties. Comparable time-series data does not yet exist.",
  },
];

const SPECIALIZED: string[] = [
  "Aging-in-place among long-tenured PSH residents.",
  "Discharge planning from carceral, hospital, and behavioral-health institutions.",
  "The interaction between eviction moratoria and downstream inflow.",
  "Cash-transfer pilot outcomes beyond 24 months.",
  "Comparative effectiveness of harm-reduction PSH vs abstinence models at the county level.",
  "Racial-equity outcomes for durable exits (not only inflow) across CoCs.",
  "Post-Grants-Pass state-law and ADA constraints in California enforcement.",
];

function GapsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research gaps"
        title="What this corpus does not yet answer well"
        lede="Eight major gaps and a running list of specialized blind spots. These drive Bay Evidence's public-records agenda."
      />
      <article className="mx-auto max-w-3xl px-6 py-10 text-[15.5px] leading-relaxed text-foreground">
        <SectionHeading eyebrow="Major gaps" title="Eight open questions" />
        <ul className="space-y-4">
          {MAJOR.map((g) => (
            <li key={g.title} className="rule-top pt-3">
              <div className="font-serif text-lg text-foreground">{g.title}</div>
              <p className="mt-1">{g.body}</p>
            </li>
          ))}
        </ul>

        <SectionHeading eyebrow="Specialized" title="Blind spots we are tracking" />
        <ul className="ml-4 list-disc space-y-1">
          {SPECIALIZED.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </article>
    </>
  );
}
