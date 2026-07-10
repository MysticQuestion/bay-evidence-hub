import { createFileRoute, Link } from "@tanstack/react-router";
import { SOURCES, TOPIC_LABEL, type Topic } from "@/lib/sources";
import { PageHeader } from "@/components/editorial";

const COLLECTION_SLUGS: Topic[] = [
  "causes-pathways",
  "regional-burden-shifting",
  "encampments-sweeps",
  "money-contracts-accountability",
  "permanent-supportive-housing",
  "aging",
  "youth-family-gender-lgbtq",
  "health-mortality",
  "behavioral-health-substance-use",
  "race-equity",
  "vehicle-homelessness",
  "prevention-inflow",
];

const DESCRIPTIONS: Record<Topic, string> = {
  "causes-pathways": "Structural and individual drivers of entry into homelessness.",
  "regional-burden-shifting": "How the nine counties push, absorb, and share responsibility.",
  "encampments-sweeps": "Unsheltered communities, enforcement, and displacement cycles.",
  "money-contracts-accountability": "Audits, grand jury reports, and investigations into spending.",
  "permanent-supportive-housing": "PSH design, cost, and effectiveness evidence.",
  "aging": "The rapidly aging population of unhoused adults.",
  "youth-family-gender-lgbtq": "Family shelter access, youth, and gender / LGBTQ-specific evidence.",
  "health-mortality": "Excess mortality, sudden death, and health-care access.",
  "behavioral-health-substance-use": "Behavioral health and substance-use evidence.",
  "race-equity": "Racial disparities in inflow, services, and outcomes.",
  "vehicle-homelessness": "People living in cars, vans, and RVs across Bay Area jurisdictions.",
  "prevention-inflow": "Preventing entries into homelessness at the population level.",
  "data-methodology": "",
  "shelter-system": "",
  "public-funding": "",
};

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — twelve specialized research collections · Bay Evidence" },
      {
        name: "description",
        content:
          "Twelve substantive collections organizing the Bay Evidence corpus by research question: causes, encampments, money and contracts, PSH, aging, health, race and equity, prevention, and more.",
      },
      { property: "og:title", content: "Collections · Bay Evidence" },
      { property: "og:description", content: "Twelve specialized research collections organizing the Bay Area homelessness corpus." },
    ],
  }),
  component: CollectionsIndex,
});

function CollectionsIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Collections"
        title="Twelve specialized research collections"
        lede="Every audited record belongs to one or more of these substantive collections. Open any collection to read every record indexed against it."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <ul className="grid gap-3 md:grid-cols-2">
          {COLLECTION_SLUGS.map((slug) => {
            const count = SOURCES.filter((s) => s.topics.includes(slug)).length;
            return (
              <li key={slug}>
                <Link
                  to="/collections/$slug"
                  params={{ slug }}
                  className="catalog-card hover:catalog-card-hover block"
                >
                  <div className="flex items-baseline justify-between">
                    <div className="font-serif text-lg text-foreground">{TOPIC_LABEL[slug]}</div>
                    <div className="font-mono text-xs text-muted-foreground">{count} records</div>
                  </div>
                  <p className="mt-2 text-sm text-foreground/80">{DESCRIPTIONS[slug]}</p>
                  <div className="mt-3 text-xs font-semibold text-brick">Open collection →</div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
