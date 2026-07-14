import { createFileRoute } from "@tanstack/react-router";

import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { PROGRAMS } from "@/lib/data/program-profiles";
import { RESEARCH_COLLECTIONS } from "@/lib/research-collections";
import {
  PUBLIC_STATIC_ROUTES,
  SITE_URL,
  type ChangeFrequency,
} from "@/lib/seo";

interface SitemapEntry {
  path: string;
  changefreq: ChangeFrequency;
  priority: number;
  lastmod?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          ...PUBLIC_STATIC_ROUTES.map((route) => ({
            path: route.path,
            changefreq: route.changefreq ?? "monthly",
            priority: route.priority ?? 0.5,
            lastmod: route.lastmod,
          })),
          ...COUNTY_ROOMS.map((county) => ({
            path: `/counties/${county.slug}`,
            changefreq: "monthly" as const,
            priority: 0.8,
          })),
          ...PROGRAMS.map((program) => ({
            path: `/programs/${program.slug}`,
            changefreq: "monthly" as const,
            priority: 0.7,
          })),
          ...RESEARCH_COLLECTIONS.map((collection) => ({
            path: `/collections/${collection.slug}`,
            changefreq: "monthly" as const,
            priority: 0.7,
          })),
        ];

        const uniqueEntries = Array.from(
          new Map(entries.map((entry) => [entry.path, entry])).values(),
        ).sort((a, b) => a.path.localeCompare(b.path));

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueEntries.map(renderUrl).join("\n")}
</urlset>`;

        return new Response(sitemap, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=0, s-maxage=3600",
          },
        });
      },
    },
  },
});

function renderUrl(entry: SitemapEntry): string {
  const lastmod = entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : "";
  return `  <url>
    <loc>${escapeXml(`${SITE_URL}${entry.path}`)}</loc>${lastmod}
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
  </url>`;
}

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
