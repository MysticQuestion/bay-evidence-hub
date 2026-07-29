import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  BREAKING_DEVELOPMENTS,
  developmentEditorialStatus,
  developmentSlug,
} from "@/lib/breaking-developments";

export const Route = createFileRoute("/developments/$slug")({
  loader: ({ params }) => {
    const item = BREAKING_DEVELOPMENTS.find((entry) => developmentSlug(entry) === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.title ?? "Development"} · Bay Evidence` }],
  }),
  component: DevelopmentDetail,
});

function DevelopmentDetail() {
  const item = Route.useLoaderData();
  return (
    <article className="mx-auto max-w-4xl px-6 py-10 md:py-16">
      <nav
        aria-label="Breadcrumb"
        className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
      >
        <Link to="/">Home</Link> / <Link to="/developments">Developments</Link> / {item.id}
      </nav>
      <div className="mt-8 flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        <span>{item.publishedAt}</span>
        <span>{item.geography}</span>
        <span>{developmentEditorialStatus(item)}</span>
        <span>Topic: {item.status}</span>
      </div>
      <h1 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">{item.title}</h1>
      <p className="mt-6 font-serif text-xl leading-relaxed text-muted-foreground">
        {item.summary}
      </p>
      <section className="mt-10 border-t border-border pt-6">
        <h2 className="font-serif text-2xl">Why it matters</h2>
        <p className="mt-3 leading-relaxed">{item.whyItMatters}</p>
      </section>
      <section className="mt-8 border-t border-border pt-6">
        <h2 className="font-serif text-2xl">What to watch</h2>
        <p className="mt-3 leading-relaxed">{item.watch}</p>
      </section>
      <section className="mt-8 border-t border-border pt-6">
        <h2 className="font-serif text-2xl">Source and limits</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.sourceClass}</p>
        {item.sourceUrl ? (
          <a
            href={item.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block font-semibold text-[var(--stone-olive-dark)] underline"
          >
            Read the cited source
          </a>
        ) : null}
        <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          Editorial update: {item.updatedAt} · Stable ID: {item.id}
        </p>
      </section>
    </article>
  );
}
