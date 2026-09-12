import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "@/components/editorial";

const EDITORIAL_EMAIL = "editor@bayevidence.com";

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
    links: [{ rel: "canonical", href: "/about-contact" }],
  }),
  component: AboutContactPage,
});

function AboutContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the publication"
        title="About and Contact"
        lede="Bay Evidence is an independent research publication by Eric-Michael Wilson II, beginning with Alameda, San Francisco, and Contra Costa counties."
      />

      <main className="mx-auto max-w-5xl space-y-12 px-6 py-10">
        <section className="grid gap-8 md:grid-cols-[1fr_1fr]">
          <div>
            <div className="small-caps text-xs text-brick">Purpose</div>
            <h2 className="mt-3 font-serif text-3xl">A focused regional evidence record</h2>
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
          <div className="small-caps text-xs text-brick">
            Researcher and editorial decision-maker
          </div>
          <div className="mt-5 grid gap-7 md:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="font-serif text-3xl">Eric-Michael Wilson II</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Founder, researcher, editor, and current final editorial decision-maker for Bay
                Evidence.
              </p>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-foreground/85">
              <p>
                Wilson is a UC Berkeley graduate in sociology and media whose work focuses on civic
                accountability, housing instability, homelessness, displacement, public records, and
                the gap between institutional claims and durable outcomes.
              </p>
              <p>
                The publication also draws on lived experience of housing instability in Oakland.
                Lived experience is treated as a source of process knowledge and research questions,
                not as a substitute for documentary or empirical verification.
              </p>
              <p>
                Editorial decisions currently include source selection, verification thresholds,
                corrections, publication timing, framing, and whether sensitive material is
                necessary to a public-interest finding. As the project develops, governance and
                editorial roles will be disclosed here rather than implied.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-border pb-8">
          <div className="small-caps text-xs text-brick">Funding and conflicts</div>
          <h2 className="mt-3 font-serif text-3xl">Independence should be inspectable</h2>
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
              <h2 className="font-serif text-2xl">Evidence before certainty</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Claims are linked to sources, evidence tiers, methodology notes, and unresolved
                questions.
              </p>
            </article>
            <article>
              <h2 className="font-serif text-2xl">Corrections are public</h2>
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
            <h2 className="mt-3 font-serif text-3xl">There is a direct desk address</h2>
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
            <h2 className="mt-3 font-serif text-3xl">Review the public standards</h2>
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
