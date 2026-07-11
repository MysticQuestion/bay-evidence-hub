import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/systems-review")({
  head: () => ({ meta: [{ title: "Systems Review · Bay Evidence" }] }),
  component: SystemsReviewPage,
});

function SystemsReviewPage() {
  const oversight = PUBLIC_CORPUS_RECORDS.filter(
    (record) =>
      record.tier === "A" &&
      /audit|oversight|assessment|system trends|at scale/i.test(record.title),
  ).sort((a, b) => b.year - a.year || b.legacyId - a.legacyId);

  return (
    <>
      <PageHeader
        eyebrow="Public Systems"
        title="Systems Review"
        lede="Audits and oversight on agencies, programs, spending, contracts, facilities, implementation, performance measurement, and durable outcomes."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="mb-8 border-l-4 border-brick pl-5">
          <div className="small-caps text-xs text-brick">Following public money and outcomes</div>
          <p className="mt-2 font-serif text-2xl leading-relaxed">
            Appropriation → agency allocation → contract → service capacity → utilization → exit
            destination → housing retention → return to homelessness → mortality and safety → cost
            per durable outcome.
          </p>
        </section>

        <h2 className="font-serif text-3xl">Audits and oversight</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {oversight.map((record) => (
            <article
              key={record.legacyId}
              className="grid gap-4 py-6 md:grid-cols-[7rem_1fr_16rem]"
            >
              <div className="font-mono text-xs text-brick">{record.year}</div>
              <div>
                <a
                  href={record.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-xl leading-snug hover:text-brick hover:underline"
                >
                  {record.title} ↗
                </a>
                <div className="mt-2 text-xs text-muted-foreground">{record.jurisdiction}</div>
              </div>
              <div className="text-sm text-muted-foreground">{record.publisher}</div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
