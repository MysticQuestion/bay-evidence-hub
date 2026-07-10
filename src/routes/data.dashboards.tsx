import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";
import { DASHBOARDS, DASHBOARD_STATUS_LABEL, type DashboardStatus } from "@/lib/data/dashboards";
import { RESEARCH_DOMAINS } from "@/lib/data/domains";

export const Route = createFileRoute("/data/dashboards")({
  head: () => ({
    meta: [
      { title: "Dashboards roadmap — Bay Evidence" },
      { name: "description", content: "The 30-dashboard roadmap for the Bay Evidence data observatory. Every dashboard labeled LIVE, PARTIAL, or PLANNED — never faked." },
      { property: "og:title", content: "Dashboards roadmap · Bay Evidence" },
      { property: "og:description", content: "The 30-dashboard roadmap. LIVE, PARTIAL, or PLANNED. No fake dashboards." },
    ],
  }),
  component: DashboardsPage,
});

const STATUS_STYLE: Record<DashboardStatus, string> = {
  LIVE: "border-emerald-700 text-emerald-800",
  PARTIAL: "border-amber-700 text-amber-800",
  PLANNED: "border-border text-muted-foreground",
};

function DashboardsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Data observatory"
        title="Dashboards roadmap"
        lede={`${DASHBOARDS.length} dashboards on the roadmap. Every one labeled honestly.`}
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="No fake dashboards">
          A dashboard appears as <span className="font-mono">LIVE</span> only
          when a real view is published at the linked route.{" "}
          <span className="font-mono">PARTIAL</span> means some structured data
          is displayed but the dashboard is incomplete.{" "}
          <span className="font-mono">PLANNED</span> means the registry entry
          exists and no view is published yet.
        </MethodCallout>

        <SectionHeading title="Roadmap" />
        <ul className="divide-y divide-border rule-top rule-bottom">
          {DASHBOARDS.map((d) => {
            const dom = RESEARCH_DOMAINS.find((x) => x.slug === d.domainSlug);
            return (
              <li key={d.slug} className="py-3">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className={`rounded-sm border px-1.5 py-0.5 font-mono text-[10px] ${STATUS_STYLE[d.status]}`}>
                    {DASHBOARD_STATUS_LABEL[d.status]}
                  </span>
                  <span className="font-serif text-base text-foreground">{d.name}</span>
                  {dom && <span className="text-xs text-muted-foreground">· {dom.name}</span>}
                  {d.liveRoute && (
                    <Link to={d.liveRoute} className="text-xs text-brick hover:underline">Open view →</Link>
                  )}
                </div>
                {d.note && <p className="mt-1 text-xs text-muted-foreground">{d.note}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
