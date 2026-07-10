import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";
import { CLAIMS, CLAIM_STANCE_LABEL, type ClaimStance } from "@/lib/data/claims";
import { RESEARCH_DOMAINS } from "@/lib/data/domains";

export const Route = createFileRoute("/claims-evidence")({
  head: () => ({
    meta: [
      { title: "Claims vs evidence — Bay Evidence" },
      { name: "description", content: "For each frequently repeated claim about Bay Area homelessness, we describe what evidence would establish it, what would undermine it, and what the peer-reviewed and government record currently shows." },
      { property: "og:title", content: "Claims vs evidence · Bay Evidence" },
      { property: "og:description", content: "What would establish the claim, what would undermine it, and what the current evidence shows." },
    ],
  }),
  component: ClaimsPage,
});

const STANCE_STYLE: Record<ClaimStance, string> = {
  supported: "border-emerald-700 text-emerald-800",
  undermined: "border-brick text-brick",
  mixed: "border-amber-700 text-amber-800",
  "insufficient-evidence": "border-border text-muted-foreground",
};

function ClaimsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Accountability"
        title="Claims vs evidence"
        lede="For each frequently repeated claim about Bay Area homelessness, we describe what evidence would establish it, what would undermine it, and what the peer-reviewed and government record currently shows. Bay Evidence does not adjudicate beyond the evidence."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="Editorial line">
          The point of this ledger is to make the evidence requirements
          explicit — not to referee the debate. Where the evidence is genuinely
          insufficient we say so and route to the Unknowns Registry.
        </MethodCallout>

        <SectionHeading title="Claims currently examined" />
        <ol className="space-y-6">
          {CLAIMS.map((c, i) => (
            <li key={c.slug} className="catalog-card">
              <div className="flex flex-wrap items-baseline gap-2 text-xs text-muted-foreground">
                <span aria-hidden="true" className="font-mono text-brick">{String(i + 1).padStart(2, "0")}</span>
                <span className={`rounded-sm border px-1.5 py-0.5 font-mono text-[10px] ${STANCE_STYLE[c.currentStance]}`}>
                  {CLAIM_STANCE_LABEL[c.currentStance]}
                </span>
                <span>·</span>
                <span>{c.whoSaysIt}</span>
              </div>
              <h2 className="mt-2 font-serif text-xl leading-snug text-foreground">"{c.claim}"</h2>

              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div>
                  <div className="eyebrow">What would establish it</div>
                  <p className="mt-1 text-sm text-foreground/85">{c.whatWouldEstablish}</p>
                </div>
                <div>
                  <div className="eyebrow">What would undermine it</div>
                  <p className="mt-1 text-sm text-foreground/85">{c.whatWouldUndermine}</p>
                </div>
                <div>
                  <div className="eyebrow">Current evidence</div>
                  <p className="mt-1 text-sm text-foreground/85">{c.currentEvidence}</p>
                </div>
              </div>

              {(c.relatedDomainSlugs?.length || c.relatedUnknownSlugs?.length) && (
                <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-3 text-xs">
                  {c.relatedDomainSlugs?.map((d) => {
                    const dom = RESEARCH_DOMAINS.find((x) => x.slug === d);
                    return dom ? (
                      <span key={d} className="rounded border border-border px-2 py-0.5 text-muted-foreground">
                        Domain: {dom.name}
                      </span>
                    ) : null;
                  })}
                  {c.relatedUnknownSlugs?.map((u) => (
                    <Link key={u} to="/unknowns" className="rounded border border-border px-2 py-0.5 text-brick hover:underline">
                      Related unknown →
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
