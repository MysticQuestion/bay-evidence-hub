import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { INVESTIGATION_CASEFILES } from "@/lib/investigation-casefiles";
import { RESEARCH_COLLECTIONS } from "@/lib/research-collections";
import { PROGRAMS } from "@/lib/data/program-profiles";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";

const BASE_URL = "https://bayevidence.com";
const CORE_COUNTIES = new Set(["alameda", "san-francisco", "contra-costa"]);

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
  lastmod?: string;
}

const STATIC_PATHS: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0", lastmod: "2026-08-18" },
  { path: "/coverage", changefreq: "weekly", priority: "0.9" },
  { path: "/transparency", changefreq: "weekly", priority: "0.9" },
  { path: "/newsroom", changefreq: "daily", priority: "0.9" },
  { path: "/archive", changefreq: "weekly", priority: "0.9" },
  { path: "/investigations", changefreq: "weekly", priority: "0.9" },
  { path: "/apex", changefreq: "monthly", priority: "0.6" },
  { path: "/about-contact", changefreq: "monthly", priority: "0.7", lastmod: "2026-08-18" },
  { path: "/changes", changefreq: "weekly", priority: "0.6" },
  { path: "/claims-evidence", changefreq: "monthly", priority: "0.7" },
  { path: "/collections", changefreq: "monthly", priority: "0.7" },
  { path: "/contribute", changefreq: "monthly", priority: "0.6" },
  { path: "/corpus", changefreq: "weekly", priority: "0.7" },
  { path: "/corrections", changefreq: "monthly", priority: "0.7" },
  { path: "/counties", changefreq: "monthly", priority: "0.9", lastmod: "2026-08-18" },
  { path: "/counts", changefreq: "monthly", priority: "0.7" },
  { path: "/data", changefreq: "weekly", priority: "0.9" },
  { path: "/data/comparisons", changefreq: "monthly", priority: "0.6" },
  { path: "/data/downloads", changefreq: "monthly", priority: "0.7" },
  { path: "/data/explorer", changefreq: "monthly", priority: "0.7" },
  { path: "/data/indicators", changefreq: "monthly", priority: "0.7" },
  { path: "/data-quality", changefreq: "monthly", priority: "0.6" },
  { path: "/documents", changefreq: "weekly", priority: "0.7" },
  { path: "/evidence-brief", changefreq: "weekly", priority: "0.7" },
  { path: "/follow-the-money", changefreq: "monthly", priority: "0.5" },
  { path: "/get-help", changefreq: "monthly", priority: "0.9", lastmod: "2026-08-18" },
  { path: "/housing-gap", changefreq: "monthly", priority: "0.7" },
  { path: "/journalism", changefreq: "weekly", priority: "0.6" },
  { path: "/latest-intake", changefreq: "daily", priority: "0.6" },
  { path: "/library", changefreq: "weekly", priority: "0.9" },
  { path: "/methodology", changefreq: "monthly", priority: "0.8" },
  { path: "/news", changefreq: "daily", priority: "0.8" },
  { path: "/oakland-housing-video-library", changefreq: "monthly", priority: "0.6" },
  { path: "/oak-311", changefreq: "monthly", priority: "0.5" },
  { path: "/privacy", changefreq: "monthly", priority: "0.7", lastmod: "2026-08-18" },
  { path: "/terms", changefreq: "yearly", priority: "0.5", lastmod: "2026-08-18" },
  { path: "/programs", changefreq: "monthly", priority: "0.6" },
  { path: "/questions", changefreq: "monthly", priority: "0.9", lastmod: "2026-08-18" },
  { path: "/reports", changefreq: "monthly", priority: "0.9" },
  {
    path: "/reports/2026-pit-demographic-divergence",
    changefreq: "monthly",
    priority: "0.9",
    lastmod: "2026-07-11",
  },
  {
    path: "/reports/california-at-edge-of-the-american-housing-crisis",
    changefreq: "monthly",
    priority: "0.9",
    lastmod: "2026-07-13",
  },
  { path: "/research-domains", changefreq: "monthly", priority: "0.5" },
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
  { path: "/source-landscape", changefreq: "monthly", priority: "0.8", lastmod: "2026-09-01" },
  { path: "/sweeps", changefreq: "monthly", priority: "0.6" },
  { path: "/systems-review", changefreq: "monthly", priority: "0.6" },
  { path: "/timeline", changefreq: "monthly", priority: "0.6" },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const dynamic: SitemapEntry[] = [
          ...COUNTY_ROOMS.filter((room) => CORE_COUNTIES.has(room.slug)).map((room) => ({
            path: `/counties/${room.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
            lastmod: "2026-08-18",
          })),
          ...QUESTION_PATHWAYS.map((question) => ({
            path: `/questions/${question.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
            lastmod: "2026-08-18",
          })),
          ...RESEARCH_COLLECTIONS.map((collection) => ({
            path: `/collections/${collection.slug}`,
            changefreq: "monthly" as const,
            priority: "0.5",
          })),
          ...PROGRAMS.map((program) => ({
            path: `/programs/${program.slug}`,
            changefreq: "monthly" as const,
            priority: "0.5",
          })),
          ...INVESTIGATION_CASEFILES.map((caseFile) => ({
            path: `/investigations/${caseFile.slug}`,
            changefreq: "weekly" as const,
            priority: "0.8",
          })),
        ];

        const entries = [...STATIC_PATHS, ...dynamic];
        const urls = entries
          .map((entry) =>
            [
              "  <url>",
              `    <loc>${BASE_URL}${entry.path}</loc>`,
              entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : null,
              entry.changefreq ? `    <changefreq>${entry.changefreq}</changefreq>` : null,
              entry.priority ? `    <priority>${entry.priority}</priority>` : null,
              "  </url>",
            ]
              .filter(Boolean)
              .join("\n"),
          )
          .join("\n");

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          urls,
          "</urlset>",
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
