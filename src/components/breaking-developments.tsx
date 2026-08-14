import { Link, useRouterState } from "@tanstack/react-router";
import { useMemo } from "react";
import {
  BREAKING_DEVELOPMENTS,
  type BreakingDevelopment,
} from "@/lib/breaking-developments";

const STATUS_LABELS = {
  NEW: "New",
  WATCH: "Watch",
  IMPLEMENTATION: "Implementation",
} as const;

export function BreakingDevelopments() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const items = useMemo(
    () =>
      [...BREAKING_DEVELOPMENTS]
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, pathname === "/" ? 4 : 3),
    [pathname],
  );

  if (!items.length) return null;

  return (
    <section
      aria-labelledby="development-feed-title"
      className="border-t-2 border-[var(--stone-ink)] bg-[var(--stone-paper-light)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-9">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-3">
          <div>
            <div className="stone-section-kicker">Development feed</div>
            <h2 id="development-feed-title" className="mt-2 font-serif text-2xl">
              What changed
            </h2>
          </div>
          <Link
            to="/news"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--stone-olive-dark)] underline decoration-transparent underline-offset-4 hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-brick)]"
          >
            View all developments →
          </Link>
        </div>

        <ol className="divide-y divide-border">
          {items.map((item) => (
            <DevelopmentRow key={item.id} item={item} />
          ))}
        </ol>

        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          Automated discovery is only an intake signal. Bay Evidence removes duplicate
          alerts, rejects wrong-geography matches, and distinguishes reporting from
          controlling primary records before publication.
        </p>
      </div>
    </section>
  );
}

function DevelopmentRow({ item }: { item: BreakingDevelopment }) {
  return (
    <li className="grid gap-2 py-4 md:grid-cols-[9rem_minmax(0,1fr)_auto] md:gap-6">
      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
        <div className="mt-1">{STATUS_LABELS[item.status]}</div>
      </div>
      <div className="min-w-0">
        <h3 className="font-serif text-lg leading-snug">{item.title}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {item.summary}
        </p>
        <div className="mt-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
          {item.geography}
        </div>
      </div>
      {item.sourceUrl ? (
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center self-center text-sm font-semibold text-[var(--stone-olive-dark)] underline decoration-transparent underline-offset-4 hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-brick)]"
        >
          Source ↗
        </a>
      ) : null}
    </li>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  }).format(new Date(value + "T12:00:00-07:00"));
}
