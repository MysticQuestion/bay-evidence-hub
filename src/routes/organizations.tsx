import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/organizations")({
  head: () => ({ meta: [{ title: "Organizations · Bay Evidence" }] }),
  component: OrganizationsPage,
});

function OrganizationsPage() {
  const organizations = [...new Set(CORPUS_RECORDS.map((record) => record.publisher))]
    .map((name) => {
      const records = CORPUS_RECORDS.filter((record) => record.publisher === name);
      return {
        name,
        recordCount: records.length,
        tiers: [...new Set(records.map((record) => record.tier))].sort(),
        jurisdictions: [...new Set(records.flatMap((record) => record.jurisdiction.split("; ")))],
        years: records.map((record) => record.year).sort((a, b) => a - b),
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <PageHeader eyebrow="Institutional evidence" title="Organizations" lede="Government bodies, research institutions, policy organizations, courts, newsrooms, broadcasters, and documentary publishers appearing in the audited evidence corpus." />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="border-l-4 border-brick pl-5 mb-8">
          <div className="small-caps text-xs text-brick">Coverage rule</div>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">Appearance in this directory means the organization published or authored a record in the historical corpus. It does not establish funding relationships, governance control, program performance, or institutional endorsement. Those relationships require separate documentation.</p>
        </section>
        <div className="divide-y divide-border border-y border-border">
          {organizations.map((org) => (
            <article key={org.name} className="grid gap-4 py-5 lg:grid-cols-[20rem_7rem_1fr_10rem]">
              <h2 className="font-serif text-xl leading-snug">{org.name}</h2>
              <div className="font-mono text-xs text-brick">{org.recordCount} records</div>
              <div className="text-sm leading-relaxed text-muted-foreground">{org.jurisdictions.join(" · ")}</div>
              <div className="font-mono text-[10px] text-muted-foreground">Tier {org.tiers.join(" · ")}<br />{org.years[0]}–{org.years[org.years.length - 1]}</div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
