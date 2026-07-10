import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useMemo } from "react";
import { SOURCES, type Source, type Medium } from "@/lib/sources";
import { SourceCard } from "@/components/source-card";
import { PageHeader } from "@/components/editorial";

const searchSchema = z.object({
  outlet: fallback(z.string(), "").default(""),
  year: fallback(z.string(), "").default(""),
  medium: fallback(z.string(), "").default(""),
});
type SearchState = z.infer<typeof searchSchema>;

export const Route = createFileRoute("/watch-listen")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Watch & Listen — documentary, video, audio, radio · Bay Evidence" },
      { name: "description", content: "Documentaries, podcasts, video, radio, and first-person reporting on Bay Area homelessness." },
      { property: "og:title", content: "Watch & Listen · Bay Evidence" },
      { property: "og:description", content: "Documentary, podcast, video, and radio canon." },
    ],
  }),
  component: WatchListenPage,
});

const MEDIA: Medium[] = ["documentary", "podcast", "video", "radio"];
const CORPUS: Source[] = SOURCES.filter((s) => MEDIA.includes(s.medium));

function WatchListenPage() {
  const { outlet, year, medium } = Route.useSearch();
  const navigate = useNavigate({ from: "/watch-listen" });

  const outlets = useMemo(
    () => Array.from(new Set(CORPUS.map((s) => s.publisher))).sort((a, b) => a.localeCompare(b)),
    [],
  );
  const years = useMemo(
    () => Array.from(new Set(CORPUS.map((s) => s.year))).sort((a, b) => b - a),
    [],
  );

  const filtered = useMemo(() => {
    let list = CORPUS;
    if (outlet) list = list.filter((s) => s.publisher === outlet);
    if (year) list = list.filter((s) => String(s.year) === year);
    if (medium) list = list.filter((s) => s.medium === (medium as Medium));
    return [...list].sort((a, b) => b.year - a.year);
  }, [outlet, year, medium]);

  const update = (patch: Partial<SearchState>) => {
    navigate({ to: ".", search: (prev: SearchState) => ({ ...prev, ...patch }) });
  };

  return (
    <>
      <PageHeader
        eyebrow="Watch & Listen"
        title="Documentary, podcast, video & radio"
        lede="Long-form audio and video coverage of Bay Area homelessness. Every entry links to its outlet."
      />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="catalog-card mb-8">
          <div className="grid gap-3 md:grid-cols-4">
            <Select label="Outlet" value={outlet} onChange={(v) => update({ outlet: v })} options={["", ...outlets]} />
            <Select label="Medium" value={medium} onChange={(v) => update({ medium: v })} options={["", ...MEDIA]} />
            <Select label="Year" value={year} onChange={(v) => update({ year: v })} options={["", ...years.map(String)]} />
            <div className="flex items-end justify-between text-xs text-muted-foreground">
              <span>
                <span className="font-mono text-foreground">{filtered.length}</span> of{" "}
                <span className="font-mono">{CORPUS.length}</span>
              </span>
              <button
                onClick={() => navigate({ to: ".", search: { outlet: "", year: "", medium: "" } })}
                className="text-brick hover:underline"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((s) => <SourceCard key={s.id} source={s} />)}
          {filtered.length === 0 && (
            <div className="col-span-full rounded-sm border border-dashed border-border p-10 text-center text-muted-foreground">
              No entries match.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Select({
  label, value, onChange, options,
}: {
  label: string; value: string; onChange: (v: string) => void; options: string[];
}) {
  return (
    <label className="block text-xs">
      <span className="small-caps text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-sm border border-border bg-background px-2 py-1.5 text-sm focus:border-brick focus:outline-none"
      >
        {options.map((o) => (
          <option key={o || "__all"} value={o}>{o === "" ? "All" : o}</option>
        ))}
      </select>
    </label>
  );
}
