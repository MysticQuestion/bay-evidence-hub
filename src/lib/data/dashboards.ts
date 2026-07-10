// 30-dashboard roadmap. Honest states only.
// LIVE = a real view exists at the linked route.
// PARTIAL = some structured data is displayed but the dashboard is incomplete.
// PLANNED = registry entry only; no view exists yet.

export type DashboardStatus = "LIVE" | "PARTIAL" | "PLANNED";

export interface Dashboard {
  slug: string;
  name: string;
  status: DashboardStatus;
  domainSlug: string;
  liveRoute?: "/counts" | "/spending" | "/housing-gap" | "/oak-311" | "/counties" | "/sweeps";
  note?: string;
}

export const DASHBOARDS: Dashboard[] = [
  { slug: "regional-overview", name: "Regional Crisis Overview", status: "PARTIAL", domainSlug: "population-prevalence", liveRoute: "/counts", note: "PIT totals live; system-flow and unsheltered breakouts pending." },
  { slug: "nine-county", name: "Nine-County Comparison", status: "PARTIAL", domainSlug: "geographic-research", liveRoute: "/counties" },
  { slug: "pit-hic-explorer", name: "PIT / HIC Explorer", status: "PARTIAL", domainSlug: "population-prevalence", liveRoute: "/counts" },
  { slug: "annual-system-flow", name: "Annual System Flow", status: "PLANNED", domainSlug: "population-prevalence" },
  { slug: "inflow-first-time", name: "Inflow / First-Time Homelessness", status: "PLANNED", domainSlug: "first-time-homelessness" },
  { slug: "length-of-time", name: "Length of Time Homeless", status: "PLANNED", domainSlug: "duration-chronicity" },
  { slug: "returns", name: "Returns to Homelessness", status: "PLANNED", domainSlug: "returns" },
  { slug: "equity", name: "Demographic Equity", status: "PLANNED", domainSlug: "race-structural-inequality" },
  { slug: "older-adult", name: "Older Adult Housing Instability", status: "PLANNED", domainSlug: "older-adults" },
  { slug: "youth-family", name: "Youth / Family Housing Instability", status: "PLANNED", domainSlug: "families-children" },
  { slug: "eviction-displacement", name: "Eviction / Displacement", status: "PLANNED", domainSlug: "eviction-displacement" },
  { slug: "rent-pressure", name: "Rent Burden / Housing Pressure", status: "PLANNED", domainSlug: "rent-affordability" },
  { slug: "eli-deficit", name: "Affordable Housing Deficit", status: "PLANNED", domainSlug: "eli-deficit-vouchers" },
  { slug: "shelter-capacity", name: "Shelter Capacity / Utilization", status: "PLANNED", domainSlug: "shelter-capacity" },
  { slug: "interim-performance", name: "Interim Housing Performance", status: "PLANNED", domainSlug: "interim-housing-performance" },
  { slug: "psh", name: "PSH Performance", status: "PLANNED", domainSlug: "psh" },
  { slug: "rrh", name: "Rapid Rehousing", status: "PLANNED", domainSlug: "rapid-rehousing" },
  { slug: "vouchers", name: "Voucher Access / Lease-Up", status: "PLANNED", domainSlug: "hcv" },
  { slug: "homekey", name: "Homekey Tracker", status: "PARTIAL", domainSlug: "homekey", liveRoute: "/spending" },
  { slug: "prevention", name: "Prevention Programs", status: "PLANNED", domainSlug: "first-time-homelessness" },
  { slug: "encampment-ops", name: "Encampment Operations / Outcomes", status: "PARTIAL", domainSlug: "encampment-operations", liveRoute: "/sweeps", note: "Sweeps log + OAK 311 live; person-level outcomes not measured anywhere." },
  { slug: "mortality", name: "Homeless Mortality Observatory", status: "PLANNED", domainSlug: "mortality-observatory" },
  { slug: "health-access", name: "Health / Care Access", status: "PLANNED", domainSlug: "physical-health" },
  { slug: "justice-intersection", name: "Justice-System Intersection", status: "PLANNED", domainSlug: "arrests-citations" },
  { slug: "funding-flow", name: "Funding Flow Explorer", status: "PARTIAL", domainSlug: "fiscal-accountability", liveRoute: "/spending" },
  { slug: "contracts", name: "Contracts / Providers", status: "PLANNED", domainSlug: "provider-performance" },
  { slug: "facilities-atlas", name: "Facility / Property Atlas", status: "PLANNED", domainSlug: "facilities-dossiers" },
  { slug: "pipeline", name: "Housing Pipeline", status: "PARTIAL", domainSlug: "housing-production", liveRoute: "/housing-gap" },
  { slug: "evidence-map", name: "Research Evidence Map", status: "PARTIAL", domainSlug: "research-methodology" },
  { slug: "dqo", name: "Data Quality / Methodology Observatory", status: "PLANNED", domainSlug: "data-quality-observatory" },
];

export const DASHBOARD_STATUS_LABEL: Record<DashboardStatus, string> = {
  LIVE: "Live",
  PARTIAL: "Partial",
  PLANNED: "Planned",
};
