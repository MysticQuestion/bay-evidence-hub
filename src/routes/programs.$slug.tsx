import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { Cite, SourcesList } from "@/components/cite";
import {
  findProgram,
  PROGRAMS,
  type Article,
  type KeyNumber,
  type PrimaryDoc,
} from "@/lib/data/program-profiles";

export const Route = createFileRoute("/programs/$slug")({
  loader: ({ params }) => {
    const program = findProgram(params.slug);
    if (!program) throw notFound();
    return { program };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Program not found · BAHEC" }, { name: "robots", content: "noindex" }],
      };
    }
    const { program } = loaderData;
    return {
      meta: [
        { title: `${program.name} · BAHEC` },
        { name: "description", content: program.summary },
        { property: "og:title", content: `${program.name} · BAHEC` },
        { property: "og:description", content: program.summary },
        ...(program.image ? [{ property: "og:image", content: program.image.url }] : []),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-20 text-center">
      <h1 className="font-serif text-3xl">Program not found</h1>
      <p className="mt-2 text-muted-foreground">
        Try the{" "}
        <Link to="/programs" className="text-brick underline">
          program index
        </Link>
        .
      </p>
    </div>
  ),
  component: ProgramPage,
});

function ProgramPage() {
  const { program } = Route.useLoaderData();

  return (
    <>
      <PageHeader eyebrow={program.jurisdiction} title={program.name} lede={program.summary}>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span>{program.operator}</span>
          <span aria-hidden>·</span>
          <span className="font-mono">{program.years}</span>
          <a
            href={program.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto rounded-sm border border-border px-3 py-1.5 text-xs font-semibold text-brick hover:border-brick"
          >
            Official program site ↗
          </a>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-5xl px-6 py-10 space-y-14">
        {program.image && (
          <figure>
            <img
              src={program.image.url}
              alt={program.name}
              className="w-full rounded-sm border border-border"
              loading="lazy"
            />
            <figcaption className="mt-2 text-xs text-muted-foreground">
              Photo:{" "}
              <a
                href={program.image.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-brick"
              >
                {program.image.credit}
              </a>{" "}
              · {program.image.license}
            </figcaption>
          </figure>
        )}

        <section>
          <h2 className="small-caps text-xs text-brick mb-3">Key numbers</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {program.keyNumbers.map((k: KeyNumber) => (
              <div key={k.label} className="catalog-card">
                <div className="text-xs text-muted-foreground">{k.label}</div>
                <div className="mt-1 font-serif text-2xl font-semibold">
                  {k.value}
                  <Cite n={k.cite} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="small-caps text-xs text-brick mb-3">Reporting</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Every article we found about this program, chronological. Included regardless of the
            outlet's editorial angle. No favorable/unfavorable scoring.
          </p>
          <ol className="space-y-4">
            {program.coverage
              .slice()
              .sort((a: Article, b: Article) => b.date.localeCompare(a.date))
              .map((a: Article) => (
                <li key={a.url} className="border-l-2 border-border pl-4">
                  <div className="flex flex-wrap items-baseline gap-2 text-xs text-muted-foreground">
                    <span className="font-mono text-brick">{a.date}</span>
                    <span>·</span>
                    <span className="uppercase tracking-wider">{a.outlet}</span>
                  </div>
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block font-serif text-lg text-foreground hover:text-brick"
                  >
                    {a.headline} ↗
                  </a>
                  <p className="mt-1 text-sm text-foreground/80">{a.summary}</p>
                </li>
              ))}
          </ol>
        </section>

        <section>
          <h2 className="small-caps text-xs text-brick mb-3">Primary documents</h2>
          <ul className="space-y-2 text-sm">
            {program.primaryDocs.map((d: PrimaryDoc) => (
              <li key={d.url}>
                <a
                  href={d.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brick underline decoration-brick/40 underline-offset-2 hover:decoration-brick"
                >
                  {d.label}
                </a>
                <span className="text-muted-foreground">
                  {" "}
                  · {d.publisher}
                  {d.date ? ` · ${d.date}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <SourcesList sources={program.sources} />

        <div className="rule-top pt-6">
          <Link to="/programs" className="text-sm font-semibold text-brick hover:underline">
            ← All program profiles
          </Link>
        </div>
      </div>
    </>
  );
}

// Expose slugs for possible future prerender lists
export const PROGRAM_SLUGS = PROGRAMS.map((p) => p.slug);
