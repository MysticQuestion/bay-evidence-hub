import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { collectionBySlug } from "@/lib/research-collections";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const collection = collectionBySlug(params.slug);
    if (!collection) throw notFound();
    return { collection };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.collection.title ?? "Collection"} · Bay Evidence` }],
  }),
  component: CollectionPage,
});

function CollectionPage() {
  const { collection } = Route.useLoaderData();
  const records = PUBLIC_CORPUS_RECORDS.filter((record) => {
    const haystack = `${record.title} ${record.publisher} ${record.jurisdiction}`.toLowerCase();
    return collection.keywords.some((keyword: string) => haystack.includes(keyword.toLowerCase()));
  }).sort((a, b) => b.year - a.year || a.legacyId - b.legacyId);

  return (
    <>
      <PageHeader
        eyebrow="Research Collection"
        title={collection.title}
        lede={collection.description}
      />
      <main className="mx-auto max-w-6xl space-y-10 px-6 py-10">
        <section className="border-l-4 border-brick pl-5">
          <div className="small-caps text-xs text-brick">Research question</div>
          <p className="mt-2 font-serif text-2xl leading-relaxed">{collection.researchQuestion}</p>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="small-caps text-xs text-brick">Selected Reading</div>
              <h2 className="mt-2 font-serif text-3xl">Related research, records, and reporting</h2>
            </div>
            <span className="text-xs text-muted-foreground">{records.length} sources</span>
          </div>

          <div className="mt-6 divide-y divide-border border-y border-border">
            {records.map((record) => (
              <article key={record.legacyId} className="grid gap-3 py-5 md:grid-cols-[1fr_10rem]">
                <div>
                  <a
                    href={record.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-lg leading-snug hover:text-brick hover:underline"
                  >
                    {record.title} ↗
                  </a>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {record.publisher} · {record.year} · {record.jurisdiction}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">{sourceTypeLabel(record.tier)}</div>
              </article>
            ))}
            {records.length === 0 && (
              <div className="py-8 text-sm text-muted-foreground">
                No verified source is currently listed for this collection. Search the full evidence
                library for additional material.
              </div>
            )}
          </div>
        </section>

        <section className="rule-top pt-6 text-sm">
          <Link to="/collections" className="font-semibold text-brick hover:underline">
            ← All collections
          </Link>
          <span className="mx-3 text-muted-foreground">·</span>
          <Link to="/library" className="text-muted-foreground hover:text-brick">
            Search the evidence library →
          </Link>
        </section>
      </main>
    </>
  );
}

function sourceTypeLabel(tier: string) {
  if (tier === "A") return "Official record / audit";
  if (tier === "B") return "Peer-reviewed research";
  if (tier === "C") return "Institutional research";
  if (tier === "D") return "Journalism";
  return "Film / audio / first-person";
}
