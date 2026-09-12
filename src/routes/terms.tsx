import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms · Bay Evidence" },
      {
        name: "description",
        content:
          "Publication terms for Bay Evidence research, public records, data, external links, corrections, emergency information, and reuse.",
      },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Publication policy"
        title="Terms"
        lede="The practical limits and responsibilities attached to using Bay Evidence research, data, records, and public-service information."
      />
      <main className="mx-auto max-w-4xl space-y-9 px-6 py-10 text-sm leading-relaxed text-foreground/85">
        <section>
          <h2 className="font-serif text-3xl text-foreground">
            Research publication, not professional representation
          </h2>
          <p className="mt-4">
            Bay Evidence publishes research, analysis, public records, datasets, explanatory
            material, and links for public-interest use. Nothing on the site creates an
            attorney-client, clinician-patient, fiduciary, case-management, emergency-service, or
            other professional relationship.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-foreground">Evidence changes</h2>
          <p className="mt-4">
            Public datasets, budgets, court records, program information, service availability, and
            agency statements change. Bay Evidence dates material where practical, publishes
            corrections, and distinguishes verified evidence from unresolved questions. Readers
            making consequential decisions should confirm the current primary source.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-foreground">External sources</h2>
          <p className="mt-4">
            Links to agencies, courts, researchers, news organizations, nonprofits, companies, and
            third-party research tools do not constitute endorsement of every statement, policy, or
            practice of those organizations. External sites control their own availability, privacy,
            accessibility, and terms.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-foreground">Get Help</h2>
          <p className="mt-4">
            The Get Help directory is a public-information resource, not an emergency dispatch or
            placement service. Capacity, eligibility, hours, phone numbers, and referral rules can
            change. In an immediate emergency, use the emergency resources displayed on that page
            and verify program availability before traveling.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-foreground">Reuse and citation</h2>
          <p className="mt-4">
            Readers may quote and cite Bay Evidence in accordance with applicable copyright law and
            any source-specific licensing attached to underlying material. Third-party photographs,
            documents, datasets, and publications retain their own rights. Do not remove source
            attribution or represent Bay Evidence analysis as an official government finding.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-foreground">Corrections and contact</h2>
          <p className="mt-4">
            Factual corrections, privacy concerns, and questions about these terms can be sent to
            <a
              className="ml-1 font-semibold text-brick hover:underline"
              href="mailto:editor@bayevidence.com"
            >
              editor@bayevidence.com
            </a>
            .
          </p>
        </section>
        <p className="border-t border-border pt-6 font-mono text-xs uppercase tracking-wide text-muted-foreground">
          Last reviewed August 18, 2026.
        </p>
      </main>
    </>
  );
}
