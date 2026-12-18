import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";
import { PUBLIC_FLYERS_AND_GUIDES } from "@/lib/publications-hub";

export const Route = createFileRoute("/flyers")({
  head: () => ({
    meta: [
      { title: "Public-Service Flyers & Field Guides · Bay Evidence" },
      {
        name: "description",
        content:
          "Print-ready Bay Evidence shelter flyers, stampable three-county emergency route cards, and the 76-page Bay Area Homelessness & Shelter Survival Guide.",
      },
    ],
  }),
  component: FlyersPage,
});

function FlyersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Public resource library · Print & field distribution"
        title="Flyers & Field Guides"
        lede="Print-ready public-service flyers, outreach triage cards, and county-organized survival manuals for Alameda, Contra Costa, and San Francisco counties—free to download and reproduce with no login or tracking."
      />

      <div className="mx-auto max-w-6xl space-y-12 px-6 py-10 md:py-14">
        <MethodCallout title="Safety & verification notice before printing or traveling">
          <strong>Immediate medical danger: call 911.</strong> For suicide or emotional crisis: call
          or text <strong>988</strong>. Directory and flyer entries reflect official government and
          provider publications as of their stated edition date; they do not claim live bed
          availability or guaranteed walk-in admission. Always call <strong>2-1-1</strong> (Alameda
          / Contra Costa) or <strong>3-1-1</strong> (San Francisco) to confirm current hours and
          referral rules before using scarce transit fare.
        </MethodCallout>

        <section aria-labelledby="flyer-catalog-heading" className="space-y-8">
          <div className="border-b-2 border-[var(--stone-ink)] pb-3">
            <div className="small-caps text-xs text-brick">Current verified print editions</div>
            <h2 id="flyer-catalog-heading" className="mt-2 font-serif text-3xl md:text-4xl">
              Downloadable flyers and manuals
            </h2>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {PUBLIC_FLYERS_AND_GUIDES.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className="grid gap-8 py-8 md:grid-cols-[1fr_15rem] md:items-start"
              >
                <div className="grid gap-6 sm:grid-cols-[auto_1fr]">
                  {item.previewImage ? (
                    <a
                      href={item.downloadUrl}
                      download={item.downloadFilename}
                      className="block w-40 shrink-0 border border-border bg-muted/20 p-1.5"
                    >
                      <img
                        src={item.previewImage}
                        alt={item.previewAlt ?? item.title}
                        width={1188}
                        height={1536}
                        loading="lazy"
                        className="h-auto w-full object-cover"
                      />
                    </a>
                  ) : null}
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[.14em] text-brick">
                      {item.category} · {item.geography}
                    </div>
                    <h3 className="mt-2 font-serif text-3xl leading-tight">{item.title}</h3>
                    <p className="mt-1 font-serif text-lg italic text-muted-foreground">
                      {item.subtitle}
                    </p>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">
                      {item.edition} · {item.formatNote}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                      {item.summary}
                    </p>
                    <p className="mt-3 border-l-2 border-brick pl-3 text-xs leading-relaxed text-muted-foreground">
                      {item.caution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href={item.downloadUrl}
                    download={item.downloadFilename}
                    type="application/pdf"
                    className="border border-primary bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground hover:opacity-90"
                  >
                    Download PDF
                  </a>
                  <a
                    href={item.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-border px-4 py-2.5 text-center text-xs font-semibold hover:border-primary"
                  >
                    Open in browser ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 border-t border-border pt-8 md:grid-cols-2">
          <div>
            <div className="small-caps text-xs text-brick">Distribution terms</div>
            <h2 className="mt-3 font-serif text-2xl">For libraries, clinics, and outreach teams</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Public agencies, libraries, clinics, shelters, legal-aid desks, and community groups
              may print and distribute these PDFs freely in unaltered form. The One-Page Emergency
              Shelter Route Card and Field Appendix H of the Survival Guide include dedicated stamp
              blocks for local outreach contact information.
            </p>
          </div>
          <div>
            <div className="small-caps text-xs text-brick">Report an outdated number</div>
            <h2 className="mt-3 font-serif text-2xl">Keep the street directory accurate</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              If a provider number is disconnected, an intake address changes, or an entry requires
              a referral pathway not listed here, send the provider name, date observed, and source
              to{" "}
              <a href="mailto:editor@bayevidence.com" className="font-semibold text-brick underline">
                editor@bayevidence.com
              </a>{" "}
              without disclosing anyone’s personal health or confidential shelter details.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
              <Link to="/get-help" className="text-brick hover:underline">
                Interactive Get Help directory →
              </Link>
              <Link to="/kits" className="text-brick hover:underline">
                Outreach & civic kits →
              </Link>
              <Link to="/corrections" className="text-brick hover:underline">
                Public corrections log →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
