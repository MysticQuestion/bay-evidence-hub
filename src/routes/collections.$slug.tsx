import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SOURCES, TOPIC_LABEL, type Topic } from "@/lib/sources";
import { PageHeader } from "@/components/editorial";
import { SourceCard } from "@/components/source-card";

const VALID: Topic[] = [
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

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    if (!VALID.includes(params.slug as Topic)) throw notFound();
    const slug = params.slug as Topic;
    const records = SOURCES.filter((s) => s.topics.includes(slug)).sort(
      (a, b) => b.year - a.year,
    );
    return { slug, records };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Collection not found · Bay Evidence" }, { name: "robots", content: "noindex" }] };
    }
    const label = TOPIC_LABEL[loaderData.slug];
    return {
      meta: [
        { title: `${label} — collection · Bay Evidence` },
        {
          name: "description",
          content: `Bay Evidence collection: ${label}. Every audited record indexed against this substantive question.`,
        },
        { property: "og:title", content: `${label} · Bay Evidence` },
        { property: "og:description", content: `Bay Evidence collection: ${label}.` },
      ],
    };
  },
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-2xl px-6 py-16 text-center">
      <h1 className="font-serif text-2xl text-foreground">Collection failed to load</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-16 text-center">
      <h1 className="font-serif text-2xl text-foreground">Collection not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        <Link to="/collections" className="text-brick hover:underline">Browse all collections →</Link>
      </p>
    </div>
  ),
  component: CollectionPage,
});

function CollectionPage() {
  const data = Route.useLoaderData() as { slug: Topic; records: typeof SOURCES };
  const { slug, records } = data;
  const label = TOPIC_LABEL[slug];

  return (
    <>
      <PageHeader
        eyebrow="Collection"
        title={label}
        lede={`${records.length} audited records indexed against this collection. Sorted newest first.`}
      >
        <Link to="/collections" className="small-caps text-xs text-brick hover:underline">
          ← All collections
        </Link>
      </PageHeader>
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-4 md:grid-cols-2">
          {records.map((s) => (
            <SourceCard key={s.id} source={s} />
          ))}
          {records.length === 0 && (
            <div className="col-span-full rounded-sm border border-dashed border-border p-10 text-center text-muted-foreground">
              No records indexed against this collection yet.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
