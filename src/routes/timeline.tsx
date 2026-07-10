import { createFileRoute } from "@tanstack/react-router";
import { SOURCES, type Source } from "@/lib/sources";
import { PageHeader } from "@/components/editorial";
import { EvidenceBadge } from "@/components/evidence-badge";
import { AuditStatusChip, LinkStatusChip } from "@/components/source-card";

export const Route = createFileRoute("/timeline")({
  head: () => ({
    meta: [
      { title: "Timeline — 2016 to 2026 · Bay Evidence" },
      {
        name: "description",
        content:
          "A chronological research, policy, and journalism timeline of Bay Area homelessness, 2016 – 2026. Every entry links to its source.",
      },
      { property: "og:title", content: "Timeline · Bay Evidence" },
      { property: "og:description", content: "2016 – 2026 chronology." },
    ],
  }),
  component: TimelinePage,
});

function TimelinePage() {
  const byYear = new Map<number, Source[]>();
  for (const s of SOURCES) {
    if (!byYear.has(s.year)) byYear.set(s.year, []);
    byYear.get(s.year)!.push(s);
  }
  const years = Array.from(byYear.keys()).sort((a, b) => b - a);

  return (
    <>
      <PageHeader
        eyebrow="Timeline"
        title="2016 – 2026 chronology"
        lede={`${SOURCES.length} audited records across the decade — research, policy, audits, journalism, and documentary.`}
      />
      <div className="mx-auto max-w-6xl px-6 py-10">
        {years.map((y) => {
          const rows = byYear.get(y)!.sort((a, b) => (a.date ?? "").localeCompare(b.date ?? ""));
          return (
            <section key={y} className="rule-top py-6" aria-labelledby={`year-${y}`}>
              <div className="mb-4 flex items-baseline gap-4">
                <h2 id={`year-${y}`} className="font-serif text-4xl font-semibold text-brick">{y}</h2>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                  {rows.length} record{rows.length === 1 ? "" : "s"}
                </span>
              </div>
              <ol className="divide-y divide-border/60 border-y border-border/40">
                {rows.map((s) => (
                  <li key={s.id} className="grid grid-cols-[1fr] gap-1 py-3 md:grid-cols-[110px_1fr] md:gap-4">
                    <div className="font-mono text-xs text-muted-foreground">
                      {(s.date ?? "").slice(5) || "—"}
                      <div className="mt-1 uppercase tracking-wider text-[10px]">
                        {s.medium.replace("-", " ")}
                      </div>
                    </div>
                    <div>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-serif text-base text-foreground hover:text-brick"
                      >
                        {s.title} ↗
                      </a>
                      <div className="text-xs text-muted-foreground">
                        {s.publisher}
                        {s.jurisdictions.length > 0 && ` · ${s.jurisdictions.join(" · ")}`}
                      </div>
                      <p className="mt-1 text-sm text-foreground/85">{s.annotation}</p>
                      <div className="mt-1 flex flex-wrap gap-1">
                        <EvidenceBadge source={s} />
                        {s.auditStatus && <AuditStatusChip status={s.auditStatus} />}
                        <LinkStatusChip status={s.linkStatus} />
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </>
  );
}
