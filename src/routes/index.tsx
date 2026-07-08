import { createFileRoute, Link } from "@tanstack/react-router";
import { SOURCES, COUNTIES, COLLECTIONS, TOPIC_LABEL, LAST_AUDIT_DATE } from "@/lib/sources";
import { SourceCard } from "@/components/source-card";
import { MethodCallout, SectionHeading } from "@/components/editorial";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const featured = SOURCES.filter((s) =>
    ["csa-2023-102-1", "ucsf-caspeh", "sf-cgj-2026", "oak-audit-2022"].includes(s.id),
  );
  const latest = [...SOURCES].sort((a, b) => b.year - a.year).slice(0, 6);
  const totals = {
    records: SOURCES.length,
    tierA: SOURCES.filter((s) => s.tier === "A").length,
    peerReviewed: SOURCES.filter((s) => s.medium === "peer-reviewed").length,
    audits: SOURCES.filter((s) => s.medium === "audit" || s.medium === "grand-jury").length,
  };

  return (
    <>
      {/* Hero */}
      <section className="rule-bottom">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="small-caps mb-4 text-xs text-brick">
                A public research microsite · Est. 2026
              </div>
              <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-foreground md:text-6xl">
                Verified evidence on homelessness across the{" "}
                <span className="text-brick">nine-county Bay Area</span>, 2016–present.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                BAHEC organizes primary government data, audits, peer-reviewed
                research, and accountability journalism into a tiered,
                jurisdiction-tagged library — built for reporters, researchers,
                and policy staff who need durable citations, not talking points.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/library"
                  className="inline-flex items-center rounded-sm bg-brick px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  Enter the library →
                </Link>
                <Link
                  to="/methodology"
                  className="inline-flex items-center rounded-sm border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:border-brick"
                >
                  Read the methodology
                </Link>
              </div>
            </div>
            <aside className="md:col-span-4">
              <div className="catalog-card">
                <div className="small-caps mb-3 text-xs text-brick">Citation ledger</div>
                <dl className="space-y-2 text-sm">
                  <Row label="Total records" value={String(totals.records)} />
                  <Row label="Tier A (primary / peer-reviewed)" value={String(totals.tierA)} />
                  <Row label="Peer-reviewed articles" value={String(totals.peerReviewed)} />
                  <Row label="Audits & grand jury" value={String(totals.audits)} />
                  <Row label="Counties covered" value={`${COUNTIES.length} of 9`} />
                  <Row label="Last audit" value={LAST_AUDIT_DATE} />
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Mission + Evidence tiers */}
      <section className="rule-bottom bg-muted/40">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2">
          <div>
            <div className="small-caps mb-2 text-xs text-brick">Mission</div>
            <h2 className="font-serif text-3xl leading-tight text-foreground">
              An evidence hub, not an advocacy platform.
            </h2>
            <p className="mt-4 leading-relaxed text-foreground/85">
              We collect and classify what is knowable about homelessness in the
              Bay Area from the highest-quality available sources. We label the
              institutional position of every publisher, tier the strength of
              the evidence, and disclose our verification status. We do not
              publish original claims; we help you find and cite others'.
            </p>
            <p className="mt-3 leading-relaxed text-foreground/85">
              Geographic scope: Alameda, Contra Costa, Marin, Napa, San
              Francisco, San Mateo, Santa Clara, Solano, and Sonoma counties.
            </p>
          </div>
          <div>
            <div className="small-caps mb-2 text-xs text-brick">Evidence hierarchy</div>
            <h2 className="font-serif text-3xl leading-tight text-foreground">
              Every source is tiered A–E.
            </h2>
            <ul className="mt-4 divide-y divide-border rule-top rule-bottom">
              {(["A", "B", "C", "D", "E"] as const).map((t) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] gap-4 py-3">
                  <div className="font-serif text-2xl font-semibold text-brick">{t}</div>
                  <div className="text-sm text-foreground/85">
                    {t === "A" && "Primary government data, official audits, or peer-reviewed research."}
                    {t === "B" && "Institutional research from universities or established policy centers."}
                    {t === "C" && "Nonprofit or business-policy analysis with disclosed methodology."}
                    {t === "D" && "Accountability or explanatory reporting from established newsrooms."}
                    {t === "E" && "Advocacy, opinion, or documentary work; useful with disclosed framing."}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Featured investigations */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading
            eyebrow="Featured"
            title="Investigations & audits worth citing"
            action={
              <Link to="/library" className="text-sm font-semibold text-brick hover:underline">
                Browse the full library →
              </Link>
            }
          />
          <div className="grid gap-4 md:grid-cols-2">
            {featured.map((s) => (
              <SourceCard key={s.id} source={s} />
            ))}
          </div>

          <MethodCallout>
            Point-in-Time (PIT) counts are single-night, methodology-limited
            estimates. Do not treat them as the total number of people
            experiencing homelessness over a year. Distinguish PIT, HIC
            (Housing Inventory Count), HMIS (administrative data), and
            longitudinal studies before drawing conclusions.
          </MethodCallout>
        </div>
      </section>

      {/* Nine-county navigator */}
      <section className="rule-top bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading
            eyebrow="Nine-county navigator"
            title="Start from a jurisdiction"
            action={
              <Link to="/data" className="text-sm font-semibold text-brick hover:underline">
                All primary datasets →
              </Link>
            }
          />
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
            {COUNTIES.map((c) => {
              const count = SOURCES.filter((s) => s.jurisdictions.includes(c)).length;
              return (
                <Link
                  key={c}
                  to="/library"
                  search={{ county: c }}
                  className="catalog-card hover:catalog-card-hover flex items-baseline justify-between"
                >
                  <span className="font-serif text-lg text-foreground">{c}</span>
                  <span className="font-mono text-xs text-muted-foreground">{count} records</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading
            eyebrow="Latest verified sources"
            title="Recently indexed"
            action={
              <Link to="/library" className="text-sm font-semibold text-brick hover:underline">
                See all →
              </Link>
            }
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((s) => (
              <SourceCard key={s.id} source={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="rule-top bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <SectionHeading eyebrow="Collections" title="Specialized research collections" />
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {COLLECTIONS.map((c) => (
              <Link
                key={c.slug}
                to="/collections/$slug"
                params={{ slug: c.slug }}
                className="catalog-card hover:catalog-card-hover block"
              >
                <div className="small-caps mb-1 text-[10px] text-brick">{TOPIC_LABEL[c.slug]}</div>
                <h3 className="font-serif text-lg leading-snug">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border pb-1 last:border-b-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-mono text-foreground">{value}</dd>
    </div>
  );
}
