import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

import { NEWS_ARCHIVE } from "@/lib/news-archive";

const BASE_URL = "https://bayevidence.com";
const CORE_GEOGRAPHIES = new Set([
  "Alameda",
  "San Francisco",
  "Contra Costa",
  "California",
  "Regional",
]);

function xml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function rssDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toUTCString();
}

export const Route = createFileRoute("/news.xml")({
  server: {
    handlers: {
      GET: async () => {
        const items = NEWS_ARCHIVE.filter((item) => CORE_GEOGRAPHIES.has(item.county))
          .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
          .slice(0, 100);

        const latest = items[0]?.publishedAt ?? "2026-08-18";
        const entries = items
          .map((item) => {
            const permalink = `${BASE_URL}/news#${encodeURIComponent(item.id)}`;
            return [
              "    <item>",
              `      <title>${xml(item.title)}</title>`,
              `      <link>${xml(item.sourceUrl)}</link>`,
              `      <guid isPermaLink="false">${xml(item.id)}</guid>`,
              `      <pubDate>${rssDate(item.publishedAt)}</pubDate>`,
              `      <category>${xml(item.county)}</category>`,
              `      <category>${xml(item.topic)}</category>`,
              `      <description>${xml(`${item.publisher} · ${item.geography} · Editor-reviewed intake from public sources. Bay Evidence archive reference: ${permalink}`)}</description>`,
              "    </item>",
            ].join("\n");
          })
          .join("\n");

        const body = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<rss version="2.0">',
          "  <channel>",
          "    <title>Bay Evidence News</title>",
          `    <link>${BASE_URL}/news</link>`,
          "    <description>Editor-reviewed public-source reporting relevant to Bay Evidence core coverage in Alameda, San Francisco, and Contra Costa, plus material California context.</description>",
          "    <language>en-us</language>",
          `    <lastBuildDate>${rssDate(latest)}</lastBuildDate>`,
          "    <managingEditor>editor@bayevidence.com (Bay Evidence editorial desk)</managingEditor>",
          entries,
          "  </channel>",
          "</rss>",
        ].join("\n");

        return new Response(body, {
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=1800",
          },
        });
      },
    },
  },
});
