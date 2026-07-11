import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/data/explorer")({
  head: () => ({ meta: [{ title: "Source Explorer · Bay Evidence" }] }),
  component: DataExplorerPage,
});

type GroupMode = "year" | "publisher" | "place" | "sourceType";

function DataExplorerPage() {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<GroupMode>("year");

  const rows = useMemo(() => {
    const filtered = PUBLIC_CORPUS_RECORDS.filter(
      (record) =>
        !q ||
        `${record.title} ${record.publisher} ${record.jurisdiction}`
          .toLowerCase()
          .includes(q.toLowerCase()),
    );

    const counts = new Map<string, number>();
    for (const record of filtered) {
      const key =
        group === "year"
          ? String(record.year)
          : group === "publisher"
            ? record.publisher
            : group === "place"
              ? record.jurisdiction
              : sourceTypeLabel(record.tier);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }

    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [q, group]);

  return (
    <>
      <PageHeader
        eyebrow="Explore the Sources"
        title="See how the evidence is distributed"
        lede="Search verified sources and compare the collection by year, publisher, geography, or broad source type."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="rule-bottom pb-6">
          <input
            type="search"
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Filter by title, publisher, or place"
            className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:border-brick focus:outline-none"
          />
          <div className="mt-4 flex flex-wrap gap-2">
            {(
              [
                ["year", "Year"],
                ["publisher", "Publisher"],
                ["place", "Place"],
                ["sourceType", "Source type"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                onClick={() => setGroup(value)}
                className={`border px-3 py-2 text-xs ${group === value ? "border-brick text-brick" : "border-border text-muted-foreground"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        <div className="divide-y divide-border border-y border-border">
          {rows.map(([name, count]) => (
            <div key={name} className="grid grid-cols-[1fr_7rem] py-4">
              <div className="text-sm text-foreground/85">{name}</div>
              <div className="text-right font-mono text-sm">{count}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          <Link to="/library" className="font-semibold text-brick hover:underline">
            Open the evidence library →
          </Link>
          <Link to="/data/downloads" className="text-muted-foreground hover:text-brick">
            Download source data →
          </Link>
        </div>
      </main>
    </>
  );
}

function sourceTypeLabel(tier: string) {
  if (tier === "A") return "Official records and audits";
  if (tier === "B") return "Peer-reviewed research";
  if (tier === "C") return "Institutional research";
  if (tier === "D") return "Journalism";
  return "Film, audio, and first-person accounts";
}
