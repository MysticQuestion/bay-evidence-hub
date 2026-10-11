import { Link } from "@tanstack/react-router";
import { BREAKING_DEVELOPMENTS, type BreakingDevelopment } from "@/lib/breaking-developments";

const STATUS_LABELS = {
  NEW: "New",
  WATCH: "Watch",
  IMPLEMENTATION: "Implementation",
} as const;

type BreakingDevelopmentsProps = {
  compact?: boolean;
  limit?: number;
};

export function BreakingDevelopments({ compact = false, limit }: BreakingDevelopmentsProps) {
  const sorted = [...BREAKING_DEVELOPMENTS].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const currentMonth = sorted[0]?.publishedAt.slice(0, 7);
  const items = currentMonth
    ? sorted.filter((item) => item.publishedAt.startsWith(currentMonth))
    : [];
  const visible = typeof limit === "number" ? items.slice(0, limit) : items;

  if (!items.length) return null;

  const archiveLabel = `View ${formatMonth(currentMonth)} Evidence Ledger →`;

  if (compact) {
    return (
      <aside aria-labelledby="development-feed-title" className="development-side-feed">
        <header className="development-side-feed__header">
          <div>
            <div className="stone-section-kicker">Monthly development feed</div>
            <h2 id="development-feed-title" className="mt-3 font-serif text-2xl">
              {formatMonth(currentMonth)}
            </h2>
          </div>
          <span className="development-side-feed__count">
            {items.length} update{items.length === 1 ? "" : "s"}
          </span>
        </header>

        <ol
          className="development-side-feed__scroll"
          tabIndex={0}
          aria-label={`${formatMonth(currentMonth)} developments`}
        >
          {items.map((item) => (
            <CompactDevelopment key={item.id} item={item} />
          ))}
        </ol>

        <footer className="development-side-feed__footer">
          <p>
            New monthly releases appear here automatically. Earlier months remain available in the
            permanent archive.
          </p>
          <Link to="/developments">{archiveLabel}</Link>
        </footer>
      </aside>
    );
  }

  return (
    <section
      aria-labelledby="development-feed-title"
      className="border-t-2 border-[var(--stone-ink)] bg-[var(--stone-paper-light)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-9">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-3">
          <div>
            <div className="stone-section-kicker">Monthly development feed</div>
            <h2 id="development-feed-title" className="mt-2 font-serif text-2xl">
              {formatMonth(currentMonth)}
            </h2>
          </div>
          <Link
            to="/developments"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--stone-olive-dark)] underline decoration-transparent underline-offset-4 hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-brick)]"
          >
            {archiveLabel}
          </Link>
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[.12em] text-muted-foreground">
          Showing {visible.length} of {items.length} consequential items this month. The ledger
          keeps the full set.
        </p>
        <ol className="divide-y divide-border">
          {visible.map((item) => (
            <DevelopmentRow key={item.id} item={item} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function CompactDevelopment({ item }: { item: BreakingDevelopment }) {
  return (
    <li className="development-side-feed__item">
      <div className="flex items-center justify-between gap-3">
        <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
        <span>{STATUS_LABELS[item.status]}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <div className="development-side-feed__meta">{item.geography}</div>
      {item.sourceUrl ? (
        <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
          Read source ↗
        </a>
      ) : null}
    </li>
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
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.summary}</p>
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

export function developmentMonthKey(item: BreakingDevelopment) {
  return item.publishedAt.slice(0, 7);
}

export function formatDevelopmentMonth(value: string) {
  return formatMonth(value);
}

function formatMonth(value: string) {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  }).format(new Date(Date.UTC(year, month - 1, 15)));
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  }).format(new Date(value + "T12:00:00-07:00"));
}
