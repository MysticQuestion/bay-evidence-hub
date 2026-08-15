import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/editorial";
import {
  ACCESS_METHOD_LABELS,
  HELP_CATEGORY_LABELS,
  HELP_RESOURCES,
  type HelpCategory,
  type HelpCounty,
  type HelpResource,
} from "@/lib/help/resources";

export const Route = createFileRoute("/get-help")({
  head: () => ({
    meta: [
      { title: "Get Help · Bay Evidence" },
      {
        name: "description",
        content:
          "Verified and clearly labeled Bay Area crisis lines, coordinated entry, shelter, housing prevention, food, health, legal, reentry, and specialized assistance — filterable by county, situation, and access method.",
      },
    ],
  }),
  component: GetHelpPage,
});

const NEED_PATHS = [
  {
    id: "emergency",
    label: "Immediate danger or urgent medical emergency",
    action: "Call 911.",
    note: "Bay Evidence is not an emergency response provider and does not monitor this page as a crisis channel. For mental health crisis support, call or text 988.",
    cta: "Call 911",
  },
  {
    id: "referrals",
    label: "I need housing, shelter, food, health, or utility referrals",
    action: "Start with 211.",
    note: "Local availability and hours change. Confirm current eligibility and availability before traveling.",
    cta: "Call 211",
  },
  {
    id: "at-risk",
    label: "I am at risk of losing housing",
    action: "Start with prevention, legal-aid, and rental-assistance resources.",
    note: "Prevention assistance, tenant protections, legal aid, and rental assistance differ by jurisdiction and funding cycle.",
    cta: "Show at-risk resources",
  },
  {
    id: "county",
    label: "I need a current county-specific entry point",
    action: "Use the county filters here or open a county room.",
    note: "Bay Evidence publishes phone numbers only when they have been checked against an authoritative source and carry a visible verification date.",
    cta: "Open county rooms",
  },
] as const;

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

const ACCESS_OPTIONS = ["walk-in", "call-first", "call-or-email", "referral", "varies"] as const;

type AccessFilter = "all" | (typeof ACCESS_OPTIONS)[number];

const COUNTY_ROOM_SLUGS: Partial<Record<HelpCounty, string>> = {
  Alameda: "alameda",
  "Contra Costa": "contra-costa",
  Marin: "marin",
  Napa: "napa",
  "San Francisco": "san-francisco",
  "San Mateo": "san-mateo",
  "Santa Clara": "santa-clara",
  Solano: "solano",
  Sonoma: "sonoma",
};

function toTelHref(display: string): string {
  const trimmed = display.trim();
  if (/^\d{3,4}$/.test(trimmed)) return `tel:${trimmed}`;
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  return `tel:${digits}`;
}

function resourceMatchesText(resource: HelpResource, query: string): boolean {
  if (!query) return true;
  const needle = query.toLowerCase();
  const haystack = [
    resource.organization,
    resource.program,
    resource.serviceArea ?? "",
    resource.address ?? "",
    resource.notes ?? "",
    resource.eligibility ?? "",
    resource.referralRequirement ?? "",
    resource.languageAccess ?? "",
    resource.disabilityAccess ?? "",
    ...(resource.serviceTypes ?? []),
    ...(resource.populations ?? []),
    ...resource.counties,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(needle);
}

function matchesCounty(resource: HelpResource, county: HelpCounty | "all"): boolean {
  if (county === "all") return true;
  if (resource.counties.includes(county)) return true;
  if (county === "Regional" || county === "Statewide") return false;
  return resource.counties.includes("Regional") || resource.counties.includes("Statewide");
}

function hostnameLabel(value: string): string {
  try {
    return new URL(value).hostname;
  } catch {
    return value;
  }
}

function GetHelpPage() {
  const [selectedCategory, setSelectedCategory] = useState<HelpCategory | "all">("all");
  const [selectedCounty, setSelectedCounty] = useState<HelpCounty | "all">("all");
  const [selectedAccess, setSelectedAccess] = useState<AccessFilter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return HELP_RESOURCES.filter((resource) => {
      if (resource.status === "INACTIVE") return false;
      const categoryMatch =
        selectedCategory === "all" || resource.categories.includes(selectedCategory);
      const countyMatch = matchesCounty(resource, selectedCounty);
      const accessMatch =
        selectedAccess === "all" || resource.accessMethod === selectedAccess;
      return categoryMatch && countyMatch && accessMatch && resourceMatchesText(resource, query);
    });
  }, [selectedAccess, selectedCategory, selectedCounty, query]);

  const filterSummary = useMemo(() => {
    const parts: string[] = [];
    parts.push(
      selectedCategory === "all" ? "All situations" : HELP_CATEGORY_LABELS[selectedCategory],
    );
    parts.push(selectedCounty === "all" ? "All counties" : selectedCounty);
    parts.push(
      selectedAccess === "all" ? "All access methods" : ACCESS_METHOD_LABELS[selectedAccess],
    );
    if (query.trim()) parts.push(`Search: “${query.trim()}”`);
    return parts.join(" · ");
  }, [query, selectedAccess, selectedCategory, selectedCounty]);

  const latestVerified = useMemo(
    () =>
      HELP_RESOURCES.reduce(
        (latest, resource) => (resource.lastVerified > latest ? resource.lastVerified : latest),
        HELP_RESOURCES[0]?.lastVerified ?? "",
      ),
    [],
  );

  const countyRoomSlug =
    selectedCounty === "all" ? undefined : COUNTY_ROOM_SLUGS[selectedCounty];
  const printedOn = new Date().toISOString().slice(0, 10);

  function jumpToDirectory() {
    document.getElementById("help-directory")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function clearFilters() {
    setSelectedCategory("all");
    setSelectedCounty("all");
    setSelectedAccess("all");
    setQuery("");
  }

  return (
    <>
      <div className="print-hidden">
        <PageHeader
          eyebrow="Direct assistance"
          title="Get Help"
          lede="Verified and clearly labeled Bay Area crisis lines, coordinated entry, shelter, housing prevention, food, health, legal, reentry, and specialized assistance — filterable by county, situation, and access method."
        />

        <main className="mx-auto max-w-7xl space-y-14 px-6 py-10">
          <section className="help-ribbon grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="evidence-stamp evidence-stamp-help">HELP RESOURCE · VERIFIED DIRECTORY</div>
              <h2 className="mt-4 font-serif text-3xl">A human starting point: call 211.</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/80">
                For housing, shelter, food, benefits, health, and utility referrals, 211 is
                usually the fastest first step. Bay Evidence verifies direct-help records and
                labels their freshness, but program capacity and hours still change quickly.
              </p>
              <p className="provenance-line mt-3">
                Bay Evidence is a research and accountability institution, not a service
                provider. Always confirm access details with the program before traveling.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href="tel:211" className="help-call-button" aria-label="Call 211">
                Call 211
              </a>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("navigation");
                  setSelectedCounty("all");
                  setSelectedAccess("all");
                  setQuery("");
                  jumpToDirectory();
                }}
                className="signal-button-secondary"
              >
                See verified intake lines
              </button>
            </div>
          </section>

          <section aria-labelledby="need-paths-heading">
            <div className="small-caps text-xs text-brick">Choose the problem you are trying to solve</div>
            <h2 id="need-paths-heading" className="mt-2 font-serif text-3xl">
              Four fast entry points
            </h2>
            <div className="mt-5 grid gap-px border border-border bg-border md:grid-cols-2">
              {NEED_PATHS.map((path, index) => (
                <article key={path.id} className="bg-background p-6">
                  <div className="font-mono text-[10px] text-muted-foreground">
                    PATH {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-2 font-serif text-2xl leading-snug">{path.label}</h3>
                  <p className="mt-4 text-base font-semibold text-brick">{path.action}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{path.note}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {path.id === "emergency" && (
                      <>
                        <a href="tel:911" className="signal-button">
                          {path.cta}
                        </a>
                        <a href="tel:988" className="signal-button-secondary">
                          Call or text 988
                        </a>
                      </>
                    )}
                    {path.id === "referrals" && (
                      <>
                        <a href="tel:211" className="signal-button">
                          {path.cta}
                        </a>
                        <a
                          href="https://www.211.org/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="signal-button-secondary"
                        >
                          Visit 211.org ↗
                        </a>
                      </>
                    )}
                    {path.id === "at-risk" && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory("at-risk");
                          setSelectedCounty("all");
                          setSelectedAccess("all");
                          setQuery("");
                          jumpToDirectory();
                        }}
                        className="signal-button"
                      >
                        {path.cta}
                      </button>
                    )}
                    {path.id === "county" && (
                      <>
                        <Link to="/counties" className="signal-button-secondary">
                          {path.cta}
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            clearFilters();
                            jumpToDirectory();
                          }}
                          className="signal-button"
                        >
                          Browse directory below
                        </button>
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="help-directory" aria-labelledby="help-directory-heading">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="small-caps text-xs text-brick">Verified direct resources</div>
                <h2 id="help-directory-heading" className="mt-2 font-serif text-3xl">
                  Current assistance records
                </h2>
              </div>
              <div className="text-left lg:text-right">
                <div className="font-mono text-xs text-muted-foreground">
                  Latest verification in this dataset: {latestVerified}
                </div>
                <div className="provenance-line mt-2">{filterSummary}</div>
              </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[18rem_1fr]">
              <aside className="civic-signal-panel p-6" aria-label="Filter resources">
                <div className="small-caps text-xs text-brick">Directory tools</div>
                <div className="mt-2 font-serif text-2xl">Filter by need, place, and intake method.</div>

                <div className="mt-6 space-y-5">
                  <div>
                    <label htmlFor="search" className="mb-2 block small-caps text-xs text-brick">
                      Search
                    </label>
                    <input
                      id="search"
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Organization, service, city, population…"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="county-filter" className="mb-2 block small-caps text-xs text-brick">
                      County
                    </label>
                    <select
                      id="county-filter"
                      value={selectedCounty}
                      onChange={(event) =>
                        setSelectedCounty(event.target.value as HelpCounty | "all")
                      }
                      className="form-input"
                    >
                      <option value="all">All counties</option>
                      {COUNTY_OPTIONS.map((county) => (
                        <option key={county} value={county}>
                          {county}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="access-filter" className="mb-2 block small-caps text-xs text-brick">
                      Access method
                    </label>
                    <select
                      id="access-filter"
                      value={selectedAccess}
                      onChange={(event) =>
                        setSelectedAccess(event.target.value as AccessFilter)
                      }
                      className="form-input"
                    >
                      <option value="all">All access methods</option>
                      {ACCESS_OPTIONS.map((method) => (
                        <option key={method} value={method}>
                          {ACCESS_METHOD_LABELS[method]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="mb-2 small-caps text-xs text-brick">Situation</div>
                    <nav aria-label="Situation filters" className="flex flex-wrap gap-2 lg:block">
                      <button
                        type="button"
                        onClick={() => setSelectedCategory("all")}
                        className={`min-h-11 rounded-none px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick lg:mb-1 lg:block lg:w-full lg:text-left ${
                          selectedCategory === "all"
                            ? "bg-brick text-primary-foreground"
                            : "border border-border text-foreground hover:bg-muted"
                        }`}
                      >
                        All situations
                      </button>
                      {SITUATION_FILTERS.map(({ label, category }) => (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setSelectedCategory(category)}
                          className={`min-h-11 rounded-none px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick lg:mb-1 lg:block lg:w-full lg:text-left ${
                            selectedCategory === category
                              ? "bg-brick text-primary-foreground"
                              : "border border-border text-foreground hover:bg-muted"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>

                <div className="mt-6 space-y-3 border-t border-border pt-5 text-sm text-foreground/80">
                  <div className="small-caps text-xs text-brick">Access label guide</div>
                  <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground">
                    <li>
                      <strong>Walk-in</strong>: visit during posted hours without a referral.
                    </li>
                    <li>
                      <strong>Call first</strong>: confirm space, hours, or intake before traveling.
                    </li>
                    <li>
                      <strong>Call or email</strong>: remote intake or referral request.
                    </li>
                    <li>
                      <strong>Referral</strong>: a case manager, hospital, or coordinated-entry system must place you.
                    </li>
                  </ul>
                </div>
              </aside>

              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div aria-live="polite" aria-atomic="true" className="text-sm text-muted-foreground">
                    {filtered.length === 0
                      ? "No resources found for this selection."
                      : `${filtered.length} resource${filtered.length !== 1 ? "s" : ""}`}
                    {selectedCategory !== "all" && (
                      <>
                        {" "}for <em>{HELP_CATEGORY_LABELS[selectedCategory]}</em>
                      </>
                    )}
                    {selectedCounty !== "all" && (
                      <>
                        {" "}in <em>{selectedCounty}</em>
                      </>
                    )}
                    {selectedAccess !== "all" && (
                      <>
                        {" "}via <em>{ACCESS_METHOD_LABELS[selectedAccess]}</em>
                      </>
                    )}
                    {query && (
                      <>
                        {" "}matching <em>&ldquo;{query}&rdquo;</em>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {countyRoomSlug && selectedCounty !== "all" && (
                      <Link
                        to="/counties/$slug"
                        params={{ slug: countyRoomSlug }}
                        className="signal-button-secondary"
                      >
                        Open {selectedCounty} room
                      </Link>
                    )}
                    <Link to="/counties" className="signal-button-secondary">
                      All county rooms
                    </Link>
                    {filtered.length > 0 && (
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="signal-button"
                        aria-label={`Print or download a PDF of these ${filtered.length} resources`}
                      >
                        Print / download directory
                      </button>
                    )}
                  </div>
                </div>

                {filtered.length === 0 ? (
                  <div className="border border-border p-6 text-sm text-muted-foreground">
                    <p>No verified resources match this selection.</p>
                    <p className="mt-2 leading-relaxed">
                      Try broader filters, call <a href="tel:211" className="text-brick hover:underline">211</a>, or{" "}
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="text-brick hover:underline"
                      >
                        clear filters
                      </button>
                      .
                    </p>
                    {countyRoomSlug && selectedCounty !== "all" && (
                      <p className="mt-2 leading-relaxed">
                        For local system context, open the{" "}
                        <Link
                          to="/counties/$slug"
                          params={{ slug: countyRoomSlug }}
                          className="text-brick hover:underline"
                        >
                          {selectedCounty} county room
                        </Link>
                        .
                      </p>
                    )}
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

                <div className="mt-8 civic-signal-panel p-6">
                  <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
                    <div>
                      <div className="small-caps text-xs text-brick">Resource standard</div>
                      <h3 className="mt-2 font-serif text-3xl">A resource listing is a data record.</h3>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                        These records should expose service area, eligibility, hours,
                        language access, disability access, household rules where relevant,
                        intake method, verification source, and last-checked date.
                      </p>
                      <p className="provenance-line mt-4">
                        Latest verification in this dataset: {latestVerified}
                      </p>
                    </div>
                    <div>
                      <div className="small-caps text-xs text-brick">Found something wrong?</div>
                      <h3 className="mt-2 font-serif text-3xl">
                        Report a changed number, closure, or access barrier.
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                        Resource corrections belong in the moderated Community Evidence Desk.
                        They do not silently overwrite the previous record.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <Link to="/community-input" className="signal-button">
                          Report a change
                        </Link>
                        <Link to="/counties" className="signal-button-secondary">
                          Browse county rooms
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <DirectoryPrintSheet
        resources={filtered}
        filterSummary={filterSummary}
        printedOn={printedOn}
      />
    </>
  );
}

function DirectoryPrintSheet({
  resources,
  filterSummary,
  printedOn,
}: {
  resources: HelpResource[];
  filterSummary: string;
  printedOn: string;
}) {
  return (
    <section className="print-sheet" aria-hidden="true">
      <div className="print-head">
        <div style={{ fontSize: "8pt", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          Bay Evidence · bay-evidence-hub.lovable.app
        </div>
        <h1 style={{ margin: "3pt 0", fontSize: "18pt" }}>Bay Area help directory</h1>
        <div style={{ fontSize: "9pt" }}>
          {filterSummary} · {resources.length} listing{resources.length !== 1 ? "s" : ""} · Printed {printedOn}
        </div>
      </div>

      <div className="print-note">
        <strong>Emergency:</strong> call 911. Mental health crisis: call or text 988. For
        housing, shelter, food, and benefits referrals, start with <strong>211</strong>.
        <br />
        Capacity and hours change frequently — <strong>call before traveling</strong> and
        verify with the program. Bay Evidence is a research institution, not a service
        provider; listing is not endorsement.
      </div>

      {resources.map((resource) => (
        <div key={resource.id} className="print-entry">
          <div style={{ fontSize: "11pt", fontWeight: 700 }}>{resource.program}</div>
          <div style={{ fontSize: "9.5pt" }}>{resource.organization}</div>
          {(resource.phone || resource.email || resource.textLine || resource.website) && (
            <div style={{ fontSize: "9.5pt" }}>
              {[
                resource.phone ? `Phone: ${resource.phone}` : null,
                resource.email ? `Email: ${resource.email}` : null,
                resource.textLine ? `Text: ${resource.textLine}` : null,
                resource.website ? `Web: ${resource.website}` : null,
              ]
                .filter(Boolean)
                .join(" · ")}
            </div>
          )}
          {resource.address && <div style={{ fontSize: "9.5pt" }}>Address: {resource.address}</div>}
          {resource.hours && <div style={{ fontSize: "9.5pt" }}>Hours: {resource.hours}</div>}
          {resource.serviceArea && (
            <div style={{ fontSize: "9.5pt" }}>Service area: {resource.serviceArea}</div>
          )}
          <div style={{ fontSize: "9.5pt" }}>
            Access: {resource.accessMethod ? ACCESS_METHOD_LABELS[resource.accessMethod] : "Contact for details"}
            {resource.referralRequirement ? ` — ${resource.referralRequirement}` : ""}
          </div>
          {resource.eligibility && (
            <div style={{ fontSize: "9.5pt" }}>Eligibility: {resource.eligibility}</div>
          )}
          {resource.languageAccess && (
            <div style={{ fontSize: "9pt" }}>Languages: {resource.languageAccess}</div>
          )}
          {resource.disabilityAccess && (
            <div style={{ fontSize: "9pt" }}>Accessibility: {resource.disabilityAccess}</div>
          )}
          {resource.notes && <div style={{ fontSize: "9pt" }}>{resource.notes}</div>}
          <div style={{ fontSize: "8pt" }}>
            Status {resource.status.replaceAll("_", " ")} · Last verified {resource.lastVerified} · {resource.id}
          </div>
        </div>
      ))}
    </section>
  );
}

function ResourcePanel({ resource }: { resource: HelpResource }) {
  const statusClass = resource.status === "VERIFIED" ? "evidence-stamp-help" : "";

  return (
    <article className="grid gap-5 py-7 lg:grid-cols-[12rem_1fr]">
      <div>
        <div className={`evidence-stamp ${statusClass}`}>{resource.status.replaceAll("_", " ")}</div>
        {resource.accessMethod && (
          <div className="mt-3 small-caps text-xs text-brick">
            {ACCESS_METHOD_LABELS[resource.accessMethod]}
          </div>
        )}
        <div className="mt-3 flex flex-wrap gap-1">
          {resource.counties.map((county) => (
            <span
              key={county}
              className="border border-border px-2 py-0.5 text-[11px] text-muted-foreground"
            >
              {county}
            </span>
          ))}
        </div>
        <div className="provenance-line mt-4">Last verified {resource.lastVerified}</div>
        <div className="mt-1 font-mono text-[10px] text-muted-foreground">{resource.id}</div>
      </div>

      <div>
        <h3 className="font-serif text-2xl leading-snug">{resource.program}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{resource.organization}</p>

        {resource.serviceTypes.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {resource.serviceTypes.map((serviceType) => (
              <span
                key={serviceType}
                className="bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
              >
                {serviceType}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-3">
          {resource.phone && (
            <a href={toTelHref(resource.phone)} className="signal-button">
              Call {resource.phone}
            </a>
          )}
          {resource.email && (
            <a href={`mailto:${resource.email}`} className="signal-button-secondary">
              Email intake
            </a>
          )}
          {resource.website && (
            <a
              href={resource.website}
              target="_blank"
              rel="noopener noreferrer"
              className="signal-button-secondary"
            >
              Visit site ↗
            </a>
          )}
        </div>

        <dl className="mt-5 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          {resource.hours && <ResourceField label="Hours" value={resource.hours} />}
          {resource.serviceArea && <ResourceField label="Service area" value={resource.serviceArea} />}
          {resource.address && <ResourceField label="Address" value={resource.address} />}
          {resource.populations && resource.populations.length > 0 && (
            <ResourceField label="Populations" value={resource.populations.join(", ")} />
          )}
          {resource.eligibility && (
            <ResourceField
              label="Eligibility"
              value={resource.eligibility}
              className="sm:col-span-2"
            />
          )}
          {resource.referralRequirement && (
            <ResourceField
              label="Referral"
              value={resource.referralRequirement}
              className="sm:col-span-2"
            />
          )}
          {resource.languageAccess && (
            <ResourceField label="Languages" value={resource.languageAccess} />
          )}
          {resource.disabilityAccess && (
            <ResourceField label="Accessibility" value={resource.disabilityAccess} />
          )}
        </dl>

        {resource.notes && (
          <p className="mt-4 text-sm leading-relaxed text-foreground/80">{resource.notes}</p>
        )}

        <div className="provenance-line mt-4">
          Verification source:{" "}
          {resource.verificationSource.startsWith("http") ? (
            <a
              href={resource.verificationSource}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brick hover:underline"
            >
              {hostnameLabel(resource.verificationSource)} ↗
            </a>
          ) : (
            <span>{resource.verificationSource}</span>
          )}
        </div>
      </div>
    </article>
  );
}

function ResourceField({
  label,
  value,
  className = "",
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="small-caps text-[10px] text-muted-foreground">{label}</dt>
      <dd className="mt-1 leading-relaxed text-foreground/85">{value}</dd>
    </div>
  );
}
