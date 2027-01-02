import type { EvidenceReport } from "@/lib/reports/types";

/** Renders text from an authored report, turning markers such as [3] or [1, 2] into source links. */
export function CitedText({ text, report }: { text: string; report: EvidenceReport }) {
  if (report.method !== "authored") return <>{text}</>;

  return (
    <>
      {text.split(/(\[\d+(?:,\s*\d+)*\])/).map((part, index) => {
        if (index % 2 === 0) return part;
        return (
          <span key={index} className="whitespace-nowrap text-[0.75em]">
            {part
              .slice(1, -1)
              .split(",")
              .map((value) => {
                const number = Number(value);
                const source = report.sources[number - 1];
                return (
                  <a
                    key={number}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Source ${number}: ${source.title}, ${source.publisher}`}
                    title={`${source.publisher}: ${source.title}`}
                    className="font-semibold text-brick underline-offset-2 hover:underline"
                  >
                    [{number}]
                  </a>
                );
              })}
          </span>
        );
      })}
    </>
  );
}
