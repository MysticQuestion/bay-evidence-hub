import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { INVESTIGATION_CASEFILES } from "@/lib/investigation-casefiles";
import { RESEARCH_COLLECTIONS } from "@/lib/research-collections";
import { PROGRAMS } from "@/lib/data/program-profiles";

const BASE_URL = "https://bayevidence.com";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

// Static, indexable routes. Excludes redirect-only routes
// (/dashboards, /organizations, /people, /properties, /providers, /sources)
// and internal/API paths.
const STATIC_PATHS: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/coverage", changefreq: "weekly", priority: "0.9" },
  { path: "/transparency", changefreq: "weekly", priority: "0.9" },
  { path: "/newsroom", changefreq: "daily", priority: "0.9" },
  { path: "/archive", changefreq: "weekly", priority: "0.9" },
  { path: "/investigations", changefreq: "weekly", priority: "0.9" },
  { path: "/apex", changefreq: "monthly", priority: "0.6" },
  { path: "/changes", changefreq: "weekly", priority: "0.6" },
  { path: "/claims-evidence", changefreq: "monthly", priority: "0.7" },
  { path: "/collections", changefreq: "monthly", priority: "0.8" },
  { path: "/contribute", changefreq: "monthly", priority: "0.6" },
  { path: "/corpus", changefreq: "weekly", priority: "0.7" },
  { path: "/corrections", changefreq: "monthly", priority: "0.5" },
  { path: "/counties", changefreq: "monthly", priority: "0.8" },
  { path: "/counts", changefreq: "monthly", priority: "0.7" },
  { path: "/data", changefreq: "weekly", priority: "0.8" },
  { path: "/data/comparisons", changefreq: "monthly", priority: "0.6" },
  { path: "/data/downloads", changefreq: "monthly", priority: "0.7" },
  { path: "/data/explorer", changefreq: "monthly", priority: "0.7" },
  { path: "/data/indicators", changefreq: "monthly", priority: "0.7" },
  { path: "/data/maps", changefreq: "monthly", priority: "0.7" },
  { path: "/data-quality", changefreq: "monthly", priority: "0.6" },
  { path: "/documents", changefreq: "weekly", priority: "0.7" },
  { path: "/evidence-brief", changefreq: "weekly", priority: "0.7" },
  { path: "/follow-the-money", changefreq: "monthly", priority: "0.7" },
  { path: "/get-help", changefreq: "monthly", priority: "0.7" },
  { path: "/graph", changefreq: "monthly", priority: "0.5" },
  { path: "/housing-gap", changefreq: "monthly", priority: "0.7" },
  { path: "/journalism", changefreq: "weekly", priority: "0.7" },
  { path: "/latest-intake", changefreq: "daily", priority: "0.7" },
  { path: "/library", changefreq: "weekly", priority: "0.8" },
  { path: "/methodology", changefreq: "monthly", priority: "0.6" },
  { path: "/news", changefreq: "daily", priority: "0.8" },
  {
    path: "/oakland-housing-video-library",
    changefreq: "monthly",
    priority: "0.7",
  },
  { path: "/watch-listen", changefreq: "monthly", priority: "0.7" },
  { path: "/oak-311", changefreq: "monthly", priority: "0.5" },

  { path: "/programs", changefreq: "monthly", priority: "0.7" },
  { path: "/publishers", changefreq: "monthly", priority: "0.6" },
  { path: "/questions", changefreq: "monthly", priority: "0.6" },
  { path: "/reports", changefreq: "monthly", priority: "0.8" },
  {
    path: "/reports/2026-pit-demographic-divergence",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/reports/california-at-edge-of-the-american-housing-crisis",
    changefreq: "monthly",
    priority: "0.8",
  },
  { path: "/research-domains", changefreq: "monthly", priority: "0.6" },
  { path: "/resources", changefreq: "monthly", priority: "0.5" },
  { path: "/citizens-transparency", changefreq: "monthly", priority: "0.9" },
  { path: "/citizens-transparency/projects", changefreq: "monthly", priority: "0.8" },
  { path: "/citizens-transparency/records-request", changefreq: "monthly", priority: "0.9" },
  { path: "/citizens-transparency/osint", changefreq: "monthly", priority: "0.9" },
  { path: "/citizens-transparency/your-data", changefreq: "monthly", priority: "0.9" },
  { path: "/citizens-transparency/resources", changefreq: "monthly", priority: "0.9" },
  { path: "/citizens-transparency/safety", changefreq: "monthly", priority: "0.8" },
  { path: "/citizens-transparency/institution-check", changefreq: "monthly", priority: "0.9" },
  {
    path: "/citizens-transparency/projects/open-records-workbench",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/citizens-transparency/projects/citizen-data-audit",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/citizens-transparency/projects/open-source-verification-lab",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/citizens-transparency/projects/accountability-casebook",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/citizens-transparency/projects/oakland-public-assets-contracts",
    changefreq: "monthly",
    priority: "0.7",
  },
  { path: "/spending", changefreq: "monthly", priority: "0.6" },
  { path: "/sweeps", changefreq: "monthly", priority: "0.6" },
  { path: "/systems-review", changefreq: "monthly", priority: "0.6" },
  { path: "/timeline", changefreq: "monthly", priority: "0.6" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const dynamic: SitemapEntry[] = [
          ...COUNTY_ROOMS.map((r) => ({
            path: `/counties/${r.slug}`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          ...RESEARCH_COLLECTIONS.map((c) => ({
            path: `/collections/${c.slug}`,
            changefreq: "monthly" as const,
            priority: "0.6",
          })),
          ...PROGRAMS.map((p) => ({
            path: `/programs/${p.slug}`,
            changefreq: "monthly" as const,
            priority: "0.6",
          })),
          ...INVESTIGATION_CASEFILES.map((caseFile) => ({
            path: `/investigations/${caseFile.slug}`,
            changefreq: "weekly" as const,
            priority: "0.8",
          })),
        ];

        const entries = [...STATIC_PATHS, ...dynamic];

        const urls = entries
          .map((e) =>
            [
              `  <url>`,
              `    <loc>${BASE_URL}${e.path}</loc>`,
              e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
              e.priority ? `    <priority>${e.priority}</priority>` : null,
              `  </url>`,
            ]
              .filter(Boolean)
              .join("\n"),
          )
          .join("\n");

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
