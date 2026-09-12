import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";

export const Route = createFileRoute("/questions")({
  head: () => ({
    meta: [
      { title: "Research Questions · Bay Evidence" },
      {
        name: "description",
        content:
          "Four durable Bay Evidence research questions connecting homelessness counts, public spending, pathways into homelessness, and what happens after people enter public systems.",
      },
    ],
    links: [{ rel: "canonical", href: "/questions" }],
  }),
  component: QuestionsPage,
});

function QuestionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Start with a question"
        title="Evidence should be organized around what people need to know"
        lede="Bay Evidence does not require every visitor to know which agency, dataset, or academic discipline owns part of an answer. Begin with the question; follow the evidence outward."
      />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="space-y-10">
          {QUESTION_PATHWAYS.map((item, index) => (
            <section key={item.slug} className="rule-bottom pb-8">
              <div className="font-mono text-xs text-muted-foreground">Q{index + 1}</div>
              <h2 className="mt-2 font-serif text-3xl leading-tight text-foreground">
                {item.question}
              </h2>
              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
                {item.path.map((step, stepIndex) => (
                  <span key={step} className="contents">
                    <span className="rounded-sm border border-border px-2 py-1 text-foreground/85">
                      {step}
                    </span>
                    {stepIndex < item.path.length - 1 && (
                      <span aria-hidden="true" className="text-muted-foreground">
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                <Link
                  to="/questions/$slug"
                  params={{ slug: item.slug }}
                  className="font-semibold text-brick hover:underline"
                >
                  Open this research question →
                </Link>
                <Link to="/library" className="text-muted-foreground hover:text-brick">
                  Search the evidence library →
                </Link>
              </div>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
