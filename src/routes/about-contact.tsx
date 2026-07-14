import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/about-contact")({
  component: AboutContactPage,
});

function AboutContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the publication"
        title="About and Contact"
        lede="Bay Evidence is an independent public-interest research publication of Citizens Transparency Institute."
      />

      <main className="mx-auto max-w-5xl space-y-12 px-6 py-10">
        <section className="grid gap-8 md:grid-cols-[1fr_1fr]">
          <div>
            <div className="small-caps text-xs text-brick">Purpose</div>
            <h2 className="mt-3 font-serif text-3xl">A regional evidence record</h2>
            <p className="mt-4 leading-relaxed text-foreground/85">
              Bay Evidence brings together research, public data, audits, official records,
              journalism, and original analysis concerning housing instability, homelessness,
              displacement, and public systems across the nine-county San Francisco Bay Area.
            </p>
          </div>
          <div>
            <div className="small-caps text-xs text-brick">Institutional home</div>
            <h2 className="mt-3 font-serif text-3xl">Citizens Transparency Institute</h2>
            <p className="mt-4 leading-relaxed text-foreground/85">
              Citizens Transparency Institute is the civic-accountability initiative responsible for
              Bay Evidence. The publication identifies uncertainty, preserves source provenance,
              separates official records from interpretation, and documents corrections rather than
              silently replacing the record.
            </p>
          </div>
        </section>

        <section className="border-y border-border py-8">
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
              <h2 className="font-serif text-2xl">Regional analysis</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Housing loss, visible homelessness, services, enforcement, and fiscal responsibility
                are examined across jurisdictional boundaries.
              </p>
            </article>
            <article>
              <h2 className="font-serif text-2xl">Human review</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Community submissions enter an editorial review process and never become verified
                evidence automatically.
              </p>
            </article>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="small-caps text-xs text-brick">Contact and submissions</div>
            <h2 className="mt-3 font-serif text-3xl">Use the public contribution channel</h2>
            <p className="mt-4 leading-relaxed text-foreground/85">
              Submit a source, correction, data gap, local context, lived-experience note, or
              privacy request through the contribution form. Sensitive personal information and
              precise locations of vulnerable people should not be submitted.
            </p>
            <Link
              to="/contribute"
              className="mt-5 inline-block border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Contribute information
            </Link>
          </div>
          <div>
            <div className="small-caps text-xs text-brick">Methods and corrections</div>
            <h2 className="mt-3 font-serif text-3xl">Review the public standards</h2>
            <div className="mt-5 flex flex-col items-start gap-3 text-sm">
              <Link
                to="/methodology"
                className="font-semibold text-brick hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
              >
                Methodology →
              </Link>
              <Link
                to="/corrections"
                className="font-semibold text-brick hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
              >
                Corrections →
              </Link>
              <Link
                to="/privacy"
                className="font-semibold text-brick hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
              >
                Privacy →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
