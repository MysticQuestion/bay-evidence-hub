import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Command } from "cmdk";
import {
  searchIndex,
  TYPE_LABELS,
  type SearchResult,
  type SearchResultType,
} from "@/lib/search-index";

const TYPE_COLORS: Record<SearchResultType, string> = {
  EVIDENCE: "text-tier-a",
  JOURNALISM: "text-tier-d",
  MEDIA: "text-tier-e",
  PLACE: "text-slate-blue",
  QUESTION: "text-brick",
  HELP: "text-green-700",
};

const TYPE_CODES: Record<SearchResultType, string> = {
  EVIDENCE: "SRC",
  JOURNALISM: "NEWS",
  MEDIA: "AV",
  PLACE: "LOC",
  QUESTION: "Q",
  HELP: "HELP",
};

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const results = searchIndex(query);

  const grouped = results.reduce<Record<string, SearchResult[]>>((acc, result) => {
    const key = TYPE_LABELS[result.type];
    if (!acc[key]) acc[key] = [];
    acc[key].push(result);
    return acc;
  }, {});

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        setOpen((value) => !value);
        return;
      }

      if (
        event.key === "/" &&
        !open &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement) &&
        !(event.target instanceof HTMLSelectElement)
      ) {
        event.preventDefault();
        setOpen(true);
        return;
      }

      if (event.key === "Escape" && open) setOpen(false);
    },
    [open],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      setQuery("");
    }
  }, [open]);

  function handleSelect(href: string) {
    setOpen(false);
    setQuery("");
    if (href.startsWith("/")) {
      void navigate({ to: href });
    } else {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        aria-label="Search Bay Evidence (press / or Ctrl+K)"
        className="flex items-center gap-2 border border-border bg-muted/30 px-3 py-1.5 text-xs text-muted-foreground hover:border-brick hover:text-brick focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
      >
        <SearchIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Search</span>
        <kbd className="hidden rounded border border-border bg-background px-1 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-block">
          /
        </kbd>
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Search Bay Evidence"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh]"
    >
      <div
        className="absolute inset-0 bg-ink/40"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <Command
        className="relative z-10 w-full max-w-2xl bg-background shadow-2xl"
        shouldFilter={false}
        aria-label="Search"
      >
        <div className="flex items-center border-b border-border px-4">
          <SearchIcon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <Command.Input
            ref={inputRef}
            value={query}
            onValueChange={setQuery}
            placeholder="Search research, records, reporting, places, questions, or help…"
            className="flex-1 bg-transparent py-4 pl-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            aria-label="Search query"
          />
          <button
            onClick={() => setOpen(false)}
            className="ml-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
            aria-label="Close search"
          >
            <kbd className="border border-border px-1.5 py-0.5 font-mono text-[10px]">ESC</kbd>
          </button>
        </div>

        <Command.List
          className="max-h-[60vh] overflow-y-auto p-2"
          aria-label="Search results"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {query.length < 2 && (
            <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
              Type at least 2 characters to search…
            </Command.Empty>
          )}

          {query.length >= 2 && results.length === 0 && (
            <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
              No results for “{query}”
            </Command.Empty>
          )}

          {query.length >= 2 && results.length > 0 && (
            <>
              <p className="px-2 pb-1 text-[11px] text-muted-foreground" aria-live="polite">
                {results.length} result{results.length !== 1 ? "s" : ""}
              </p>
              {Object.entries(grouped).map(([groupLabel, groupResults]) => (
                <Command.Group
                  key={groupLabel}
                  heading={groupLabel}
                  className="[&>[cmdk-group-heading]]:px-2 [&>[cmdk-group-heading]]:py-1.5 [&>[cmdk-group-heading]]:small-caps [&>[cmdk-group-heading]]:text-[10px] [&>[cmdk-group-heading]]:text-muted-foreground"
                >
                  {groupResults.map((result) => (
                    <Command.Item
                      key={result.id}
                      value={result.id}
                      onSelect={() => handleSelect(result.href)}
                      className="flex cursor-pointer items-start gap-3 rounded-none px-2 py-2.5 text-sm aria-selected:bg-muted"
                    >
                      <span
                        className={`mt-0.5 shrink-0 font-mono text-[10px] font-semibold ${TYPE_COLORS[result.type]}`}
                        aria-label={`Type: ${TYPE_LABELS[result.type]}`}
                      >
                        {TYPE_CODES[result.type]}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium">{result.title}</div>
                        {result.subtitle && (
                          <div className="truncate text-[11px] text-muted-foreground">
                            {result.subtitle}
                          </div>
                        )}
                      </div>
                      {(result.year || result.jurisdiction) && (
                        <div className="shrink-0 text-right font-mono text-[10px] text-muted-foreground">
                          {result.year && <div>{result.year}</div>}
                          {result.jurisdiction && (
                            <div className="max-w-[8rem] truncate">{result.jurisdiction}</div>
                          )}
                        </div>
                      )}
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
            </>
          )}
        </Command.List>

        <div className="border-t border-border px-4 py-2 text-[10px] text-muted-foreground">
          <span className="mr-4">↑↓ navigate</span>
          <span className="mr-4">↵ open</span>
          <span>esc close</span>
        </div>
      </Command>
    </div>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M6.5 11a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM11 11l3 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
