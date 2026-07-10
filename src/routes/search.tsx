import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { PageHeader } from "@/components/editorial";
import { searchBayEvidence, type SearchItemType } from "@/lib/search-index";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search · Bay Evidence" },
      { name: "description", content: "Search Bay Evidence records, counties, collections, questions, unknowns, claims, help resources, and public research pages." },
    ],
  }),
  component: SearchPage,
});

const FILTERS: Array<{ value: SearchItemType | "ALL"; label: string }> = [
  { value: "ALL", label: "All" },
  { value: "EVIDENCE", label: "Evidence" },
  { value: "COUNTY", label: "Counties" },
  { value: "COLLECTION", label: "Collections" },
  { value: "QUESTION", label: "Questions" },
  { value: "UNKNOWN", label: "Unknowns" },
  { value: "CLAIM", label: "Claims" },
  { value: "HELP", label: "Help" },
  { value: "PAGE", label: "Pages" },
];

function SearchPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<SearchItemType | "ALL">("ALL");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const matches = searchBayEvidence(query);
    return type === "ALL" ? matches : matches.filter((item) => item.type === type);
  }, [query, type]);

  const visible = results.slice(0, 100);

  return (
    <>
      <PageHeader
        eyebrow="Find the evidence"
        title="Search Bay Evidence"
        lede="Search across historical evidence records, county rooms, research collections, question pathways, unknowns, claim tests, help resources, and institutional pages. Pending intake remains separated from authoritative evidence."
      >
        <div className="data-currency-stamp max-w-2xl">
          <span>⌕</span>
          <span>Search is currently generated from versioned repository data and public route metadata. No query is sent to an advertising network or used to rank evidence by popularity.</span>
        </div>
      </PageHeader>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="civic-signal-panel">
          <label htmlFor="global-search" className="small-caps text-xs text-brick">Search terms</label>
          <div className="mt-3 grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
            <input
              ref={inputRef}
              id="global-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              autoFocus
              placeholder="Try: housing retention, encampment outcomes, Alameda, mortality, audits…"
              className="evidence-input text-base"
            />
            <button type="button" onClick={() => { setQuery(""); inputRef.current?.focus(); }} className="signal-button-secondary">Clear</button>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Search result type">
            {FILTERS.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setType(filter.value)}
                aria-pressed={type === filter.value}
                className={`border px-3 py-2 font-mono text-[10px] uppercase tracking-wide transition-colors ${type === filter.value ? "border-brick bg-brick text-white" : "border-border bg-background text-muted-foreground hover:border-brick hover:text-brick"}`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </section>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div aria-live="polite" className="font-mono text-xs text-muted-foreground">
            {query.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Enter a question, place, institution, method, or topic"}
          </div>
          {results.length > visible.length && <span className="text-xs text-muted-foreground">Showing first {visible.length} results</span>}
        </div>

        {query.trim() && visible.length > 0 && (
          <div className="divide-y divide-border border-b border-border">
            {visible.map((item) => (
              <article key={item.id} className="grid gap-4 py-5 md:grid-cols-[8rem_1fr_14rem] md:items-start">
                <div>
                  <div className="evidence-stamp">{item.type}</div>
                  {item.status && <div className="mt-2 font-mono text-[10px] leading-relaxed text-muted-foreground">{item.status}</div>}
                </div>
                <div>
                  {item.external ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-serif text-xl leading-snug text-foreground hover:text-brick hover:underline">{item.title} ↗</a>
                  ) : (
                    <Link to={item.href} className="font-serif text-xl leading-snug text-foreground hover:text-brick hover:underline">{item.title} →</Link>
                  )}
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">{item.id}</div>
              </article>
            ))}
          </div>
        )}

        {query.trim() && visible.length === 0 && (
          <section className="mt-10 border-l-4 border-brick py-3 pl-5">
            <h2 className="font-serif text-2xl">No matching record found</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              A failed search can itself reveal a research gap. Try fewer terms, search by county or institution, or report the missing question to the Community Evidence Desk.
            </p>
            <Link to="/community-input" className="mt-4 inline-block font-semibold text-brick hover:underline">Report a missing source or question →</Link>
          </section>
        )}
      </main>
    </>
  );
}
