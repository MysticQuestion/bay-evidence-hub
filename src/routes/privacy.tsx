import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/editorial";

const EDITORIAL_EMAIL = "editor@bayevidence.com";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy · Bay Evidence" },
      {
        name: "description",
        content:
          "Bay Evidence privacy practices for site visitors, operational analytics, hosting and security logs, fonts, community submissions, and sensitive information.",
      },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Publication policy"
        title="Privacy"
        lede="What Bay Evidence collects, what its infrastructure may process, and how sensitive submissions are handled."
      />

      <main className="mx-auto max-w-4xl space-y-10 px-6 py-10">
        <section className="space-y-4">
          <h2 className="font-serif text-3xl">Visitor and infrastructure data</h2>
          <p className="leading-relaxed text-foreground/85">
            Bay Evidence does not sell visitor information and does not use advertising pixels to
            build advertising profiles. The site does, however, rely on hosting, content-delivery,
            security, and deployment infrastructure that can process ordinary technical data such as
            IP address, user agent, requested URL, timestamps, referrer information, performance
            measurements, and security events.
          </p>
          <p className="leading-relaxed text-foreground/85">
            Depending on the active deployment layer, first-party operational analytics may measure
            page delivery, errors, and Web Vitals. Cloudflare or another infrastructure provider may
            also set short-lived security or bot-management cookies such as <code>__cf_bm</code>.
            These functions are used for site operation, performance, abuse prevention, and security;
            they are not described here as anonymous merely because Bay Evidence does not receive a
            visitor's name.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-3xl">Fonts and external requests</h2>
          <p className="leading-relaxed text-foreground/85">
            Some deployments load web fonts from Google Fonts. A browser requesting those files
            connects to Google infrastructure and may disclose standard network information such as
            an IP address and user agent. Bay Evidence is reducing unnecessary third-party requests as
            the publishing stack matures. The site remains usable when external font requests are
            unavailable or blocked.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-3xl">Community submissions</h2>
          <p className="leading-relaxed text-foreground/85">
            The Contribute form may collect a submission category, title, description, county,
            source URL, and an optional contact email. Contact information is used for editorial
            follow-up and is not published as part of the evidence record unless the submitter
            separately authorizes publication. Submissions do not become verified evidence
            automatically; they enter a human editorial review process.
          </p>
          <p className="leading-relaxed text-foreground/85">
            Do not submit Social Security numbers, payment-card information, passwords, medical
            records, private home addresses, confidential shelter locations, or precise information
            that could locate a vulnerable person. Material suggesting doxxing, harassment, or an
            immediate safety risk may be rejected, minimized, or withheld from publication.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-3xl">People represented in the evidence record</h2>
          <p className="leading-relaxed text-foreground/85">
            Bay Evidence generally publishes aggregate or anonymized population data, professional
            attribution for researchers and journalists, and information about public officials in
            their official capacities. The publication does not intentionally publish private
            residential addresses, confidential shelter locations, or identifying information whose
            disclosure would create a disproportionate risk of harm without a compelling public-interest
            justification.
          </p>
        </section>

        <section className="space-y-4 border-t border-border pt-8">
          <h2 className="font-serif text-3xl">Privacy requests and questions</h2>
          <p className="leading-relaxed text-foreground/85">
            Privacy, correction, data-retention, and removal questions do not have to be submitted
            through a public contribution form. Contact the editorial desk directly and include only
            the minimum sensitive information necessary to identify the issue.
          </p>
          <a
            href={`mailto:${EDITORIAL_EMAIL}?subject=Privacy%20request`}
            className="inline-block border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {EDITORIAL_EMAIL}
          </a>
        </section>

        <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
          Public summary last reviewed August 18, 2026. This page describes current practice and will
          be revised when collection, hosting, analytics, or storage systems materially change.
        </p>
      </main>
    </>
  );
}
