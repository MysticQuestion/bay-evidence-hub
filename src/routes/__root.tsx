import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode, useEffect } from "react";

import appCss from "../styles.css?url";
import stonePaperCss from "../stone-paper.css?url";
import ctiNoirCss from "../cti-noir.css?url";
import trustHardeningCss from "../trust-hardening.css?url";
import { SiteHeader, SiteFooter } from "../components/site-chrome";
import { SITE_URL, syncSeoHead } from "@/lib/seo";
import { getOnlineReport } from "@/lib/reports/weekly-syntheses";
import { getMonthlyEvidenceLetter } from "@/lib/monthly-letters";

const PUBLICATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "NewsMediaOrganization",
  name: "Bay Evidence",
  url: "https://bayevidence.com",
  logo: "https://bayevidence.com/brand/bay-evidence-mark-transparent.svg",
  parentOrganization: { "@type": "Organization", name: "Pure Street" },
  location: { "@type": "Place", name: "West Oakland, California" },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Alameda County, California" },
    { "@type": "AdministrativeArea", name: "Contra Costa County, California" },
    { "@type": "AdministrativeArea", name: "San Francisco County, California" },
    { "@type": "AdministrativeArea", name: "San Francisco Bay Area" },
  ],
  masthead: "https://bayevidence.com/about-contact",
  ethicsPolicy: "https://bayevidence.com/standards",
  correctionsPolicy: "https://bayevidence.com/corrections",
  ownershipFundingInfo: "https://bayevidence.com/funding-readiness",
  publishingPrinciples: "https://bayevidence.com/methodology",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "editorial",
    email: "editor@bayevidence.com",
  },
  description:
    "Independent investigative research, public records, data, and accountability reporting on homelessness, housing instability, displacement, and public systems in the San Francisco Bay Area.",
};

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Bay Evidence",
  url: "https://bayevidence.com",
  inLanguage: ["en-US", "es-US"],
  publisher: {
    "@type": "NewsMediaOrganization",
    name: "Bay Evidence",
    url: "https://bayevidence.com",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://bayevidence.com/library?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

type ReportMetadata = {
  title: string;
  description: string;
  published: string;
  modified: string;
  pdf?: string;
  bib?: string;
  ris?: string;
  kind: string;
};

const REPORT_METADATA: Record<string, ReportMetadata> = {
  "/reports/2026-pit-demographic-divergence": {
    title: "Beyond Visibility",
    description:
      "A descriptive synthesis of San Francisco's 2026 Point-in-Time results; the brief does not contain person-level longitudinal housing-retention data.",
    published: "2026-07-11",
    modified: "2026-09-13",
    pdf: "https://bayevidence.com/reports/beyond-visibility-july-2026.pdf",
    bib: "/reports/beyond-visibility-2026.bib",
    ris: "/reports/beyond-visibility-2026.ris",
    kind: "Evidence brief · Descriptive synthesis",
  },
  "/reports/california-at-edge-of-the-american-housing-crisis": {
    title: "California at the Edge of the American Housing Crisis",
    description:
      "A literature review of poverty, housing insecurity, and homelessness in the United States, with California as a national stress test.",
    published: "2026-07-13",
    modified: "2026-08-18",
    pdf: "https://bayevidence.com/reports/california-poverty-homelessness-literature-review-2026.pdf",
    bib: "/reports/california-housing-crisis-2026.bib",
    ris: "/reports/california-housing-crisis-2026.ris",
    kind: "Research · Original",
  },
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="stone-section-kicker justify-center">Archive notice</div>
        <h1 className="mt-4 font-serif text-7xl text-foreground">404</h1>
        <h2 className="mt-4 font-serif text-2xl text-foreground">
          This record is not in the archive.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The page may have moved, been corrected, or never existed at this address.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Return to Bay Evidence
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ reset }: { error: unknown; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="stone-section-kicker justify-center">System notice</div>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground">
          This page did not load.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Try the route again or return to the front page. No finding should depend on a failed
          interface state.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Try again
          </button>
          <a
            href="/"
            className="border border-primary px-4 py-2 text-sm font-semibold text-primary"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#111c28" },
      {
        title: "Bay Evidence — Investigative research on homelessness, housing, and public systems",
      },
      {
        name: "description",
        content:
          "Independent investigative research, public records, data, and accountability reporting on homelessness, housing instability, displacement, and public systems in the San Francisco Bay Area.",
      },
      { name: "author", content: "Pure Street™ · Bay Evidence" },
      {
        property: "og:title",
        content: "Bay Evidence — Homelessness, housing, and public systems",
      },
      {
        property: "og:description",
        content:
          "Original research and accountability reporting backed by public records, data, explicit methods, and a public corrections record.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Bay Evidence — Homelessness, housing, and public systems",
      },
      {
        name: "twitter:description",
        content: "Independent evidence and accountability reporting in the San Francisco Bay Area.",
      },
      {
        property: "og:image",
        content: "https://bayevidence.com/og-bay-evidence.svg",
      },
      {
        name: "twitter:image",
        content: "https://bayevidence.com/og-bay-evidence.svg",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: stonePaperCss },
      { rel: "stylesheet", href: ctiNoirCss },
      { rel: "stylesheet", href: trustHardeningCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap",
      },
      {
        rel: "icon",
        href: "/brand/bay-evidence-mark-transparent.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
      {
        rel: "apple-touch-icon",
        href: "/brand/bay-evidence-mark.webp",
        sizes: "320x320",
      },
      { rel: "manifest", href: "/site.webmanifest" },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Bay Evidence News",
        href: "/news.xml",
      },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Bay Evidence Changes",
        href: "/changes.xml",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(PUBLICATION_SCHEMA),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(WEBSITE_SCHEMA),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

/**
 * One absolute canonical per page, derived from the current path and always on
 * bayevidence.com. Routes must not declare their own rel="canonical": nested
 * route heads are concatenated, so a parent's canonical would shadow its
 * children (see scripts/check-canonical.mjs).
 */
function canonicalUrlFor(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0].replace(/\/{2,}/g, "/");
  const trimmed = clean.length > 1 ? clean.replace(/\/+$/, "") : "/";
  return `${SITE_URL}${trimmed === "/" ? "/" : trimmed}`;
}

function CanonicalLink() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  return <link rel="canonical" href={canonicalUrlFor(pathname)} />;
}

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <HeadContent />
        <CanonicalLink />
      </head>
      <body>
        <a
          href="#main-content"
          className="fixed left-3 top-3 z-[100] -translate-y-24 border border-primary bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-sm transition-transform focus:translate-y-0 print:hidden"
        >
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const SECTION_BREADCRUMB_LABELS: Record<string, string> = {
  newsroom: "Newsroom",
  reports: "Reports & Weekly Syntheses",
  digests: "Monthly Evidence Digest Letters",
  "follow-the-money": "Follow the Money",
  resources: "Public Resources & Three-County Map",
  flyers: "Flyers & Field Guides",
  library: "Evidence Library",
  data: "Data Observatory",
  counties: "Bay Area Counties",
  "get-help": "Get Help Directory",
  "help-now": "Help Tonight",
  newsletters: "Newsletters & Release Lists",
  kits: "Outreach, Civic & Funder Kits",
  "citizens-transparency": "Citizens Transparency Institute",
  "funding-readiness": "Grant Readiness & Governance",
  standards: "Editorial Standards",
  methodology: "Methodology",
  corrections: "Corrections & Advisories",
};

function humanizeSegment(segment: string): string {
  return (
    SECTION_BREADCRUMB_LABELS[segment] ??
    segment.replace(/-/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase())
  );
}

function RouteStructuredData() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const cleanPath = pathname.split(/[?#]/)[0].replace(/\/+$/, "") || "/";

  const reportSlugMatch = cleanPath.match(/^\/reports\/([^/]+)$/);
  const onlineReport =
    reportSlugMatch && !REPORT_METADATA[cleanPath]
      ? getOnlineReport(reportSlugMatch[1])
      : undefined;

  const digestMatch = cleanPath.match(/^\/digests\/([^/]+)$/);
  const monthlyLetter = digestMatch ? getMonthlyEvidenceLetter(digestMatch[1]) : undefined;

  const schemas: Record<string, unknown>[] = [];

  if (cleanPath !== "/") {
    const segments = cleanPath.split("/").filter(Boolean);
    const itemListElement = [
      {
        "@type": "ListItem",
        position: 1,
        name: "Bay Evidence",
        item: SITE_URL,
      },
      ...segments.map((seg, idx) => {
        const subPath = `/${segments.slice(0, idx + 1).join("/")}`;
        const isLast = idx === segments.length - 1;
        const name =
          isLast && onlineReport
            ? onlineReport.title
            : isLast && monthlyLetter
              ? monthlyLetter.title
              : isLast && REPORT_METADATA[cleanPath]
                ? REPORT_METADATA[cleanPath].title
                : humanizeSegment(seg);
        return {
          "@type": "ListItem",
          position: idx + 2,
          name,
          item: `${SITE_URL}${subPath}`,
        };
      }),
    ];

    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement,
    });
  }

  if (onlineReport) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": onlineReport.series === "Weekly Evidence Brief" ? "NewsArticle" : "Report",
      headline: onlineReport.title,
      alternativeHeadline: onlineReport.subtitle,
      description: onlineReport.summary,
      reportNumber: onlineReport.number,
      datePublished: onlineReport.publishedDate,
      dateModified: onlineReport.publishedDate,
      inLanguage: "en-US",
      spatialCoverage: {
        "@type": "Place",
        name: onlineReport.geography,
      },
      author: {
        "@type": "NewsMediaOrganization",
        name: "Bay Evidence",
        url: SITE_URL,
      },
      publisher: {
        "@type": "NewsMediaOrganization",
        name: "Bay Evidence",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand/bay-evidence-mark-transparent.svg`,
        },
      },
      image: onlineReport.chart
        ? `${SITE_URL}${onlineReport.chart.src}`
        : `${SITE_URL}/og-bay-evidence.svg`,
      mainEntityOfPage: `${SITE_URL}${cleanPath}`,
      url: `${SITE_URL}${cleanPath}`,
    });
  } else if (monthlyLetter) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: monthlyLetter.title,
      alternativeHeadline: monthlyLetter.subtitle,
      description: monthlyLetter.editorSynthesis,
      datePublished: monthlyLetter.updatedDate,
      dateModified: monthlyLetter.updatedDate,
      inLanguage: "en-US",
      author: {
        "@type": "NewsMediaOrganization",
        name: "Bay Evidence",
        url: SITE_URL,
      },
      publisher: {
        "@type": "NewsMediaOrganization",
        name: "Bay Evidence",
        url: SITE_URL,
      },
      mainEntityOfPage: `${SITE_URL}${cleanPath}`,
      url: `${SITE_URL}${cleanPath}`,
    });
  }

  if (schemas.length === 0) return null;

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={`${cleanPath}-schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

function ReportTrustBand() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const report = REPORT_METADATA[pathname];
  if (!report) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Report",
    headline: report.title,
    description: report.description,
    author: { "@type": "Organization", name: "Pure Street" },
    publisher: {
      "@type": "Organization",
      name: "Bay Evidence",
      url: "https://bayevidence.com",
    },
    datePublished: report.published,
    dateModified: report.modified,
    mainEntityOfPage: `https://bayevidence.com${pathname}`,
    url: `https://bayevidence.com${pathname}`,
    ...(report.pdf
      ? {
          associatedMedia: {
            "@type": "MediaObject",
            contentUrl: report.pdf,
            encodingFormat: "application/pdf",
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="border-b border-border bg-muted/20 print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3 text-xs">
          <div>
            <strong>{report.kind}</strong> · Pure Street™
          </div>
          <div className="article-trust-links">
            <Link to="/standards">Standards</Link>
            <Link to="/corrections">Corrections</Link>
            {report.pdf ? <a href={report.pdf}>PDF</a> : null}
            {report.bib ? (
              <a href={report.bib} download>
                BibTeX
              </a>
            ) : null}
            {report.ris ? (
              <a href={report.ris} download>
                RIS
              </a>
            ) : null}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted-foreground">
            Published {report.published} · Updated {report.modified}
          </div>
        </div>
      </div>
    </>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  useEffect(() => {
    syncSeoHead(pathname);
  }, [pathname]);

  useEffect(() => {
    const approvedIconPaths = new Set([
      "/brand/bay-evidence-mark-transparent.svg",
      "/brand/bay-evidence-mark.webp",
    ]);

    const protectBayEvidenceBrand = () => {
      document.getElementById("lovable-badge")?.remove();
      document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]').forEach((link) => {
        const href = link.getAttribute("href") ?? "";
        let pathname = href;
        try {
          pathname = new URL(href, window.location.origin).pathname;
        } catch {
          link.remove();
          return;
        }
        if (!approvedIconPaths.has(pathname)) link.remove();
      });
    };

    protectBayEvidenceBrand();
    const observer = new MutationObserver(protectBayEvidenceBrand);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["href"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <RouteStructuredData />
        <SiteHeader />
        <ReportTrustBand />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
