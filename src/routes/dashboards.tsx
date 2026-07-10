import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { DASHBOARD_ROADMAP } from "@/lib/research-architecture";

export const Route = createFileRoute("/dashboards")({
  head: () => ({ meta: [{ title: "Dashboard Library · Bay Evidence" }] }),
  component: DashboardsPage,
});

const EXISTING_PARTIAL = new Set([
  "Regional Crisis Overview",
  "Nine-County Comparison",
  "PIT/HIC Explorer",
  "Rent Burden and Housing Pressure",
  "Funding Flow Explorer",
  "Research Evidence Map",
  "Data Quality and Methodology Observatory",
]);

function DashboardsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Data Observatory"
        title="Master dashboard library"
        lede="A transparent product roadmap for the public data observatory. Bay Evidence marks dashboards as partial or planned rather than presenting empty interfaces or invented values as live analysis."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="divide-y divide-border border-y border-border">
          {DASHBOARD_ROADMAP.map((name, index) => {
            const state = EXISTING_PARTIAL.has(name) ? "PARTIAL" : "PLANNED";
            return (
              <div key={name} className="grid gap-3 py-4 sm:grid-cols-[4rem_1fr_8rem] sm:items-center">
                <div className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</div>
                <div className="font-serif text-lg text-foreground">{name}</div>
                <div className="font-mono text-[10px] text-muted-foreground">{state === "PARTIAL" ? "◐ PARTIAL" : "◇ PLANNED"}</div>
              </div>
            );
          })}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          “Partial” means the repository already contains related structured data, views, or evidence architecture, but not necessarily the full indicator set or reproducible cross-jurisdictional series implied by the dashboard title. “Planned” means the schema and research agenda are defined, but public quantitative integration is not yet complete.
        </p>
      </main>
    </>
  );
}
