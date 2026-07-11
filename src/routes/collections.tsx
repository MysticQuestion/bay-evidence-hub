import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { RESEARCH_COLLECTIONS } from "@/lib/research-collections";

export const Route = createFileRoute("/collections")({
  head: () => ({ meta: [{ title: "Research Collections · Bay Evidence" }] }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Specialized research collections"
        title="Twelve focused evidence rooms"
        lede="The corpus is organized into specialized research programs so users can move from a broad question into a coherent evidence field rather than scroll through one undifferentiated archive."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          {RESEARCH_COLLECTIONS.map((collection, index) => (
            <article key={collection.slug} className="bg-background p-6">
              <div className="font-mono text-xs text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h2 className="mt-2 font-serif text-2xl leading-snug">{collection.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                {collection.description}
              </p>
              <p className="mt-4 border-l-2 border-brick pl-3 text-sm italic leading-relaxed text-muted-foreground">
                {collection.researchQuestion}
              </p>
              <Link
                to="/collections/$slug"
                params={{ slug: collection.slug }}
                className="mt-5 inline-block text-sm font-semibold text-brick hover:underline"
              >
                Open collection →
              </Link>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
