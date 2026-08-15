import { createFileRoute, Link } from "@tanstack/react-router";
<<<<<<< HEAD
import { PageHeader } from "@/components/editorial";
import { COUNTY_HELP_DIRECTORY, REGIONAL_HELP_RESOURCES } from "@/lib/help-resources";
=======
import { useState, useMemo } from "react";
import {
  HELP_RESOURCES,
  HELP_CATEGORY_LABELS,
  ACCESS_METHOD_LABELS,
  type HelpCategory,
  type HelpCounty,
  type HelpResource,
} from "@/lib/help/resources";
>>>>>>> origin/main

export const Route = createFileRoute("/get-help")({
  head: () => ({
    meta: [
      { title: "Get Help · Bay Evidence" },
      {
        name: "description",
        content:
<<<<<<< HEAD
          "Verified and clearly labeled starting points for housing crisis, homelessness navigation, shelter, prevention, food, health, and other assistance across the nine-county Bay Area.",
=======
          "Bay Area housing crisis resources, emergency lines, shelter access, rental assistance, food, health, legal, reentry, and specialized services — organized by county, situation, and access method.",
>>>>>>> origin/main
      },
    ],
  }),
  component: GetHelpPage,
});

<<<<<<< HEAD
const NEED_PATHS = [
  {
    label: "Immediate danger or urgent medical emergency",
    action: "Call 911.",
    note: "Bay Evidence is not an emergency response provider and does not monitor this page as a crisis channel.",
  },
  {
    label: "I need housing, shelter, food, health, or utility referrals",
    action: "Call 211 or use 211.org to find your local service.",
    note: "Local availability and hours change. Confirm current eligibility and availability before traveling.",
  },
  {
    label: "I am at risk of losing housing",
    action: "Start with 211 and the verified county resources below.",
    note: "Prevention assistance, tenant protection, legal aid, and rental assistance differ by jurisdiction and funding cycle.",
  },
  {
    label: "I need a current county-specific entry point",
    action: "Use the county directory below.",
    note: "Bay Evidence publishes phone numbers only when they have been checked against an authoritative source and carry a last-verified date.",
  },
] as const;

function GetHelpPage() {
  return (
    <>
      <PageHeader
        eyebrow="Direct assistance"
        title="Get Help"
        lede="Bay Evidence studies systems. People also arrive here because they need those systems now. This page separates verified direct-help resources from research evidence and shows when our local directory is still incomplete."
      />

      <main className="mx-auto max-w-7xl px-6 py-10 space-y-14">
        <section className="help-ribbon grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="evidence-stamp evidence-stamp-help">HELP RESOURCE · VERIFIED 2026-07-10</div>
            <h2 className="mt-4 font-serif text-3xl">A human starting point: call 211.</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/80">
              The national 211 network connects callers to local information and referral services, including housing and homelessness assistance, food, utilities, health, caregiver resources, and disaster recovery. Local inventories and hours vary.
            </p>
          </div>
          <a href="tel:211" className="help-call-button" aria-label="Call 211">Call 211</a>
        </section>

        <section>
          <div className="small-caps text-xs text-brick">Choose the problem you are trying to solve</div>
          <div className="mt-5 grid gap-px border border-border bg-border md:grid-cols-2">
            {NEED_PATHS.map((path, index) => (
              <article key={path.label} className="bg-background p-6">
                <div className="font-mono text-[10px] text-muted-foreground">PATH {String(index + 1).padStart(2, "0")}</div>
                <h2 className="mt-2 font-serif text-2xl leading-snug">{path.label}</h2>
                <p className="mt-4 text-base font-semibold text-brick">{path.action}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{path.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="small-caps text-xs text-brick">Verified direct resources</div>
              <h2 className="mt-2 font-serif text-3xl">Current assistance records</h2>
            </div>
            <span className="font-mono text-xs text-muted-foreground">Last directory audit: 2026-07-10</span>
          </div>

          <div className="mt-6 divide-y divide-border border-y border-border">
            {REGIONAL_HELP_RESOURCES.map((resource) => (
              <article key={resource.id} className="grid gap-5 py-7 lg:grid-cols-[12rem_1fr_18rem]">
                <div>
                  <div className="evidence-stamp evidence-stamp-help">{resource.status}</div>
                  <div className="mt-3 font-mono text-[10px] text-muted-foreground">{resource.id}</div>
                  <div className="mt-1 font-mono text-[10px] text-muted-foreground">Checked {resource.lastVerified}</div>
                </div>
                <div>
                  <h3 className="font-serif text-2xl">{resource.program}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{resource.organization} · {resource.county}</p>
                  <p className="mt-4 text-sm leading-relaxed text-foreground/85">{resource.notes}</p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {resource.phone && <a href={`tel:${resource.phone.replace(/[^\d+]/g, "")}`} className="font-semibold text-brick hover:underline">Call {resource.phone}</a>}
                    <a href={resource.website} target="_blank" rel="noopener noreferrer" className="font-semibold text-brick hover:underline">Official source ↗</a>
                  </div>
                </div>
                <dl className="space-y-3 text-xs">
                  <ResourceField label="Access" value={resource.accessMode} />
                  {resource.hours && <ResourceField label="Hours" value={resource.hours} />}
                  <ResourceField label="Services" value={resource.serviceTypes.join(" · ")} />
                  <ResourceField label="Verification" value={resource.verificationSource} />
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="small-caps text-xs text-brick">Nine-county directory status</div>
          <h2 className="mt-2 font-serif text-3xl">What is verified, and what still needs work</h2>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted-foreground">
            Bay Evidence will not publish stale local phone numbers to make this page look complete. Counties marked PARTIAL DIRECTORY currently route people through 211 and the county evidence room while direct local entry points are verified source by source.
          </p>

          <div className="mt-6 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {COUNTY_HELP_DIRECTORY.map((entry) => (
              <article key={entry.slug} className="bg-background p-5">
                <div className={`evidence-stamp ${entry.status === "VERIFIED" ? "evidence-stamp-help" : ""}`}>{entry.status.replaceAll("_", " ")}</div>
                <h3 className="mt-3 font-serif text-xl">{entry.county}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">{entry.primaryAction}</p>
                <Link to="/counties/$slug" params={{ slug: entry.slug }} className="mt-4 inline-block text-sm font-semibold text-brick hover:underline">Open county room →</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="civic-signal-panel">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <div className="small-caps text-xs text-brick">Resource standard</div>
              <h2 className="mt-2 font-serif text-3xl">A resource listing is a data record.</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                Help resources should eventually expose service area, eligibility, hours, language access, disability access, household rules, pets and couples policies where relevant, walk-in versus referral access, verification source, and last-checked date.
              </p>
            </div>
            <div>
              <div className="small-caps text-xs text-brick">Found something wrong?</div>
              <h2 className="mt-2 font-serif text-3xl">Report a changed number, closure, or access barrier.</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                Resource corrections belong in the moderated Community Evidence Desk. They do not silently overwrite the previous record.
              </p>
              <Link to="/community-input" className="mt-4 inline-block font-semibold text-brick hover:underline">Report a change →</Link>
            </div>
          </div>
        </section>
      </main>
=======
const SITUATION_FILTERS: Array<{ label: string; category: HelpCategory }> = [
  { label: "Immediate danger", category: "immediate-danger" },
  { label: "Currently unsheltered", category: "housing-crisis" },
  { label: "At risk of losing housing", category: "at-risk" },
  { label: "Coordinated entry / navigation", category: "navigation" },
  { label: "Food and material needs", category: "food-material" },
  { label: "Health", category: "health" },
  { label: "Mental health / substance use", category: "behavioral-health" },
  { label: "Domestic violence", category: "domestic-violence" },
  { label: "Legal assistance", category: "legal" },
  { label: "Reentry", category: "reentry" },
  { label: "Employment", category: "employment" },
  { label: "Youth (under 25)", category: "youth" },
  { label: "Families with children", category: "families" },
  { label: "Veterans", category: "veterans" },
  { label: "LGBTQ+", category: "lgbtq" },
  { label: "Older adults", category: "older-adults" },
  { label: "Disabilities", category: "disabilities" },
];

const COUNTY_OPTIONS: HelpCounty[] = [
  "Regional",
  "Alameda",
  "Contra Costa",
  "Marin",
  "Napa",
  "San Francisco",
  "San Mateo",
  "Santa Clara",
  "Solano",
  "Sonoma",
  "Statewide",
];

/** Turn a display phone (e.g. "1-888-886-9660", "211") into a valid tel: value. */
function toTelHref(display: string): string {
  const trimmed = display.trim();
  // Short codes (211, 311, 988, 911): keep as-is.
  if (/^\d{3,4}$/.test(trimmed)) return `tel:${trimmed}`;
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return "";
  // Add +1 for 10-digit US numbers.
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  return `tel:${digits}`;
}

function resourceMatchesText(r: HelpResource, q: string): boolean {
  if (!q) return true;
  const needle = q.toLowerCase();
  const hay = [
    r.organization,
    r.program,
    r.serviceArea ?? "",
    r.address ?? "",
    r.notes ?? "",
    r.eligibility ?? "",
    r.referralRequirement ?? "",
    ...(r.serviceTypes ?? []),
    ...(r.populations ?? []),
    ...r.counties,
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(needle);
}

function GetHelpPage() {
  const [selectedCategory, setSelectedCategory] = useState<HelpCategory | "all">("all");
  const [selectedCounty, setSelectedCounty] = useState<HelpCounty | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return HELP_RESOURCES.filter((r) => {
      if (r.status === "INACTIVE") return false;
      const categoryMatch =
        selectedCategory === "all" || r.categories.includes(selectedCategory);
      const countyMatch =
        selectedCounty === "all" ||
        r.counties.includes(selectedCounty) ||
        r.counties.includes("Regional") ||
        r.counties.includes("Statewide");
      return categoryMatch && countyMatch && resourceMatchesText(r, query);
    });
  }, [selectedCategory, selectedCounty, query]);

  const filterSummary = useMemo(() => {
    const parts: string[] = [];
    parts.push(
      selectedCategory === "all"
        ? "All situations"
        : HELP_CATEGORY_LABELS[selectedCategory],
    );
    parts.push(selectedCounty === "all" ? "All counties" : `${selectedCounty} County`);
    if (query.trim()) parts.push(`Search: “${query.trim()}”`);
    return parts.join(" · ");
  }, [selectedCategory, selectedCounty, query]);

  return (
    <>
    <div className="print-hidden flex min-h-screen flex-col">
      {/* Emergency banner */}
      <div className="bg-destructive px-4 py-3 text-center text-sm font-semibold text-destructive-foreground">
        <strong>In immediate danger, call{" "}
          <a href="tel:911" className="underline hover:no-underline">911</a>.
        </strong>{" "}
        Mental health crisis: call or text{" "}
        <a href="tel:988" className="underline hover:no-underline">988</a>.
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-3 small-caps text-xs text-brick">Bay Evidence · Get Help</div>
        <h1 className="font-serif text-3xl leading-tight sm:text-4xl">Get Help</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Bay Area crisis lines, coordinated-entry access, shelter, rental assistance, food,
          health, legal, reentry, employment, and specialized services — filterable by
          county, situation, and access method.
        </p>

        <div className="mt-3 rounded-none border border-brick-soft bg-brick-soft/40 p-3 text-xs leading-relaxed sm:p-4">
          <strong>Important:</strong> Bay Evidence is a research and accountability
          institution, not an emergency response provider. Capacity and hours change
          frequently.{" "}
          <strong>Call before traveling and verify directly with the program.</strong> Every
          record shows a last-verified date and source link.
        </div>

        {/* Alameda start-here panel */}
        <section
          aria-labelledby="alameda-start"
          className="mt-6 border-2 border-[var(--stone-ink)] bg-[var(--stone-paper-light)] p-4 sm:p-6"
        >
          <div className="small-caps text-xs text-brick">Start here · Alameda County</div>
          <h2 id="alameda-start" className="mt-1 font-serif text-2xl leading-snug">
            The fastest first step is 211
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">
            For most people seeking housing, shelter, food, or benefits in Alameda County,
            the primary first step is Eden I&amp;R's 211 line. 211 explains Alameda County{" "}
            <strong>Coordinated Entry</strong> — the countywide intake that assesses need
            and connects people to current openings — and provides referrals in more than
            300 languages, 24/7. 211 does not itself guarantee a shelter bed; it routes you
            into the system that can.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <a
              href="tel:211"
              className="block border-2 border-[var(--stone-ink)] bg-[var(--stone-ink)] px-4 py-4 text-center text-[var(--stone-paper-light)] transition hover:bg-brick focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
            >
              <div className="font-mono text-[11px] uppercase tracking-wider opacity-80">
                Dial from any Alameda County phone
              </div>
              <div className="mt-1 font-serif text-3xl">Call 211</div>
            </a>
            <a
              href="tel:+18888869660"
              className="block border-2 border-[var(--stone-ink)] bg-[var(--stone-paper-light)] px-4 py-4 text-center transition hover:bg-brick-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
            >
              <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                If you can't dial 211
              </div>
              <div className="mt-1 font-serif text-2xl">1-888-886-9660</div>
            </a>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Verified 2026-07-27 ·{" "}
            <a
              href="https://211alamedacounty.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brick hover:underline"
            >
              211alamedacounty.org ↗
            </a>
          </p>
        </section>

        {/* Access legend */}
        <section
          aria-labelledby="access-legend"
          className="mt-6 border border-border p-3 text-xs sm:p-4"
        >
          <h2 id="access-legend" className="small-caps text-xs text-brick">
            Direct access vs. referral required
          </h2>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            <li>
              <span className="mr-2 inline-block border border-green-300 bg-green-50 px-1.5 py-0.5 font-mono text-[10px] text-green-800">
                Walk-in
              </span>
              Visit during posted hours; no referral needed.
            </li>
            <li>
              <span className="mr-2 inline-block border border-sky-300 bg-sky-50 px-1.5 py-0.5 font-mono text-[10px] text-sky-800">
                Call first
              </span>
              Phone the program before traveling.
            </li>
            <li>
              <span className="mr-2 inline-block border border-sky-300 bg-sky-50 px-1.5 py-0.5 font-mono text-[10px] text-sky-800">
                Call or email
              </span>
              Contact by phone or email for intake.
            </li>
            <li>
              <span className="mr-2 inline-block border border-amber-300 bg-amber-50 px-1.5 py-0.5 font-mono text-[10px] text-amber-800">
                Referral
              </span>
              A case manager, hospital, or Coordinated Entry must refer you.
            </li>
          </ul>
        </section>

        {/* Filters + search */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[15rem_1fr]">
          <aside aria-label="Filter resources" className="space-y-6">
            <div>
              <label htmlFor="search" className="mb-2 block small-caps text-xs text-brick">
                Search
              </label>
              <input
                id="search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Organization, service, city, population…"
                className="w-full border border-border bg-background p-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
              />
            </div>

            <div>
              <label htmlFor="county-filter" className="mb-2 block small-caps text-xs text-brick">
                County
              </label>
              <select
                id="county-filter"
                value={selectedCounty}
                onChange={(e) => setSelectedCounty(e.target.value as HelpCounty | "all")}
                className="w-full border border-border bg-background p-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
              >
                <option value="all">All counties</option>
                {COUNTY_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  setSelectedCounty("Alameda");
                  setQuery("Oakland");
                }}
                className="mt-2 inline-flex min-h-11 w-full items-center justify-center border border-[var(--stone-ink)] px-3 py-2 text-sm font-semibold hover:bg-brick-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
              >
                Show Oakland resources
              </button>
            </div>

            <div>
              <div className="mb-2 small-caps text-xs text-brick">Situation</div>
              <nav aria-label="Situation filters" className="flex flex-wrap gap-1 lg:block">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`min-h-11 rounded-none px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick lg:mb-0.5 lg:block lg:w-full lg:text-left ${
                    selectedCategory === "all"
                      ? "bg-brick text-primary-foreground"
                      : "border border-border text-foreground hover:bg-muted lg:border-0"
                  }`}
                >
                  All situations
                </button>
                {SITUATION_FILTERS.map(({ label, category }) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-11 rounded-none px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick lg:mb-0.5 lg:block lg:w-full lg:text-left ${
                      selectedCategory === category
                        ? "bg-brick text-primary-foreground"
                        : "border border-border text-foreground hover:bg-muted lg:border-0"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Results */}
          <main>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div
                aria-live="polite"
                aria-atomic="true"
                className="text-sm text-muted-foreground"
              >
                {filtered.length === 0
                  ? "No resources found for this selection."
                  : `${filtered.length} resource${filtered.length !== 1 ? "s" : ""}`}
                {selectedCategory !== "all" && (
                  <> for <em>{HELP_CATEGORY_LABELS[selectedCategory]}</em></>
                )}
                {selectedCounty !== "all" && (
                  <> in <em>{selectedCounty}</em></>
                )}
                {query && <> matching <em>&ldquo;{query}&rdquo;</em></>}
              </div>
              {filtered.length > 0 && (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-11 items-center gap-2 border-2 border-[var(--stone-ink)] bg-[var(--stone-paper-light)] px-3 py-2 text-sm transition hover:bg-brick-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
                  aria-label={`Print or download a PDF of these ${filtered.length} resources`}
                >
                  🖨 Print / download directory
                </button>
              )}
            </div>


            {filtered.length === 0 ? (
              <div className="border border-border p-6 text-center text-sm text-muted-foreground">
                <p>No verified resources match this selection.</p>
                <p className="mt-2">
                  Try "All counties" or{" "}
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                      setSelectedCounty("all");
                      setQuery("");
                    }}
                    className="text-brick hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
                  >
                    clear filters
                  </button>
                  . For broader referrals, call{" "}
                  <a href="tel:211" className="text-brick hover:underline">
                    211
                  </a>
                  .
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-border border-y border-border" role="list">
                {filtered.map((resource) => (
                  <li key={resource.id}>
                    <ResourcePanel resource={resource} />
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 border border-border p-4 text-xs text-muted-foreground">
              <div className="small-caps mb-2 text-brick">Data status</div>
              <p>
                Core records were verified on 2026-07-27; new Oakland records were verified on 2026-08-14.
                Availability changes frequently — always confirm directly. Records marked{" "}
                <span className="font-mono">NEEDS_UPDATE</span> require re-verification
                before being relied upon.
              </p>
              <p className="mt-2">
                To suggest a resource or correction,{" "}
                <Link to="/contribute" className="text-brick hover:underline">
                  submit via the community input form
                </Link>
                .
              </p>
            </div>
          </main>
        </div>
      </div>
    </div>
    <DirectoryPrintSheet resources={filtered} filterSummary={filterSummary} />
>>>>>>> origin/main
    </>
  );
}

<<<<<<< HEAD
function ResourceField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="small-caps text-[10px] text-muted-foreground">{label}</dt>
      <dd className="mt-1 leading-relaxed text-foreground/80">{value}</dd>
    </div>
=======
/** Print-only one-column sheet of the current filtered results. */
function DirectoryPrintSheet({
  resources,
  filterSummary,
}: {
  resources: HelpResource[];
  filterSummary: string;
}) {
  return (
    <section className="print-sheet" aria-hidden="true">
      <div className="print-head">
        <div style={{ fontSize: "8pt", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          Bay Evidence · bay-evidence-hub.lovable.app
        </div>
        <h1 style={{ fontSize: "18pt", margin: "3pt 0" }}>Bay Area help directory</h1>
        <div style={{ fontSize: "9pt" }}>
          {filterSummary} · {resources.length} listing{resources.length !== 1 ? "s" : ""} ·
          Printed {new Date().toISOString().slice(0, 10)}
        </div>
      </div>

      <div className="print-note">
        <strong>Emergency:</strong> call 911. Mental health crisis: call or text 988. In
        Alameda County, the first step for housing, shelter, food, and benefits is{" "}
        <strong>211</strong> (or 1-888-886-9660), 24/7, 300+ languages.
        <br />
        Capacity and hours change frequently — <strong>call before traveling</strong> and
        verify with the program. Bay Evidence is a research institution, not a service
        provider; listing is not endorsement.
      </div>

      {resources.map((r) => (
        <div key={r.id} className="print-entry">
          <div style={{ fontWeight: 700, fontSize: "11pt" }}>{r.program}</div>
          <div style={{ fontSize: "9.5pt" }}>{r.organization}</div>
          {(r.phone || r.email || r.textLine || r.website) && (
            <div style={{ fontSize: "9.5pt" }}>
              {[
                r.phone ? `Phone: ${r.phone}` : null,
                r.email ? `Email: ${r.email}` : null,
                r.textLine ? `Text: ${r.textLine}` : null,
                r.website ? `Web: ${r.website}` : null,
              ]
                .filter(Boolean)
                .join(" · ")}
            </div>
          )}
          {r.address && <div style={{ fontSize: "9.5pt" }}>Address: {r.address}</div>}
          {r.hours && <div style={{ fontSize: "9.5pt" }}>Hours: {r.hours}</div>}
          {r.serviceArea && (
            <div style={{ fontSize: "9.5pt" }}>Service area: {r.serviceArea}</div>
          )}
          <div style={{ fontSize: "9.5pt" }}>
            Access:{" "}
            {r.accessMethod ? ACCESS_METHOD_LABELS[r.accessMethod] : "Contact for details"}
            {r.referralRequirement ? ` — ${r.referralRequirement}` : ""}
          </div>
          {r.eligibility && (
            <div style={{ fontSize: "9.5pt" }}>Eligibility: {r.eligibility}</div>
          )}
          {r.languageAccess && (
            <div style={{ fontSize: "9pt" }}>Languages: {r.languageAccess}</div>
          )}
          {r.disabilityAccess && (
            <div style={{ fontSize: "9pt" }}>Accessibility: {r.disabilityAccess}</div>
          )}
          {r.notes && <div style={{ fontSize: "9pt" }}>{r.notes}</div>}
          <div style={{ fontSize: "8pt" }}>
            Status {r.status.replace(/_/g, " ")} · Last verified {r.lastVerified} · {r.id}
          </div>
        </div>
      ))}
    </section>
  );
}

function accessBadgeClass(method?: HelpResource["accessMethod"]): string {
  switch (method) {
    case "walk-in":
      return "border-green-300 bg-green-50 text-green-800";
    case "referral":
      return "border-amber-300 bg-amber-50 text-amber-800";
    case "call-first":
    case "call-or-email":
      return "border-sky-300 bg-sky-50 text-sky-800";
    default:
      return "border-border bg-muted text-muted-foreground";
  }
}

function ResourcePanel({ resource }: { resource: HelpResource }) {
  const statusColor =
    resource.status === "VERIFIED"
      ? "text-green-700 border-green-200 bg-green-50"
      : resource.status === "NEEDS_UPDATE"
        ? "text-amber-700 border-amber-200 bg-amber-50"
        : "text-muted-foreground border-border bg-muted";

  return (
    <article className="py-5 sm:py-6">
      <div className="flex flex-wrap items-start gap-2">
        <span
          className={`font-mono text-[11px] border px-1.5 py-0.5 ${statusColor}`}
          aria-label={`Status: ${resource.status.replace(/_/g, " ")}`}
        >
          {resource.status.replace(/_/g, " ")}
        </span>
        {resource.accessMethod && (
          <span
            className={`font-mono text-[11px] border px-1.5 py-0.5 ${accessBadgeClass(resource.accessMethod)}`}
          >
            {ACCESS_METHOD_LABELS[resource.accessMethod]}
          </span>
        )}
        {resource.counties.slice(0, 3).map((c) => (
          <span
            key={c}
            className="text-[11px] text-muted-foreground border border-border px-1.5 py-0.5"
          >
            {c}
          </span>
        ))}
      </div>

      <h2 className="mt-2 font-serif text-lg leading-snug sm:text-xl">{resource.program}</h2>
      <div className="text-sm text-muted-foreground">{resource.organization}</div>

      {resource.serviceTypes.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {resource.serviceTypes.map((t) => (
            <span key={t} className="text-[11px] bg-muted px-2 py-0.5 text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Contact — mobile-first with large tap targets */}
      <div className="mt-3 flex flex-wrap gap-2">
        {resource.phone && (
          <a
            href={toTelHref(resource.phone)}
            className="inline-flex min-h-11 items-center border-2 border-[var(--stone-ink)] bg-[var(--stone-ink)] px-3 py-2 font-mono text-sm font-semibold text-[var(--stone-paper-light)] transition hover:bg-brick focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
            aria-label={`Call ${resource.organization} at ${resource.phone}`}
          >
            📞 {resource.phone}
          </a>
        )}
        {resource.email && (
          <a
            href={`mailto:${resource.email}`}
            className="inline-flex min-h-11 items-center border border-border bg-background px-3 py-2 text-sm text-brick hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
          >
            ✉︎ {resource.email}
          </a>
        )}
        {resource.textLine && (
          <span className="inline-flex min-h-11 items-center border border-border bg-background px-3 py-2 font-mono text-sm">
            {resource.textLine}
          </span>
        )}
      </div>

      <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
        {resource.website && (
          <div>
            <dt className="text-[11px] small-caps text-muted-foreground">Website</dt>
            <dd className="break-words">
              <a
                href={resource.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brick hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
              >
                {(() => {
                  try {
                    return new URL(resource.website).hostname + " ↗";
                  } catch {
                    return resource.website + " ↗";
                  }
                })()}
              </a>
            </dd>
          </div>
        )}
        {resource.address && (
          <div>
            <dt className="text-[11px] small-caps text-muted-foreground">Address</dt>
            <dd>{resource.address}</dd>
          </div>
        )}
        {resource.hours && (
          <div>
            <dt className="text-[11px] small-caps text-muted-foreground">Hours</dt>
            <dd>{resource.hours}</dd>
          </div>
        )}
        {resource.serviceArea && (
          <div>
            <dt className="text-[11px] small-caps text-muted-foreground">Service area</dt>
            <dd>{resource.serviceArea}</dd>
          </div>
        )}
        {resource.populations && resource.populations.length > 0 && (
          <div>
            <dt className="text-[11px] small-caps text-muted-foreground">Populations</dt>
            <dd>{resource.populations.join(", ")}</dd>
          </div>
        )}
        {resource.eligibility && (
          <div className="sm:col-span-2">
            <dt className="text-[11px] small-caps text-muted-foreground">Eligibility</dt>
            <dd>{resource.eligibility}</dd>
          </div>
        )}
        {resource.referralRequirement && (
          <div className="sm:col-span-2">
            <dt className="text-[11px] small-caps text-muted-foreground">Referral</dt>
            <dd>{resource.referralRequirement}</dd>
          </div>
        )}
        {resource.languageAccess && (
          <div>
            <dt className="text-[11px] small-caps text-muted-foreground">Languages</dt>
            <dd className="text-xs">{resource.languageAccess}</dd>
          </div>
        )}
        {resource.disabilityAccess && (
          <div>
            <dt className="text-[11px] small-caps text-muted-foreground">Access</dt>
            <dd className="text-xs">{resource.disabilityAccess}</dd>
          </div>
        )}
      </dl>

      {resource.notes && (
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{resource.notes}</p>
      )}

      <div className="mt-3 font-mono text-[10px] text-muted-foreground">
        Last verified: {resource.lastVerified} ·{" "}
        {resource.verificationSource.startsWith("http") ? (
          <a
            href={resource.verificationSource}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brick hover:underline"
          >
            {(() => {
              try {
                return new URL(resource.verificationSource).hostname;
              } catch {
                return resource.verificationSource;
              }
            })()}
          </a>
        ) : (
          <span>{resource.verificationSource}</span>
        )}{" "}
        · {resource.id}
      </div>
    </article>
>>>>>>> origin/main
  );
}
