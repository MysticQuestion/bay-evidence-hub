import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { UNKNOWN_REGISTRY } from "@/lib/research-architecture";

export const Route = createFileRoute("/unknowns")({
  head: () => ({ meta: [{ title: "What We Still Don't Know · Bay Evidence" }] }),
  component: UnknownsPage,
});

function UnknownsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Unknowns Registry"
        title="What we still do not know"
        lede="An authoritative evidence institution should publish its unanswered questions. These gaps are a research agenda: what is unknown, why it matters, who may hold relevant records, what blocks an answer, and what would resolve the question."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="space-y-8">
          {UNKNOWN_REGISTRY.map((item, index) => (
            <article key={item.question} className="rule-bottom pb-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground">
                  UNK-{String(index + 1).padStart(2, "0")}
                </span>
                <span className="rounded-sm border border-border px-2 py-1 font-mono text-[10px] text-brick">
                  {item.priority}
                </span>
              </div>
              <h2 className="mt-3 max-w-4xl font-serif text-2xl leading-snug">{item.question}</h2>
              <dl className="mt-5 grid gap-5 md:grid-cols-2">
                <Field label="Why it matters" value={item.why} />
                <Field label="Likely record holders" value={item.likelyHolders.join(" · ")} />
                <Field label="Methodological obstacle" value={item.obstacle} />
                <Field label="What would resolve it" value={item.resolution} />
              </dl>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="small-caps text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm leading-relaxed text-foreground/85">{value}</dd>
    </div>
  );
}
