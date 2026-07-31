import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import {
  BREAKING_DEVELOPMENTS,
  developmentEditorialStatus,
  developmentSlug,
} from "@/lib/breaking-developments";

export const Route = createFileRoute("/developments")({
  head: () => ({
    meta: [
      { title: "Developments Desk · Bay Evidence" },
      {
        name: "description",
        content:
          "Dated Bay Area policy, records, funding, and system developments with source and evidence status.",
      },
    ],
  }),
  component: DevelopmentsRoute,
});

function DevelopmentsRoute() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (pathname.replace(/\/$/, "") !== "/developments") return <Outlet />;
  return <DevelopmentsArchive />;
}

function DevelopmentsArchive() {
  const [query, setQuery] = useState("");
  const items = useMemo(
    () =>
      [...BREAKING_DEVELOPMENTS]
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .filter((item) =>
          `${item.title} ${item.summary} ${item.geography}`
            .toLowerCase()
            .includes(query.toLowerCase()),
        ),
    [query],
  );
  return (
    <>
      <PageHeader
        eyebrow="Evidence updates"
        title="Developments Desk"
        lede="A dated archive of policy, records, funding, and system changes. Editorial status is distinct from the topic state."
      />
      <div className="mx-auto max-w-6xl px-6 py-10">
        <label htmlFor="development-search" className="text-sm font-semibold">
          Search developments
        </label>
        <input
          id="development-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="mt-2 min-h-11 w-full border border-border bg-background px-3"
        />
        <p role="status" aria-live="polite" className="mt-2 text-sm text-muted-foreground">
          {items.length} developments
        </p>
        <div className="mt-6 divide-y divide-border border-y-2 border-[var(--stone-ink)]">
          {items.map((item) => (
            <article key={item.id} className="grid gap-4 py-6 md:grid-cols-[10rem_1fr_12rem]">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {item.publishedAt}
                <br />
                {item.id}
              </div>
              <div>
                <Link
                  to="/developments/$slug"
                  params={{ slug: developmentSlug(item) }}
                  className="font-serif text-2xl leading-tight hover:underline"
                >
                  {item.title}
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider md:text-right">
                {developmentEditorialStatus(item)}
                <br />
                Topic: {item.status}
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
