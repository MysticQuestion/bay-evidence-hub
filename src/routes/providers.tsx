import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { PROVIDER_FIELDS } from "@/lib/accountability-architecture";

export const Route = createFileRoute("/providers")({
  head: () => ({ meta: [{ title: "Provider Performance Registry · Bay Evidence" }] }),
  component: ProvidersPage,
});

function ProvidersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Accountability registry"
        title="Provider performance"
        lede="A documented comparative record of public funding, contracts, facilities, program operations, and outcomes. This is not a blacklist, and Bay Evidence will not assign scores without transparent methodology and adequate comparable data."
      />
      <main className="mx-auto max-w-6xl px-6 py-10 space-y-12">
        <section className="border-l-4 border-brick pl-5">
          <div className="small-caps text-xs text-brick">Current coverage state</div>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-foreground/85">
            SCHEMA_READY · PROVIDER DATA INTEGRATION DEVELOPING. The project already contains audits, program records, journalism, and fiscal evidence that can support provider dossiers, but comparable contract-level performance denominators are not yet complete enough for a ranked public scorecard.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Comparative record fields</h2>
          <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {PROVIDER_FIELDS.map((field) => <div key={field} className="bg-background p-4 font-mono text-xs text-foreground/80">{field}</div>)}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl">Comparability rule</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">Providers should not be compared across unlike populations and intervention models without adjustment. Emergency shelter, prevention, rapid rehousing, PSH, outreach, and behavioral-health housing operate with different denominators, risk profiles, time horizons, and outcome definitions.</p>
          </div>
          <div>
            <h2 className="font-serif text-2xl">Accountability rule</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">No provider should be judged from one scandal story or one self-reported metric. A dossier should connect contracts, amendments, promised capacity, actual utilization, staffing, complaints, audits, corrective actions, exits, retention, returns, and safety outcomes.</p>
          </div>
        </section>
      </main>
    </>
  );
}
