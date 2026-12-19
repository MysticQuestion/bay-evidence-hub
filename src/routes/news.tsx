import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageHeader, MethodCallout } from "@/components/editorial";
import {
  NEWS_ARCHIVE_LISTED as NEWS_ARCHIVE,
  NEWS_ARCHIVE_MERGED_ANCHORS,
  newsArchiveFoldedIds,
  NEWS_ARCHIVE_ARTICLE_TYPES,
  NEWS_ARCHIVE_COUNTIES,
  formatNewsArchiveMonth,
  newsArchiveMonthKey,
  type NewsArchiveItem,
  type NewsArticleType,
} from "@/lib/news-archive";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News Archive · Bay Evidence" },
      {
        name: "description",
        content:
          "Editor-reviewed public-source news intake on housing, homelessness, displacement, and public systems, organized by month, county, and article type.",
      },
      { property: "og:title", content: "News Archive · Bay Evidence" },
      {
        property: "og:description",
        content:
          "Editor-reviewed archive of relevant Bay Area housing and homelessness reporting with regional filters and source links.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "alternate", type: "application/rss+xml", title: "Bay Evidence News", href: "/news.xml" },
    ],
  }),
  component: NewsArchivePage,
});

const ARTICLE_TYPE_LABELS: Record<NewsArticleType, string> = {
  reporting: "Reporting",
  analysis: "Analysis",
  commentary: "Commentary",
  documentary: "Documentary",
};

function NewsArchivePage() {
  // If the URL points at a folded duplicate (#old-id), move to the surviving entry.
  useEffect(() => {
    const resolveFoldedAnchor = () => {
      let hash = window.location.hash.slice(1);
      try {
        hash = decodeURIComponent(hash);
      } catch {
        // keep raw hash
      }
      const target = NEWS_ARCHIVE_MERGED_ANCHORS[hash];
      if (!target) return;
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}#${encodeURIComponent(target)}`);
      document.getElementById(target)?.scrollIntoView();
    };
    resolveFoldedAnchor();
    window.addEventListener("hashchange", resolveFoldedAnchor);
    return () => window.removeEventListener("hashchange", resolveFoldedAnchor);
  }, []);

  const [month, setMonth] = useState<string>("all");
  const [county, setCounty] = useState<string>("all");
  const [articleType, setArticleType] = useState<string>("all");

  const months = useMemo(() => {
    const set = new Set(NEWS_ARCHIVE.map(newsArchiveMonthKey));
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, []);

  const filtered = useMemo(() => {
    return NEWS_ARCHIVE.filter((item) => {
      if (month !== "all" && newsArchiveMonthKey(item) !== month) return false;
      if (county !== "all" && item.county !== county) return false;
      if (articleType !== "all" && item.articleType !== articleType) return false;
      return true;
    });
  }, [month, county, articleType]);

  const byMonth = useMemo(() => {
    const map = new Map<string, NewsArchiveItem[]>();
    for (const item of filtered) {
      const key = newsArchiveMonthKey(item);
      const bucket = map.get(key) ?? [];
      bucket.push(item);
      map.set(key, bucket);
    }
    for (const [, bucket] of map) {
      bucket.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    }
    return Array.from(map.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered]);

  return (
    <>
      <PageHeader
        eyebrow="News Archive"
        title="News Archive"
        lede="Recent housing and homelessness reporting. Browse by date, place, or article type; open each story at its original source."
      />

      <div className="mx-auto max-w-6xl px-6 py-6">
        <details className="border-b border-border pb-3">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">How stories are selected &amp; updated daily</summary>
        <MethodCallout title="Daily three-county newsroom intake &amp; weekly synthesis">
          Bay Evidence monitors daily newsroom feeds and keyword alerts on homelessness,
          houselessness, shelters, interim and supportive housing, encampments, and public spending
          across Contra Costa, Alameda, and San Francisco counties (plus material Bay Area context).
          Relevant articles post to this newsroom archive with explicit provenance tags—distinguishing{" "}
          <strong>Automated daily newsroom alerts</strong> from{" "}
          <strong>Editor-reviewed primary-record intake</strong>—and are synthesized at the end of
          each week into a unified{" "}
          <a href="/reports" className="underline">Weekly Evidence Brief</a>. Inclusion here is a
          relevance signal for the research record, not verification of every factual assertion in a
          linked article. Deeper corroboration lives in{" "}
          <a href="/library" className="underline">Library</a>{" "}
          and{" "}
          <a href="/timeline" className="underline">Chronology</a>.
        </MethodCallout>
        </details>

        <details className="rule-bottom mt-3 pb-3">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">Filter stories · {filtered.length} results</summary>
        <section aria-label="Filter the news archive" className="pt-3">
          <div className="grid gap-4 md:grid-cols-3">
            <label className="block">
              <span className="stone-category-label mb-1 block">Month</span>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full border border-border bg-transparent px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brick)]"
              >
                <option value="all">All months</option>
                {months.map((m) => (
                  <option key={m} value={m}>{formatNewsArchiveMonth(m)}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="stone-category-label mb-1 block">County / geography</span>
              <select
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                className="w-full border border-border bg-transparent px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brick)]"
              >
                <option value="all">All geographies</option>
                {NEWS_ARCHIVE_COUNTIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="stone-category-label mb-1 block">Article type</span>
              <select
                value={articleType}
                onChange={(e) => setArticleType(e.target.value)}
                className="w-full border border-border bg-transparent px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brick)]"
              >
                <option value="all">All types</option>
                {NEWS_ARCHIVE_ARTICLE_TYPES.map((t) => <option key={t} value={t}>{ARTICLE_TYPE_LABELS[t]}</option>)}
              </select>
            </label>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Showing {filtered.length} of {NEWS_ARCHIVE.length} archived items. Core launch coverage is Alameda, San Francisco, and Contra Costa; California and regional items remain available when they materially affect those counties.
          </p>
        </section>
        </details>

        {byMonth.length === 0 ? (
          <p className="mt-10 text-sm text-muted-foreground">No archived items match the current filters.</p>
        ) : (
          byMonth.map(([monthKey, items]) => (
            <section key={monthKey} aria-labelledby={`month-${monthKey}`} className="mt-10">
              <div className="mb-4 flex items-baseline justify-between border-t-2 border-[var(--stone-ink)] pt-3">
                <h2 id={`month-${monthKey}`} className="font-serif text-2xl md:text-3xl">{formatNewsArchiveMonth(monthKey)}</h2>
                <span className="stone-category-label">{items.length} item{items.length === 1 ? "" : "s"}</span>
              </div>

              <ul className="divide-y divide-border">
                {items.map((item) => (
                  <li key={item.id} id={item.id} className="scroll-mt-28 py-4">
                    {newsArchiveFoldedIds(item.id).map((foldedId) => (
                      // Anchor alias for a folded duplicate entry, so old /news#<id> links still land here.
                      <span key={foldedId} id={foldedId} aria-hidden="true" className="block scroll-mt-28" />
                    ))}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      {item.dateLabel && <span>{item.dateLabel}</span>}
                      <time dateTime={item.publishedAt} className="font-mono">{item.publishedAt}</time>
                      <span aria-hidden="true">·</span>
                      <span>{item.publisher}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.geography}</span>
                      <span className="ml-auto border border-border px-2 py-0.5 font-mono uppercase tracking-wider" aria-label={`Article type: ${ARTICLE_TYPE_LABELS[item.articleType]}`}>
                        {ARTICLE_TYPE_LABELS[item.articleType]}
                      </span>
                    </div>
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block font-serif text-lg leading-snug underline decoration-transparent underline-offset-4 hover:decoration-[var(--brick)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brick)]"
                    >
                      {item.title} <span aria-hidden="true" className="text-muted-foreground">↗</span>
                    </a>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Topic: {item.topic} ·{" "}
                      {item.intakeSource === "Automated Daily Newsroom Alert"
                        ? "Automated daily newsroom alert (Contra Costa · Alameda · San Francisco monitor)"
                        : "Editor-reviewed public-source intake"}
                    </div>
                    {item.editorNote ? <p className="mt-1 text-xs italic text-muted-foreground">Editor note: {item.editorNote}</p> : null}
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </>
  );
}
