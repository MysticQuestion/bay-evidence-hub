import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import { EditorialImage } from "@/components/editorial-image";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { PUBLIC_CORPUS_RECORDS } from "@/lib/corpus-ledger";

export const Route = createFileRoute("/watch-listen")({
  head: () => ({
    meta: [
      { title: "Watch & Listen · Bay Evidence" },
      {
        name: "description",
        content:
          "Documentary, video, audio, oral history, and first-person accounts related to Bay Area homelessness and housing insecurity.",
      },
    ],
  }),
  component: WatchListenPage,
});

const MEDIA = PUBLIC_CORPUS_RECORDS.filter((record) => record.tier === "E");

function WatchListenPage() {
  const [publisher, setPublisher] = useState("");
  const [year, setYear] = useState("");
  const publishers = useMemo(
    () => [...new Set(MEDIA.map((record) => record.publisher))].sort(),
    [],
  );
  const years = useMemo(
    () => [...new Set(MEDIA.map((record) => record.year))].sort((a, b) => b - a),
    [],
  );
  const filtered = MEDIA.filter(
    (record) =>
      (!publisher || record.publisher === publisher) && (!year || String(record.year) === year),
  ).sort((a, b) => b.year - a.year || a.legacyId - b.legacyId);

  return (
    <>
      <PageHeader
        eyebrow="Documentary · Video · Audio · First-person Accounts"
        title="Watch & Listen"
        lede="Films, broadcasts, interviews, and first-person accounts that illuminate daily conditions, institutional encounters, public conflict, and life after housing loss."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <EditorialImage image={EDITORIAL_IMAGES.bay} ratio="wide" className="mb-10" />

        <section className="mb-10 border-y-2 border-[var(--stone-ink)] bg-[var(--stone-olive-soft)] px-5 py-6 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-8">
          <div>
            <div className="stone-section-kicker">Oakland focus</div>
            <h2 className="mt-2 font-serif text-3xl">Oakland Housing Video Library</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              A curated guide to credible reporting, public forums, expert interpretation, and
              community accounts—organized by the housing questions each source can help explain.
            </p>
          </div>
          <Link
            to="/oakland-housing-video-library"
            className="mt-5 inline-flex min-h-11 items-center border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground md:mt-0"
          >
            Open the Oakland library →
          </Link>
        </section>

        <section className="rule-bottom pb-6">
          <div className="grid gap-3 md:grid-cols-2">
            <label className="text-xs">
              <span className="small-caps text-muted-foreground">Publisher</span>
              <select
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
                className="mt-1 w-full border border-border bg-background px-3 py-2 text-sm"
              >
                <option value="">All publishers</option>
                {publishers.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs">
              <span className="small-caps text-muted-foreground">Year</span>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="mt-1 w-full border border-border bg-background px-3 py-2 text-sm"
              >
                <option value="">All years</option>
                {years.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-3 text-xs text-muted-foreground">
            {filtered.length} films, broadcasts, and audio sources
          </div>
        </section>

        <div className="mt-8 divide-y divide-border border-y border-border">
          {filtered.map((record) => (
            <article
              key={record.legacyId}
              className="grid gap-4 py-6 lg:grid-cols-[7rem_1fr_16rem]"
            >
              <div className="font-mono text-2xl text-brick">{record.year}</div>
              <div>
                <a
                  href={record.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-xl leading-snug hover:text-brick hover:underline"
                >
                  {record.title} ↗
                </a>
                <div className="mt-2 text-xs text-muted-foreground">{record.jurisdiction}</div>
              </div>
              <div className="text-sm text-muted-foreground">{record.publisher}</div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
