import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader, SectionHeading } from "@/components/editorial";
import { QUESTION_PATHS, type QuestionPath } from "@/lib/data/questions";
import { RESEARCH_DOMAINS } from "@/lib/data/domains";
import { TOPIC_LABEL, SOURCES, type Source, type Topic } from "@/lib/sources";

export const Route = createFileRoute("/questions/$slug")({
  loader: ({ params }): { q: QuestionPath } => {
    const q = QUESTION_PATHS.find((x) => x.slug === params.slug);
    if (!q) throw notFound();
    return { q };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.q.question} — Bay Evidence` },
          { name: "description", content: loaderData.q.lede },
          { property: "og:title", content: loaderData.q.question },
          { property: "og:description", content: loaderData.q.lede },
        ]
      : [{ title: "Question — Bay Evidence" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-serif text-3xl text-foreground">Question not found</h1>
      <p className="mt-4">
        <Link to="/questions" className="text-brick underline">Back to all questions</Link>
      </p>
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-serif text-3xl">Something went wrong</h1>
      <p className="mt-4 text-sm text-muted-foreground">{String(error)}</p>
      <button onClick={reset} className="mt-4 text-brick underline">Retry</button>
    </div>
  ),
  component: QuestionDetail,
});

function QuestionDetail() {
  const { q } = Route.useLoaderData();
  const relatedSources: Source[] = SOURCES.filter((s) =>
    s.topics.some((t) => q.relatedTopics.includes(t))
  ).slice(0, 8);

  return (
    <>
      <PageHeader eyebrow="Question pathway" title={q.question} lede={q.lede} />
      <div className="mx-auto max-w-7xl px-6 py-10 grid gap-8 md:grid-cols-2">
        <section>
          <SectionHeading title="What is known" />
          <p className="text-sm leading-relaxed text-foreground/90">{q.whatIsKnown}</p>
        </section>
        <section>
          <SectionHeading title="What is not known" />
          <p className="text-sm leading-relaxed text-foreground/90">{q.whatIsNotKnown}</p>
        </section>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-6">
        <SectionHeading title="Where the primary evidence lives" />
        <ul className="divide-y divide-border rule-top rule-bottom">
          {q.evidenceRoutes.map((r: QuestionPath["evidenceRoutes"][number]) => (
            <li key={r.to} className="py-3">
              <Link to={r.to} className="font-semibold text-brick hover:underline">{r.label} →</Link>
              {r.note && <p className="mt-1 text-xs text-muted-foreground">{r.note}</p>}
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10 grid gap-8 md:grid-cols-2">
        <section>
          <SectionHeading title="Related research domains" />
          <ul className="flex flex-wrap gap-2 text-xs">
            {q.relatedDomains.map((d: string) => {
              const dom = RESEARCH_DOMAINS.find((x) => x.slug === d);
              return (
                <li key={d} className="rounded border border-border px-2 py-1 text-muted-foreground">
                  {dom ? `${dom.n}. ${dom.name}` : d}
                </li>
              );
            })}
          </ul>
        </section>
        <section>
          <SectionHeading title="Related topics" />
          <ul className="flex flex-wrap gap-2 text-xs">
            {q.relatedTopics.map((t: Topic) => (
              <li key={t} className="rounded border border-border px-2 py-1 text-muted-foreground">
                {TOPIC_LABEL[t]}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-6">
        <SectionHeading title="Related records in the corpus" />
        {relatedSources.length === 0 ? (
          <p className="text-sm text-muted-foreground">No records currently tagged to this question's topics.</p>
        ) : (
          <ul className="divide-y divide-border rule-top rule-bottom">
            {relatedSources.map((s) => (
              <li key={s.id} className="py-3">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-serif text-base text-foreground hover:text-brick">
                  {s.title} ↗
                </a>
                <div className="mt-1 text-xs text-muted-foreground">{s.year} · {s.publisher}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
