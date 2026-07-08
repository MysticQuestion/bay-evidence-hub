import { createFileRoute, Link } from "@tanstack/react-router";
import { COLLECTIONS, SOURCES } from "@/lib/sources";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title: "Collections · BAHEC" },
      { name: "description", content: "Specialized research collections on Bay Area homelessness, organized by topic." },
    ],
  }),
  component: CollectionsIndex,
});

function CollectionsIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Collections"
        title="Specialized research collections"
        lede="Each collection is a curated slice of the library — the evidence a working reporter or policy analyst usually needs on a specific question."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COLLECTIONS.map((c) => {
            const count = SOURCES.filter((s) => s.topics.includes(c.slug)).length;
            return (
              <Link
                key={c.slug}
                to="/collections/$slug"
                params={{ slug: c.slug }}
                className="catalog-card hover:catalog-card-hover block"
              >
                <div className="flex items-baseline justify-between">
                  <h2 className="font-serif text-xl leading-snug">{c.title}</h2>
                  <span className="font-mono text-xs text-muted-foreground">{count}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
