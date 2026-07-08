import { createFileRoute } from "@tanstack/react-router";
import { SOURCES, COUNTIES } from "@/lib/sources";
import { SourceCard } from "@/components/source-card";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";

export const Route = createFileRoute("/data")({
  head: () => ({
    meta: [
      { title: "Data · BAHEC" },
      { name: "description", content: "Primary datasets and official county data rooms for all nine Bay Area counties, HUD, and California." },
    ],
  }),
  component: DataPage,
});

function DataPage() {
  const federal = SOURCES.filter(
    (s) => s.jurisdictions.includes("United States") || s.jurisdictions.includes("California"),
  ).filter((s) => s.medium === "dataset" || s.medium === "government-page" || s.medium === "audit");

  return (
    <>
      <PageHeader
        eyebrow="Primary data"
        title="County data rooms & official series"
        lede="Every Bay Area county publishes its own homeless count data. Federal and state series (HUD AHAR, California audits) provide comparison baselines."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout>
          PIT (Point-in-Time), HIC (Housing Inventory Count), HMIS
          (administrative data), and longitudinal population studies measure
          different things. Read each county's methodology page before comparing
          numbers across jurisdictions or years.
        </MethodCallout>

        <SectionHeading eyebrow="Nine-county data rooms" title="County-level primary sources" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COUNTIES.map((c) => {
            const rec = SOURCES.find(
              (s) =>
                s.jurisdictions.includes(c) &&
                (s.medium === "government-page" || s.medium === "report" || s.medium === "news") &&
                s.position === "government-agency",
            );
            if (!rec) return null;
            return <SourceCard key={c} source={rec} />;
          })}
        </div>

        <SectionHeading eyebrow="Federal & state" title="Comparison baselines" />
        <div className="grid gap-4 md:grid-cols-2">
          {federal.map((s) => (
            <SourceCard key={s.id} source={s} />
          ))}
        </div>
      </div>
    </>
  );
}
