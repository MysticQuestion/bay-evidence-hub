import { createFileRoute, Link } from "@tanstack/react-router";
import { SOURCES } from "@/lib/sources";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";

export const Route = createFileRoute("/corpus")({
  head: () => ({
    meta: [
      { title: "Bay Area Homelessness Research Corpus, 2016–July 7 2026 · Bay Evidence" },
      {
        name: "description",
        content:
          "Long-form Bay Area Homelessness Research Corpus, 2016–July 2026. Evidence hierarchy, canonical library, chronological journalism, twelve specialized collections, and a synthesis of the literature.",
      },
      { property: "og:title", content: "Research Corpus · Bay Evidence" },
      {
        property: "og:description",
        content:
          "Canonical long-form corpus for Bay Area homelessness research, 2016–2026.",
      },
    ],
  }),
  component: CorpusPage,
});

function coreLibrary() {
  // The mandate's 20-entry starting library. Filter to core institutional records.
  const ids = [
    "hud-ahar-2024",
    "hud-ahar-part2",
    "ucsf-caspeh",
    "ucsf-caspeh-methods",
    "csa-2023-102-1",
    "csa-2023-102-2",
    "spur-2017",
    "bacei-2019",
    "bacei-2021",
    "terner-foundations",
    "terner-edge",
    "terner-public-funding",
    "terner-psh",
    "mckinsey-bayarea",
    "allhome-rap-2024",
    "bayarea-equity-atlas",
    "oak-audit-2022",
    "sf-controller-shelter-2024",
    "sf-cgj-2026",
    "sf-hsh-trends-2026",
  ];
  return ids
    .map((id) => SOURCES.find((s) => s.id === id))
    .filter((s): s is (typeof SOURCES)[number] => Boolean(s));
}

function CorpusPage() {
  const core = coreLibrary();

  return (
    <>
      <PageHeader
        eyebrow="Research corpus"
        title="Bay Area Homelessness Research Corpus, 2016 – July 7, 2026"
        lede="A canonical, long-form reading of the audited literature on housing, displacement, and public systems across the nine Bay Area counties. Every claim links into the Library."
      />

      <article className="mx-auto max-w-3xl px-6 py-10 text-[15.5px] leading-relaxed text-foreground">
        <p className="text-lg leading-relaxed text-muted-foreground">
          This corpus reads the audited evidence together — 127 records across a
          decade, from federal AHAR series and the California State Auditor
          through UCSF's CASPEH, Terner and SIEPR research, San Francisco Civil
          Grand Jury oversight, county PIT and HMIS-derived data, twelve
          specialized research collections, and the local newsroom canon.
        </p>

        <SectionHeading eyebrow="A. Scope" title="Nine counties, ten years" />
        <p>
          The corpus covers the nine Bay Area counties — Alameda, Contra Costa,
          Marin, Napa, San Francisco, San Mateo, Santa Clara, Solano, and
          Sonoma — from 2016 through July 7, 2026. It preserves the analytical
          distinction between <strong>producing homelessness</strong> (housing
          affordability, displacement, wage stagnation, regional political
          geography) and <strong>managing homelessness</strong> (shelters,
          encampment enforcement, permanent supportive housing, behavioral
          health services, contracts, and outcomes accountability).
        </p>

        <SectionHeading eyebrow="B. Evidence hierarchy" title="Tier A – E" />
        <ul className="ml-4 list-disc space-y-2">
          <li><strong>Tier A.</strong> Primary government data, state audits, and peer-reviewed research. Grounds prevalence, cost, and outcome claims.</li>
          <li><strong>Tier B.</strong> Institutional research from universities and established policy centers (Terner, SIEPR, PPIC, UCSF BHHI). Grounds structural interpretation.</li>
          <li><strong>Tier C.</strong> Nonprofit or business-policy analysis with disclosed methodology (SPUR, McKinsey, Bay Area Council Economic Institute).</li>
          <li><strong>Tier D.</strong> Accountability and explanatory reporting from established newsrooms.</li>
          <li><strong>Tier E.</strong> Advocacy, opinion, and documentary work; usable with disclosed framing.</li>
        </ul>

        <MethodCallout title="C. The primary PIT warning">
          The federal Point-in-Time count is a <strong>single-night estimate</strong>
          of people experiencing sheltered and unsheltered homelessness in a
          Continuum of Care. It is not the annual number of people who experience
          homelessness in that CoC. Annual-flow estimates come from AHAR Part 2
          and, in California, from the Homeless Data Integration System (HDIS)
          drawing on HMIS. Local PIT methodologies vary — sampling frames, count
          days, and unsheltered coverage differ across counties and years —
          so cross-county and cross-year comparisons require reading each
          county's methodology note. Never blend 2024 and 2026 PIT cycles
          without an explicit comparability note.
        </MethodCallout>

        <SectionHeading eyebrow="D. Starting library" title="The 20 indispensable entries" />
        <p>Read these first. Every one links to its record in the Library and to its publisher.</p>
        <ol className="mt-4 space-y-3">
          {core.map((s, i) => (
            <li key={s.id} className="rule-top pt-3">
              <div className="flex items-baseline gap-3">
                <span aria-hidden className="font-mono text-xs text-brick">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <div className="font-serif text-base leading-snug text-foreground">{s.title}</div>
                  <div className="text-xs text-muted-foreground">{s.publisher} · {s.year}</div>
                  <div className="mt-1 text-sm text-foreground/85">{s.annotation}</div>
                  <div className="mt-1 flex gap-3 text-xs">
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-brick hover:underline">
                      Open source ↗
                    </a>
                    <Link
                      to="/library"
                      search={{ q: s.title, county: "", topic: "", publisher: "", year: "", tier: "", cls: "", audit: "", sort: "newest" }}
                      className="text-muted-foreground hover:text-brick"
                    >
                      Library record →
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <SectionHeading eyebrow="E. Peer-reviewed clusters" title="What the university evidence shows" />
        <ul className="ml-4 list-disc space-y-2">
          <li><strong>Entry pathways and housing trajectories.</strong> CASPEH and prior UCSF work locate the dominant late-life pathway to homelessness as loss of income and housing, not chronic pathology.</li>
          <li><strong>Health, aging, and disability.</strong> Rapidly aging unhoused population; symptom burden and unmet caregiving needs among older adults.</li>
          <li><strong>Mortality and sudden death.</strong> Excess mortality, sudden death incidence, and post-release mortality among people with homelessness histories.</li>
          <li><strong>Violence and mental health.</strong> Violent victimization exposure and continued homelessness's association with depression.</li>
          <li><strong>Substance use, behavioral health, and harm reduction.</strong> Prevalence and treatment-access gaps; harm-reduction PSH evaluations.</li>
          <li><strong>Geography and land-use politics.</strong> NIMBY resistance and its effect on supportive-housing siting; geospatial analyses of encampment patterns.</li>
        </ul>

        <SectionHeading eyebrow="F. Journalism canon" title="2016 – 2026 chronology" />
        <p>
          The <Link to="/journalism" className="text-brick hover:underline">journalism page</Link> holds
          the full chronology, grouped by year and linked to source records. It
          spans regional explainers (KQED), spatial and structural investigations
          (SF Public Press, SFC), narrative reporting (San José Spotlight, The
          Oaklandside, Berkeleyside), and doctrinal coverage post-Grants Pass.
        </p>

        <SectionHeading eyebrow="G. Watch / listen" title="Documentary, video, audio, radio" />
        <p>
          Long-form video, documentary, and radio canon lives on the{" "}
          <Link to="/watch-listen" className="text-brick hover:underline">Watch & Listen</Link>{" "}
          page. First-person videographic reporting is retained even when the
          hosting platform blocks automated verification — records are catalogued
          with an explicit <span className="font-mono">platform-unverified</span>{" "}
          audit status rather than being dropped.
        </p>

        <SectionHeading eyebrow="H. Collections" title="Twelve specialized research collections" />
        <p>
          The <Link to="/collections" className="text-brick hover:underline">Collections index</Link>{" "}
          organizes the corpus by substantive question: causes and pathways;
          regional burden shifting; encampments and sweeps; money, contracts,
          and accountability; permanent supportive housing; aging; youth,
          family, gender, and LGBTQ; health and mortality; behavioral health
          and substance use; race and equity; vehicle homelessness; prevention
          and inflow.
        </p>

        <SectionHeading eyebrow="I. Blind spots" title="What this literature does not answer well" />
        <ul className="ml-4 list-disc space-y-2">
          <li><strong>Suburban causation vs urban visibility.</strong> Most media coverage tracks urban encampments; most inflow evidence points upstream to suburban housing markets.</li>
          <li><strong>Annual flow vs single-night population.</strong> The gap between AHAR Part 2 / HDIS flows and PIT stock is systematically under-communicated.</li>
          <li><strong>Contract-level outcomes.</strong> California audits repeatedly find that outcome tracking at the contract level is missing or inconsistent.</li>
          <li><strong>Hidden homelessness.</strong> Doubled-up households, vehicle-only populations, and short-cycle displacement are under-counted by design.</li>
          <li><strong>Mortality after placement.</strong> Post-placement mortality is inconsistently reported across supportive-housing operators.</li>
        </ul>

        <SectionHeading eyebrow="J. Architecture" title="Database and evidence-matrix design" />
        <p>
          Every record carries: an evidence tier (A – E), a governance-level
          audit status (live / platform-unverified / fetch-limited /
          moved-or-unconfirmed), freshness state, quality state, jurisdiction,
          topics, medium, source class, and provenance metadata (retrieval
          date, expected cadence, methodology notes, limitations). Controlled
          tags drive the Library filters and the Collections joins.
        </p>

        <SectionHeading eyebrow="K. Literature review" title="Where the field has moved, 2016 – 2026" />
        <ul className="ml-4 list-disc space-y-2">
          <li><strong>From visible disorder to housing-system analysis.</strong> The 2016 – 2019 discourse framed homelessness as visible disorder; the 2020 – 2026 evidence base foregrounds housing systems and cost burden.</li>
          <li><strong>Structure vs pathology.</strong> Cross-sectional prevalence of behavioral-health conditions is real, but CASPEH's causal ordering places housing loss upstream. The corpus preserves both readings.</li>
          <li><strong>Aging.</strong> The unhoused population is aging rapidly; symptom burden and mortality risk rise accordingly.</li>
          <li><strong>Public health.</strong> Homelessness is durably a public-health condition, not a housing-only condition.</li>
          <li><strong>Pandemic as natural experiment.</strong> Emergency shelter and rehousing during 2020 – 2022 both prevented worse outcomes and exposed how much depends on eviction moratoria and cash transfers.</li>
          <li><strong>Encampments, sweeps, and law.</strong> The <em>Grants Pass</em> holding is narrow; state and municipal law, ADA, and due-process claims still constrain enforcement.</li>
          <li><strong>Stock / flow / visibility / disappearance.</strong> Declines in observed tent counts are not equivalent to permanent-housing gains (see /corrections).</li>
          <li><strong>Spending-to-outcomes accountability.</strong> California State Auditor findings are foundational.</li>
          <li><strong>Regional governance and burden shifting.</strong> Nine-county coordination remains weak; enforcement in one jurisdiction displaces into another.</li>
          <li><strong>Race and equity.</strong> Persistent Black over-representation in unhoused populations across Bay Area CoCs.</li>
        </ul>

        <SectionHeading eyebrow="L. Four explanatory stories" title="Which literature is which" />
        <ul className="ml-4 list-disc space-y-2">
          <li><strong>Housing affordability and displacement.</strong> Terner, SIEPR, HCD APR data.</li>
          <li><strong>Behavioral health and addiction.</strong> UCSF BHHI, JAMA cluster, harm-reduction literature.</li>
          <li><strong>Governmental capacity and accountability.</strong> California State Auditor, SF Civil Grand Jury, Oakland Auditor, SF Controller.</li>
          <li><strong>Regional political geography.</strong> SPUR, Bay Area Council Economic Institute, All Home Regional Action Plan.</li>
        </ul>

        <SectionHeading eyebrow="M. Producing vs managing" title="The analytical distinction" />
        <p>
          The corpus is organized around two questions that the public
          conversation frequently collapses. <strong>Producing homelessness</strong>{" "}
          asks what upstream conditions cause people to lose stable housing:
          rents, wages, evictions, health shocks, exit from institutions,
          childhood housing history, and regional housing supply. <strong>
          Managing homelessness</strong> asks what public and nonprofit
          systems do once people have lost stable housing: shelter, outreach,
          encampment response, PSH placement, service coordination, and
          contract oversight. Both questions matter; conflating them produces
          bad policy.
        </p>

        <div className="rule-top mt-10 pt-6 text-xs text-muted-foreground">
          Updated July 7, 2026. Bay Evidence is a program of the Citizens
          Transparency Institute.
        </div>
      </article>
    </>
  );
}
