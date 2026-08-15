import { PageHeader, SectionHeading } from "@/components/editorial";
import type { BayEvidenceZone } from "@/lib/site-zones";

export function ZoneLanding({ zone }: { zone: BayEvidenceZone }) {
  return (
    <>
      <PageHeader eyebrow={zone.eyebrow} title={zone.title} lede={zone.promise} />

      <main className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <section className="grid gap-8 border-b border-border pb-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
          <div>
            <div className="stone-category-label">Operating question</div>
            <h2 className="mt-4 max-w-4xl font-serif text-3xl leading-tight md:text-5xl">
              {zone.question}
            </h2>
            <p className="mt-6 max-w-3xl font-serif text-lg leading-relaxed text-muted-foreground">
              {zone.description}
            </p>
          </div>

          <aside className="border-y-2 border-[var(--stone-ink)] py-5">
            <div className="stone-category-label">Editorial rules</div>
            <ol className="mt-3 divide-y divide-border">
              {zone.principles.map((principle, index) => (
                <li key={principle} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4">
                  <span className="font-mono text-xs text-[var(--stone-olive-dark)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed text-foreground/90">{principle}</span>
                </li>
              ))}
            </ol>
          </aside>
        </section>

        <section className="py-12 md:py-16">
          <SectionHeading eyebrow="Open a desk" title={`Inside ${zone.title}`} />
          <div className="stone-department-grid">
            {zone.modules.map((module, index) => (
              <article key={`${module.title}-${module.href}`} className="stone-department">
                <div className="flex items-start justify-between gap-4">
                  <div className="stone-number">{String(index + 1).padStart(2, "0")}</div>
                  {module.label ? (
                    <span className="stone-category-label">{module.label}</span>
                  ) : null}
                </div>
                <h3 className="mt-4 font-serif text-2xl leading-tight">{module.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {module.description}
                </p>
                <a
                  href={module.href}
                  className="mt-5 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-olive-dark)]"
                >
                  Open →
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
