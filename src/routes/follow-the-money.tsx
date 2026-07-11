import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { EditorialImage } from "@/components/editorial-image";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { MONEY_CHAIN } from "@/lib/accountability-architecture";

export const Route = createFileRoute("/follow-the-money")({
  head: () => ({ meta: [{ title: "Follow the Money · Bay Evidence" }] }),
  component: FollowMoneyPage,
});

const QUESTIONS = [
  "How much money was appropriated?",
  "How much was actually obligated and spent?",
  "Which agency, contractor, or provider controlled the funds?",
  "What capacity was purchased or created?",
  "How many people actually received the service?",
  "What housing, health, safety, or retention result followed?",
  "How long did the result last, and what was the cost per durable outcome?",
] as const;

function FollowMoneyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Fiscal Accountability"
        title="Follow the money all the way to durable outcomes"
        lede="A spending total does not show what was delivered or whether conditions improved. Public accountability requires connecting money to contracts, capacity, people served, housing outcomes, safety, retention, and returns to homelessness."
      />
      <main className="mx-auto max-w-6xl space-y-12 px-6 py-10">
        <EditorialImage image={EDITORIAL_IMAGES.civic} ratio="wide" />

        <section>
          <div className="small-caps text-xs text-brick">The accountability chain</div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {MONEY_CHAIN.map((step, index) => (
              <span key={step} className="contents">
                <span className="rounded-sm border border-border px-3 py-2 text-sm text-foreground/85">
                  {step}
                </span>
                {index < MONEY_CHAIN.length - 1 && (
                  <span aria-hidden="true" className="text-muted-foreground">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="border border-border p-6">
            <div className="small-caps text-xs text-brick">The weak question</div>
            <p className="mt-3 font-serif text-2xl">“How much did government spend?”</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Appropriation does not establish expenditure. Expenditure does not establish access.
              Access does not establish a durable result.
            </p>
          </div>
          <div className="border border-border p-6">
            <div className="small-caps text-xs text-brick">The stronger question</div>
            <p className="mt-3 font-serif text-2xl">
              “What did the money buy, who delivered it, who received it, and what happened next?”
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The answer should identify the population served, the time period, the outcome
              measured, and whether the result lasted.
            </p>
          </div>
        </section>

        <section>
          <div className="small-caps text-xs text-brick">
            Seven questions for every funding claim
          </div>
          <ol className="mt-5 divide-y divide-border border-y border-border">
            {QUESTIONS.map((question, index) => (
              <li key={question} className="grid grid-cols-[3rem_1fr] gap-4 py-4">
                <span className="font-mono text-xs text-brick">0{index + 1}</span>
                <span className="font-serif text-lg leading-snug">{question}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="rule-top pt-6 text-sm">
          <Link to="/spending" className="font-semibold text-brick hover:underline">
            Open the spending evidence view →
          </Link>
          <span className="mx-3 text-muted-foreground">·</span>
          <Link to="/library" className="text-muted-foreground hover:text-brick">
            Search audits and fiscal records →
          </Link>
        </section>
      </main>
    </>
  );
}
