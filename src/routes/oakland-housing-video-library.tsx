import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout } from "@/components/editorial";
import {
  OAKLAND_HOUSING_VIDEOS,
  type OaklandVideoCategory,
} from "@/lib/oakland-housing-videos";

export const Route = createFileRoute("/oakland-housing-video-library")({
  head: () => ({
    meta: [
      { title: "Oakland Housing Video Library · Bay Evidence" },
      {
        name: "description",
        content:
          "A curated video library on Oakland housing affordability, homelessness systems, encampments, public investment, and community accounts.",
      },
      { property: "og:title", content: "Oakland Housing Video Library · Bay Evidence" },
      {
        property: "og:description",
        content:
          "Credible video reporting and public forums, organized by the housing questions they help explain.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://bayevidence.com/oakland-housing-video-library",
      },
    ],
  }),
  component: OaklandHousingVideoLibrary,
});

const CATEGORY_ORDER: OaklandVideoCategory[] = [
  "Structural causes & affordability",
  "Homelessness systems & PIT data",
  "Encampments & displacement",
  "Solutions & public investment",
  "First-person & community accounts",
];

function OaklandHousingVideoLibrary() {
  return (
    <>
      <PageHeader
        eyebrow="Oakland · Video evidence guide"
        title="Oakland Housing Video Library"
        lede="Selected reporting, public forums, expert interpretation, and community accounts on Oakland’s housing crisis—organized by the questions each source can help answer."
      />

      <main className="mx-auto max-w-6xl px-6 py-10">
        <MethodCallout title="How to use video evidence">
          Video can document conditions, preserve testimony, explain institutions, and
          show consequences that administrative tables omit. It is not automatically an
          outcome evaluation. Pair these sources with{" "}
          <Link to="/documents" className="underline">
            primary records
          </Link>
          ,{" "}
          <Link to="/data" className="underline">
            comparable data
          </Link>
          , and the{" "}
          <Link to="/methodology" className="underline">
            methodology guide
          </Link>
          . Channel or participant position is labeled where it affects interpretation.
        </MethodCallout>

        <nav
          aria-label="Video library sections"
          className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-y border-border py-4"
        >
          {CATEGORY_ORDER.map((category) => (
            <a
              key={category}
              href={`#${slug(category)}`}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--stone-olive-dark)] underline decoration-transparent underline-offset-4 hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-brick)]"
            >
              {category}
            </a>
          ))}
        </nav>

        {CATEGORY_ORDER.map((category) => {
          const items = OAKLAND_HOUSING_VIDEOS.filter(
            (item) => item.category === category,
          );
          return (
            <section
              key={category}
              id={slug(category)}
              aria-labelledby={`${slug(category)}-title`}
              className="scroll-mt-24 pt-12"
            >
              <div className="flex items-baseline justify-between gap-4 border-t-2 border-[var(--stone-ink)] pt-3">
                <h2
                  id={`${slug(category)}-title`}
                  className="font-serif text-3xl md:text-4xl"
                >
                  {category}
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {items.length} source{items.length === 1 ? "" : "s"}
                </span>
              </div>

              <div className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-2">
                {items.map((item) => (
                  <article key={item.id} className="flex min-w-0 flex-col">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--stone-brick)]"
                      aria-label={`Open ${item.title} on YouTube`}
                    >
                      <div className="relative aspect-video overflow-hidden border-y-2 border-[var(--stone-ink)] bg-[var(--stone-olive-soft)]">
                        <img
                          src={item.thumbnailUrl}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-150 group-hover:scale-[1.015] motion-reduce:transition-none"
                        />
                        <span className="absolute bottom-3 left-3 border border-[var(--stone-paper-light)] bg-[var(--stone-ink)] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-[var(--stone-paper-light)]">
                          Watch on YouTube ↗
                        </span>
                      </div>
                    </a>

                    <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      <span>{item.channel}</span>
                      {item.year ? <span>· {item.year}</span> : null}
                      {item.runtime ? <span>· {item.runtime}</span> : null}
                    </div>
                    <h3 className="mt-2 font-serif text-2xl leading-tight">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                    <dl className="mt-4 border-t border-border pt-3 text-xs leading-relaxed">
                      <div>
                        <dt className="font-mono text-[9px] uppercase tracking-wider text-[var(--stone-olive-dark)]">
                          What this helps explain
                        </dt>
                        <dd className="mt-1 text-muted-foreground">{item.helpsExplain}</dd>
                      </div>
                      <div className="mt-3">
                        <dt className="font-mono text-[9px] uppercase tracking-wider text-[var(--stone-olive-dark)]">
                          Evidence / position
                        </dt>
                        <dd className="mt-1 text-muted-foreground">{item.evidenceLabel}</dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </>
  );
}

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
