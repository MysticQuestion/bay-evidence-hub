import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, SectionHeading, MethodCallout } from "@/components/editorial";

export const Route = createFileRoute("/corrections")({
  head: () => ({
    meta: [
      { title: "Corrections & methodological cautions · Bay Evidence" },
      {
        name: "description",
        content:
          "Bay Evidence correction ledger. Grants Pass v. Johnson narrow holding, SF Prop C mechanism, CASPEH duration bias, PIT cycle comparability, and the tent-count vs permanent-housing fallacy.",
      },
      { property: "og:title", content: "Corrections · Bay Evidence" },
      { property: "og:description", content: "Correction ledger and standing methodological cautions." },
    ],
  }),
  component: CorrectionsPage,
});

function CorrectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Corrections"
        title="Correction ledger and standing cautions"
        lede="Standing corrections that constrain every claim on this site. Read once; apply always."
      />
      <article className="mx-auto max-w-3xl px-6 py-10 text-[15.5px] leading-relaxed text-foreground">

        <SectionHeading eyebrow="Correction 01" title="City of Grants Pass v. Johnson (2024) — narrow holding" />
        <p>
          <em>City of Grants Pass v. Johnson</em>, 603 U.S. ___, was decided
          <strong> June 28, 2024</strong>. The holding is narrow:
        </p>
        <MethodCallout title="Holding">
          Enforcement of generally applicable public-camping laws does not, on
          its face, constitute cruel and unusual punishment under the Eighth
          Amendment.
        </MethodCallout>
        <p>
          The opinion does <strong>not</strong> authorize every sweep under
          every doctrine. State law, the Americans with Disabilities Act,
          procedural due process, Fourth Amendment property-destruction claims,
          and municipal-code procedural constraints all remain live. Do not
          use <em>Grants Pass</em> as shorthand for a blanket legalization of
          enforcement.
        </p>

        <SectionHeading eyebrow="Correction 02" title="San Francisco Proposition C (2018) — mechanism" />
        <p>
          SF Prop C (Our City, Our Home) is a <strong>large-business gross-receipts
          tax</strong> whose revenue is dedicated to homelessness services. It is
          <strong> not</strong> a real-estate transfer tax. Do not describe Prop C
          as a transfer tax. The 2018 measure taxes a subset of large businesses
          on gross receipts above a threshold; a separate SF transfer-tax measure
          (Prop I, 2020) is a different instrument.
        </p>

        <SectionHeading eyebrow="Correction 03" title="CASPEH is cross-sectional, not longitudinal" />
        <p>
          The California Statewide Study of People Experiencing Homelessness
          (CASPEH, UCSF BHHI) is representative <strong>cross-sectional</strong>{" "}
          research. Because people with long-duration homelessness are
          over-represented in any snapshot, CASPEH's behavioral-health,
          substance-use, and disability prevalence estimates carry a
          <strong> duration bias</strong>. Reporting these estimates without
          the duration-bias caveat overstates the prevalence among people who
          enter homelessness.
        </p>

        <SectionHeading eyebrow="Correction 04" title="Never blend 2024 and 2026 PIT cycles" />
        <p>
          The 2024 and 2026 PIT cycles were conducted under different local
          methodologies (in some counties: different sampling frames,
          different definitions of unsheltered coverage, and different count
          days). Cross-cycle deltas cannot be reported as clean trends without
          the receiving county's methodology and comparability notes.
        </p>

        <SectionHeading eyebrow="Correction 05" title="Fewer tents ≠ more permanent housing" />
        <p>
          A decrease in observed homelessness or tent counts is <strong>not</strong>
          equivalent to a permanent-housing gain. Observed decreases can reflect
          enforcement displacement to another jurisdiction, shelter-warehousing,
          hidden homelessness, mortality, or reduced counting effort. Any story
          that reports a tent-count decline must separately report placements
          into durable housing and returns-to-homelessness rates.
        </p>

        <SectionHeading eyebrow="Standing caution" title="Data-integrity failures do not become numeric fixes" />
        <p>
          Bay Evidence does not fabricate or silently correct numeric claims.
          When PIT arithmetic, source freshness, or schema validation fails,
          the failure is surfaced with a warning badge — never replaced with a
          plausible number. When a destination URL is uncertain, the record is
          retained with{" "}
          <span className="font-mono">moved-or-unconfirmed</span> audit status,
          not deleted or re-pointed to an invented link.
        </p>

      </article>
    </>
  );
}
