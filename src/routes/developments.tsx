import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";
import {
  BREAKING_DEVELOPMENTS,
  type BreakingDevelopment,
} from "@/lib/breaking-developments";
import {
  developmentMonthKey,
  formatDevelopmentMonth,
} from "@/components/breaking-developments";

export const Route = createFileRoute("/developments")({
  head: () => ({
    meta: [
      { title: "Monthly Development Archive · Bay Evidence" },
      {
        name: "description",
        content:
          "The permanent Bay Evidence archive of verified monthly developments in housing, homelessness, law, funding, oversight, and public systems.",
      },
      { property: "og:title", content: "Monthly Development Archive · Bay Evidence" },
      {
        property: "og:description",
        content:
          "Verified developments organized into dated monthly releases, with sources, evidence boundaries, and continuing watch points.",
      },
    ],
    links: [{ rel: "canonical", href: "/developments" }],
  }),
  component: DevelopmentArchivePage,
});

const MONTHS = groupByMonth(BREAKING_DEVELOPMENTS);
const CURRENT_MONTH = MONTHS[0]?.[0];

function DevelopmentArchivePage() {
  return (
    <>
      <PageHeader
        eyebrow="Development archive"
        title="Monthly Development Archive"
        lede="The newest release appears in the homepage side feed. When a new month begins, the preceding release remains here as part of the permanent research record."
      />

      <section className="mx-auto max-w-6xl px-6 py-10">
        <MethodCallout title="Publication rule">
          Automated discovery is only an intake signal. Items enter this archive after
          duplicate review, geography review, source classification, and an explicit
          statement of what the available evidence does not establish.
        </MethodCallout>

        {MONTHS.map(([month, items]) => (
          <section
            key={month}
            aria-labelledby={`developments-${month}`}
            className="mt-10"
          >
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-t-2 border-[var(--stone-ink)] pt-3">
              <div>
                <div className="stone-category-label">
                  {month === CURRENT_MONTH ? "Current release" : "Archived release"}
                </div>
                <h2 id={`developments-${month}`} className="mt-2 font-serif text-3xl">
                  {formatDevelopmentMonth(month)}
                </h2>
              </div>
              <span className="stone-category-label">
                {items.length} development{items.length === 1 ? "" : "s"}
              </span>
            </div>

            <ol className="divide-y divide-border">
              {items.map((item) => (
                <li key={item.id} id={item.id} className="scroll-mt-28 py-6">
                  <article className="grid gap-4 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-7">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
                      <div className="mt-1">{item.status}</div>
                      <div className="mt-3">{item.id}</div>
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl leading-tight">{item.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {item.summary}
                      </p>
                      <dl className="mt-4 grid gap-3 border-l-2 border-[var(--stone-rule)] pl-4 text-sm">
                        <div>
                          <dt className="stone-category-label">Why it matters</dt>
                          <dd className="mt-1 leading-relaxed">{item.whyItMatters}</dd>
                        </div>
                        <div>
                          <dt className="stone-category-label">What to watch</dt>
                          <dd className="mt-1 leading-relaxed">{item.watch}</dd>
                        </div>
                        <div>
                          <dt className="stone-category-label">Evidence boundary</dt>
                          <dd className="mt-1 leading-relaxed text-muted-foreground">
                            {item.sourceClass}
                          </dd>
                        </div>
                      </dl>
                      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span>{item.geography}</span>
                        {item.sourceUrl ? (
                          <a
                            href={item.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[var(--stone-olive-dark)] underline underline-offset-4"
                          >
                            Primary or controlling source ↗
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </section>
    </>
  );
}

function groupByMonth(items: BreakingDevelopment[]) {
  const groups = new Map<string, BreakingDevelopment[]>();
  for (const item of [...items].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))) {
    const key = developmentMonthKey(item);
    const bucket = groups.get(key) ?? [];
    bucket.push(item);
    groups.set(key, bucket);
  }
  return Array.from(groups.entries()).sort((a, b) => b[0].localeCompare(a[0]));
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  }).format(new Date(value + "T12:00:00-07:00"));
}
