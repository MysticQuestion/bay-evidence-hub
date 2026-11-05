import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/editorial";

export const Route = createFileRoute("/resources")({
  head: () => ({ meta: [{ title: "Resources · Bay Evidence" }] }),
  component: ResourcesPage,
});

type InternalLink = { label: string; to: string };
type ExternalLink = { label: string; href: string; note?: string };

const RESOURCE_GROUPS: {
  title: string;
  description: string;
  links: InternalLink[];
}[] = [
  {
    title: "Services and access systems",
    description:
      "Service directories should remain distinct from analytical evidence. Bay Evidence can document eligibility, access points, hours, restrictions, language access, disability access, and system navigation without confusing a service listing with program evaluation.",
    links: [
      { label: "Programs", to: "/programs" },
      { label: "County data rooms", to: "/counties" },
      { label: "Get help directory", to: "/get-help" },
    ],
  },
  {
    title: "Government and institutional contacts",
    description:
      "Public agencies, research institutions, oversight bodies, newsrooms, and other publishers represented in the evidence record.",
    links: [
      { label: "Organizations", to: "/organizations" },
      { label: "Publishers and institutions", to: "/publishers" },
      { label: "Institutional responsibility", to: "/people" },
    ],
  },
  {
    title: "Public-records and document research",
    description:
      "Primary-document infrastructure, public-record targets, fiscal accountability chains, corrections, and unknowns that can be converted into records requests and investigative plans.",
    links: [
      { label: "Document Room", to: "/documents" },
      { label: "Follow the Money", to: "/follow-the-money" },
      { label: "Unknowns Registry", to: "/unknowns" },
    ],
  },
  {
    title: "Journalist resources",
    description:
      "Chronological reporting canon, primary source records, claims-versus-evidence requirements, and source-level provenance for reporting and fact checking.",
    links: [
      { label: "Journalism canon", to: "/journalism" },
      { label: "Claims vs Evidence", to: "/claims-evidence" },
      { label: "Timeline", to: "/timeline" },
    ],
  },
  {
    title: "Research guides",
    description:
      "Critical literature review, specialized collections, methodology center, indicator definitions, data quality, and downloadable corpus records.",
    links: [
      { label: "Research Corpus", to: "/corpus" },
      { label: "Critical source landscape", to: "/source-landscape" },
      { label: "Collections", to: "/collections" },
      { label: "Methodology", to: "/methodology" },
      { label: "Data Downloads", to: "/data/downloads" },
    ],
  },
];

const EXTERNAL_GROUPS: {
  title: string;
  description: string;
  links: ExternalLink[];
}[] = [
  {
    title: "Regional information and referral",
    description:
      "Two-one-one lines and coordinated entry systems that route residents to housing, food, health, and utility assistance across the Bay Area. Dial 211 from any Bay Area phone.",
    links: [
      { label: "211 Bay Area", href: "https://www.211bayarea.org", note: "Regional 211 covering most Bay Area counties" },
      { label: "Eden I&R · 211 Alameda County", href: "https://www.edenir.org", note: "Alameda County's 211 provider" },
      { label: "211 Santa Clara County", href: "https://www.211scc.org", note: "United Way of the Bay Area / 211 SCC" },
      { label: "SF Human Services 311/211", href: "https://www.sf.gov/departments/human-services-agency" },
    ],
  },
  {
    title: "Bay Area providers and coordinated entry",
    description:
      "Nonprofit and public providers of shelter, interim housing, outreach, and rapid rehousing across the region. Availability changes — call or check the site before traveling.",
    links: [
      { label: "Bay Area Community Services (BACS)", href: "https://www.bayareacs.org", note: "Alameda / Contra Costa / Solano" },
      { label: "EveryOne Home", href: "https://www.everyonehome.org", note: "Alameda County continuum of care" },
      { label: "Abode Services", href: "https://www.abodeservices.org", note: "Alameda and Santa Clara counties" },
      { label: "HomeFirst Services", href: "https://homefirstscc.org", note: "Santa Clara County" },
      { label: "Destination: Home", href: "https://destinationhomesv.org", note: "Santa Clara County systems" },
      { label: "LifeMoves", href: "https://lifemoves.org", note: "San Mateo and Santa Clara counties" },
      { label: "All Home", href: "https://allhomeca.org", note: "Regional policy and systems change" },
      { label: "Larkin Street Youth Services", href: "https://larkinstreetyouth.org", note: "SF youth" },
      { label: "Compass Family Services", href: "https://www.compass-sf.org", note: "SF families" },
    ],
  },
  {
    title: "State and national research and policy",
    description:
      "State agencies and national organizations that publish authoritative research, data, and policy analysis on housing insecurity and homelessness.",
    links: [
      { label: "California HCD", href: "https://www.hcd.ca.gov", note: "State housing agency" },
      { label: "California Interagency Council on Homelessness", href: "https://calich.ca.gov/", note: "State coordinating body" },
      { label: "HUD Exchange · HDX", href: "https://www.hudexchange.info", note: "Federal CoC data and guidance" },
      { label: "US Interagency Council on Homelessness (USICH)", href: "https://www.usich.gov", note: "Federal strategy" },
      { label: "National Alliance to End Homelessness", href: "https://endhomelessness.org", note: "Evidence-based policy" },
      { label: "National Coalition for the Homeless", href: "https://nationalhomeless.org", note: "Advocacy and civil rights" },
      { label: "National Low Income Housing Coalition", href: "https://nlihc.org", note: "Out of Reach / The Gap" },
      { label: "National Health Care for the Homeless Council", href: "https://nhchc.org", note: "Health and homelessness" },
    ],
  },
  {
    title: "Crisis and safety lines",
    description:
      "Twenty-four hour lines for immediate danger, mental health crisis, and domestic violence safety planning.",
    links: [
      { label: "911 · Emergency", href: "tel:911", note: "Life-threatening emergencies" },
      { label: "988 Suicide & Crisis Lifeline", href: "https://988lifeline.org", note: "Call or text 988" },
      { label: "National Domestic Violence Hotline", href: "https://www.thehotline.org", note: "1-800-799-7233 · Text START to 88788" },
      { label: "The Trevor Project (LGBTQ youth)", href: "https://www.thetrevorproject.org", note: "Call, text, or chat 24/7" },
      { label: "Veterans Crisis Line", href: "https://www.veteranscrisisline.net", note: "Dial 988 then press 1" },
    ],
  },
];

function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Public resources"
        title="Help finding shelter, services, and the records behind them"
        lede="Start with free printable guides for Alameda, San Francisco, and Contra Costa, or jump into service directories, documents, and research tools."
      />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="mb-10 border border-brick/40 bg-background p-6 sm:p-8">
          <div className="font-mono text-[10px] uppercase tracking-[.18em] text-brick">
            Free downloads · no email required
          </div>
          <h2 className="mt-3 font-serif text-3xl leading-tight">
            Shelter and recovery guides
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/85">
            A 52-page shelter guide, one-page emergency card, 95-row directory spreadsheet, and an
            educational recovery manual for three counties. Sources were checked on November 5, 2026.
            Verify before you travel. Not medical care.
          </p>
          <Link
            to="/resources/shelter-recovery"
            className="mt-5 inline-flex min-h-11 items-center border border-brick bg-brick px-4 py-2 text-sm font-semibold text-white hover:bg-transparent hover:text-brick"
          >
            Open free guides
          </Link>
        </section>
        <section aria-labelledby="internal-resources">
          <h2 id="internal-resources" className="sr-only">Bay Evidence resources</h2>
          <div className="divide-y divide-border border-y border-border">
            {RESOURCE_GROUPS.map((group) => (
              <section key={group.title} className="grid gap-5 py-7 md:grid-cols-[18rem_1fr]">
                <h3 className="font-serif text-2xl leading-snug">{group.title}</h3>
                <div>
                  <p className="text-sm leading-relaxed text-foreground/80">{group.description}</p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    {group.links.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="font-semibold text-brick hover:underline"
                      >
                        {link.label} →
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </section>

        <section aria-labelledby="external-resources" className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
            <div>
              <div className="small-caps text-xs text-[var(--stone-olive-dark)]">Related sites</div>
              <h2 id="external-resources" className="mt-2 font-serif text-4xl">External help, providers, and research</h2>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Outbound links · source landscape reviewed 2026-09-01
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Bay Evidence is not an emergency response provider. Availability, phone numbers, and hours change frequently — verify with the organization before referring anyone in crisis. Inclusion here is a service pointer, not an endorsement or evaluation.
          </p>

          <div className="mt-8 divide-y divide-border border-y border-border">
            {EXTERNAL_GROUPS.map((group) => (
              <section key={group.title} className="grid gap-5 py-7 md:grid-cols-[18rem_1fr]">
                <h3 className="font-serif text-2xl leading-snug">{group.title}</h3>
                <div>
                  <p className="text-sm leading-relaxed text-foreground/80">{group.description}</p>
                  <ul className="mt-4 grid gap-y-3 sm:grid-cols-2">
                    {group.links.map((link) => (
                      <li key={link.href} className="text-sm">
                        <a
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="font-semibold text-brick hover:underline"
                        >
                          {link.label} {link.href.startsWith("http") ? "↗" : "→"}
                        </a>
                        {link.note && (
                          <div className="mt-0.5 text-xs text-muted-foreground">{link.note}</div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
