import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { EVIDENCE_TIERS, UNKNOWN_REGISTRY } from "@/lib/research-architecture";

export const Route = createFileRoute("/corpus")({
  head: () => ({ meta: [{ title: "Research Corpus · Bay Evidence" }] }),
  component: CorpusPage,
});

const CORE_LIBRARY = [
  "SPUR — Homelessness in the Bay Area (2017)",
  "Bay Area Council Economic Institute — Bay Area Homelessness (2019)",
  "Bay Area Council Economic Institute — Regional Update (2021)",
  "Terner Center — Addressing the Structural Foundations of Homelessness in the Bay Area (2021)",
  "Terner Center — On the Edge of Homelessness (2021)",
  "UCSF — California Statewide Study of People Experiencing Homelessness, CASPEH (2023)",
  "McKinsey — The Ongoing Crisis of Homelessness in the Bay Area (2023)",
  "San Francisco Controller — Homelessness Benchmarking (2023)",
  "California State Auditor — Homelessness Program Cost-Effectiveness Audit (2024)",
  "California State Auditor — San José and San Diego Homelessness Audit (2024)",
  "Terner Center — Bay Area Low-Income Housing and Public Funding (2024)",
  "All Home — Regional Action Plan (2024)",
  "Bay Area Equity Atlas — Experiencing Homelessness",
  "Oakland City Auditor — Performance Audit of Homelessness Services (2022) and 2024 follow-up",
  "San Francisco Controller — Assessment of the Shelter System (2025)",
  "Terner Center — Permanent Supportive Housing: Building on What Works (2025)",
  "Stanford SIEPR — Homelessness in California: Recent Challenges and New Horizons",
  "San Francisco Civil Grand Jury — At Scale, At Risk (2026)",
  "San Francisco HSH — Homelessness System Trends: 2024 vs. 2026",
  "Official HUD and nine-county PIT, HIC, HMIS, and methodology network",
] as const;

const SCHOLARLY_CLUSTERS = [
  {
    title: "Entry into homelessness and housing trajectories",
    text: "The HOPE HOME pathways research, CASPEH, family-stay research, and Terner prevention literature move the inquiry upstream. The central question is not only who is homeless today, but what housing, income, family, institutional, and administrative events preceded housing loss and which interventions could have interrupted the pathway.",
  },
  {
    title: "Health, aging, and disability",
    text: "Bay Area scholarship on symptom burden, falls, caregiving needs, disability, depression, loneliness, health-care access, and later-life housing loss reveals a service-system mismatch. A homelessness system increasingly serves older adults with mobility limitations, chronic disease, cognitive decline, medication needs, and assistance-of-daily-living requirements that ordinary shelter and outreach models were not designed to meet.",
  },
  {
    title: "Mortality and sudden death",
    text: "San Francisco mortality research and HOPE HOME cohort studies distinguish overdose, cardiovascular disease, sudden death, injury, and other pathways to premature mortality. Mortality analysis should continue after housing placement; a housing outcome does not answer questions about health, safety, isolation, overdose, access to care, or quality of life.",
  },
  {
    title: "Violence and mental health",
    text: "Victimization research corrects public discourse that treats people experiencing homelessness primarily as sources of danger. Longitudinal depression and loneliness research also demonstrates that social isolation, exposure, and continued homelessness are policy-relevant outcomes that cannot be reduced to shelter status alone.",
  },
  {
    title: "Behavioral health, substance use, and harm reduction",
    text: "The strongest literature does not declare behavioral health irrelevant, nor does it reduce regional homelessness prevalence to drugs or mental illness. Conditions may precede housing loss, be aggravated by homelessness, or develop during prolonged episodes. Cross-sectional duration bias must be considered because people with severe conditions can remain homeless longer and therefore appear more often in point-in-time samples.",
  },
  {
    title: "Geography and land-use politics",
    text: "Spatial analysis, NIMBY research, housing-production studies, suburban reporting, and regional count comparisons raise an unresolved political-geography problem: displacement can be regionally produced while visible homelessness, service infrastructure, enforcement, and fiscal responsibility remain unevenly distributed across municipalities.",
  },
] as const;

const CRITICAL_SECTIONS = [
  {
    title: "I. From visible disorder to housing-system analysis",
    body: "The 2016–2019 record is a period of problem definition. Journalism asked how many people were homeless, where they lived before losing housing, why spending rose without visible resolution, whether technology wealth caused the crisis, whether people moved for services, and why homelessness was more visible in some places than others. By 2021, stronger structural work increasingly connected severe housing scarcity, extreme rent burden, low incomes, and inadequate deeply affordable housing to the probability that individual and household crises become homelessness. The mature interpretation is a multilevel causal model: housing-market conditions shape exposure to displacement risk, while health, disability, violence, family conflict, substance use, institutional history, and administrative conditions influence entry, duration, severity, and exit.",
  },
  {
    title: "II. The structure-versus-pathology debate",
    body: "The evidence does not support either political reductionism. Behavioral-health conditions can precipitate housing loss; homelessness can initiate or worsen drug use and psychiatric distress; severe conditions can lengthen homelessness; and longer-duration homelessness makes those populations more visible in cross-sectional research and street observation. At the same time, regional housing conditions determine whether personal crisis becomes housing loss at population scale. CASPEH's representative cross-sectional design is consequential precisely because it combines empirical scale with a methodological warning: prevalence among people observed while homeless cannot be interpreted naively as the prevalence among everyone who experiences homelessness during a year.",
  },
  {
    title: "III. Aging changes the service problem",
    body: "The HOPE HOME literature may be the richest specialized Bay Area scholarly program in the corpus. It covers late-life pathways into homelessness, falls, disability, symptom burden, caregiving, depression, loneliness, mortality, exits, and returns. The institutional question is stark: at what point does a homelessness system become an informal and poorly designed long-term-care system? Program evaluation must distinguish whether a person needs housing search, addiction treatment, psychiatric care, mobility support, nursing, or assistance with daily living. 'Homeless services' is too broad a category for serious evaluation.",
  },
  {
    title: "IV. Homelessness as a public-health condition",
    body: "The medical literature demonstrates that homelessness reorganizes exposure to mortality, violence, injury, chronic disease, overdose, treatment interruption, and acute-care dependence. Repeated emergency department, ambulance, psychiatric crisis, sobering-center, jail, and outreach contact may look like abundant service utilization while actually indicating failure to produce durable stabilization. Utilization is not synonymous with effective treatment.",
  },
  {
    title: "V. The pandemic as a state-capacity stress test",
    body: "COVID altered the policy environment through non-congregate shelter, hotel programs, emergency procurement, eviction protections, Project Roomkey, federal funding, and changes in encampment policy. The period demonstrated that governments could rapidly lease or acquire hotels and expand systems previously treated as politically or administratively impossible. It also exposed the difference between emergency accommodation and durable resolution. The unfinished research question is which emergency practices produced durable benefit, which postponed displacement, and which should continue outside emergency declarations.",
  },
  {
    title: "VI. Encampments, sweeps, and changing law",
    body: "City of Grants Pass v. Johnson was decided June 28, 2024. The Court resolved a specific Eighth Amendment question concerning generally applicable public-camping laws. It did not make every encampment operation wise, effective, humane, medically sound, or lawful under every other doctrine. The empirical question must extend beyond whether a site was cleared: did residents enter permanent housing, temporary shelter, another encampment, a vehicle, another municipality, jail, or disappear from administrative observation? The absence of 30-, 90-, 180-, and 365-day person-level outcomes is a major evidence gap.",
  },
  {
    title: "VII. Stock, flow, visibility, and disappearance",
    body: "At least four quantities matter: point-in-time stock, annual service-system flow, inflow into homelessness, and durable exits. These answer different questions. A decrease in observed homelessness is not automatically evidence of an equivalent increase in permanent housing. A decrease in tents is not equivalent to a decrease in homelessness. An increase in shelter population can coexist with either falling or rising total homelessness. Methodology changes must be treated as potential breaks in trend, not as invisible technical details.",
  },
  {
    title: "VIII. From spending totals to program outcomes",
    body: "The 2020s accountability literature increasingly asks whether public systems can connect money to durable outcomes. State and local audits repeatedly identify incomplete cost tracking, weak performance measurement, inconsistent long-term follow-up, data-quality problems, and contract-monitoring deficiencies. Poor system oversight does not prove every intervention is ineffective; an effective program does not prove the overall system is effective. Evaluation must operate at program, contract, cohort, and outcome level.",
  },
  {
    title: "IX. The 2026 accountability frontier",
    body: "The newest literature turns toward nonprofit contracting, data governance, supportive-housing safety, performance measurement, and whether large systems track administrative activity more successfully than durable improvement. The useful accountability chain is appropriation → agency allocation → contract → subcontractor → contracted capacity → utilization → service intensity → exit destination → housing retention → return to homelessness → mortality and safety → cost per durable outcome.",
  },
  {
    title: "X. Race, inequality, and the limits of aggregate averages",
    body: "A rigorous racial analysis must examine historical housing exclusion, discriminatory lending, differential wealth accumulation, employment discrimination, criminal-legal exposure, foster-care history, eviction, family-network wealth, neighborhood displacement, and differential access to assistance. Equal formal access to a program does not guarantee equal outcomes when groups enter with materially different income histories, credit profiles, disability burdens, violence exposure, and experiences of discrimination.",
  },
  {
    title: "XI. The regional governance problem",
    body: "The Bay Area is a single housing and labor market governed through nine counties, more than one hundred municipalities, multiple Continuums of Care, housing authorities, police departments, shelter rules, and radically different fiscal and political capacities. The key mismatch is that housing displacement may be regionally produced while visible homelessness and service responsibility are municipally concentrated. A decisive regional dataset would follow last stable address → displacement location → first unsheltered location → service jurisdiction → shelter jurisdiction → housing placement jurisdiction.",
  },
  {
    title: "XII. Where the evidence broadly converges",
    body: "The strongest evidence supports several broad conclusions: housing scarcity and extreme rent burden are fundamental structural conditions; behavioral health is a major part of the crisis but a weak standalone explanation of regional prevalence; prevention is underdeveloped relative to crisis response; durable outcomes are insufficiently tracked; unsheltered homelessness produces distinctive exposure to violence, weather, disease, property loss, treatment interruption, and mortality; and 'the homeless' is not one policy population.",
  },
  {
    title: "XIII. Where genuine disagreement remains",
    body: "Important disputes concern priority, sequencing, values, and time horizon: housing stability versus treatment-centered intervention; permanent housing versus shelter expansion; enforcement versus accommodation; local autonomy versus regional responsibility; and speed versus public review, environmental safeguards, procurement controls, labor rules, fiscal oversight, and neighborhood participation. These are not superficial disagreements; they are the political economy of homelessness governance.",
  },
  {
    title: "XIV. The central synthesis",
    body: "The Bay Area does not have one homelessness crisis. It has an interacting system of extreme housing-market exclusion, poverty and income volatility, racialized inequality, aging and disability, behavioral-health treatment deficits, overdose mortality, institutional discharge failures, fragmented governance, insufficient shelter and deeply affordable housing, contract-management and data-accountability problems, and geographically uneven enforcement and service provision. The defensible thesis is neither that housing costs explain everything nor that drugs, mental illness, or individual irresponsibility explain everything. The more consequential research problem is how these systems interact, which variables are causal, which are consequences, and which political actors benefit when one explanation is used to suppress scrutiny of another.",
  },
] as const;

function CorpusPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research corpus · 2016–July 7, 2026"
        title="Homelessness in the San Francisco Bay Area: a critical literature review"
        lede="A research-grade working canon and interpretive synthesis spanning nine counties, official data, audits, peer-reviewed scholarship, university research, policy analysis, accountability journalism, documentary work, and first-person evidence."
      />
      <main className="mx-auto max-w-5xl px-6 py-10 space-y-16">
        <section className="rule-bottom pb-10">
          <p className="font-serif text-2xl leading-relaxed text-foreground">
            Bay Evidence treats the literature as source architecture for a research institute and investigative newsroom, not as a pile of interesting links. The corpus is broad but does not pretend literal exhaustiveness: paywalls, deleted pages, weak indexing, archival restrictions, document-retention practices, and unpublished administrative data make that claim impossible.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Geographic frame: Alameda, Contra Costa, Marin, Napa, San Francisco, San Mateo, Santa Clara, Solano, and Sonoma Counties.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link to="/library" className="font-semibold text-brick hover:underline">Open the 127-record evidence library →</Link>
            <Link to="/methodology" className="text-muted-foreground hover:text-brick">Read the methodology →</Link>
            <Link to="/corrections" className="text-muted-foreground hover:text-brick">Read the correction ledger →</Link>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl">The evidence hierarchy</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {EVIDENCE_TIERS.map((item) => (
              <div key={item.tier} className="grid gap-3 py-5 md:grid-cols-[7rem_16rem_1fr]">
                <div className="font-mono text-xs text-brick">TIER {item.tier}</div>
                <div className="font-serif text-lg">{item.name}</div>
                <div className="text-sm leading-relaxed text-foreground/80">{item.use}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-l-4 border-brick pl-6">
          <div className="small-caps text-xs text-brick">Primary methodological warning</div>
          <h2 className="mt-2 font-serif text-3xl">Never treat a PIT count as the number of people who experience homelessness during a year.</h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground/85">
            A Point-in-Time count is fundamentally a single-night estimate. Unsheltered estimates are sensitive to weather, volunteer capacity, geographic coverage, survey design, classification practices, enumeration timing, and local methodology. Annual HMIS or ONE System data measure a different universe: people interacting with participating services over a longer period. Stock, service flow, inflow, and durable exits must remain analytically distinct.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-3xl">The indispensable starting library</h2>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground">The twenty source groups to read before a major investigation, white paper, documentary treatment, grant proposal, or book chapter.</p>
          <ol className="mt-6 divide-y divide-border border-y border-border">
            {CORE_LIBRARY.map((item, index) => (
              <li key={item} className="grid gap-3 py-4 sm:grid-cols-[3rem_1fr]">
                <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                <span className="font-serif text-lg leading-snug">{item}</span>
              </li>
            ))}
          </ol>
          <Link to="/library" className="mt-5 inline-block text-sm font-semibold text-brick hover:underline">Resolve every item to its source record and direct URL →</Link>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Peer-reviewed and university research library</h2>
          <div className="mt-6 space-y-8">
            {SCHOLARLY_CLUSTERS.map((cluster) => (
              <article key={cluster.title} className="rule-bottom pb-7">
                <h3 className="font-serif text-2xl">{cluster.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85">{cluster.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="small-caps text-xs text-brick">Critical literature review</div>
          <h2 className="mt-2 font-serif text-4xl">What changed in the evidence, 2016–2026</h2>
          <div className="mt-8 space-y-10">
            {CRITICAL_SECTIONS.map((section) => (
              <article key={section.title} className="rule-bottom pb-8">
                <h3 className="font-serif text-2xl leading-snug">{section.title}</h3>
                <p className="mt-4 text-[15px] leading-7 text-foreground/85">{section.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="border border-border p-6">
            <div className="small-caps text-xs text-brick">Producing homelessness</div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">Housing affordability, income inadequacy, eviction, benefit interruption, institutional discharge, family-network exhaustion, violence, and other pathways that produce or precipitate housing loss.</p>
          </div>
          <div className="border border-border p-6">
            <div className="small-caps text-xs text-brick">Managing homelessness</div>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">Shelter, outreach, coordinated entry, encampment operations, policing, treatment, interim housing, permanent supportive housing, nonprofit contracting, and administrative performance after homelessness occurs.</p>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Four competing stories the evidence must hold together</h2>
          <ol className="mt-6 grid gap-px border border-border bg-border md:grid-cols-2">
            {[
              "A housing-affordability and displacement story",
              "A behavioral-health and addiction story",
              "A governmental-capacity and institutional-accountability story",
              "A regional political-geography story in which displacement, services, enforcement, and fiscal responsibility are unevenly distributed",
            ].map((item, index) => (
              <li key={item} className="bg-background p-6">
                <div className="font-mono text-xs text-muted-foreground">0{index + 1}</div>
                <div className="mt-2 font-serif text-xl leading-snug">{item}</div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="font-serif text-3xl">Major research gaps</h2>
          <p className="mt-3 text-sm text-muted-foreground">These questions are maintained as a public research agenda rather than buried in a concluding paragraph.</p>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {UNKNOWN_REGISTRY.map((item) => (
              <div key={item.question} className="py-5">
                <div className="font-serif text-lg leading-snug">{item.question}</div>
                <div className="mt-2 text-sm text-muted-foreground">{item.why}</div>
              </div>
            ))}
          </div>
          <Link to="/unknowns" className="mt-5 inline-block text-sm font-semibold text-brick hover:underline">Open the Unknowns Registry →</Link>
        </section>

        <section className="rule-top pt-8">
          <h2 className="font-serif text-3xl">Final assessment</h2>
          <p className="mt-4 font-serif text-2xl leading-relaxed text-foreground">
            The decade's literature leads to a more difficult conclusion than either major political camp usually permits: the Bay Area does not have one homelessness crisis.
          </p>
          <p className="mt-5 text-[15px] leading-7 text-foreground/85">
            The region has constructed a highly stratified housing market that continually exposes low-income people to severe housing instability, while an administratively fragmented homelessness system struggles to distinguish, treat, shelter, house, and support populations with very different needs. Once people become homeless, homelessness itself compounds illness, injury, isolation, victimization, substance use, and institutional dependency. Political systems frequently measure the visibility of the crisis more effectively than durable resolution. Bay Evidence exists to connect the evidence necessary to test those systems rather than reproduce their slogans.
          </p>
        </section>
      </main>
    </>
  );
}
