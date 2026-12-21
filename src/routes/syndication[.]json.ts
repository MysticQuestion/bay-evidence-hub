import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import {
  ALL_ONLINE_REPORTS,
  WEEKLY_SYNTHESIS_REPORTS,
} from "@/lib/reports/weekly-syntheses";
import {
  AUTOMATED_NEWS_LAST_UPDATED,
  NEWS_ARCHIVE_LISTED,
} from "@/lib/news-archive";
import { PUBLIC_FLYERS_AND_GUIDES } from "@/lib/publications-hub";
import { MONTHLY_EVIDENCE_LETTERS } from "@/lib/monthly-letters";

const BASE_URL = "https://bayevidence.com";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
};

export const Route = createFileRoute("/syndication.json")({
  server: {
    handlers: {
      OPTIONS: async () =>
        new Response(null, {
          status: 204,
          headers: CORS_HEADERS,
        }),
      GET: async () => {
        const weeklyNewestFirst = [...WEEKLY_SYNTHESIS_REPORTS]
          .reverse()
          .map((report) => ({
            slug: report.slug,
            url: `${BASE_URL}/reports/${report.slug}`,
            number: report.number,
            series: report.series,
            publishedDate: report.publishedDate,
            displayDate: report.displayDate,
            reviewedDate: report.reviewedDate,
            status: report.status,
            title: report.title,
            subtitle: report.subtitle,
            summary: report.summary,
            geography: report.geography,
            keyFigures: report.keyFigures,
            weeklyVisual: report.weeklyVisual ?? null,
            sections: report.sections,
            table: report.table ?? null,
            claims: report.claims,
            limits: report.limits,
            openQuestions: report.openQuestions,
            sources: report.sources,
          }));

        const featuredBriefs = [...ALL_ONLINE_REPORTS]
          .reverse()
          .slice(0, 8)
          .map((report) => ({
            slug: report.slug,
            url: `${BASE_URL}/reports/${report.slug}`,
            number: report.number,
            series: report.series,
            publishedDate: report.publishedDate,
            displayDate: report.displayDate,
            title: report.title,
            subtitle: report.subtitle,
            summary: report.summary,
            geography: report.geography,
            status: report.status,
          }));

        const sortedNews = [...NEWS_ARCHIVE_LISTED].sort((a, b) =>
          (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt),
        );

        const mapNewsItem = (item: (typeof sortedNews)[number]) => ({
          id: item.id,
          publishedAt: item.publishedAt,
          updatedAt: item.updatedAt ?? null,
          title: item.title,
          publisher: item.publisher,
          geography: item.geography,
          county: item.county,
          topic: item.topic,
          articleType: item.articleType,
          sourceUrl: item.sourceUrl,
          archiveUrl: `${BASE_URL}/news#${encodeURIComponent(item.id)}`,
          intakeSource: item.intakeSource,
          editorNote: item.editorNote ?? null,
        });

        const oaklandAlamedaNews = sortedNews
          .filter((item) => item.county === "Alameda")
          .slice(0, 15)
          .map(mapNewsItem);

        const threeCountyNews = sortedNews
          .filter((item) =>
            ["Alameda", "Contra Costa", "San Francisco", "Regional"].includes(item.county),
          )
          .slice(0, 25)
          .map(mapNewsItem);

        const flyers = PUBLIC_FLYERS_AND_GUIDES.map((flyer) => ({
          id: flyer.id,
          title: flyer.title,
          subtitle: flyer.subtitle,
          summary: flyer.summary,
          pages: flyer.edition,
          format: flyer.formatNote,
          downloadUrl: `${BASE_URL}${flyer.downloadUrl}`,
        }));

        const payload = {
          schemaVersion: "1.0",
          publication: {
            name: "Bay Evidence",
            tagline: "What happened after the announcement?",
            url: BASE_URL,
            newsroomUrl: `${BASE_URL}/newsroom`,
            reportsUrl: `${BASE_URL}/reports`,
            rssUrl: `${BASE_URL}/news.xml`,
            logoUrl: `${BASE_URL}/brand/bay-evidence-mark-transparent.svg`,
            editor: "Eric-Michael Wilson, II",
            location: "West Oakland, California",
          },
          updatedAt: AUTOMATED_NEWS_LAST_UPDATED || new Date().toISOString().slice(0, 10),
          latestMonthlyDigest: MONTHLY_EVIDENCE_LETTERS[0]
            ? {
                period: MONTHLY_EVIDENCE_LETTERS[0].period,
                periodLabel: MONTHLY_EVIDENCE_LETTERS[0].periodLabel,
                title: MONTHLY_EVIDENCE_LETTERS[0].title,
                subtitle: MONTHLY_EVIDENCE_LETTERS[0].subtitle,
                statusLabel: MONTHLY_EVIDENCE_LETTERS[0].statusLabel,
                url: `${BASE_URL}/digests/${MONTHLY_EVIDENCE_LETTERS[0].period}`,
              }
            : null,
          latestWeeklySynthesis: weeklyNewestFirst[0] ?? null,
          weeklySyntheses: weeklyNewestFirst,
          featuredBriefs,
          oaklandAlamedaNews,
          threeCountyNews,
          frontlineFlyers: flyers,
        };

        return new Response(JSON.stringify(payload, null, 2), {
          headers: {
            ...CORS_HEADERS,
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=900, s-maxage=900, stale-while-revalidate=3600",
          },
        });
      },
    },
  },
});
