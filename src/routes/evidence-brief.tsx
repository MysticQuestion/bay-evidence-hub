import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/evidence-brief")({
  head: () => ({ meta: [{ title: "Evidence Brief · Bay Evidence" }] }),
  component: EvidenceBriefPage,
});

function EvidenceBriefPage() {
  const research = CORPUS_RECORDS.filter((record) => (record.tier === "B" || record.tier === "C") && record.year >= 2024).sort((a, b) => b.year - a.year || b.legacyId - a.legacyId);
  return (
    <>
      <PageHeader
        eyebrow="Editorial product"
        title="The Evidence Brief"
        lede="Short analytical interpretation of important new research: what was studied, what the method can support, what the findings mean, what they do not establish, and which Bay Area policy questions should follow."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="border-l-4 border-brick pl-5 mb-8">
          <div className="small-caps text-xs text-brick">Publishing standard</div>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">A brief should link to the original study, distinguish study design from interpretation, preserve limitations, identify institutional position and funding where known, compare relevant counterevidence, and state which claims the research cannot support.</p>
        </section>
        <div className="divide-y divide-border border-y border-border">
          {research.map((record) => (
            <article key={record.legacyId} className="grid gap-4 py-6 md:grid-cols-[7rem_1fr_16rem]">
              <div className="font-mono text-xs text-brick">{record.year}<br />Tier {record.tier}</div>
              <div>
                <a href={record.url} target="_blank" rel="noopener noreferrer" className="font-serif text-xl leading-snug hover:text-brick hover:underline">{record.title} ↗</a>
                <div className="mt-2 text-xs text-muted-foreground">{record.jurisdiction}</div>
              </div>
              <div className="text-sm text-muted-foreground">{record.publisher}<div className="mt-2 font-mono text-[10px]">Brief analysis not yet published</div></div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
