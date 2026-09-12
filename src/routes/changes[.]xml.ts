import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

import { CHANGES } from "@/routes/changes";

const BASE_URL = "https://bayevidence.com";

function xml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function normalizedDate(value: string): string {
  const full = /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : `${value}-01-01`;
  return new Date(`${full}T12:00:00Z`).toUTCString();
}

export const Route = createFileRoute("/changes.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = CHANGES.map((change, index) => {
          const guid = `BE-CHANGE-${change.date}-${index + 1}`;
          return [
            "    <item>",
            `      <title>${xml(change.subject)}</title>`,
            `      <link>${BASE_URL}/changes</link>`,
            `      <guid isPermaLink="false">${xml(guid)}</guid>`,
            `      <pubDate>${normalizedDate(change.date)}</pubDate>`,
            `      <category>${xml(change.significance)}</category>`,
            `      <description>${xml(`${change.previous} → ${change.next}. Evidence: ${change.evidence}. Note: ${change.note}`)}</description>`,
            "    </item>",
          ].join("\n");
        }).join("\n");

        const body = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<rss version="2.0">',
          "  <channel>",
          "    <title>Bay Evidence Changes</title>",
          `    <link>${BASE_URL}/changes</link>`,
          "    <description>A public ledger of material changes in data, methodology, law, oversight, funding, institutions, and policy tracked by Bay Evidence.</description>",
          "    <language>en-us</language>",
          "    <lastBuildDate>Tue, 18 Aug 2026 12:00:00 GMT</lastBuildDate>",
          "    <managingEditor>editor@bayevidence.com (Bay Evidence editorial desk)</managingEditor>",
          entries,
          "  </channel>",
          "</rss>",
        ].join("\n");

        return new Response(body, {
          headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
