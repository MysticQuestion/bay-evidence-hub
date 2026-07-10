import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: "Methodology · Bay Evidence" },
      {
        name: "description",
        content:
          "Bay Evidence methodology: evidence hierarchy, PIT/HIC/HMIS distinctions, stock vs flow vs inflow vs durable exits, cross-sectional vs longitudinal design, count comparability, source hierarchy, and audit-status policy.",
      },
      { property: "og:title", content: "Methodology · Bay Evidence" },
      { property: "og:description", content: "How Bay Evidence decides what counts as evidence." },
    ],
  }),
  component: MethodologyPage,
});

function MethodologyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Methodology"
        title="How Bay Evidence decides what counts as evidence"
        lede="Read this once. Every claim on this site is filtered through the rules on this page."
      />
      <article className="mx-auto max-w-3xl px-6 py-10 text-[15.5px] leading-relaxed text-foreground">

        <SectionHeading eyebrow="Evidence hierarchy" title="Tier A – E" />
        <ul className="ml-4 list-disc space-y-2">
          <li><strong>Tier A.</strong> Primary government data, state audits, and peer-reviewed research.</li>
          <li><strong>Tier B.</strong> Institutional research from universities and established policy centers.</li>
          <li><strong>Tier C.</strong> Nonprofit or business-policy analysis with disclosed methodology.</li>
          <li><strong>Tier D.</strong> Accountability and explanatory reporting from established newsrooms.</li>
          <li><strong>Tier E.</strong> Advocacy, opinion, or documentary work; usable with disclosed framing.</li>
        </ul>

        <SectionHeading eyebrow="PIT / HIC / HMIS" title="What each dataset is (and is not)" />
        <ul className="ml-4 list-disc space-y-2">
          <li><strong>PIT (Point-in-Time count).</strong> A single-night estimate of people experiencing sheltered and unsheltered homelessness within a Continuum of Care. It is a stock measure, not a flow measure.</li>
          <li><strong>HIC (Housing Inventory Count).</strong> The bed and unit inventory across shelter, transitional housing, rapid re-housing, and permanent supportive housing on the same night as the PIT.</li>
          <li><strong>HMIS (Homeless Management Information System).</strong> Longitudinal, service-transaction data for HMIS-participating providers. In California, HDIS aggregates HMIS across counties. Coverage is HMIS-participating services only.</li>
        </ul>

        <MethodCallout title="Primary PIT warning">
          A PIT is a <strong>single-night estimate</strong>, not the annual number
          of people who experience homelessness in that CoC. Local methodologies
          differ. When making a cross-year or cross-county claim, always read
          the individual county's methodology note. Never blend 2024 and 2026
          PIT cycles without an explicit comparability note.
        </MethodCallout>

        <SectionHeading eyebrow="Stock / flow / inflow / durable exits" title="Four measures that answer different questions" />
        <ul className="ml-4 list-disc space-y-2">
          <li><strong>Stock.</strong> How many people are homeless on a given night (PIT).</li>
          <li><strong>Flow.</strong> How many people experience homelessness during a period (AHAR Part 2, HDIS annuals).</li>
          <li><strong>Inflow.</strong> How many people enter homelessness during a period (LSA, HMIS entry records).</li>
          <li><strong>Durable exits.</strong> How many people exit homelessness to permanent housing and do not return within 12/24 months.</li>
        </ul>

        <SectionHeading eyebrow="Design" title="Cross-sectional vs longitudinal" />
        <p>
          Cross-sectional studies sample people who are homeless at a moment
          in time. Because people with long-duration homelessness are over-
          represented in any snapshot, cross-sectional prevalence estimates
          for chronic conditions carry a <strong>duration bias</strong>.
          Longitudinal studies sample entering cohorts and follow them
          forward. CASPEH is representative cross-sectional research, not
          longitudinal. See{" "}
          <a href="/corrections" className="text-brick hover:underline">/corrections</a>{" "}
          for the correction on this point.
        </p>

        <SectionHeading eyebrow="Comparability" title="Cross-county and cross-year counts" />
        <p>
          Every county's PIT methodology (sampling frame, count day, sheltered
          vs unsheltered coverage, definition of encampment sites) shifts across
          years. Comparability is not automatic. Cross-year deltas are always
          reported alongside a link to each county's methodology note.
        </p>

        <SectionHeading eyebrow="Source hierarchy" title="Institutional class" />
        <p>
          Bay Evidence classifies every record by both <strong>evidence tier</strong>{" "}
          (what kind of knowledge it produces) and <strong>institutional class</strong>{" "}
          (who produced it). Government audits, university research, nonprofit
          policy, business policy, newsrooms, advocacy outlets, and court/legal
          primary sources are each subject to different reading rules. See the{" "}
          <a href="/publishers" className="text-brick hover:underline">Publishers</a> directory.
        </p>

        <SectionHeading eyebrow="Audit-status policy" title="live / platform-unverified / fetch-limited / moved-or-unconfirmed" />
        <ul className="ml-4 list-disc space-y-2">
          <li><strong>live.</strong> Destination has been retrieved and confirmed reachable.</li>
          <li><strong>platform-unverified.</strong> The platform blocks automated verification (paywall, robots, JS shell). The record is human-catalogued; automated retrieval failure does <em>not</em> prove the source is dead.</li>
          <li><strong>fetch-limited.</strong> Retrieval is intermittently rate-limited or geo-limited.</li>
          <li><strong>moved-or-unconfirmed.</strong> URL uncertain or moved. Record is retained pending human re-verification. Never dropped, never replaced with an invented link.</li>
        </ul>

        <SectionHeading eyebrow="Governance rollout" title="Cutover date" />
        <p>
          New evidence and freshness governance fields on the Source type are{" "}
          <strong>optional</strong> today. The validator emits per-record warnings
          and <strong>hard-fails CI after 2027-01-01</strong>. Records lacking
          governance metadata display a neutral <em>Pending review</em> /{" "}
          <em>Unknown cadence</em> pill — never a fabricated value.
        </p>

      </article>
    </>
  );
}
