import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { collectionBySlug } from "@/lib/research-collections";
import { CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const collection = collectionBySlug(params.slug);
    if (!collection) throw notFound();
    return { collection };
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.collection.title ?? "Collection"} · Bay Evidence` }] }),
  component: CollectionPage,
});

function CollectionPage() {
  const { collection } = Route.useLoaderData();
  const records = CORPUS_RECORDS.filter((record) => {
    const haystack = `${record.title} ${record.publisher} ${record.jurisdiction}`.toLowerCase();
    return collection.keywords.some((keyword) => haystack.includes(keyword.toLowerCase()));
  }).sort((a, b) => b.year - a.year || a.legacyId - b.legacyId);

  return (
    <>
      <PageHeader eyebrow="Research collection" title={collection.title} lede={collection.description} />
      <main className="mx-auto max-w-6xl px-6 py-10 space-y-10">
        <section className="border-l-4 border-brick pl-5">
          <div className="small-caps text-xs text-brick">Governing research question</div>
          <p className="mt-2 font-serif text-2xl leading-relaxed">{collection.researchQuestion}</p>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="small-caps text-xs text-brick">Corpus discovery view</div>
              <h2 className="mt-2 font-serif text-3xl">Related audited records</h2>
            </div>
            <span className="font-mono text-xs text-muted-foreground">{records.length} keyword-derived matches</span>
          </div>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted-foreground">
            This collection view uses transparent title, publisher, and jurisdiction keyword matching against the canonical historical ledger. It is a discovery aid, not a substitute for the richer human-curated collection tags preserved in the research database.
          </p>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {records.map((record) => (
              <article key={record.legacyId} className="grid gap-3 py-5 md:grid-cols-[4rem_1fr_10rem]">
                <div className="font-mono text-xs text-muted-foreground">{record.legacyId}</div>
                <div>
                  <a href={record.url} target="_blank" rel="noopener noreferrer" className="font-serif text-lg leading-snug hover:text-brick hover:underline">{record.title} ↗</a>
                  <div className="mt-1 text-xs text-muted-foreground">{record.publisher} · {record.year} · {record.jurisdiction}</div>
                </div>
                <div className="font-mono text-[10px] text-muted-foreground">Tier {record.tier}<br />{record.auditStatus}</div>
              </article>
            ))}
            {records.length === 0 && <div className="py-8 text-sm text-muted-foreground">No keyword match is encoded in the basic canonical ledger view. This does not imply the corpus lacks relevant evidence; use the full library search while richer collection tags are integrated.</div>}
          </div>
        </section>

        <section className="rule-top pt-6 text-sm">
          <Link to="/collections" className="font-semibold text-brick hover:underline">← All research collections</Link>
          <span className="mx-3 text-muted-foreground">·</span>
          <Link to="/library" className="text-muted-foreground hover:text-brick">Search all 127 records →</Link>
        </section>
      </main>
    </>
  );
}
