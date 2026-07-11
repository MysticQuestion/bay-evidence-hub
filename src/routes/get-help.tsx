import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import {
  HELP_RESOURCES,
  HELP_CATEGORY_LABELS,
  type HelpCategory,
  type HelpCounty,
} from "@/lib/help/resources";
import { BAY_AREA_COUNTIES } from "@/lib/community/submission-schema";

export const Route = createFileRoute("/get-help")({
  head: () => ({
    meta: [
      { title: "Get Help · Bay Evidence" },
      {
        name: "description",
        content:
          "Bay Area housing crisis resources, emergency lines, shelter access, rental assistance, food, health, and specialized services — organized by county and situation.",
      },
    ],
  }),
  component: GetHelpPage,
});

const SITUATION_FILTERS: Array<{ label: string; category: HelpCategory }> = [
  { label: "Immediate danger", category: "immediate-danger" },
  { label: "Currently unsheltered", category: "housing-crisis" },
  { label: "At risk of losing housing", category: "at-risk" },
  { label: "Food and material needs", category: "food-material" },
  { label: "Health crisis", category: "health" },
  { label: "Mental health / substance use", category: "behavioral-health" },
  { label: "Domestic violence", category: "domestic-violence" },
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

function GetHelpPage() {
  const [selectedCategory, setSelectedCategory] = useState<HelpCategory | "all">("all");
  const [selectedCounty, setSelectedCounty] = useState<HelpCounty | "all">("all");

  const filtered = useMemo(() => {
    return HELP_RESOURCES.filter((r) => {
      if (r.status === "INACTIVE") return false;
      const categoryMatch = selectedCategory === "all" || r.categories.includes(selectedCategory);
      const countyMatch =
        selectedCounty === "all" ||
        r.counties.includes(selectedCounty) ||
        r.counties.includes("Regional") ||
        r.counties.includes("Statewide");
      return categoryMatch && countyMatch;
    });
  }, [selectedCategory, selectedCounty]);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Emergency banner */}
      <div className="bg-destructive px-6 py-3 text-center text-sm font-semibold text-destructive-foreground">
        <strong>If you or someone is in immediate danger, call 911.</strong> For mental health
        crisis, call or text{" "}
        <a href="tel:988" className="underline hover:no-underline">
          988
        </a>
        .
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 py-12">
        <div className="mb-4 small-caps text-xs text-brick">Bay Evidence · Get Help</div>
        <h1 className="font-serif text-4xl leading-tight">Get Help</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Bay Area crisis lines, shelter access points, rental assistance, food, health, and
          specialized services — organized by county and situation.
        </p>

        <div className="mt-3 rounded-none border border-brick-soft bg-brick-soft/40 p-4 text-xs leading-relaxed">
          <strong>Important:</strong> Bay Evidence is a research and accountability institution, not
          an emergency response provider. We cannot guarantee that any listed resource is currently
          available, accepting clients, or has capacity. Hours and eligibility change frequently.{" "}
          <strong>Call before traveling. Verify availability directly with the program.</strong> All
          records include a last-verified date.
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[14rem_1fr]">
          {/* Filters sidebar */}
          <aside aria-label="Filter resources">
            <div className="mb-6">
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
            </div>

            <div>
              <div className="mb-2 small-caps text-xs text-brick">Situation</div>
              <nav aria-label="Situation filters">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`mb-1 block w-full text-left px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick ${
                    selectedCategory === "all"
                      ? "bg-brick text-primary-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  All situations
                </button>
                {SITUATION_FILTERS.map(({ label, category }) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`mb-0.5 block w-full text-left px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick ${
                      selectedCategory === category
                        ? "bg-brick text-primary-foreground"
                        : "text-foreground hover:bg-muted"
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
            <div
              aria-live="polite"
              aria-atomic="true"
              className="mb-4 text-sm text-muted-foreground"
            >
              {filtered.length === 0
                ? "No resources found for this selection."
                : `${filtered.length} resource${filtered.length !== 1 ? "s" : ""}`}
              {selectedCategory !== "all" && (
                <>
                  {" "}
                  for <em>{HELP_CATEGORY_LABELS[selectedCategory]}</em>
                </>
              )}
              {selectedCounty !== "all" && (
                <>
                  {" "}
                  in <em>{selectedCounty}</em>
                </>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="border border-border p-8 text-center text-sm text-muted-foreground">
                <p>No currently checked resources match this selection.</p>
                <p className="mt-2">
                  Try "All counties" or{" "}
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                      setSelectedCounty("all");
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
                These resources are a <span className="font-mono font-semibold">PARTIAL DATA</span>{" "}
                seed covering regional crisis lines and county coordinated-entry points. Full
                county-by-county coverage requires additional research. Records marked{" "}
                <span className="font-mono">NEEDS_UPDATE</span> require re-verification before being
                relied upon.
              </p>
              <p className="mt-2">
                To suggest a resource,{" "}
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
  );
}

function ResourcePanel({ resource }: { resource: (typeof HELP_RESOURCES)[number] }) {
  const displayStatus =
    resource.status === "VERIFIED"
      ? "CHECKED"
      : resource.status === "NEEDS_UPDATE"
        ? "NEEDS UPDATE"
        : resource.status.replace(/_/g, " ");

  const statusColor =
    resource.status === "VERIFIED"
      ? "text-green-700 border-green-200 bg-green-50"
      : resource.status === "NEEDS_UPDATE"
        ? "text-amber-700 border-amber-200 bg-amber-50"
        : "text-muted-foreground border-border bg-muted";

  return (
    <article className="py-6">
      <div className="flex flex-wrap items-start gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span
              className={`font-mono text-[11px] border px-1.5 py-0.5 ${statusColor}`}
              aria-label={`Status: ${displayStatus}`}
            >
              {displayStatus}
            </span>
            {resource.counties.slice(0, 3).map((c) => (
              <span
                key={c}
                className="text-[11px] text-muted-foreground border border-border px-1.5 py-0.5"
              >
                {c}
              </span>
            ))}
          </div>
          <h2 className="font-serif text-xl leading-snug">{resource.program}</h2>
          <div className="text-sm text-muted-foreground">{resource.organization}</div>
        </div>
      </div>

      {resource.serviceTypes.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {resource.serviceTypes.map((t) => (
            <span key={t} className="text-[11px] bg-muted px-2 py-0.5 text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
      )}

      <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        {resource.phone && (
          <div>
            <dt className="text-[11px] small-caps text-muted-foreground">Phone</dt>
            <dd>
              <a
                href={`tel:${resource.phone.replace(/\D/g, "")}`}
                className="font-mono font-semibold text-brick hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
              >
                {resource.phone}
              </a>
            </dd>
          </div>
        )}
        {resource.textLine && (
          <div>
            <dt className="text-[11px] small-caps text-muted-foreground">Text</dt>
            <dd className="font-mono text-sm">{resource.textLine}</dd>
          </div>
        )}
        {resource.website && (
          <div>
            <dt className="text-[11px] small-caps text-muted-foreground">Website</dt>
            <dd>
              <a
                href={resource.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brick hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brick"
              >
                {new URL(resource.website).hostname} ↗
              </a>
            </dd>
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
        {resource.languageAccess && (
          <div>
            <dt className="text-[11px] small-caps text-muted-foreground">Languages</dt>
            <dd className="text-xs">{resource.languageAccess}</dd>
          </div>
        )}
        {resource.accessMethod && (
          <div>
            <dt className="text-[11px] small-caps text-muted-foreground">Access</dt>
            <dd className="capitalize">{resource.accessMethod.replace(/-/g, " ")}</dd>
          </div>
        )}
      </dl>

      {resource.notes && (
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{resource.notes}</p>
      )}

      <div className="mt-3 font-mono text-[10px] text-muted-foreground">
        Last verified: {resource.lastVerified} ·{" "}
        <a
          href={
            resource.verificationSource.startsWith("http") ? resource.verificationSource : undefined
          }
          target={resource.verificationSource.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className={
            resource.verificationSource.startsWith("http")
              ? "text-brick hover:underline"
              : undefined
          }
        >
          {resource.verificationSource.startsWith("http")
            ? new URL(resource.verificationSource).hostname
            : resource.verificationSource}
        </a>{" "}
        · {resource.id}
      </div>
    </article>
  );
}
