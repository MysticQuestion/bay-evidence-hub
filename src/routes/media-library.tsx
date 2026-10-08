import { createFileRoute } from "@tanstack/react-router";
import { OPEN_MEDIA } from "@/lib/editorial-desks";

export const Route = createFileRoute("/media-library")({
  head: () => ({ meta: [{ title: "Open Media Library · Bay Evidence" }, { name: "description", content: "Rights-checked Bay Area photography with source, creator, license, attribution, and editorial-use metadata." }] }),
  component: MediaLibraryPage,
});

function MediaLibraryPage() {
  return (
    <main>
      <header className="border-b border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="stone-section-kicker">Rights and provenance</div>
          <h1 className="mt-4 max-w-5xl font-serif text-5xl leading-[0.98] md:text-7xl">Open media library</h1>
          <p className="mt-6 max-w-4xl font-serif text-xl leading-relaxed text-muted-foreground">Every published image should carry a creator, source page, license, permitted use, descriptive text, and retrieval record.</p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {OPEN_MEDIA.map((media) => (
            <article key={media.id} className="border border-border bg-background">
              <a href={media.sourceUrl} target="_blank" rel="noopener noreferrer" className="block overflow-hidden bg-muted">
                <img src={media.imageUrl} alt={media.alt} loading="lazy" className="aspect-[16/10] w-full object-cover grayscale-[8%] transition-transform duration-300 hover:scale-[1.015]" />
              </a>
              <div className="p-5">
                <h2 className="font-serif text-2xl leading-tight">{media.title}</h2>
                <dl className="mt-5 grid gap-4 border-t border-border pt-4 text-xs sm:grid-cols-2">
                  <div><dt className="text-muted-foreground">Creator</dt><dd className="mt-1">{media.creator}</dd></div>
                  <div><dt className="text-muted-foreground">License</dt><dd className="mt-1"><a href={media.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--stone-olive-dark)] hover:underline">{media.license} ↗</a></dd></div>
                  <div className="sm:col-span-2"><dt className="text-muted-foreground">Editorial uses</dt><dd className="mt-1">{media.use}</dd></div>
                </dl>
                <a href={media.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-semibold text-[var(--stone-olive-dark)] hover:underline">Open file and rights record ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-[var(--stone-paper-light)]">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid gap-10 md:grid-cols-3">
            <div><div className="stone-category-label">Preferred rights</div><p className="mt-3 text-sm leading-relaxed">Bay Evidence prioritizes original photography, public-domain work, CC0, CC BY, and compatible CC BY-SA material.</p></div>
            <div><div className="stone-category-label">Required metadata</div><p className="mt-3 text-sm leading-relaxed">Title, creator, source, license, retrieval date, modifications, descriptive text, article assignment, and permission record.</p></div>
            <div><div className="stone-category-label">Excluded by default</div><p className="mt-3 text-sm leading-relaxed">Images copied from articles without permission, unclear social-media reposts, anonymous files, and photographs that unnecessarily identify vulnerable people.</p></div>
          </div>
        </div>
      </section>
    </main>
  );
}
