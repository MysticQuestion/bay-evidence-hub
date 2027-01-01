import { createFileRoute, Link } from "@tanstack/react-router";
import { FileDown, MapPin, Building2 } from "lucide-react";
import { PageHeader, MethodCallout } from "@/components/editorial";
import {
  BILINGUAL_CATEGORY_META,
  BILINGUAL_FLYER_CATALOG,
  type BilingualResourceCategory,
} from "@/lib/bilingual-resource-hub";

export const Route = createFileRoute("/flyers")({
  head: () => ({
    meta: [
      { title: "Bilingual Public-Service Flyers & Field Guides (EN / ES) · Bay Evidence" },
      {
        name: "description",
        content:
          "Complete English and Spanish print-ready Bay Evidence resource flyers, three-county legal and benefits directories, stampable emergency route cards, and the 76-page Bay Area Homelessness & Shelter Survival Guide.",
      },
    ],
  }),
  component: FlyersPage,
});

const CATEGORY_ORDER: readonly BilingualResourceCategory[] = [
  "triage-211",
  "legal-rights",
  "housing-tenants",
  "benefits-identity",
  "institutional",
];

function FlyersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Public resource print library · English editions + Spanish editions at page bottom"
        title="Flyers & Field Guides"
        lede="Print-ready public-service flyers, three-county legal and benefits directories, outreach triage cards, and survival manuals for Alameda, Contra Costa, and San Francisco counties—published in English below, with all 13 Spanish editions organized in a dedicated section at the bottom of this page."
      />

      <div className="mx-auto max-w-6xl space-y-12 px-6 py-10 md:py-14">
        {/* Cross-link banner to Designated Bilingual Resource Center, County Portals, Map & Bottom Spanish Section */}
        <section
          aria-label="Designated Public Resource Center and Interactive County Map"
          className="flex flex-col justify-between gap-5 border-l-4 border-brick border-y border-r border-border bg-card p-6 lg:flex-row lg:items-center"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-[.14em] text-brick">
              Designated Resource Center · County Portals · Interactive 3-County Map
            </div>
            <h2 className="mt-1.5 font-serif text-2xl">
              Explore the interactive county map &amp; official social-service webpages
            </h2>
            <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-muted-foreground">
              Filter flyers by county or topic, browse official Alameda (SSA), Contra Costa (EHSD),
              and San Francisco (SF HSA) webpages, and hover or click 48 geocoded hubs on the
              three-county map.{" "}
              <a
                href="#folletos-en-espanol"
                className="font-semibold text-brick underline underline-offset-2"
              >
                ¿Busca folletos en español? Ir al final de la página ↓
              </a>
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link
              to="/resources"
              className="inline-flex items-center gap-1.5 border border-primary bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              Open Full Resource Center →
            </Link>
            <a
              href="/resources#county-map"
              className="inline-flex items-center gap-1.5 border border-border bg-background px-3.5 py-2.5 text-xs font-semibold hover:border-primary"
            >
              <MapPin size={14} className="text-brick" aria-hidden="true" />
              3-County Map →
            </a>
            <a
              href="/resources#county-social-services"
              className="inline-flex items-center gap-1.5 border border-border bg-background px-3.5 py-2.5 text-xs font-semibold hover:border-primary"
            >
              <Building2 size={14} className="text-brick" aria-hidden="true" />
              County Portals →
            </a>
            <a
              href="#folletos-en-espanol"
              lang="es"
              className="inline-flex items-center gap-1.5 border border-brick bg-background px-3.5 py-2.5 text-xs font-semibold text-brick hover:bg-muted"
            >
              Folletos en Español ↓
            </a>
          </div>
        </section>

        <MethodCallout title="Safety & operational check before printing or traveling">
          <strong>Immediate medical danger: call 911.</strong> For suicide or emotional crisis: call
          or text <strong>988</strong>. Always call <strong>2-1-1</strong> (Alameda{" "}
          <code>1-888-886-9660</code> / Contra Costa <code>1-800-830-5380</code>) or{" "}
          <strong>3-1-1</strong> (San Francisco <code>415-701-2311</code>) to confirm current
          walk-in hours and referral pathways before spending transit fare.
        </MethodCallout>

        {/* UPPER SECTION: ENGLISH EDITIONS (CATEGORIES I–V) */}
        {CATEGORY_ORDER.map((catKey) => {
          const meta = BILINGUAL_CATEGORY_META[catKey];
          const items = BILINGUAL_FLYER_CATALOG.filter((f) => f.category === catKey).sort(
            (a, b) => a.seriesOrder - b.seriesOrder,
          );
          return (
            <section key={catKey} aria-labelledby={`flyer-cat-${catKey}`} className="space-y-6">
              <div className="border-b-2 border-[var(--stone-ink)] pb-3">
                <div className="small-caps text-xs text-brick">{meta.code} · English Editions</div>
                <h2 id={`flyer-cat-${catKey}`} className="mt-1.5 font-serif text-3xl">
                  {meta.title.en}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {meta.description.en}
                </p>
              </div>

              <div className="divide-y divide-border border-y border-border">
                {items.map((item) => (
                  <article
                    key={item.id}
                    id={item.id}
                    className="grid gap-8 py-8 md:grid-cols-[1fr_17rem] md:items-start"
                  >
                    <div className="grid gap-5 sm:grid-cols-[auto_1fr]">
                      {item.previewImage ? (
                        <a
                          href={item.editions.en.downloadUrl}
                          download={item.editions.en.downloadFilename}
                          className="block w-32 shrink-0 border border-border bg-muted/20 p-1.5"
                        >
                          <img
                            src={item.previewImage}
                            alt={item.editions.en.title}
                            width={1188}
                            height={1536}
                            loading="lazy"
                            className="h-auto w-full object-cover"
                          />
                        </a>
                      ) : null}
                      <div>
                        <div className="font-mono text-xs uppercase tracking-[.12em] text-brick">
                          {item.id} · {item.era} · {item.counties.join(" · ")}
                        </div>
                        <h3 className="mt-2 font-serif text-2xl leading-tight">
                          {item.editions.en.title}
                        </h3>
                        <p className="mt-1 font-serif text-base italic text-muted-foreground">
                          {item.editions.en.subtitle}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                          {item.editions.en.summary}
                        </p>
                        <p className="mt-2.5 border-l-2 border-brick pl-3 text-xs leading-relaxed text-muted-foreground">
                          {item.editions.en.operationalNote}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 border border-border bg-card p-3.5">
                      <a
                        href={item.editions.en.downloadUrl}
                        download={item.editions.en.downloadFilename}
                        type="application/pdf"
                        className="inline-flex items-center justify-center gap-1.5 border border-primary bg-primary px-4 py-2.5 text-center text-xs font-semibold text-primary-foreground hover:opacity-90"
                      >
                        <FileDown size={14} aria-hidden="true" />
                        Download PDF ({item.editions.en.pages}p)
                      </a>
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={item.editions.en.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border border-border bg-background px-2.5 py-1.5 text-center text-xs font-semibold hover:border-primary"
                        >
                          Open PDF ↗
                        </a>
                        <a
                          href={`#es-${item.id}`}
                          lang="es"
                          className="border border-border bg-background px-2.5 py-1.5 text-center text-xs font-semibold text-brick hover:border-primary"
                        >
                          Español ↓
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        <section className="grid gap-8 border-t border-border pt-8 md:grid-cols-2">
          <div>
            <div className="small-caps text-xs text-brick">Distribution terms</div>
            <h2 className="mt-3 font-serif text-2xl">For libraries, clinics, and outreach teams</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Public agencies, libraries, clinics, shelters, tenant unions, and community groups may
              print and distribute both English and Spanish PDFs freely in unaltered form. The
              One-Page Emergency Shelter Route Card and Field Appendix H include dedicated stamp
              blocks for local outreach contact information.
            </p>
          </div>
          <div>
            <div className="small-caps text-xs text-brick">Report an updated number</div>
            <h2 className="mt-3 font-serif text-2xl">Keep the street directory accurate</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              If a provider number changes or an intake desk updates walk-in hours, send the
              provider name, date observed, and official source to{" "}
              <a
                href="mailto:editor@bayevidence.com"
                className="font-semibold text-brick underline"
              >
                editor@bayevidence.com
              </a>{" "}
              without disclosing anyone’s personal health or confidential shelter details.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
              <Link to="/resources" className="text-brick hover:underline">
                Full Public Resource Center &amp; Map →
              </Link>
              <Link to="/get-help" className="text-brick hover:underline">
                Interactive Get Help directory →
              </Link>
              <Link to="/corrections" className="text-brick hover:underline">
                Public corrections log →
              </Link>
            </div>
          </div>
        </section>

        {/* BOTTOM SECTION: ALL SPANISH FLYERS & FIELD MANUALS (CATEGORIES I–V) */}
        <section
          id="folletos-en-espanol"
          lang="es"
          aria-labelledby="spanish-flyers-bottom-heading"
          className="space-y-10 border-t-2 border-[var(--stone-ink)] pt-12"
        >
          <div className="border-l-4 border-brick bg-card p-6">
            <div className="font-mono text-xs uppercase tracking-[.14em] text-brick">
              Biblioteca Completa en Español · 13 Publicaciones Imprimibles · Sin Registro ni
              Rastreo
            </div>
            <h2 id="spanish-flyers-bottom-heading" className="mt-2 font-serif text-3xl md:text-4xl">
              Folletos, Directorios y Manuales en Español
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Todas las ediciones en español de Bay Evidence para los condados de Alameda, Contra
              Costa y San Francisco, organizadas por categoría. Llame siempre al{" "}
              <strong>2-1-1</strong> (Alameda <code>1-888-886-9660</code> / Contra Costa{" "}
              <code>1-800-830-5380</code>) o al <strong>3-1-1</strong> (San Francisco{" "}
              <code>415-701-2311</code>) para confirmar horarios antes de desplazarse.
            </p>
          </div>

          {CATEGORY_ORDER.map((catKey) => {
            const meta = BILINGUAL_CATEGORY_META[catKey];
            const items = BILINGUAL_FLYER_CATALOG.filter((f) => f.category === catKey).sort(
              (a, b) => a.seriesOrder - b.seriesOrder,
            );
            return (
              <div key={`es-group-${catKey}`} className="space-y-4">
                <div className="border-b border-[var(--stone-ink)] pb-2">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-brick">
                    {meta.code} · Edición en Español
                  </div>
                  <h3 className="mt-1 font-serif text-2xl">{meta.title.es}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {meta.description.es}
                  </p>
                </div>

                <div className="divide-y divide-border border-y border-border">
                  {items.map((item) => (
                    <article
                      key={`es-${item.id}`}
                      id={`es-${item.id}`}
                      className="grid gap-6 py-6 md:grid-cols-[1fr_17rem] md:items-start"
                    >
                      <div>
                        <div className="font-mono text-xs uppercase tracking-[.12em] text-brick">
                          {item.id} · {item.counties.join(" · ")}
                        </div>
                        <h4 className="mt-1.5 font-serif text-2xl leading-tight">
                          {item.editions.es.title}
                        </h4>
                        <p className="mt-1 font-serif text-base italic text-muted-foreground">
                          {item.editions.es.subtitle}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-foreground/85">
                          {item.editions.es.summary}
                        </p>
                        <p className="mt-2 border-l-2 border-brick pl-3 text-xs leading-relaxed text-muted-foreground">
                          {item.editions.es.operationalNote}
                        </p>
                      </div>

                      <div className="flex flex-col gap-2 border border-border bg-card p-3.5">
                        <a
                          href={item.editions.es.downloadUrl}
                          download={item.editions.es.downloadFilename}
                          type="application/pdf"
                          hrefLang="es"
                          className="inline-flex items-center justify-center gap-1.5 border border-brick bg-primary px-4 py-2.5 text-center text-xs font-semibold text-primary-foreground hover:opacity-90"
                        >
                          <FileDown size={14} aria-hidden="true" />
                          Descargar PDF en Español ({item.editions.es.pages}p)
                        </a>
                        <div className="grid grid-cols-2 gap-2">
                          <a
                            href={item.editions.es.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            hrefLang="es"
                            className="border border-border bg-background px-2.5 py-1.5 text-center text-xs font-semibold hover:border-primary"
                          >
                            Abrir PDF ↗
                          </a>
                          <a
                            href={`#${item.id}`}
                            lang="en"
                            className="border border-border bg-background px-2.5 py-1.5 text-center text-xs font-semibold hover:border-primary"
                          >
                            English ↑
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </>
  );
}
