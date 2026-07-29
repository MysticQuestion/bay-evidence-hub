import { Link } from "@tanstack/react-router";
import {
  BREAKING_DEVELOPMENTS,
  developmentEditorialStatus,
  developmentSlug,
} from "@/lib/breaking-developments";

export function BreakingDevelopments() {
  const items = [...BREAKING_DEVELOPMENTS]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 4);

  return (
    <section
      aria-labelledby="developments-desk-title"
      className="mt-20 border-y border-[var(--stone-rule)] bg-[var(--stone-paper-light)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
          <div>
            <div className="stone-section-kicker">Developments desk</div>
            <h2 id="developments-desk-title" className="mt-2 font-serif text-3xl">
              Recent evidence updates
            </h2>
          </div>
          <Link
            to="/developments"
            className="text-sm font-semibold text-[var(--stone-olive-dark)] underline-offset-4 hover:underline"
          >
            Search all developments
          </Link>
        </div>
        <ol className="divide-y divide-[var(--stone-rule)]">
          {items.map((item) => (
            <li key={item.id} className="grid gap-2 py-5 md:grid-cols-[10rem_1fr_12rem] md:gap-6">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
                <div className="mt-1">{item.geography}</div>
              </div>
              <div>
                <Link
                  to="/developments/$slug"
                  params={{ slug: developmentSlug(item) }}
                  className="font-serif text-xl leading-snug hover:text-[var(--stone-olive-dark)] hover:underline"
                >
                  {item.title}
                </Link>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground md:text-right">
                <span className="inline-block border border-current px-2 py-1">
                  {developmentEditorialStatus(item)}
                </span>
                <div className="mt-2">{item.status}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  }).format(new Date(`${value}T12:00:00-07:00`));
}
