import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import { CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/data/explorer")({
  head: () => ({ meta: [{ title: "Data Explorer · Bay Evidence" }] }),
  component: DataExplorerPage,
});

function DataExplorerPage() {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<"tier" | "year" | "publisher" | "status">("tier");
  const rows = useMemo(() => {
    const filtered = CORPUS_RECORDS.filter((record) => !q || `${record.title} ${record.publisher} ${record.jurisdiction}`.toLowerCase().includes(q.toLowerCase()));
    const counts = new Map<string, number>();
    for (const record of filtered) {
      const key = group === "tier" ? `Tier ${record.tier}` : group === "year" ? String(record.year) : group === "publisher" ? record.publisher : record.auditStatus;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [q, group]);

  return (
    <>
      <PageHeader eyebrow="Structured evidence explorer" title="Query the currently integrated corpus" lede="The first explorer operates over the audited historical source manifest. It does not pretend the full regional indicator universe has already been harmonized." />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="rule-bottom pb-6">
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter title, publisher, or jurisdiction" className="w-full rounded-sm border border-border bg-background px-3 py-2 text-sm focus:border-brick focus:outline-none" />
          <div className="mt-4 flex flex-wrap gap-2">
            {(["tier", "year", "publisher", "status"] as const).map((value) => <button key={value} onClick={() => setGroup(value)} className={`border px-3 py-2 font-mono text-xs ${group === value ? "border-brick text-brick" : "border-border text-muted-foreground"}`}>Group by {value}</button>)}
          </div>
        </section>
        <div className="divide-y divide-border border-y border-border">
          {rows.map(([name, count]) => <div key={name} className="grid grid-cols-[1fr_7rem] py-4"><div className="text-sm text-foreground/85">{name}</div><div className="text-right font-mono text-sm">{count}</div></div>)}
        </div>
        <div className="mt-6 flex gap-4 text-sm"><Link to="/library" className="font-semibold text-brick hover:underline">Open record-level library →</Link><Link to="/data/downloads" className="text-muted-foreground hover:text-brick">Download CSV/JSON →</Link></div>
      </main>
    </>
  );
}
