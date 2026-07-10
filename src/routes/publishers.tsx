import { createFileRoute } from "@tanstack/react-router";
import { SOURCES, POSITION_LABEL, type InstitutionalPosition } from "@/lib/sources";
import { PageHeader, SectionHeading } from "@/components/editorial";

const GROUP_ORDER: { title: string; positions: InstitutionalPosition[] }[] = [
  { title: "Government agencies", positions: ["government-agency"] },
  { title: "Government audits & oversight", positions: ["government-audit"] },
  { title: "University research", positions: ["university-research"] },
  { title: "Nonprofit policy", positions: ["nonprofit-policy"] },
  { title: "Business policy", positions: ["business-policy"] },
  { title: "Newsrooms", positions: ["newsroom"] },
  { title: "Advocacy", positions: ["advocacy"] },
  { title: "Court / legal primary", positions: ["court-legal"] },
];

export const Route = createFileRoute("/publishers")({
  head: () => ({
    meta: [
      { title: "Publishers — institutional directory · Bay Evidence" },
      {
        name: "description",
        content:
          "Directory of every publisher indexed by Bay Evidence, grouped by government, university research, nonprofit policy, business policy, newsroom, court/legal, broadcaster/documentary.",
      },
      { property: "og:title", content: "Publishers · Bay Evidence" },
      { property: "og:description", content: "Institutional and newsroom directory." },
    ],
  }),
  component: PublishersPage,
});

function PublishersPage() {
  const publisherMap = new Map<string, { position: InstitutionalPosition; count: number }>();
  for (const s of SOURCES) {
    const key = s.publisher;
    const cur = publisherMap.get(key);
    if (cur) cur.count += 1;
    else publisherMap.set(key, { position: s.position, count: 1 });
  }

  return (
    <>
      <PageHeader
        eyebrow="Publishers"
        title="Institutional & newsroom directory"
        lede={`${publisherMap.size} distinct publishers indexed. Grouped by institutional position.`}
      />
      <div className="mx-auto max-w-6xl px-6 py-10">
        {GROUP_ORDER.map(({ title, positions }) => {
          const rows = Array.from(publisherMap.entries())
            .filter(([, v]) => positions.includes(v.position))
            .sort((a, b) => a[0].localeCompare(b[0]));
          if (!rows.length) return null;
          return (
            <section key={title} className="mt-8">
              <SectionHeading eyebrow={POSITION_LABEL[positions[0]]} title={title} />
              <ul className="divide-y divide-border rule-top rule-bottom">
                {rows.map(([name, v]) => (
                  <li key={name} className="flex items-baseline justify-between py-2 text-sm">
                    <span className="font-serif text-foreground">{name}</span>
                    <span className="font-mono text-xs text-muted-foreground">{v.count} records</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
