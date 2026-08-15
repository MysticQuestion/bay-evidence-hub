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
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import stonePaperCss from "../stone-paper.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ORGANIZATION_SCHEMA, syncSeoHead } from "../lib/seo";
import { SiteHeader, SiteFooter } from "../components/site-chrome";
import { BreakingDevelopments } from "../components/breaking-developments";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="stone-section-kicker justify-center">Archive notice</div>
        <h1 className="mt-4 font-serif text-7xl text-foreground">404</h1>
<<<<<<< HEAD
        <h2 className="mt-4 font-serif text-2xl text-foreground">This record is not in the archive.</h2>
=======
        <h2 className="mt-4 font-serif text-2xl text-foreground">
          This record is not in the archive.
        </h2>
>>>>>>> origin/main
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The page may have moved, been corrected, or never existed at this address.
        </p>
        <div className="mt-6">
<<<<<<< HEAD
          <Link to="/" className="signal-button">Return to Bay Evidence</Link>
=======
          <Link
            to="/"
            className="border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Return to Bay Evidence
          </Link>
>>>>>>> origin/main
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="stone-section-kicker justify-center">System notice</div>
<<<<<<< HEAD
        <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground">This page did not load.</h1>
=======
        <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground">
          This page did not load.
        </h1>
>>>>>>> origin/main
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The evidence record is still protected. Try the route again or return to the front page.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
<<<<<<< HEAD
            className="signal-button"
          >
            Try again
          </button>
          <a href="/" className="signal-button-secondary">Go home</a>
=======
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
>>>>>>> origin/main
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
      { title: "Bay Evidence" },
      {
        name: "description",
        content:
          "The Bay Area observatory for housing instability, homelessness, displacement, public systems, research evidence, data quality, accountability, and primary documents.",
      },
      {
        name: "author",
        content: "Bay Evidence · Citizens Transparency Institute",
      },
      { property: "og:title", content: "Bay Evidence" },
      {
        property: "og:description",
        content:
          "Housing · Displacement · Public Systems · Evidence across the nine-county San Francisco Bay Area.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Bay Evidence" },
      {
        name: "twitter:description",
        content:
          "Housing · Displacement · Public Systems · Evidence across the nine-county San Francisco Bay Area.",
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
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
<<<<<<< HEAD
        href: "https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400;7..72,500;7..72,600;7..72,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap",
=======
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Newsreader:ital,opsz,wght@0,6..72,200..500;1,6..72,200..400&family=Inter+Tight:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(ORGANIZATION_SCHEMA),
>>>>>>> origin/main
      },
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
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function SeoHeadSync() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  useEffect(() => {
    syncSeoHead(pathname);
  }, [pathname]);

  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SeoHeadSync />
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <BreakingDevelopments />
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
