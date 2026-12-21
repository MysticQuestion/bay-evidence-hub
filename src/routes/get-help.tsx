import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  HELP_RESOURCES,
  HELP_CATEGORY_LABELS,
  ACCESS_METHOD_LABELS,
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
          "Housing crisis, shelter, coordinated-entry, food, health, legal, and other verified service resources for Alameda, San Francisco, and Contra Costa counties.",
      },
    ],
  }),
  component: GetHelpPage,
});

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
  "Alameda",
  "San Francisco",
  "Contra Costa",
  "Regional",
  "Statewide",
];

const CORE_COUNTIES: Array<{
  county: Extract<HelpCounty, "Alameda" | "San Francisco" | "Contra Costa">;
  action: string;
  detail: string;
  phone?: string;
  text?: string;
  source: string;
  sourceLabel: string;
}> = [
  {
    county: "Alameda",
    action: "Call 211",
    detail:
      "Use 211 for housing, shelter, food, benefits, and coordinated-entry referrals. If 211 cannot be dialed, Alameda County 211 also publishes 1-888-886-9660.",
    phone: "211",
    source: "https://211alamedacounty.org/",
    sourceLabel: "211 Alameda County",
  },
  {
    county: "San Francisco",
    action: "Start with 311 or an HSH Access Point",
    detail:
      "San Francisco uses population-specific shelter and Coordinated Entry pathways. 311 can provide current shelter and street-service information; HSH Access Points connect people to housing services, shelter, and resources.",
    phone: "311",
    source: "https://www.sf.gov/street-care",
    sourceLabel: "SF.gov homeless services",
  },
  {
    county: "Contra Costa",
    action: "Call 211 or text HOPE to 20121",
    detail:
      "Contra Costa Coordinated Entry can be reached through 211, CARE Centers, or CORE outreach. CORE is not an emergency response service.",
    phone: "211",
    text: "HOPE → 20121",
    source: "https://www.cchealth.org/services-and-programs/homeless-services/get-help",
    sourceLabel: "Contra Costa Health",
  },
];

function toTelHref(display: string): string {
  const trimmed = display.trim();
  if (/^\d{3,4}$/.test(trimmed)) return `tel:${trimmed}`;
  // Keep an extension ("ext. 297", "x297") out of the dialed number; a comma pauses before dialing it.
  const [main, extension] = trimmed.split(/\s*(?:\bext\.?|\bextension|\bx(?=\s*\d))\s*/i);
  const digits = main.replace(/\D/g, "");
  const ext = extension ? extension.replace(/\D/g, "") : "";
  const suffix = ext ? `,${ext}` : "";
  if (!digits) return "";
  if (digits.length === 10) return `tel:+1${digits}${suffix}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}${suffix}`;
  return `tel:${digits}${suffix}`;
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
    ...(resource.serviceTypes ?? []),
    ...(resource.populations ?? []),
    ...resource.counties,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(needle);
}

function GetHelpPage() {
  const [selectedCategory, setSelectedCategory] = useState<HelpCategory | "all">("all");
  const [selectedCounty, setSelectedCounty] = useState<HelpCounty | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return HELP_RESOURCES.filter((resource) => {
      if (resource.status === "INACTIVE") return false;
      const categoryMatch = selectedCategory === "all" || resource.categories.includes(selectedCategory);
      const countyMatch =
        selectedCounty === "all" ||
        resource.counties.includes(selectedCounty) ||
        resource.counties.includes("Regional") ||
        resource.counties.includes("Statewide");
      return categoryMatch && countyMatch && resourceMatchesText(resource, query);
    });
  }, [selectedCategory, selectedCounty, query]);

  const filterSummary = useMemo(() => {
    const parts = [
      selectedCategory === "all" ? "All situations" : HELP_CATEGORY_LABELS[selectedCategory],
      selectedCounty === "all" ? "Core counties + regional resources" : `${selectedCounty} County`,
    ];
    if (query.trim()) parts.push(`Search: “${query.trim()}”`);
    return parts.join(" · ");
  }, [selectedCategory, selectedCounty, query]);

  return (
    <>
      <div className="print-hidden">
        <div className="bg-destructive px-4 py-3 text-center text-sm font-semibold text-destructive-foreground">
          <strong>
            In immediate danger, call <a href="tel:911" className="underline">911</a>.
          </strong>{" "}
          Mental health or suicide crisis: call or text <a href="tel:988" className="underline">988</a>.
        </div>

        <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
          <div className="mb-3 small-caps text-xs text-brick">Bay Evidence · Public service directory</div>
          <h1 className="font-serif text-4xl leading-tight sm:text-5xl">Get Help in the three-county coverage area</h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Start with your county. Bay Evidence currently prioritizes Alameda, San Francisco, and Contra Costa so the directory can be kept current rather than pretending to offer equally deep coverage everywhere.
          </p>
          <div className="mt-4 border border-brick-soft bg-brick-soft/40 p-4 text-xs leading-relaxed">
            <strong>Important:</strong> Bay Evidence is an independent research publication, not an emergency, shelter-placement, or case-management provider. Capacity, eligibility, hours, and intake rules change. <strong>Call before traveling and verify directly with the program.</strong>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-border border-l-4 border-l-[var(--brick)] bg-[var(--stone-paper-light)] p-4">
            <div className="text-xs leading-relaxed">
              <strong className="font-semibold text-foreground">
                Low battery, weak cellular signal, or out on street outreach tonight?
              </strong>{" "}
              <span className="text-muted-foreground">
                Switch to our fast text-only pocket card with 2-1-1 / CORE / 3-1-1 tap-to-call numbers,
                ADA shelter-denial scripts, and sweep property-protection steps.
              </span>
            </div>
            <Link
              to="/help-now"
              className="shrink-0 border border-primary bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              Open Help Tonight (/help-now) →
            </Link>
          </div>

          <section aria-labelledby="printable-field-guides" className="mt-6 border border-border bg-card p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="small-caps text-xs text-brick">Printable flyers & survival manual</div>
              <Link to="/flyers" className="text-xs font-semibold text-brick hover:underline">
                Open full flyers & guides library →
              </Link>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <a
                href="/downloads/bay-evidence-oakland-211-shelter-resources.pdf"
                download="Bay_Evidence_Oakland_211_Shelter_Resources_Flyer.pdf"
                className="border border-border bg-background p-3.5 text-sm transition hover:border-brick"
              >
                <span className="block font-mono text-[10px] uppercase text-brick">1-Page Flyer · Oakland</span>
                <strong className="mt-1 block font-serif text-lg">Oakland 2-1-1 Shelter Resources PDF ↓</strong>
              </a>
              <a
                href="/downloads/bay-evidence-shelter-emergency-quick-start-card-2026.pdf"
                download="Bay_Evidence_Shelter_Emergency_Quick_Start_Card_2026.pdf"
                className="border border-border bg-background p-3.5 text-sm transition hover:border-brick"
              >
                <span className="block font-mono text-[10px] uppercase text-brick">1-Page Card · 3 Counties</span>
                <strong className="mt-1 block font-serif text-lg">Emergency Shelter Route Card PDF ↓</strong>
              </a>
              <a
                href="/downloads/bay-evidence-homelessness-and-shelter-survival-guide-2026.pdf"
                download="Bay_Evidence_Homelessness_and_Shelter_Survival_Guide_2026.pdf"
                className="border border-border bg-background p-3.5 text-sm transition hover:border-brick"
              >
                <span className="block font-mono text-[10px] uppercase text-brick">76-Page Field Manual</span>
                <strong className="mt-1 block font-serif text-lg">Bay Area Shelter Survival Guide PDF ↓</strong>
              </a>
            </div>
          </section>

          <section aria-labelledby="county-start" className="mt-8">
            <div className="small-caps text-xs text-brick">County-first entry</div>
            <h2 id="county-start" className="mt-2 font-serif text-3xl">Choose the county where you need services</h2>
            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              {CORE_COUNTIES.map((item) => (
                <article key={item.county} className="border-t-2 border-[var(--stone-ink)] bg-[var(--stone-paper-light)] p-5">
                  <div className="small-caps text-xs text-brick">{item.county} County</div>
                  <h3 className="mt-3 font-serif text-2xl leading-tight">{item.action}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.phone && (
                      <a href={`tel:${item.phone}`} className="inline-flex min-h-11 items-center border-2 border-[var(--stone-ink)] bg-[var(--stone-ink)] px-4 py-2 font-semibold text-[var(--stone-paper-light)]">
                        Call {item.phone}
                      </a>
                    )}
                    {item.text && <span className="inline-flex min-h-11 items-center border border-border px-4 py-2 font-mono text-xs">Text {item.text}</span>}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCounty(item.county);
                        setQuery("");
                      }}
                      className="inline-flex min-h-11 items-center border border-border px-4 py-2 text-sm font-semibold hover:border-brick hover:text-brick"
                    >
                      Show {item.county} resources
                    </button>
                  </div>
                  <a href={item.source} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-xs font-semibold text-brick hover:underline">
                    Official source: {item.sourceLabel} ↗
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="access-legend" className="mt-8 border-y border-border py-5 text-xs">
            <h2 id="access-legend" className="small-caps text-xs text-brick">How access labels work</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <p><strong>Walk-in:</strong> visit during posted hours; no referral listed.</p>
              <p><strong>Call first:</strong> phone before traveling.</p>
              <p><strong>Call or email:</strong> contact the program directly for intake.</p>
              <p><strong>Referral:</strong> a case manager, hospital, coordinated-entry program, or other provider must refer you.</p>
            </div>
          </section>

          <div className="mt-8 grid gap-7 lg:grid-cols-[15rem_1fr]">
            <aside aria-label="Filter resources" className="space-y-6">
              <div>
                <label htmlFor="county-filter" className="mb-2 block small-caps text-xs text-brick">County</label>
                <select
                  id="county-filter"
                  value={selectedCounty}
                  onChange={(event) => setSelectedCounty(event.target.value as HelpCounty | "all")}
                  className="min-h-11 w-full border border-border bg-background p-2 text-sm"
                >
                  <option value="all">All core counties</option>
                  {COUNTY_OPTIONS.map((county) => <option key={county} value={county}>{county}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="help-search" className="mb-2 block small-caps text-xs text-brick">Search</label>
                <input
                  id="help-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Organization, service, city…"
                  className="min-h-11 w-full border border-border bg-background p-2 text-sm"
                />
              </div>

              <div>
                <div className="mb-2 small-caps text-xs text-brick">Situation</div>
                <nav aria-label="Situation filters" className="grid gap-1">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className={`min-h-11 px-3 py-2 text-left text-sm ${selectedCategory === "all" ? "bg-brick text-primary-foreground" : "border border-border hover:bg-muted"}`}
                  >
                    All situations
                  </button>
                  {SITUATION_FILTERS.map(({ label, category }) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`min-h-11 px-3 py-2 text-left text-sm ${selectedCategory === category ? "bg-brick text-primary-foreground" : "border border-border hover:bg-muted"}`}
                    >
                      {label}
                    </button>
                  ))}
                </nav>
              </div>
            </aside>

            <section aria-labelledby="resource-results">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div id="resource-results" aria-live="polite" className="text-sm text-muted-foreground">
                  {filtered.length} resource{filtered.length === 1 ? "" : "s"}
                  {selectedCounty !== "all" ? <> in <em>{selectedCounty}</em></> : null}
                  {selectedCategory !== "all" ? <> for <em>{HELP_CATEGORY_LABELS[selectedCategory]}</em></> : null}
                </div>
                {filtered.length > 0 && (
                  <button type="button" onClick={() => window.print()} className="inline-flex min-h-11 items-center border border-border px-4 py-2 text-sm font-semibold hover:border-brick hover:text-brick">
                    Print / download directory
                  </button>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="border border-border p-6 text-sm text-muted-foreground">
                  No verified resources match this selection. Clear the filters, choose another core county, or call the county entry point above for current routing.
                </div>
              ) : (
                <ul className="divide-y divide-border border-y border-border" role="list">
                  {filtered.map((resource) => (
                    <li key={resource.id}><ResourcePanel resource={resource} /></li>
                  ))}
                </ul>
              )}

              <div className="mt-8 border border-border p-4 text-xs leading-relaxed text-muted-foreground">
                <div className="small-caps mb-2 text-brick">Data status</div>
                <p>Availability changes frequently. Every listing includes its verification state and date; records marked <span className="font-mono">NEEDS_UPDATE</span> should not be relied upon without direct confirmation.</p>
                <p className="mt-2">Suggest a service or correction through the <Link to="/contribute" className="text-brick hover:underline">community input form</Link> or email <a href="mailto:editor@bayevidence.com" className="text-brick hover:underline">editor@bayevidence.com</a>.</p>
              </div>
            </section>
          </div>
        </main>
      </div>

      <DirectoryPrintSheet resources={filtered} filterSummary={filterSummary} />
    </>
  );
}

function DirectoryPrintSheet({ resources, filterSummary }: { resources: HelpResource[]; filterSummary: string }) {
  return (
    <section className="print-sheet" aria-hidden="true">
      <div className="print-head">
        <div style={{ fontSize: "8pt", letterSpacing: "0.08em", textTransform: "uppercase" }}>Bay Evidence · bayevidence.com</div>
        <h1 style={{ fontSize: "18pt", margin: "3pt 0" }}>Three-county help directory</h1>
        <div style={{ fontSize: "9pt" }}>{filterSummary} · {resources.length} listing{resources.length === 1 ? "" : "s"} · Printed {new Date().toISOString().slice(0, 10)}</div>
      </div>
      <div className="print-note">
        <strong>Emergency:</strong> call 911. Mental health or suicide crisis: call or text 988. For non-emergency housing and shelter routing, start with the county entry points on bayevidence.com/get-help. Capacity and hours change frequently; call before traveling. Bay Evidence is an independent research publication, not a service provider.
      </div>
      {resources.map((resource) => (
        <div key={resource.id} className="print-entry">
          <div style={{ fontWeight: 700, fontSize: "11pt" }}>{resource.program}</div>
          <div style={{ fontSize: "9.5pt" }}>{resource.organization}</div>
          <div style={{ fontSize: "9.5pt" }}>
            {[resource.phone ? `Phone: ${resource.phone}` : null, resource.email ? `Email: ${resource.email}` : null, resource.textLine ? `Text: ${resource.textLine}` : null, resource.website ? `Web: ${resource.website}` : null].filter(Boolean).join(" · ")}
          </div>
          {resource.address && <div style={{ fontSize: "9.5pt" }}>Address: {resource.address}</div>}
          {resource.hours && <div style={{ fontSize: "9.5pt" }}>Hours: {resource.hours}</div>}
          {resource.serviceArea && <div style={{ fontSize: "9.5pt" }}>Service area: {resource.serviceArea}</div>}
          <div style={{ fontSize: "9.5pt" }}>Access: {resource.accessMethod ? ACCESS_METHOD_LABELS[resource.accessMethod] : "Contact for details"}{resource.referralRequirement ? ` — ${resource.referralRequirement}` : ""}</div>
          {resource.eligibility && <div style={{ fontSize: "9.5pt" }}>Eligibility: {resource.eligibility}</div>}
          <div style={{ fontSize: "8pt" }}>Status {resource.status.replace(/_/g, " ")} · Last verified {resource.lastVerified} · {resource.id}</div>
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
  const statusClass =
    resource.status === "VERIFIED"
      ? "text-green-700 border-green-200 bg-green-50"
      : resource.status === "NEEDS_UPDATE"
        ? "text-amber-700 border-amber-200 bg-amber-50"
        : "text-muted-foreground border-border bg-muted";

  return (
    <article className="py-5 sm:py-6">
      <div className="flex flex-wrap items-start gap-2">
        <span className={`border px-1.5 py-0.5 font-mono text-[11px] ${statusClass}`}>{resource.status.replace(/_/g, " ")}</span>
        {resource.accessMethod && <span className={`border px-1.5 py-0.5 font-mono text-[11px] ${accessBadgeClass(resource.accessMethod)}`}>{ACCESS_METHOD_LABELS[resource.accessMethod]}</span>}
        {resource.counties.slice(0, 3).map((county) => <span key={county} className="border border-border px-1.5 py-0.5 text-[11px] text-muted-foreground">{county}</span>)}
      </div>

      <h3 className="mt-2 font-serif text-xl leading-snug">{resource.program}</h3>
      <div className="text-sm text-muted-foreground">{resource.organization}</div>

      {resource.serviceTypes.length > 0 && <div className="mt-2 flex flex-wrap gap-1">{resource.serviceTypes.map((type) => <span key={type} className="bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{type}</span>)}</div>}

      <div className="mt-3 flex flex-wrap gap-2">
        {resource.phone && <a href={toTelHref(resource.phone)} className="inline-flex min-h-11 items-center border-2 border-[var(--stone-ink)] bg-[var(--stone-ink)] px-3 py-2 font-mono text-sm font-semibold text-[var(--stone-paper-light)]">Call {resource.phone}</a>}
        {resource.email && <a href={`mailto:${resource.email}`} className="inline-flex min-h-11 items-center border border-border px-3 py-2 text-sm text-brick hover:underline">{resource.email}</a>}
        {resource.textLine && <span className="inline-flex min-h-11 items-center border border-border px-3 py-2 font-mono text-sm">{resource.textLine}</span>}
      </div>

      <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
        {resource.website && <div><dt className="small-caps text-[11px] text-muted-foreground">Website</dt><dd><a href={resource.website} target="_blank" rel="noopener noreferrer" className="break-all text-brick hover:underline">{resource.website} ↗</a></dd></div>}
        {resource.address && <div><dt className="small-caps text-[11px] text-muted-foreground">Address</dt><dd>{resource.address}</dd></div>}
        {resource.hours && <div><dt className="small-caps text-[11px] text-muted-foreground">Hours</dt><dd>{resource.hours}</dd></div>}
        {resource.serviceArea && <div><dt className="small-caps text-[11px] text-muted-foreground">Service area</dt><dd>{resource.serviceArea}</dd></div>}
        {resource.eligibility && <div className="sm:col-span-2"><dt className="small-caps text-[11px] text-muted-foreground">Eligibility</dt><dd>{resource.eligibility}</dd></div>}
        {resource.referralRequirement && <div className="sm:col-span-2"><dt className="small-caps text-[11px] text-muted-foreground">Referral</dt><dd>{resource.referralRequirement}</dd></div>}
      </dl>

      {resource.notes && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{resource.notes}</p>}
      <div className="mt-3 font-mono text-[10px] text-muted-foreground">Last verified: {resource.lastVerified} · {resource.verificationSource.startsWith("http") ? <a href={resource.verificationSource} target="_blank" rel="noopener noreferrer" className="text-brick hover:underline">source ↗</a> : resource.verificationSource} · {resource.id}</div>
    </article>
  );
}
