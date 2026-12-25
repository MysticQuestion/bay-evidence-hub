import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { RESEARCH_COLLECTIONS } from "@/lib/research-collections";
import { PROGRAMS } from "@/lib/data/program-profiles";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";
import { ALL_ONLINE_REPORTS } from "@/lib/reports/weekly-syntheses";
import { MONTHLY_EVIDENCE_LETTERS } from "@/lib/monthly-letters";
import { MONTHLY_NEWSLETTERS } from "@/lib/monthly-newsletters";

const BASE_URL = "https://bayevidence.com";
const CORE_COUNTIES = new Set(["alameda", "san-francisco", "contra-costa"]);

// lastmod is omitted rather than hard-coded: fixed dates went stale (2026-08-18 on
// pages updated since). Add lastmod back only from a verified content timestamp.
interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
  lastmod?: string;
}

const STATIC_PATHS: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about-contact", changefreq: "monthly", priority: "0.7" },
  { path: "/changes", changefreq: "weekly", priority: "0.6" },
  { path: "/claims-evidence", changefreq: "monthly", priority: "0.7" },
  { path: "/collections", changefreq: "monthly", priority: "0.7" },
  { path: "/contribute", changefreq: "monthly", priority: "0.6" },
  { path: "/corpus", changefreq: "weekly", priority: "0.7" },
  { path: "/corrections", changefreq: "monthly", priority: "0.7" },
  { path: "/counties", changefreq: "monthly", priority: "0.9" },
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
  { path: "/get-help", changefreq: "monthly", priority: "0.9" },
  { path: "/help-now", changefreq: "weekly", priority: "0.9" },
  { path: "/students", changefreq: "monthly", priority: "0.8" },
  { path: "/housing-gap", changefreq: "monthly", priority: "0.7" },
  { path: "/journalism", changefreq: "weekly", priority: "0.6" },
  { path: "/latest-intake", changefreq: "daily", priority: "0.6" },
  { path: "/library", changefreq: "weekly", priority: "0.9" },
  { path: "/methodology", changefreq: "monthly", priority: "0.8" },
  { path: "/news", changefreq: "daily", priority: "0.8" },
  { path: "/oakland-housing-video-library", changefreq: "monthly", priority: "0.6" },
  { path: "/people", changefreq: "monthly", priority: "0.6" },
  { path: "/oak-311", changefreq: "monthly", priority: "0.5" },
  { path: "/privacy", changefreq: "monthly", priority: "0.7" },
  { path: "/terms", changefreq: "yearly", priority: "0.5" },
  { path: "/programs", changefreq: "monthly", priority: "0.6" },
  { path: "/questions", changefreq: "monthly", priority: "0.9" },
  { path: "/reports", changefreq: "monthly", priority: "0.9" },
  {
    path: "/reports/2026-pit-demographic-divergence",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/reports/california-at-edge-of-the-american-housing-crisis",
    changefreq: "monthly",
    priority: "0.9",
  },
  { path: "/research-domains", changefreq: "monthly", priority: "0.5" },
  { path: "/resources", changefreq: "monthly", priority: "0.5" },
  { path: "/source-landscape", changefreq: "monthly", priority: "0.8" },
  { path: "/citizens-transparency", changefreq: "monthly", priority: "0.6" },
  { path: "/citizens-transparency/records-request", changefreq: "monthly", priority: "0.6" },
  {
    path: "/citizens-transparency/osint",
    changefreq: "monthly",
    priority: "0.8",
  },
  { path: "/citizens-transparency/your-data", changefreq: "monthly", priority: "0.6" },
  {
    path: "/citizens-transparency/resources",
    changefreq: "monthly",
    priority: "0.8",
  },
  { path: "/citizens-transparency/safety", changefreq: "monthly", priority: "0.6" },
  { path: "/citizens-transparency/institution-check", changefreq: "monthly", priority: "0.6" },
  { path: "/spending", changefreq: "monthly", priority: "0.5" },
  { path: "/sweeps", changefreq: "monthly", priority: "0.6" },
  { path: "/systems-review", changefreq: "monthly", priority: "0.6" },
  { path: "/timeline", changefreq: "monthly", priority: "0.6" },
  { path: "/week-in-evidence", changefreq: "daily", priority: "0.8" },
  { path: "/developments", changefreq: "daily", priority: "0.8" },
  { path: "/funding-readiness", changefreq: "monthly", priority: "0.6" },
  { path: "/standards", changefreq: "monthly", priority: "0.7" },
  { path: "/tips", changefreq: "monthly", priority: "0.6" },
  { path: "/unknowns", changefreq: "monthly", priority: "0.7" },
  { path: "/moderation-policy", changefreq: "yearly", priority: "0.5" },
  // /organizations is omitted: it 307-redirects to /publishers.
  { path: "/publishers", changefreq: "monthly", priority: "0.5" },
  { path: "/citizens-transparency/projects", changefreq: "monthly", priority: "0.6" },
  {
    path: "/citizens-transparency/projects/accountability-casebook",
    changefreq: "monthly",
    priority: "0.5",
  },
  {
    path: "/citizens-transparency/projects/citizen-data-audit",
    changefreq: "monthly",
    priority: "0.5",
  },
  {
    path: "/citizens-transparency/projects/oakland-public-assets-contracts",
    changefreq: "monthly",
    priority: "0.5",
  },
  {
    path: "/citizens-transparency/projects/open-records-workbench",
    changefreq: "monthly",
    priority: "0.5",
  },
  {
    path: "/citizens-transparency/projects/open-source-verification-lab",
    changefreq: "monthly",
    priority: "0.5",
  },
  // Public downloads that are verified to open (see scripts/check-public-assets.mjs).
  // beyond-visibility-july-2026.pdf is omitted until an intact copy is restored.
  {
    path: "/documents/Bay_Evidence_Monthly_Digest_October_2026.pdf",
    changefreq: "yearly",
    priority: "0.6",
  },
  {
    path: "/documents/Bay_Evidence_Monthly_Digest_September_2026.pdf",
    changefreq: "yearly",
    priority: "0.6",
  },
  {
    path: "/documents/bay-evidence-governance-and-funding-packet-2026.pdf",
    changefreq: "yearly",
    priority: "0.4",
  },
  {
    path: "/reports/california-poverty-homelessness-literature-review-2026.pdf",
    changefreq: "yearly",
    priority: "0.6",
  },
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
          })),
          ...QUESTION_PATHWAYS.map((question) => ({
            path: `/questions/${question.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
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
          ...ALL_ONLINE_REPORTS.map((report) => ({
            path: `/reports/${report.slug}`,
            changefreq: "weekly" as const,
            priority: "0.8",
            lastmod: report.publishedDate,
          })),
          ...MONTHLY_EVIDENCE_LETTERS.map((letter) => ({
            path: `/digests/${letter.period}`,
            changefreq: "monthly" as const,
            priority: "0.8",
            lastmod: letter.updatedDate,
          })),
          ...MONTHLY_NEWSLETTERS.map((issue) => ({
            path: issue.pdfUrl,
            changefreq: "yearly" as const,
            priority: "0.6",
            lastmod: issue.publishedDate,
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
