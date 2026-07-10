import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, MethodCallout, SectionHeading } from "@/components/editorial";
import { QUESTION_PATHS } from "@/lib/data/questions";

export const Route = createFileRoute("/questions")({
  head: () => ({
    meta: [
      { title: "Questions — enter Bay Evidence by what you're trying to find out" },
      { name: "description", content: "Question-based entry points into Bay Evidence's research corpus, data, chronology, and unknowns." },
      { property: "og:title", content: "Questions · Bay Evidence" },
      { property: "og:description", content: "Enter Bay Evidence by the question you're trying to answer — how many, where does the money go, why, and what happens after." },
    ],
  }),
  component: QuestionsIndex,
});

function QuestionsIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Enter by question"
        title="What are you trying to find out?"
        lede="Bay Evidence is organized around reducing the distance between a question and a defensible answer. Each pathway threads the corpus, primary data, chronology, and the explicit unknowns."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <MethodCallout title="How to read these">
          A question pathway never picks a single answer. It shows what is
          known, what is not, and where the primary evidence lives. Where
          evidence is genuinely contested we say so; where it is missing we
          route you to the Unknowns Registry.
        </MethodCallout>

        <SectionHeading title="Question pathways" />
        <ol className="grid gap-4 md:grid-cols-2">
          {QUESTION_PATHS.map((q, i) => (
            <li key={q.slug} className="catalog-card flex flex-col">
              <div className="flex items-baseline gap-2 text-xs text-muted-foreground">
                <span aria-hidden="true" className="font-mono text-brick">{String(i + 1).padStart(2, "0")}</span>
                <span className="small-caps text-brick">Question</span>
              </div>
              <h2 className="mt-2 font-serif text-xl leading-snug text-foreground">{q.question}</h2>
              <p className="mt-2 text-sm text-foreground/85">{q.lede}</p>
              <div className="mt-4">
                <Link
                  to="/questions/$slug"
                  params={{ slug: q.slug }}
                  className="text-sm font-semibold text-brick hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brick"
                >
                  Open pathway →
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
