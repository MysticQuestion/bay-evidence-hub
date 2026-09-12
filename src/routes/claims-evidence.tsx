import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { CLAIMS_EVIDENCE } from "@/lib/research-architecture";

export const Route = createFileRoute("/claims-evidence")({
  head: () => ({ meta: [{ title: "Claims vs Evidence · Bay Evidence" }] }),
  component: ClaimsEvidencePage,
});

function ClaimsEvidencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Claims versus evidence"
        title="What would it take to prove the claim?"
        lede="Public debate often jumps from a slogan to a conclusion. This ledger does not substitute one slogan for another; it identifies the evidence needed to establish, qualify, or undermine common claims."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="rule-bottom text-xs text-muted-foreground">
                <th className="w-12 py-3 pr-5 font-mono font-normal">ID</th>
                <th className="w-2/5 py-3 pr-8 font-normal">Public claim</th>
                <th className="py-3 font-normal">Evidence required</th>
              </tr>
            </thead>
            <tbody>
              {CLAIMS_EVIDENCE.map((item, index) => (
                <tr key={item.claim} className="border-b border-border align-top">
                  <td className="py-5 pr-5 font-mono text-xs text-muted-foreground">
                    C{index + 1}
                  </td>
                  <td className="py-5 pr-8 font-serif text-xl leading-snug text-foreground">
                    “{item.claim}”
                  </td>
                  <td className="py-5 text-sm leading-relaxed text-foreground/85">
                    {item.evidenceNeeded}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-sm text-muted-foreground">
          A claim may be politically popular, emotionally compelling, or partly true and still
          require narrower definitions, a valid comparison group, consistent denominators,
          longitudinal follow-up, and source provenance before it can support a defensible
          conclusion.
        </p>
      </main>
    </>
  );
}
