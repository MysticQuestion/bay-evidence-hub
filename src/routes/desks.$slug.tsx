import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { EDITORIAL_REVIEW_QUEUE, getDesk } from "@/lib/editorial-desks";

export const Route = createFileRoute("/desks/$slug")({
  loader: ({ params }) => {
    const desk = getDesk(params.slug);
    if (!desk) throw notFound();
    return { desk };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.desk.name ?? "Editorial Desk"} · Bay Evidence` },
      { name: "description", content: loaderData?.desk.scope ?? "Bay Evidence editorial desk" },
    ],
  }),
  component: DeskPage,
});

function DeskPage() {
  const { desk } = Route.useLoaderData();
  const reviews = EDITORIAL_REVIEW_QUEUE.filter((item) => item.desk === desk.slug);

  return (
    <main>
      <header className="border-b border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <Link to="/desks" className="stone-section-kicker hover:underline">Editorial desks</Link>
          <h1 className="mt-4 max-w-5xl font-serif text-5xl leading-[0.98] md:text-7xl">{desk.name}</h1>
          <p className="mt-6 max-w-4xl font-serif text-xl leading-relaxed text-muted-foreground">{desk.mandate}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {desk.beats.map((beat) => <span key={beat} className="border border-border bg-background px-3 py-1.5 text-xs">{beat}</span>)}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <section className="grid gap-10 lg:grid-cols-[1fr_21rem]">
          <div>
            <div className="stone-section-kicker">Questions under investigation</div>
            <ol className="mt-5 divide-y divide-border border-y border-border">
              {desk.centralQuestions.map((question, index) => (
                <li key={question} className="grid grid-cols-[3rem_1fr] gap-4 py-5">
                  <span className="font-mono text-xs text-[var(--stone-olive-dark)]">Q{index + 1}</span>
                  <span className="font-serif text-xl leading-snug">{question}</span>
                </li>
              ))}
            </ol>
          </div>
          <aside className="border border-border p-6">
            <div className="stone-category-label">Desk file</div>
            <dl className="mt-5 divide-y divide-border text-sm">
              <div className="py-3"><dt className="text-xs text-muted-foreground">Active reviews</dt><dd className="mt-1 font-serif text-2xl">{reviews.length}</dd></div>
              <div className="py-3"><dt className="text-xs text-muted-foreground">Primary questions</dt><dd className="mt-1 font-serif text-2xl">{desk.centralQuestions.length}</dd></div>
              <div className="py-3"><dt className="text-xs text-muted-foreground">Source systems</dt><dd className="mt-1 font-serif text-2xl">{desk.sources.length}</dd></div>
              <div className="py-3"><dt className="text-xs text-muted-foreground">Recurring products</dt><dd className="mt-1 font-serif text-2xl">{desk.recurringProducts.length}</dd></div>
            </dl>
          </aside>
        </section>

        <section className="mt-16">
          <div className="stone-section-kicker">Recurring publications and tools</div>
          <div className="mt-6 grid gap-px border border-border bg-border md:grid-cols-2">
            {desk.recurringProducts.map((product, index) => (
              <article key={product.name} className="bg-background p-6">
                <div className="font-mono text-xs text-muted-foreground">Product {String(index + 1).padStart(2, "0")}</div>
                <h2 className="mt-4 font-serif text-3xl">{product.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-10 lg:grid-cols-[1fr_22rem]">
          <div>
            <div className="stone-section-kicker">Source directory</div>
            <div className="mt-5 divide-y divide-border border-y border-border">
              {desk.sources.map((source) => (
                <article key={source.url} className="grid gap-3 py-5 md:grid-cols-[1fr_9rem]">
                  <div>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-serif text-xl hover:text-[var(--stone-olive-dark)] hover:underline">{source.title} ↗</a>
                    <div className="mt-1 text-xs text-muted-foreground">{source.publisher}</div>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/80">{source.use}</p>
                  </div>
                  <div className="font-mono text-xs text-muted-foreground md:text-right">{source.kind}</div>
                </article>
              ))}
            </div>
          </div>
          <aside>
            <div className="stone-category-label">Desk standards</div>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {desk.standards.map((standard) => <li key={standard} className="py-4 text-sm leading-relaxed">{standard}</li>)}
            </ul>
          </aside>
        </section>

        <section className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><div className="stone-section-kicker">Editorial review</div><h2 className="mt-3 font-serif text-4xl">Active reporting</h2></div>
            <Link to="/editorial-review" className="text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">All reviews →</Link>
          </div>
          {reviews.length ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {reviews.map((review) => (
                <article key={review.id} className="border border-border p-6">
                  <div className="flex justify-between gap-4 font-mono text-xs text-muted-foreground"><span>{review.status}</span><span>{review.urgency}</span></div>
                  <h3 className="mt-4 font-serif text-2xl leading-tight">{review.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{review.question}</p>
                  <Link to="/editorial-review" hash={review.id} className="mt-5 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Open review →</Link>
                </article>
              ))}
            </div>
          ) : <p className="mt-6 border-y border-border py-6 text-sm text-muted-foreground">No active public review is assigned to this desk. Research questions and source monitoring continue.</p>}
        </section>
      </div>
    </main>
  );
}
