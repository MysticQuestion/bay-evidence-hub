import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";
import { LAST_AUDIT_DATE, SOURCES, TIER_DESCRIPTION, POSITION_LABEL } from "@/lib/sources";

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: "Methodology · BAHEC" },
      { name: "description", content: "How BAHEC classifies sources, verifies links, tiers evidence, and distinguishes PIT, HIC, HMIS, and longitudinal data." },
    ],
  }),
  component: MethodologyPage,
});

function MethodologyPage() {
  const domains = new Set(SOURCES.map((s) => new URL(s.url).hostname.replace(/^www\./, "")));
  return (
    <>
      <PageHeader
        eyebrow="Methodology"
        title="How this library is built"
        lede="What sources are included, what verification means, and where the numbers do and do not come from."
      />
      <div className="mx-auto max-w-3xl px-6 py-10 space-y-10 text-foreground/90 leading-relaxed">
        <section>
          <h2 className="font-serif text-2xl mb-2">Evidence tiers</h2>
          <ul className="rule-top rule-bottom divide-y divide-border">
            {(["A", "B", "C", "D", "E"] as const).map((t) => (
              <li key={t} className="grid grid-cols-[3rem_1fr] gap-4 py-3">
                <div className="font-serif text-xl text-brick font-semibold">{t}</div>
                <div className="text-sm">{TIER_DESCRIPTION[t]}</div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-2">Institutional-position labels</h2>
          <p>Every source carries an explicit position label so readers can see who produced it:</p>
          <ul className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
            {Object.entries(POSITION_LABEL).map(([k, v]) => (
              <li key={k} className="rounded border border-border px-3 py-2">
                <span className="small-caps text-brick text-xs">{v}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-2">PIT vs HIC vs HMIS vs longitudinal</h2>
          <MethodCallout>
            <strong>PIT</strong> (Point-in-Time) counts are single-night unsheltered + sheltered
            estimates. They are federally required, methodologically limited, and
            <em> not</em> a total of people experiencing homelessness across a year.{" "}
            <strong>HIC</strong> (Housing Inventory Count) inventories beds and units.{" "}
            <strong>HMIS</strong> is administrative service data — a system-of-care view, not a
            population view. <strong>Longitudinal studies</strong> like CASPEH follow people over
            time and answer causal and pathway questions the annual counts cannot.
          </MethodCallout>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-2">Link verification</h2>
          <p>
            "Verified" means the publisher or institutional URL responded during the most recent
            audit pass. It does not mean BAHEC endorses every claim inside the linked document.
            Sources removed by the publisher are re-labeled as <em>archived</em> and, where
            possible, replaced with an Internet Archive snapshot.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-2">Inclusion criteria</h2>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Must concern homelessness in the nine-county Bay Area, California, or the U.S. as a comparison baseline.</li>
            <li>Must be from an identifiable publisher whose institutional position can be labeled.</li>
            <li>Peer-reviewed research, government audits, and Civil Grand Jury reports are indexed by default.</li>
            <li>Opinion, advocacy, or campaign materials are indexed only when labeled and useful for context.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-2">Update protocol</h2>
          <p>
            The full catalog is re-audited on a rolling basis. Broken links are re-verified within
            30 days. Last full audit: <strong>{LAST_AUDIT_DATE}</strong>.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-2">Citation ledger</h2>
          <dl className="grid grid-cols-[1fr_auto] gap-y-2 rule-top rule-bottom py-3 text-sm">
            <dt>Total records</dt><dd className="font-mono">{SOURCES.length}</dd>
            <dt>Domains represented</dt><dd className="font-mono">{domains.size}</dd>
            <dt>Tier A records</dt><dd className="font-mono">{SOURCES.filter((s) => s.tier === "A").length}</dd>
            <dt>Year range</dt><dd className="font-mono">{Math.min(...SOURCES.map((s) => s.year))}–{Math.max(...SOURCES.map((s) => s.year))}</dd>
            <dt>Last audit</dt><dd className="font-mono">{LAST_AUDIT_DATE}</dd>
          </dl>
        </section>
      </div>
    </>
  );
}
