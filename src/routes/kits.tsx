import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { INSTITUTIONAL_KITS } from "@/lib/publications-hub";

export const Route = createFileRoute("/kits")({
  head: () => ({
    meta: [
      { title: "Outreach, Civic & Funder Kits · Bay Evidence" },
      {
        name: "description",
        content:
          "Ready-to-use Bay Evidence resource bundles: Community Shelter & Outreach Distribution Kit, Civic Public-Records & Verification Kit, and Grantmaker & Press Kit.",
      },
    ],
  }),
  component: KitsPage,
});

function KitsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Structured resource packets"
        title="Public, Civic & Funder Kits"
        lede="Curated packets combining Bay Evidence printable flyers, survival manuals, statutory public-records tools, machine-readable ledgers, and institutional grant-readiness documentation."
      />

      <div className="mx-auto max-w-6xl space-y-12 px-6 py-10 md:py-14">
        {INSTITUTIONAL_KITS.map((kit) => (
          <section
            key={kit.id}
            id={kit.id}
            className="border border-border bg-card p-6 md:p-8"
          >
            <div className="border-b border-border pb-5">
              <div className="small-caps text-xs text-brick">{kit.eyebrow}</div>
              <h2 className="mt-2 font-serif text-3xl md:text-4xl">{kit.title}</h2>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{kit.audience}</p>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/85">
                {kit.summary}
              </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {kit.items.map((item) =>
                item.isDownload ? (
                  <a
                    key={item.label}
                    href={item.href}
                    download
                    className="flex flex-col justify-between border border-border bg-background p-5 transition hover:border-primary"
                  >
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-brick">
                        Downloadable PDF
                      </div>
                      <h3 className="mt-1 font-serif text-xl leading-snug">{item.label}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                    <span className="mt-4 text-xs font-semibold text-brick">Download file ↓</span>
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="flex flex-col justify-between border border-border bg-background p-5 transition hover:border-primary"
                  >
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Interactive desk
                      </div>
                      <h3 className="mt-1 font-serif text-xl leading-snug">{item.label}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                    <span className="mt-4 text-xs font-semibold text-brick">Open desk →</span>
                  </Link>
                ),
              )}
            </div>
          </section>
        ))}

        <section className="border-t border-border pt-8 text-sm leading-relaxed text-muted-foreground">
          <p>
            Need a customized county briefing packet, co-branded outreach print run, or additional
            grant diligence materials? Contact{" "}
            <a href="mailto:editor@bayevidence.com" className="font-semibold text-brick underline">
              editor@bayevidence.com
            </a>
            .
          </p>
        </section>
      </div>
    </>
  );
}
