import { createFileRoute } from "@tanstack/react-router";
import { SOURCES } from "@/lib/sources";
import { SourceCard } from "@/components/source-card";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/journalism")({
  head: () => ({
    meta: [
      { title: "Journalism · BAHEC" },
      { name: "description", content: "Accountability and explanatory reporting on Bay Area homelessness by outlet and year." },
    ],
  }),
  component: JournalismPage,
});

function JournalismPage() {
  const news = SOURCES.filter((s) => s.position === "newsroom" || s.medium === "news");
  const audits = SOURCES.filter(
    (s) => s.position === "government-audit" || s.medium === "grand-jury",
  );

  return (
    <>
      <PageHeader
        eyebrow="Journalism & accountability"
        title="Investigations, audits, and grand jury findings"
        lede="Audits and Civil Grand Jury reports function as primary accountability documents alongside newsroom investigations."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="mb-4 font-serif text-2xl">Audits & grand jury</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {audits.map((s) => (
            <SourceCard key={s.id} source={s} />
          ))}
        </div>

        {news.length > 0 && (
          <>
            <h2 className="mt-12 mb-4 font-serif text-2xl">Newsroom reporting</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {news.map((s) => (
                <SourceCard key={s.id} source={s} />
              ))}
            </div>
          </>
        )}

        {news.length === 0 && (
          <p className="mt-6 rounded-sm border border-dashed border-border p-6 text-sm text-muted-foreground">
            Newsroom investigations will be added as they are indexed and
            verified. Suggest a source via a future contact form.
          </p>
        )}
      </div>
    </>
  );
}
