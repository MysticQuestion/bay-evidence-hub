import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Publication policy"
        title="Privacy"
        lede="How Bay Evidence handles visitor activity, community submissions, sensitive information, and third-party services."
      />

      <main className="mx-auto max-w-4xl space-y-10 px-6 py-10">
        <section className="space-y-4">
          <h2 className="font-serif text-3xl">Current visitor-data practices</h2>
          <p className="leading-relaxed text-foreground/85">
            Bay Evidence does not currently use advertising trackers, behavioral analytics, tracking
            cookies, or account registration. We do not sell visitor information. Hosting providers
            may retain ordinary request and security logs under their own operational policies.
          </p>
          <p className="leading-relaxed text-foreground/85">
            The site loads Google Fonts. A browser requesting those font files connects to Google
            infrastructure and may disclose standard network information such as an IP address and
            user agent. The site remains readable with system fonts when those requests are blocked.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-3xl">Community submissions</h2>
          <p className="leading-relaxed text-foreground/85">
            The Contribute form may collect a submission category, title, description, county,
            source URL, and an optional contact email. Contact information is used only for
            editorial follow-up and is not published. Submissions do not become verified evidence
            automatically; they enter a human review process.
          </p>
          <p className="leading-relaxed text-foreground/85">
            Do not submit Social Security numbers, payment-card information, passwords, medical
            records, private home addresses, or precise information that could locate a vulnerable
            person. Material suggesting doxxing, harassment, or immediate safety risk may be
            rejected or held from further processing.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-3xl">People represented in the evidence record</h2>
          <p className="leading-relaxed text-foreground/85">
            Bay Evidence generally publishes aggregate or anonymized population data, professional
            attribution for researchers and journalists, and information about public officials in
            their official capacities. We do not intentionally publish private addresses,
            confidential shelter locations, or identifying information that could expose a person
            experiencing homelessness to harm.
          </p>
        </section>

        <section className="space-y-4 border-t border-border pt-8">
          <h2 className="font-serif text-3xl">Requests and questions</h2>
          <p className="leading-relaxed text-foreground/85">
            Use the public contribution channel for a privacy request, correction, or request to
            remove optional contact information. Put “Privacy request” at the beginning of the
            submission title and avoid repeating the sensitive information in the description.
          </p>
          <Link
            to="/contribute"
            className="inline-block border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Open the contribution form
          </Link>
        </section>

        <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
          Public summary last reviewed July 2026. This page describes current practice and will be
          revised when collection or storage systems materially change.
        </p>
      </main>
    </>
  );
}
