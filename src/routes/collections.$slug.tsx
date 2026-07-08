import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { COLLECTIONS, SOURCES, TOPIC_LABEL, type Topic } from "@/lib/sources";
import { SourceCard } from "@/components/source-card";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const collection = COLLECTIONS.find((c) => c.slug === params.slug);
    if (!collection) throw notFound();
    return { collection };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Collection not found · BAHEC" }, { name: "robots", content: "noindex" }] };
    }
    const c = loaderData.collection;
    return {
      meta: [
        { title: `${c.title} · Collections · BAHEC` },
        { name: "description", content: c.description },
        { property: "og:title", content: `${c.title} · BAHEC` },
        { property: "og:description", content: c.description },
      ],
    };
  },
  component: CollectionPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="font-serif text-3xl">Collection not found</h1>
      <p className="mt-3 text-muted-foreground">
        <Link to="/collections" className="text-brick hover:underline">
          Browse all collections →
        </Link>
      </p>
    </div>
  ),
});

function CollectionPage() {
  const { collection } = Route.useLoaderData();
  const slug = collection.slug as Topic;
  const items = SOURCES.filter((s) => s.topics.includes(slug)).sort(
    (a, b) => b.year - a.year,
  );

  return (
    <>
      <PageHeader
        eyebrow={`Collection · ${TOPIC_LABEL[slug]}`}
        title={collection.title}
        lede={collection.description}
      >
        <Link to="/collections" className="text-sm text-brick hover:underline">
          ← All collections
        </Link>
      </PageHeader>
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-6 text-sm text-muted-foreground">
          <span className="font-mono text-foreground">{items.length}</span> records
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((s) => (
            <SourceCard key={s.id} source={s} />
          ))}
          {items.length === 0 && (
            <div className="col-span-full rounded-sm border border-dashed border-border p-8 text-center text-muted-foreground">
              No records in this collection yet.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
