import { createFileRoute, Link } from "@tanstack/react-router";
import { EDITORIAL_DESKS, EDITORIAL_REVIEW_QUEUE } from "@/lib/editorial-desks";

export const Route = createFileRoute("/editorial-review")({
  head: () => ({ meta: [{ title: "Editorial Review · Bay Evidence" }, { name: "description", content: "Current reporting questions, known evidence, missing records, proposed formats, urgency, and research status at Bay Evidence." }] }),
  component: EditorialReviewPage,
});

function EditorialReviewPage() {
  return (
    <main>
      <header className="border-b border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="stone-section-kicker">Reviewed 15 August 2026</div>
          <h1 className="mt-4 max-w-5xl font-serif text-5xl leading-[0.98] md:text-7xl">Editorial review</h1>
          <p className="mt-6 max-w-4xl font-serif text-xl leading-relaxed text-muted-foreground">Questions move here when current evidence creates a reporting opportunity, exposes a contradiction, or leaves a consequential public claim unresolved.</p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-wrap gap-2" aria-label="Editorial desk links">
          {EDITORIAL_DESKS.map((desk) => <Link key={desk.slug} to="/desks/$slug" params={{ slug: desk.slug }} className="border border-border px-3 py-2 text-xs hover:border-primary hover:text-primary">{desk.shortName}</Link>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="space-y-8">
          {EDITORIAL_REVIEW_QUEUE.map((review, index) => {
            const desk = EDITORIAL_DESKS.find((item) => item.slug === review.desk)!;
            return (
              <article key={review.id} id={review.id} className="scroll-mt-32 border border-border bg-background">
                <header className="border-b border-border p-6 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
                    <span>Review {String(index + 1).padStart(2, "0")} · {desk.name}</span>
                    <span>{review.status} · {review.urgency} priority</span>
                  </div>
                  <h2 className="mt-5 max-w-5xl font-serif text-3xl leading-tight md:text-5xl">{review.title}</h2>
                  <p className="mt-5 max-w-4xl font-serif text-lg leading-relaxed text-muted-foreground">{review.question}</p>
                </header>
                <div className="grid gap-px bg-border lg:grid-cols-3">
                  <section className="bg-background p-6">
                    <div className="stone-category-label">Why this is current</div>
                    <p className="mt-4 text-sm leading-relaxed">{review.whyNow}</p>
                    <div className="stone-category-label mt-7">Established so far</div>
                    <ul className="mt-3 space-y-3 text-sm leading-relaxed text-foreground/80">{review.known.map((item) => <li key={item}>• {item}</li>)}</ul>
                  </section>
                  <section className="bg-background p-6">
                    <div className="stone-category-label">Records and evidence needed</div>
                    <ol className="mt-4 divide-y divide-border border-y border-border">{review.obtain.map((item, itemIndex) => <li key={item} className="grid grid-cols-[2rem_1fr] gap-3 py-3 text-sm"><span className="font-mono text-xs text-muted-foreground">{itemIndex + 1}</span><span>{item}</span></li>)}</ol>
                  </section>
                  <section className="bg-background p-6">
                    <div className="stone-category-label">Possible publications</div>
                    <div className="mt-4 flex flex-wrap gap-2">{review.formats.map((format) => <span key={format} className="border border-border px-2 py-1 text-xs">{format}</span>)}</div>
                    <div className="stone-category-label mt-7">Starting sources</div>
                    <div className="mt-3 space-y-3">{review.sources.map((source, sourceIndex) => <a key={source} href={source} target="_blank" rel="noopener noreferrer" className="block break-words text-sm text-[var(--stone-olive-dark)] hover:underline">Source {sourceIndex + 1} ↗</a>)}</div>
                    <Link to="/desks/$slug" params={{ slug: review.desk }} className="mt-8 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Open {desk.shortName} desk →</Link>
                  </section>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
            <div><div className="stone-section-kicker">Review rule</div><h2 className="mt-4 font-serif text-4xl">A lead remains provisional</h2></div>
            <p className="text-sm leading-relaxed text-muted-foreground">Items in this queue are reporting plans, not findings. Bay Evidence distinguishes verified facts, sourced assertions, analytical inference, disputed claims, and unanswered questions. Publication requires source review, documentation, response requests where appropriate, and a stated account of limitations.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
