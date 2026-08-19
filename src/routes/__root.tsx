import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import stonePaperCss from "../stone-paper.css?url";
import ctiNoirCss from "../cti-noir.css?url";
import { SiteHeader, SiteFooter } from "../components/site-chrome";

const PUBLICATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "NewsMediaOrganization",
  name: "Bay Evidence",
  url: "https://bayevidence.com",
  logo: "https://bayevidence.com/og-bay-evidence.svg",
  founder: {
    "@type": "Person",
    name: "Eric-Michael Wilson II",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "editorial",
    email: "editor@bayevidence.com",
  },
  description:
    "Independent research and public information about housing, homelessness, displacement, and public systems, beginning with Alameda, San Francisco, and Contra Costa counties.",
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="stone-section-kicker justify-center">Archive notice</div>
        <h1 className="mt-4 font-serif text-7xl text-foreground">404</h1>
        <h2 className="mt-4 font-serif text-2xl text-foreground">This record is not in the archive.</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The page may have moved, been corrected, or never existed at this address.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Return to Bay Evidence
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="stone-section-kicker justify-center">System notice</div>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground">This page did not load.</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Try the route again or return to the front page. No finding should depend on a failed interface state.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Try again
          </button>
          <a
            href="/"
            className="border border-primary px-4 py-2 text-sm font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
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
      {
        title:
          "Bay Evidence — Housing, homelessness, and public systems in Alameda, San Francisco, and Contra Costa",
      },
      {
        name: "description",
        content:
          "Independent research, public data, records, and accountability reporting on housing, homelessness, displacement, and public systems, beginning with Alameda, San Francisco, and Contra Costa counties.",
      },
      { name: "author", content: "Eric-Michael Wilson II · Bay Evidence" },
      { property: "og:title", content: "Bay Evidence — Housing, homelessness, and public systems" },
      {
        property: "og:description",
        content:
          "Independent evidence and accountability reporting beginning with Alameda, San Francisco, and Contra Costa counties.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Bay Evidence — Housing, homelessness, and public systems" },
      {
        name: "twitter:description",
        content:
          "Independent evidence and accountability reporting beginning with Alameda, San Francisco, and Contra Costa counties.",
      },
      { property: "og:image", content: "https://bayevidence.com/og-bay-evidence.svg" },
      { name: "twitter:image", content: "https://bayevidence.com/og-bay-evidence.svg" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: stonePaperCss },
      { rel: "stylesheet", href: ctiNoirCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "alternate", type: "application/rss+xml", title: "Bay Evidence News", href: "/news.xml" },
      { rel: "alternate", type: "application/rss+xml", title: "Bay Evidence Changes", href: "/changes.xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Newsreader:ital,opsz,wght@0,6..72,200..500;1,6..72,200..400&family=Inter+Tight:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(PUBLICATION_SCHEMA) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <HeadContent />
      </head>
      <body>
        <a
          href="#main-content"
          className="fixed left-3 top-3 z-[100] -translate-y-24 border border-primary bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-sm transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
