import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";
import { COUNTY_HELP_DIRECTORY, REGIONAL_HELP_RESOURCES } from "@/lib/help-resources";

export const Route = createFileRoute("/get-help")({
  head: () => ({
    meta: [
      { title: "Get Help · Bay Evidence" },
      {
        name: "description",
        content:
          "Verified and clearly labeled starting points for housing crisis, homelessness navigation, shelter, prevention, food, health, and other assistance across the nine-county Bay Area.",
      },
    ],
  }),
  component: GetHelpPage,
});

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
    </>
  );
}

function ResourceField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="small-caps text-[10px] text-muted-foreground">{label}</dt>
      <dd className="mt-1 leading-relaxed text-foreground/80">{value}</dd>
    </div>
  );
}
