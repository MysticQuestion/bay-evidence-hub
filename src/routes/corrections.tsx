import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/corrections")({
  head: () => ({ meta: [{ title: "Corrections · Bay Evidence" }] }),
  component: CorrectionsPage,
});

const CORRECTIONS = [
  {
    id: "COR-001",
    subject: "City of Grants Pass v. Johnson",
    correction: "The U.S. Supreme Court issued the decision on June 28, 2024.",
    caution: "The holding should be characterized narrowly: enforcement of generally applicable laws regulating camping on public property does not constitute cruel and unusual punishment under the Eighth Amendment. The decision did not establish that every encampment operation is lawful under every constitutional, statutory, disability, property, due-process, or state-law doctrine.",
  },
  {
    id: "COR-002",
    subject: "San Francisco Proposition C",
    correction: "Proposition C should not be characterized as a real-estate transfer tax.",
    caution: "The 2018 measure used tax mechanisms directed at large businesses to raise dedicated homelessness funding. Contemporaneous political reporting should be read alongside authoritative descriptions of the measure's actual tax structure.",
  },
  {
    id: "COR-003",
    subject: "CASPEH methodology",
    correction: "The California Statewide Study of People Experiencing Homelessness is representative cross-sectional research, not a longitudinal cohort study.",
    caution: "Interpretation of behavioral-health prevalence must retain the study's duration-bias warning: cross-sectional sampling is more likely to capture people whose homelessness episodes are long than people whose episodes are brief.",
  },
  {
    id: "COR-004",
    subject: "2024 and 2026 PIT cycles",
    correction: "Do not blend 2024 and 2026 point-in-time count figures without explicit year labels and methodology notes.",
    caution: "Methodological changes can compromise direct longitudinal comparability. A reported change should not be interpreted as a clean population change until counting conditions, definitions, timing, and coverage are examined.",
  },
  {
    id: "COR-005",
    subject: "Observed homelessness versus housing outcomes",
    correction: "A decrease in observed homelessness, tents, or a PIT estimate is not automatically equivalent to an increase in permanent housing placements.",
    caution: "People can enter shelter, move to another geography, shift into vehicles, become institutionalized, disengage from services, or otherwise disappear from a measurement system. Durable housing outcomes require direct placement and retention evidence.",
  },
  {
    id: "COR-006",
    subject: "Research Report No. 1 · Version 1.1 · August 10, 2026",
    correction: "The report was reissued to remove Appendix A, which publicly cataloged candidate bibliography entries that were excluded because they could not be verified as written. The authoritative bibliography now contains only sources retained for publication, the bibliographic-verification rule is stated as a standing methodology control, and Eric-Michael Wilson II is identified as the report author.",
    caution: "The removed appendix was an editorial audit trail rather than evidence supporting the report's findings. Candidate or rejected citations should be handled inside the editorial verification process and should not be presented as part of a finished literature review unless their publication status is itself substantively relevant to the report.",
  },
] as const;

function CorrectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Public correction ledger"
        title="Corrections, method cautions, and interpretation rules"
        lede="Bay Evidence treats correction as part of evidence governance. Errors are repaired publicly, and recurring interpretation risks are documented so they are not reproduced in later reporting."
      />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="divide-y divide-border border-y border-border">
          {CORRECTIONS.map((item) => (
            <article key={item.id} className="py-8">
              <div className="font-mono text-xs text-muted-foreground">{item.id}</div>
              <h2 className="mt-2 font-serif text-2xl text-foreground">{item.subject}</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div>
                  <div className="small-caps text-xs text-brick">Correction</div>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">{item.correction}</p>
                </div>
                <div>
                  <div className="small-caps text-xs text-muted-foreground">Interpretation caution</div>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">{item.caution}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
