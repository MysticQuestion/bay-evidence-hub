import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { PROPERTY_FIELDS } from "@/lib/accountability-architecture";

export const Route = createFileRoute("/properties")({
  head: () => ({ meta: [{ title: "Property and Facility Atlas · Bay Evidence" }] }),
  component: PropertiesPage,
});

function PropertiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Property and facility atlas"
        title="Buildings are public-system evidence objects"
        lede="Shelters, interim sites, supportive housing, motel conversions, safe-parking locations, and acquired properties should be traceable across ownership, acquisition, financing, development, operations, capacity, conditions, subsidies, contracts, and outcomes."
      />
      <main className="mx-auto max-w-6xl px-6 py-10 space-y-12">
        <section className="border-l-4 border-brick pl-5">
          <div className="small-caps text-xs text-brick">Current coverage state</div>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-foreground/85">
            SCHEMA_READY · PROPERTY DATA INTEGRATION DEVELOPING. Bay Evidence will not populate acquisition costs, ownership, incident counts, or capacity values without documentary sourcing. The dossier architecture is public now so missing records and future data integrations are explicit.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Property dossier fields</h2>
          <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {PROPERTY_FIELDS.map((field) => <div key={field} className="bg-background p-4 font-mono text-xs text-foreground/80">{field}</div>)}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="font-serif text-2xl">Capital question</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">What did acquisition, construction, and rehabilitation cost per planned and delivered unit?</p>
          </div>
          <div>
            <h2 className="font-serif text-2xl">Operating question</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">Who owns, operates, services, and subsidizes the property, and what contract obligations govern performance?</p>
          </div>
          <div>
            <h2 className="font-serif text-2xl">Outcome question</h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">What are occupancy, referral delay, turnover, housing retention, safety, maintenance, resident experience, and disposition risk?</p>
          </div>
        </section>
      </main>
    </>
  );
}
