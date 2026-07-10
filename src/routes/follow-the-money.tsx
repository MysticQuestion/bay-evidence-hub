import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { FUNDING_FIELDS, MONEY_CHAIN } from "@/lib/accountability-architecture";

export const Route = createFileRoute("/follow-the-money")({
  head: () => ({ meta: [{ title: "Follow the Money · Bay Evidence" }] }),
  component: FollowMoneyPage,
});

function FollowMoneyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Fiscal accountability"
        title="Follow the money all the way to durable outcomes"
        lede="Raw spending totals are analytically weak. Bay Evidence is designed to connect appropriation, obligation, expenditure, contracts, capacity, utilization, housing outcomes, retention, returns, safety, and cost per durable result."
      />
      <main className="mx-auto max-w-6xl px-6 py-10 space-y-12">
        <section>
          <div className="small-caps text-xs text-brick">Accountability chain</div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {MONEY_CHAIN.map((step, index) => (
              <span key={step} className="contents">
                <span className="rounded-sm border border-border px-3 py-2 text-sm text-foreground/85">{step}</span>
                {index < MONEY_CHAIN.length - 1 && <span aria-hidden="true" className="text-muted-foreground">→</span>}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Funding-stream record schema</h2>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted-foreground">
            The schema is public even where regional integration is incomplete. Missing values should remain null or marked source-needed; Bay Evidence should never invent expenditure or outcome values to make a tracker appear complete.
          </p>
          <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {FUNDING_FIELDS.map((field) => <div key={field} className="bg-background p-4 font-mono text-xs text-foreground/80">{field}</div>)}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="border border-border p-6">
            <div className="small-caps text-xs text-brick">The wrong question</div>
            <p className="mt-3 font-serif text-2xl">“How much did government spend?”</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Appropriation does not establish obligation. Obligation does not establish expenditure. Expenditure does not establish utilization. Utilization does not establish durable outcome.</p>
          </div>
          <div className="border border-border p-6">
            <div className="small-caps text-xs text-brick">The stronger question</div>
            <p className="mt-3 font-serif text-2xl">“What did each dollar fund, who delivered it, and what durable result followed?”</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">The denominator, cohort, follow-up interval, and outcome definition must remain visible.</p>
          </div>
        </section>

        <section className="rule-top pt-6 text-sm">
          <Link to="/spending" className="font-semibold text-brick hover:underline">Open the existing spending evidence view →</Link>
          <span className="mx-3 text-muted-foreground">·</span>
          <Link to="/library" className="text-muted-foreground hover:text-brick">Search audits and fiscal records →</Link>
        </section>
      </main>
    </>
  );
}
