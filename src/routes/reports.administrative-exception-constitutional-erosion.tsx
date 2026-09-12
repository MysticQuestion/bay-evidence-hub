import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/reports/administrative-exception-constitutional-erosion")({
  head: () => ({
    meta: [
      { title: "Administrative Exception and Constitutional Erosion · Bay Evidence" },
      {
        name: "description",
        content:
          "A Citizens Transparency Institute document under editorial review concerning immigration enforcement, civil liberties, and human rights in the United States, 2025–2026.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ReportPage,
});

const developments = [
  {
    title: "Taxpayer-data sharing",
    status: "Adjudicated statutory violation",
    text: "A federal appellate court upheld an injunction against an IRS policy that unlawfully disclosed protected taxpayer information to immigration authorities. The ruling is a major example of legal error scaling through interagency data systems.",
  },
  {
    title: "Minnesota political surveillance",
    status: "Documented through court records; legality contested",
    text: "Court records described a DHS surveillance operation that monitored progressive organizations, unions, and protest networks during immigration enforcement activity, raising First Amendment and privacy questions about investigative predicate, scope, and retention.",
  },
  {
    title: "Fort Bliss detention conditions",
    status: "Human-rights investigation and ongoing oversight",
    text: "Human Rights Watch and the ACLU documented allegations of beatings, dangerous medical neglect, barriers to counsel, coercive removals, and conditions that may implicate international prohibitions on cruel or degrading treatment.",
  },
  {
    title: "Houston and Maine fatal shootings",
    status: "Deaths documented; investigations and factual disputes remain",
    text: "Fatal ICE shootings in Houston and Biddeford generated conflicting accounts, state and federal investigations, and renewed scrutiny of body-camera policy, deadly-force review, and evidentiary transparency.",
  },
  {
    title: "Private detention oversight",
    status: "Contract and preemption dispute",
    text: "Draft ICE detention terms sought to limit application of stricter state and local rules at private facilities after litigation over health inspections, placing procurement policy at the center of detention accountability.",
  },
  {
    title: "Third-country removals",
    status: "Documented removals and litigation",
    text: "Litigation and human-rights reporting continued to test whether people receive a meaningful opportunity to contest removal to third countries where they may face torture, persecution, or onward transfer.",
  },
] as const;

const legal = [
  [
    "First Amendment",
    "Speech, press, association, peaceful protest, and government monitoring of protected political activity.",
  ],
  [
    "Fourth Amendment",
    "Home entry, stops, arrests, searches, data collection, and objective reasonableness of force.",
  ],
  [
    "Fifth Amendment",
    "Procedural fairness, civil-detention conditions, liberty, and federal equal-protection principles.",
  ],
  [
    "ICCPR",
    "Life, liberty, humane treatment, privacy, expression, assembly, and association under Articles 6, 7, 9, 10, 17, 19, 21, and 22.",
  ],
  [
    "Convention Against Torture",
    "Non-refoulement and protection against transfer where substantial grounds indicate a danger of torture.",
  ],
] as const;

const sources = [
  [
    "Reuters · Sept. 8, 2026",
    "IRS under Trump unlawfully shared taxpayer info with immigration authorities, court rules",
    "https://www.reuters.com/legal/government/irs-under-trump-unlawfully-shared-taxpayer-info-with-immigration-authorities-2026-09-08/",
  ],
  [
    "Associated Press · Sept. 4, 2026",
    "ICE whistleblower warned of 'unprecedented lowering of standards' during hiring spree",
    "https://apnews.com/article/e480c4cd35d603537b0274419ae47b55",
  ],
  [
    "Associated Press · Aug. 2026",
    "Documents show federal surveillance operation in Minnesota targeted progressive groups, unions",
    "https://apnews.com/article/5e6e554e79980553c3a02ca199593a7d",
  ],
  [
    "Human Rights Watch · Aug. 6, 2026",
    "Technology Expands ICE’s Capacity for Abuse",
    "https://www.hrw.org/news/2026/08/06/technology-expands-ices-capacity-for-abuse",
  ],
  [
    "Human Rights Watch · Aug. 18, 2026",
    "US ICE to Deploy Dangerous ‘Electric Shock Gloves’",
    "https://www.hrw.org/news/2026/08/18/us-ice-to-deploy-dangerous-electric-shock-gloves",
  ],
  [
    "Human Rights Watch · July 15, 2026",
    "US: Deaths, Neglect in Fort Bliss Immigration Detention",
    "https://www.hrw.org/news/2026/07/15/us-deaths-neglect-in-fort-bliss-immigration-detention",
  ],
  [
    "Reuters · July 7 and 10, 2026",
    "Houston ICE shooting and disputed witness accounts",
    "https://www.reuters.com/world/us/witnesses-fatal-houston-ice-shooting-challenge-agencys-account-lawyer-says-2026-07-10/",
  ],
  [
    "Maine Attorney General · Aug. 17, 2026",
    "Statement on the use of deadly force in the death of Johan Sebastián Durán Guerrero",
    "https://www1.maine.gov/ag/news-and-library/press-releases/statement-attorney-general-aaron-m-frey-prompted-shadow-hearing-use",
  ],
  [
    "Associated Press · Aug. 2026",
    "ICE says it expects to equip every field officer with body cameras by the end of August",
    "https://apnews.com/article/84a5b1eaa26a4d0e165f4a31a7ed9773",
  ],
  [
    "WIRED · July 29, 2026",
    "ICE’s New Detention Center Contracts Declare State Laws ‘Shall Not Apply’",
    "https://www.wired.com/story/ices-new-detention-contracts-declare-state-law-shall-not-apply/",
  ],
] as const;

function ReportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Citizens Transparency Institute · Saga Solutions Research"
        title="Administrative Exception and Constitutional Erosion"
        lede="Immigration Enforcement, Civil Liberties, and Human Rights in the United States, 2025–2026"
      />
      <main className="mx-auto max-w-5xl px-6 py-10 md:py-14">
        <section
          role="note"
          aria-label="Editorial status"
          className="mb-10 border-l-4 border-[var(--stone-brick)] bg-[var(--stone-paper-light)] p-6"
        >
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--stone-brick)]">
            Editorial hold · not an approved Bay Evidence report
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/85">
            This document remains accessible for review but is excluded from search indexing. Its
            consequential claims require a claim-level ledger and more controlling court, contract,
            and agency records; its direct Bay Area relevance also needs to be established before
            publication approval.
          </p>
        </section>
        <div className="grid gap-6 border-y-2 border-[var(--stone-ink)] py-6 md:grid-cols-4">
          <Meta label="Document class" value="Editorial review draft" />
          <Meta label="Edition" value="September 2026" />
          <Meta label="Version" value="1.0" />
          <Meta label="Author" value="Eric-Michael Wilson II" />
        </div>

        <section className="mt-12 max-w-3xl">
          <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Executive thesis</div>
          <p className="mt-3 font-serif text-2xl leading-relaxed">
            The central civil-liberties problem is cumulative: constitutional and statutory rights
            can remain formally recognized while losing practical force when review occurs only
            after detention, transfer, injury, surveillance, or removal.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="border-b-2 border-[var(--stone-ink)] pb-3 font-serif text-4xl">
            What changed in the September edition
          </h2>
          <div className="mt-6 divide-y divide-border">
            {developments.map((item) => (
              <article key={item.title} className="grid gap-3 py-6 md:grid-cols-[15rem_1fr]">
                <div>
                  <h3 className="font-serif text-xl">{item.title}</h3>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-wider text-[var(--stone-olive-dark)]">
                    {item.status}
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-foreground/80">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-8 md:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="small-caps text-xs text-[var(--stone-olive-dark)]">
              Analytical finding
            </div>
            <h2 className="mt-2 font-serif text-3xl">Constitutional latency</h2>
          </div>
          <div className="space-y-5 text-sm leading-relaxed text-foreground/80">
            <p>
              This report uses <strong>constitutional latency</strong> to describe the delay between
              the moment coercive state power acts and the moment an effective remedy becomes
              practically available. The concept is visible when a person is removed before review,
              a detainee receives intervention only after serious deterioration, unlawful data
              sharing is stopped only after thousands of disclosures, or deadly-force evidence is
              investigated only after death.
            </p>
            <p>
              The point is not that courts are irrelevant. It is that timing changes the real
              distribution of power. A right capable of vindication only after an irreversible
              injury is not equivalent, in practical terms, to a safeguard that operates before the
              injury occurs.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="border-b-2 border-[var(--stone-ink)] pb-3 font-serif text-4xl">
            Legal crosswalk
          </h2>
          <div className="mt-6 divide-y divide-border">
            {legal.map(([name, text]) => (
              <div key={name} className="grid gap-2 py-5 md:grid-cols-[12rem_1fr]">
                <div className="font-semibold">{name}</div>
                <div className="text-sm leading-relaxed text-foreground/80">{text}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="border-b-2 border-[var(--stone-ink)] pb-3 font-serif text-4xl">
            Method and evidentiary standard
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-foreground/80">
            <p>
              This report separates adjudicated violations from documented government conduct,
              credible allegations, agency positions, pending investigations, and prospective policy
              risks. A criminal charge is not treated as proof of guilt, and an advocacy or
              human-rights finding is not presented as a U.S. court judgment.
            </p>
            <p>
              Civil immigration detention is analyzed principally under the Fifth Amendment Due
              Process Clause. Eighth Amendment prison cases may provide comparison points, but
              immigration detention is civil rather than criminal punishment.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="border-b-2 border-[var(--stone-ink)] pb-3 font-serif text-4xl">
            Selected source register
          </h2>
          <div className="mt-6 divide-y divide-border">
            {sources.map(([label, title, url]) => (
              <article key={url} className="py-5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {label}
                </div>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block font-serif text-lg hover:text-[var(--stone-olive-dark)] hover:underline"
                >
                  {title}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 border-t-2 border-[var(--stone-ink)] pt-8">
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            This online edition is the currently available publication. Its source register
            distinguishes adjudicated findings, government records, institutional statements,
            reporting, and allegations; readers should follow the linked record for the status of
            each claim.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/reports"
              className="border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Back to Research Reports
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 text-sm font-semibold">{value}</div>
    </div>
  );
}
