import { createFileRoute } from "@tanstack/react-router";
import { SOURCES } from "@/lib/sources";
import { SourceCard } from "@/components/source-card";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/timeline")({
  head: () => ({
    meta: [
      { title: "Timeline · BAHEC" },
      { name: "description", content: "Chronological 2016–present timeline of Bay Area homelessness journalism, audits, and research." },
    ],
  }),
  component: TimelinePage,
});

function TimelinePage() {
  const byYear = new Map<number, typeof SOURCES>();
  for (const s of SOURCES) {
    if (!byYear.has(s.year)) byYear.set(s.year, []);
    byYear.get(s.year)!.push(s);
  }
  const years = Array.from(byYear.keys()).sort((a, b) => b - a);

  return (
    <>
      <PageHeader
        eyebrow="Timeline"
        title="2016 – present"
        lede="A chronological view of investigations, audits, and peer-reviewed research indexed by BAHEC."
      />
      <div className="mx-auto max-w-6xl px-6 py-10">
        {years.map((y) => (
          <section key={y} className="rule-top py-8">
            <div className="mb-6 flex items-baseline gap-6">
              <h2 className="font-serif text-5xl font-semibold text-brick">{y}</h2>
              <span className="text-sm text-muted-foreground">
                {byYear.get(y)!.length} record{byYear.get(y)!.length === 1 ? "" : "s"}
              </span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {byYear.get(y)!.map((s) => (
                <SourceCard key={s.id} source={s} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
