import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/people")({
  head: () => ({ meta: [{ title: "Institutional Responsibility · Bay Evidence" }] }),
  component: PeoplePage,
});

const FIELDS = [
  "Name",
  "Public role",
  "Institution",
  "Jurisdiction",
  "Tenure start",
  "Tenure end",
  "Appointing or electing authority",
  "Formal decision-making power",
  "Committee memberships",
  "Relevant public votes",
  "Major policy initiatives",
  "Linked budgets and contracts",
  "Linked public documents",
  "Related events",
  "Verification date",
] as const;

function PeoplePage() {
  return (
    <>
      <PageHeader
        eyebrow="Institutional responsibility"
        title="Decision-makers, not personality profiles"
        lede="Bay Evidence should document who held formal authority, what decisions fell within that authority, which public records establish the relationship, and when responsibility changed."
      />
      <main className="mx-auto max-w-5xl px-6 py-10 space-y-12">
        <section className="border-l-4 border-brick pl-5">
          <div className="small-caps text-xs text-brick">Current coverage state</div>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">SCHEMA_READY · VERIFIED PERSON RECORDS DEVELOPING. Bay Evidence will not infer responsibility from media visibility or construct gossip-style dossiers. A person record should be tied to a documented public role, authority, tenure, decision, vote, appointment, committee, policy initiative, or official record.</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl">Public responsibility record fields</h2>
          <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {FIELDS.map((field) => <div key={field} className="bg-background p-4 font-mono text-xs text-foreground/80">{field}</div>)}
          </div>
        </section>
      </main>
    </>
  );
}
