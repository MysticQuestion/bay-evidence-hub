import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "@/components/editorial";

const EDITORIAL_EMAIL = "editor@bayevidence.com";

const PUBLICATION_DESKS = [
  ["Investigations", "/reports", "Long-form original work"],
  ["Evidence", "/library", "Research, audits, records, and literature"],
  ["Data", "/data", "Counts, comparisons, trends, and data quality"],
  ["Public systems", "/follow-the-money", "Funding, contracts, implementation, and outcomes"],
  ["Places", "/counties", "County and city reporting"],
  ["Help", "/get-help", "Practical resources and public-service information"],
] as const;

export const Route = createFileRoute("/about-contact")({
  head: () => ({
    meta: [
      { title: "About & Contact · Bay Evidence" },
      {
        name: "description",
        content:
          "About Bay Evidence, its editorial decision-making, initial three-county coverage, Citizens Transparency Institute, funding disclosures, corrections standards, and editorial contact.",
      },
    ],
  }),
  component: AboutContactPage,
});

function AboutContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the publication"
        title="About and Contact"
        lede="Bay Evidence is an independent research publication by Pure Street™, beginning with Alameda, San Francisco, and Contra Costa counties."
      />

      <main className="mx-auto max-w-5xl space-y-12 px-6 py-10">
        <section className="grid gap-8 md:grid-cols-[1fr_1fr]">
          <div>
            <div className="small-caps text-xs text-brick">Purpose</div>
            <h2 className="mt-3 font-serif text-3xl">Coverage</h2>
            <p className="mt-4 leading-relaxed text-foreground/85">
              Bay Evidence brings together research, public data, audits, official records,
              journalism, and original analysis concerning housing instability, homelessness,
              displacement, and the public systems that govern those issues. The initial reporting
              geography is Alameda County, San Francisco County, and Contra Costa County. Broader
              Bay Area coverage will expand only as source depth, data quality, and editorial
              capacity justify it.
            </p>
          </div>
          <div>
            <div className="small-caps text-xs text-brick">Project status</div>
            <h2 className="mt-3 font-serif text-3xl">Citizens Transparency Institute</h2>
            <p className="mt-4 leading-relaxed text-foreground/85">
              Citizens Transparency Institute is the working name of the civic-accountability
              project that houses Bay Evidence and related public-interest research. Its formal
              legal and governance structure is still being developed. CTI is not represented here
              as a government agency, nonprofit corporation, tax-exempt charity, or other legal
              entity it has not yet become.
            </p>
          </div>
        </section>

        <section className="border-y border-border py-8">
          <div className="small-caps text-xs text-brick">Publication desks</div>
          <h2 className="mt-3 font-serif text-3xl">Sections</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Bay Evidence separates investigations, source material, data, fiscal accountability,
            place-based research, and practical resources so readers can move from a claim to the
            evidence most appropriate to testing it.
          </p>
          <div className="mt-6 grid gap-px border border-border bg-border md:grid-cols-2">
            {PUBLICATION_DESKS.map(([name, to, note]) => (
              <Link key={name} to={to} className="bg-background p-5 hover:bg-muted/30">
                <span className="block text-xs text-muted-foreground">{note}</span>
                <strong className="mt-1 block font-serif text-xl">{name}</strong>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-y border-border py-8">
          <div className="small-caps text-xs text-brick">Masthead & publisher</div>
          <div className="mt-5 grid gap-7 md:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="font-serif text-3xl">Eric-Michael Wilson, II</h2>
              <p className="mt-2 font-mono text-xs uppercase tracking-wider text-brick">
                Founder & Editor-in-Chief
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                West Oakland, California · UC Berkeley graduate · Published by Pure Street™
              </p>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-foreground/85">
              <p>
                Based in West Oakland, California, and a graduate of the University of California,
                Berkeley, Eric-Michael Wilson, II founded Bay Evidence under Pure Street™ to build a
                primary-record, public-interest reporting and research archive on housing
                insecurity, homelessness, displacement, and public-system accountability across the
                San Francisco Bay Area.
              </p>
              <p>
                Editorial decisions—including source selection, verification thresholds,
                corrections, publication timing, framing, and whether sensitive material is
                necessary to a public-interest finding—rest with the Editor-in-Chief. Governance
                policies, budget planning, and grant-readiness materials are published openly on{" "}
                <Link to="/funding-readiness" className="font-semibold text-brick hover:underline">
                  Grant Readiness & Governance
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-border pb-8">
          <div className="small-caps text-xs text-brick">Funding and conflicts</div>
          <h2 className="mt-3 font-serif text-3xl">Funding and conflicts of interest</h2>
          <div className="mt-4 max-w-4xl space-y-3 text-sm leading-relaxed text-foreground/85">
            <p>
              Bay Evidence is currently independently supported. The project may pursue research
              grants, philanthropic support, sponsorship, or other external funding as it develops.
              Material external funding relationships and conflicts relevant to published work will
              be disclosed publicly.
            </p>
            <p>
              Contributions made through project support links are used to support research,
              reporting, data work, publishing infrastructure, and related operating costs. Bay
              Evidence does not represent those contributions as tax-deductible charitable
              donations.
            </p>
          </div>
        </section>

        <section className="border-b border-border pb-8">
          <div className="small-caps text-xs text-brick">Editorial standards</div>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            <article>
              <h2 className="font-serif text-2xl">Source verification</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Claims are linked to sources, evidence tiers, methodology notes, and unresolved
                questions.
              </p>
            </article>
            <article>
              <h2 className="font-serif text-2xl">Corrections policy</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Substantive corrections are logged rather than silently disappearing into revised
                copy.
              </p>
            </article>
            <article>
              <h2 className="font-serif text-2xl">Human review</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Community submissions and automated source intake never become verified evidence
                automatically.
              </p>
            </article>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="small-caps text-xs text-brick">Editorial contact</div>
            <h2 className="mt-3 font-serif text-3xl">Contact the editorial desk</h2>
            <p className="mt-4 leading-relaxed text-foreground/85">
              Journalists, records custodians, researchers, sources, readers seeking a correction,
              and people with publication or privacy questions can contact the editorial desk
              directly.
            </p>
            <a
              href={`mailto:${EDITORIAL_EMAIL}`}
              className="mt-5 inline-block border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {EDITORIAL_EMAIL}
            </a>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              The public contribution form remains available for source submissions, data gaps,
              local context, and material that belongs in the research intake workflow.
            </p>
            <Link
              to="/contribute"
              className="mt-3 inline-block font-semibold text-brick hover:underline"
            >
              Contribute information →
            </Link>
          </div>
          <div>
            <div className="small-caps text-xs text-brick">Methods and policies</div>
            <h2 className="mt-3 font-serif text-3xl">Publication policies</h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm">
              <Link to="/methodology" className="font-semibold text-brick hover:underline">
                Methodology →
              </Link>
              <Link to="/corrections" className="font-semibold text-brick hover:underline">
                Corrections →
              </Link>
              <Link to="/privacy" className="font-semibold text-brick hover:underline">
                Privacy →
              </Link>
              <Link to="/terms" className="font-semibold text-brick hover:underline">
                Terms →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
