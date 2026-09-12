import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

const EDITORIAL_EMAIL = "editor@bayevidence.com";

export const Route = createFileRoute("/tips")({
  head: () => ({
    meta: [
      { title: "Send a Tip · Bay Evidence" },
      {
        name: "description",
        content:
          "How to send information, records, corrections, and source material to Bay Evidence, including current confidentiality limits.",
      },
    ],
    links: [{ rel: "canonical", href: "/tips" }],
  }),
  component: TipsPage,
});

function TipsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Source intake"
        title="Send information to Bay Evidence"
        lede="Bay Evidence welcomes documents, data discrepancies, contract information, count-methodology concerns, service-system failures, and other material that can be tested against the public record."
      />
      <main className="mx-auto max-w-5xl space-y-12 px-6 py-10">
        <section className="border-l-4 border-brick bg-muted/30 p-6">
          <div className="small-caps text-xs text-brick">Security status</div>
          <h2 className="mt-3 font-serif text-3xl">Email is not a secure anonymous tip channel</h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-foreground/85">
            Bay Evidence has not yet published a dedicated encrypted or anonymous source channel. Do
            not send highly sensitive documents, protected client records, credentials, sealed
            material, or information that could expose you to retaliation through ordinary email or
            the public contribution form. A future secure channel will be listed here only after it
            is actually configured and tested.
          </p>
        </section>

        <section className="grid gap-8 md:grid-cols-3">
          <article>
            <div className="small-caps text-xs text-brick">General tip</div>
            <h2 className="mt-3 font-serif text-2xl">Editorial email</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Appropriate for ordinary leads, public records, published documents, corrections, and
              material you are comfortable sending through standard email.
            </p>
            <a
              href={`mailto:${EDITORIAL_EMAIL}?subject=Bay%20Evidence%20tip`}
              className="mt-4 inline-block font-semibold text-brick hover:underline"
            >
              {EDITORIAL_EMAIL} →
            </a>
          </article>
          <article>
            <div className="small-caps text-xs text-brick">Research intake</div>
            <h2 className="mt-3 font-serif text-2xl">Contribution form</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Best for source suggestions, data gaps, local context, and material intended for the
              structured evidence-review workflow. Submission does not make a claim verified.
            </p>
            <Link
              to="/contribute"
              className="mt-4 inline-block font-semibold text-brick hover:underline"
            >
              Open contribution form →
            </Link>
          </article>
          <article>
            <div className="small-caps text-xs text-brick">Correction</div>
            <h2 className="mt-3 font-serif text-2xl">Challenge a published claim</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Send the URL, exact statement at issue, the strongest supporting record, and what you
              believe should change. Material corrections are logged publicly.
            </p>
            <Link
              to="/corrections"
              className="mt-4 inline-block font-semibold text-brick hover:underline"
            >
              Review corrections policy →
            </Link>
          </article>
        </section>

        <section className="border-y border-border py-8">
          <div className="small-caps text-xs text-brick">What is useful</div>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="font-serif text-2xl">High-value material</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/80">
                <li>
                  Contracts, amendments, invoices, audits, procurement records, and budget
                  documents.
                </li>
                <li>
                  Count methodology, field instructions, definitions, data dictionaries, and
                  revision notices.
                </li>
                <li>
                  Evidence that a public claim conflicts with an underlying record or outcome
                  measure.
                </li>
                <li>
                  Program closure, access, capacity, eligibility, or service information that can be
                  independently verified.
                </li>
                <li>
                  Records showing how a policy or administrative process actually operates in
                  practice.
                </li>
              </ul>
            </div>
            <div>
              <h2 className="font-serif text-2xl">Do not send</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/80">
                <li>
                  Passwords, login credentials, access tokens, or instructions for unauthorized
                  access.
                </li>
                <li>
                  Unredacted medical, HMIS, benefits, or case-management records identifying clients
                  unless lawful publication and secure handling have been established.
                </li>
                <li>
                  Doxxing material, intimate imagery, or personal information unrelated to a
                  demonstrable public-interest finding.
                </li>
                <li>Material you obtained by committing or requesting a crime.</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <div className="small-caps text-xs text-brick">Source protection</div>
          <h2 className="mt-3 font-serif text-3xl">No promise should exceed the tools available</h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-foreground/85">
            Bay Evidence may agree to protect a source's identity when the public interest and
            reporting need justify it, but no source should assume anonymity merely by contacting
            the publication. Protection depends on the reporting arrangement, the technical channel
            used, the records involved, and legal obligations. If your employment, housing,
            immigration status, benefits, safety, or professional license could be affected by
            disclosure, avoid using an employer-controlled device or account and do not send
            sensitive material until a suitable channel is available.
          </p>
        </section>
      </main>
    </>
  );
}
