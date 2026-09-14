import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  ChevronRight,
  Clipboard,
  Download,
  ExternalLink,
  FileSearch,
  Fingerprint,
  Landmark,
  LockKeyhole,
  Search,
  ShieldCheck,
  UserRoundSearch,
} from "lucide-react";
import { useMemo, useState } from "react";

import { CtiInternalLink as Link } from "@/components/cti-internal-link";
import { CTI_CATEGORIES, CTI_RESOURCES } from "@/lib/cti-resources";

export const Route = createFileRoute("/citizens-transparency")({
  head: () => ({
    meta: [
      { title: "Citizens Transparency Institute · Bay Evidence" },
      {
        name: "description",
        content:
          "A practical civic intelligence center for public records, OSINT, government data, credit reports, background files, courts, companies, property, money, and accountability.",
      },
    ],
  }),
  component: CitizensTransparencyPage,
});

const PATHS = [
  {
    icon: Landmark,
    number: "01",
    title: "Obtain government records",
    description:
      "Identify the custodian, narrow the record set, submit a precise request, track deadlines, and challenge an inadequate response.",
    href: "/citizens-transparency/records-request",
  },
  {
    icon: FileSearch,
    number: "02",
    title: "Investigate a public claim",
    description:
      "Move from an allegation to a source map, contemporaneous records, corroboration, contradiction testing, and a publishable evidence file.",
    href: "/citizens-transparency/osint",
  },
  {
    icon: Fingerprint,
    number: "03",
    title: "Inspect your own data",
    description:
      "Find credit, tenant, employment, banking, insurance, criminal-history, utility, identity, and income records held about you.",
    href: "/citizens-transparency/your-data",
  },
  {
    icon: Building2,
    number: "04",
    title: "Verify an institution",
    description:
      "Trace companies, public contracts, campaign money, property records, court activity, audits, regulations, and responsible officials.",
    href: "/citizens-transparency/institution-check",
  },
] as const;

const CTI_PROJECTS = [
  {
    status: "Operating",
    title: "Bay Evidence",
    description:
      "The nine-county research observatory for housing instability, homelessness, displacement, public spending, service systems, and institutional accountability.",
    href: "/",
    internal: true,
  },
  {
    status: "Public beta",
    title: "Open Records Workbench",
    description:
      "A browser-local request builder, procedural guide, evidence log, response-tracking method, and escalation framework for federal and California records.",
    href: "/citizens-transparency/projects/open-records-workbench",
    internal: true,
  },
  {
    status: "Public beta",
    title: "Citizen Data Audit",
    description:
      "A guided inventory of credit, tenant, employment, banking, insurance, criminal-history, utility, income, and identity files held about an individual.",
    href: "/citizens-transparency/projects/citizen-data-audit",
    internal: true,
  },
  {
    status: "Public beta",
    title: "Open-Source Verification Lab",
    description:
      "A reproducible method for defining claims, mapping entities, preserving public material, corroborating findings, and testing contrary evidence.",
    href: "/citizens-transparency/projects/open-source-verification-lab",
    internal: true,
  },
  {
    status: "Developing",
    title: "Accountability Casebook",
    description:
      "A public-document architecture connecting appropriations, contracts, vendors, capacity, reported outcomes, audits, corrections, and unresolved questions.",
    href: "/citizens-transparency/projects/accountability-casebook",
    internal: true,
  },
  {
    status: "Scoping",
    title: "Oakland Public Assets & Contracts File",
    description:
      "Document-led investigations of procurement, grants, real-property transfers, public-private agreements, the Coliseum disposition, and fiscal responsibility.",
    href: "/citizens-transparency/projects/oakland-public-assets-contracts",
    internal: true,
  },
] as const;

const PROCEDURAL_CLOCKS = [
  [
    "California CPRA",
    "10 calendar days",
    "Initial determination, not a production deadline. A written extension of up to 14 additional days is permitted only for defined unusual circumstances.",
  ],
  [
    "Federal FOIA",
    "20 working days",
    "Determination period, not a promise that all records will arrive by then. Unusual circumstances, clarification, fee questions, and backlogs can affect processing.",
  ],
  [
    "Credit-report dispute",
    "Usually 30 days",
    "A consumer reporting company generally investigates within 30 days; some circumstances allow up to 45. Results generally follow within five business days after completion.",
  ],
  [
    "California privacy request",
    "45 calendar days",
    "A covered business generally responds to a request to know, delete, or correct within 45 days and may extend once for another 45 days with notice.",
  ],
] as const;

const RECORD_STEPS = [
  [
    "Find the custodian",
    "Name the agency, department, office, program, contractor, and likely record system. Ask for records held by the agency—not answers to questions.",
  ],
  [
    "Search before requesting",
    "Check open-data portals, meeting packets, prior request logs, audit repositories, contracts, and retention schedules first.",
  ],
  [
    "Describe identifiable records",
    "Use record types, custodians, systems, subjects, date ranges, locations, contract numbers, or search terms. Avoid ‘all records relating to’ when a narrower description will work.",
  ],
  [
    "Control format and cost",
    "Ask for native electronic files with metadata, rolling production, a fee estimate before charges, and inspection where appropriate.",
  ],
  [
    "Build the response log",
    "Record submission, acknowledgment, determination, extensions, productions, exemption citations, search descriptions, and every appeal or mediation step.",
  ],
  [
    "Challenge specifically",
    "Ask the agency to identify the exemption for each withheld category, release segregable portions, explain its search, and preserve responsive records while the dispute is pending.",
  ],
] as const;

const OSINT_STEPS = [
  {
    label: "Question",
    title: "Write a falsifiable research question",
    text: "Define what would confirm the claim, what would disprove it, the relevant time period, and the decision the finding will support.",
  },
  {
    label: "Map",
    title: "Build an entity and source map",
    text: "List legal names, aliases, addresses, domains, officers, agencies, programs, vendors, identifiers, and likely primary-record systems.",
  },
  {
    label: "Collect",
    title: "Preserve original material",
    text: "Save the original file, URL, access time, record identifier, source agency, metadata, and a cryptographic hash for high-consequence evidence.",
  },
  {
    label: "Corroborate",
    title: "Seek independent confirmation",
    text: "Prefer two independent sources. Distinguish a copied claim from a second source and separate a lead from verified evidence.",
  },
  {
    label: "Test",
    title: "Search for disconfirming evidence",
    text: "Check alternate spellings, contrary filings, later corrections, jurisdiction limits, missing date ranges, and innocent explanations.",
  },
  {
    label: "Publish",
    title: "Show the evidence and the limits",
    text: "Cite primary records, state what remains unknown, minimize personal data, invite correction, and keep a reproducible research log.",
  },
] as const;

const PERSONAL_DATA = [
  [
    "Credit files",
    "Equifax, Experian, and TransUnion; review identity fields, accounts, inquiries, public records, and addresses.",
  ],
  [
    "Tenant screening",
    "Specialty agencies may report rental history, eviction records, address history, criminal records, and risk scores.",
  ],
  [
    "Employment screening",
    "Review commercial background reports, The Work Number, and any report named in a pre-adverse or adverse-action notice.",
  ],
  [
    "Banking and checks",
    "ChexSystems and similar agencies may affect checking-account access, suspected fraud flags, and unpaid balances.",
  ],
  [
    "Insurance and medical underwriting",
    "Request relevant loss-history and MIB files; challenge records that are incomplete, mixed, obsolete, or not yours.",
  ],
  [
    "Criminal history",
    "Request your FBI summary and state record directly. A self-review is not always the same report used for employment or licensing.",
  ],
  [
    "Utilities and telecom",
    "NCTUE and related files can affect deposits, identity verification, and service decisions.",
  ],
  [
    "Government identity records",
    "Review Social Security earnings, IRS transcripts, driving records, benefits files, and agency records through the proper access process.",
  ],
] as const;

const SAFETY_RULES = [
  "Use lawfully accessible sources and honor access controls, court sealing, and platform rules.",
  "Do not obtain leaked credentials, impersonate people, pretext for private data, or probe systems without authorization.",
  "Investigate matters of legitimate public or personal interest—not private individuals for intimidation, stalking, or harassment.",
  "Minimize publication of home addresses, identity numbers, health information, precise locations, and data concerning vulnerable people.",
  "Separate identity matching from identity certainty. A shared name, address, or photograph is not proof by itself.",
] as const;

function CitizensTransparencyPage() {
  const location = useLocation();
  if (location.pathname !== "/citizens-transparency") return <Outlet />;

  return <CitizensTransparencyHome />;
}

function CitizensTransparencyHome() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CTI_CATEGORIES)[number]>("All");
  const [agency, setAgency] = useState("");
  const [records, setRecords] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [jurisdiction, setJurisdiction] = useState<"California" | "Federal" | "Other">(
    "California",
  );
  const [copied, setCopied] = useState(false);

  const filteredResources = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return CTI_RESOURCES.filter((resource) => {
      const matchesCategory = category === "All" || resource.category === category;
      const haystack =
        `${resource.name} ${resource.description} ${resource.category} ${resource.level}`.toLowerCase();
      return matchesCategory && (!needle || haystack.includes(needle));
    });
  }, [category, query]);

  const requestText = useMemo(() => {
    const law =
      jurisdiction === "California"
        ? "the California Public Records Act, Government Code section 7920.000 et seq."
        : jurisdiction === "Federal"
          ? "the Freedom of Information Act, 5 U.S.C. § 552"
          : "the applicable public-records law";
    const target = agency.trim() || "[agency / records custodian]";
    const subject =
      records.trim() ||
      "[describe the identifiable records, record systems, custodians, subjects, and search terms]";
    const dates = dateRange.trim() || "[start date] through [end date]";

    return `Subject: Request for public records — ${subject}\n\nTo: ${target}\n\nPursuant to ${law}, I request access to and electronic copies of the following existing records:\n\n${subject}\n\nDate range: ${dates}.\n\nPlease search the offices, custodians, accounts, and record systems reasonably likely to contain responsive material. Please produce records in their native electronic format when available, including nonexempt metadata, rather than converting searchable material to image-only PDF.\n\nIf the volume is substantial, please provide records on a rolling basis. If any portion is withheld, please release all reasonably segregable nonexempt material and identify the specific legal basis for each withholding or redaction. If no responsive records are found, please describe the locations and methods searched.\n\nPlease notify me before incurring any charge. If fees may be waived or reduced because disclosure serves the public interest and is not primarily commercial, please treat this as a request for that waiver. I am willing to clarify or reasonably narrow the request without abandoning the original submission date.\n\nPlease preserve potentially responsive records while this request and any administrative review remain pending. I prefer electronic delivery.\n\nSincerely,\n[Name]\n[Email or mailing address]`;
  }, [agency, dateRange, jurisdiction, records]);

  const copyRequest = async () => {
    await navigator.clipboard.writeText(requestText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const downloadText = (filename: string, content: string, type = "text/plain;charset=utf-8") => {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const downloadEvidenceLog = () => {
    const csv = [
      [
        "item_id",
        "collected_at",
        "source_title",
        "publisher",
        "url_or_record_id",
        "record_date",
        "claim_supported",
        "original_saved",
        "hash",
        "verification_status",
        "notes",
      ],
      ["CTI-001", "", "", "", "", "", "", "yes/no", "", "lead/partial/verified/contested", ""],
    ]
      .map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(","))
      .join("\n");
    downloadText("cti-evidence-log.csv", csv, "text/csv;charset=utf-8");
  };

  return (
    <div className="bg-background text-foreground">
      <header className="border-b border-border bg-[var(--stone-ink)] text-[var(--stone-paper)]">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="font-mono text-[10px] uppercase tracking-[.18em] text-[var(--stone-paper)]/70 hover:text-[var(--stone-paper)]"
            >
              Bay Evidence / Institutional project
            </Link>
            <div className="border border-[var(--stone-paper)]/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[.16em]">
              Public beta · Reviewed 15 Aug 2026
            </div>
          </div>
          <div className="grid gap-10 py-16 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-[.22em] text-[var(--stone-rust-light)]">
                Citizens Transparency Institute
              </div>
              <h1 className="mt-5 max-w-5xl bg-none font-serif text-5xl leading-[.98] !text-[var(--stone-paper)] sm:text-7xl lg:text-[5.8rem]">
                Find the record. Test the claim. Know what is held about you.
              </h1>
            </div>
            <div className="border-l border-[var(--stone-paper)]/25 pl-6">
              <p className="font-serif text-xl leading-relaxed text-[var(--stone-paper)]/85">
                A public-interest civic intelligence center for people who need evidence, procedural
                leverage, and a reliable starting point.
              </p>
              <Link
                to="/citizens-transparency/projects"
                className="mt-7 inline-flex min-h-11 items-center gap-2 border border-[var(--stone-paper)] px-4 py-2 text-sm font-semibold hover:bg-[var(--stone-paper)] hover:text-[var(--stone-ink)]"
              >
                Choose a path <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <nav className="border-b border-border bg-background" aria-label="CTI section navigation">
        <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-6 py-3 font-mono text-[10px] uppercase tracking-[.13em]">
          <Link to="/citizens-transparency">Start</Link>
          <Link to="/citizens-transparency/projects">Projects</Link>
          <Link to="/citizens-transparency/records-request">Records request</Link>
          <Link to="/citizens-transparency/osint">OSINT method</Link>
          <Link to="/citizens-transparency/your-data">Your data</Link>
          <Link to="/citizens-transparency/resources">Resource library</Link>
          <Link to="/citizens-transparency/safety">Safety & ethics</Link>
        </div>
      </nav>

      <main>
        <section id="start" className="mx-auto max-w-7xl scroll-mt-36 px-6 py-16">
          <div className="grid gap-8 border-b-2 border-[var(--stone-ink)] pb-5 md:grid-cols-[.55fr_1.45fr]">
            <div className="small-caps text-xs text-brick">Start with the task</div>
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl">
                Transparency is a method, not a link directory.
              </h2>
              <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
                Begin with a defined question and choose the legal, documentary, or personal-data
                route that can answer it. CTI connects the tools to the procedure.
              </p>
            </div>
          </div>
          <div className="grid border-b border-border md:grid-cols-2 xl:grid-cols-4">
            {PATHS.map((path, index) => {
              const Icon = path.icon;
              return (
                <Link
                  key={path.title}
                  to={path.href}
                  className={`group min-h-[19rem] border-border p-6 hover:bg-muted/60 ${index < PATHS.length - 1 ? "border-b md:border-r xl:border-b-0" : ""}`}
                >
                  <div className="flex items-start justify-between">
                    <Icon size={28} strokeWidth={1.4} aria-hidden="true" />
                    <span className="font-mono text-xs text-muted-foreground">{path.number}</span>
                  </div>
                  <h3 className="mt-12 font-serif text-3xl leading-tight">{path.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {path.description}
                  </p>
                  <div className="mt-6 flex items-center gap-1 text-sm font-semibold text-brick">
                    Open pathway{" "}
                    <ChevronRight
                      className="transition-transform group-hover:translate-x-1"
                      size={15}
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section id="projects" className="scroll-mt-36 border-y border-border bg-muted/35">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="grid gap-8 md:grid-cols-[.55fr_1.45fr]">
              <div>
                <div className="small-caps text-xs text-brick">Institutional register</div>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  CTI develops public research infrastructure, citizen self-audit tools, and
                  document-led accountability projects.
                </p>
              </div>
              <div>
                <h2 className="font-serif text-5xl">One institute. Six connected projects.</h2>
                <div className="mt-8 divide-y divide-border border-y border-border">
                  {CTI_PROJECTS.map((project, index) => {
                    const content = (
                      <>
                        <div className="font-mono text-[10px] uppercase tracking-[.14em] text-brick">
                          {project.status}
                        </div>
                        <div>
                          <h3 className="font-serif text-2xl">{project.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {project.description}
                          </p>
                        </div>
                        <div className="font-mono text-xs text-muted-foreground">
                          {String(index + 1).padStart(2, "0")} →
                        </div>
                      </>
                    );
                    return project.internal ? (
                      <Link
                        key={project.title}
                        to={project.href}
                        className="grid gap-4 py-6 hover:bg-background md:grid-cols-[9rem_1fr_auto] md:items-start"
                      >
                        {content}
                      </Link>
                    ) : (
                      <a
                        key={project.title}
                        href={project.href}
                        className="grid gap-4 py-6 hover:bg-background md:grid-cols-[9rem_1fr_auto] md:items-start"
                      >
                        {content}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="records-workbench" className="scroll-mt-36 border-y border-border bg-muted/35">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
              <div>
                <div className="small-caps text-xs text-brick">Public records workbench</div>
                <h2 className="mt-4 font-serif text-5xl leading-tight">
                  Request records that can actually be found.
                </h2>
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  FOIA applies to federal agencies. California state and local agencies generally
                  fall under the California Public Records Act. Other states have their own access
                  laws. None of these laws normally require an agency to create a new record, answer
                  interrogatories, or perform your analysis.
                </p>
                <ol className="mt-9 border-t border-border">
                  {RECORD_STEPS.map(([title, text], index) => (
                    <li
                      key={title}
                      className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-border py-5"
                    >
                      <span className="font-mono text-xs text-brick">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-semibold">{title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-9">
                  <h3 className="font-serif text-3xl">Know what the clock measures</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    A statutory determination date is often different from the date records must
                    actually be produced. Log both.
                  </p>
                  <div className="mt-5 divide-y divide-border border-y border-border">
                    {PROCEDURAL_CLOCKS.map(([label, time, detail]) => (
                      <article key={label} className="grid gap-2 py-4 sm:grid-cols-[9rem_8rem_1fr]">
                        <div className="text-sm font-semibold">{label}</div>
                        <div className="font-mono text-xs text-brick">{time}</div>
                        <p className="text-xs leading-relaxed text-muted-foreground">{detail}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border border-border bg-background p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[.16em] text-brick">
                      Local-only tool
                    </div>
                    <h3 className="mt-2 font-serif text-3xl">Request builder</h3>
                  </div>
                  <ShieldCheck
                    size={28}
                    strokeWidth={1.4}
                    aria-label="Your entries remain in this browser"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  CTI does not receive or store what you enter. Review the final request against the
                  target agency’s rules and your jurisdiction’s current law.
                </p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-semibold">
                    Jurisdiction
                    <select
                      value={jurisdiction}
                      onChange={(event) =>
                        setJurisdiction(event.target.value as typeof jurisdiction)
                      }
                      className="mt-2 min-h-11 w-full border border-border bg-background px-3 font-normal"
                    >
                      <option>California</option>
                      <option>Federal</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label className="text-sm font-semibold">
                    Agency or custodian
                    <input
                      value={agency}
                      onChange={(event) => setAgency(event.target.value)}
                      placeholder="e.g., Oakland Public Works"
                      className="mt-2 min-h-11 w-full border border-border bg-background px-3 font-normal"
                    />
                  </label>
                  <label className="text-sm font-semibold sm:col-span-2">
                    Existing records sought
                    <textarea
                      value={records}
                      onChange={(event) => setRecords(event.target.value)}
                      rows={4}
                      placeholder="e.g., Native-format work orders, invoices, inspection photographs, service logs, and contractor correspondence concerning…"
                      className="mt-2 w-full border border-border bg-background p-3 font-normal"
                    />
                  </label>
                  <label className="text-sm font-semibold sm:col-span-2">
                    Date range
                    <input
                      value={dateRange}
                      onChange={(event) => setDateRange(event.target.value)}
                      placeholder="e.g., January 1, 2025 through December 31, 2025"
                      className="mt-2 min-h-11 w-full border border-border bg-background px-3 font-normal"
                    />
                  </label>
                </div>
                <div className="mt-6 border-l-4 border-brick bg-muted/60 p-4">
                  <pre className="max-h-[28rem] overflow-auto whitespace-pre-wrap font-sans text-sm leading-relaxed">
                    {requestText}
                  </pre>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={copyRequest}
                    className="inline-flex min-h-11 items-center gap-2 border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                  >
                    {copied ? <Check size={16} /> : <Clipboard size={16} />}{" "}
                    {copied ? "Copied" : "Copy request"}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadText("public-records-request.txt", requestText)}
                    className="inline-flex min-h-11 items-center gap-2 border border-border px-4 py-2 text-sm font-semibold hover:border-primary"
                  >
                    <Download size={16} /> Download .txt
                  </button>
                  <button
                    type="button"
                    onClick={downloadEvidenceLog}
                    className="inline-flex min-h-11 items-center gap-2 border border-border px-4 py-2 text-sm font-semibold hover:border-primary"
                  >
                    <Download size={16} /> Evidence log .csv
                  </button>
                </div>
                <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                  This builder provides general information, not legal advice. Exemptions,
                  deadlines, fees, appeals, identity requirements, and access rights differ by
                  jurisdiction and record type.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="osint-method" className="mx-auto max-w-7xl scroll-mt-36 px-6 py-16">
          <div className="grid gap-8 md:grid-cols-[.55fr_1.45fr]">
            <div>
              <div className="small-caps text-xs text-brick">Open-source intelligence</div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                A disciplined inquiry converts public material into a documented finding without
                overstating what the material proves.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-5xl">The CTI verification method</h2>
              <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
                {OSINT_STEPS.map((step, index) => (
                  <article key={step.label} className="bg-background p-6">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[.16em] text-brick">
                      <span>{step.label}</span>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-7 font-serif text-2xl leading-tight">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {step.text}
                    </p>
                  </article>
                ))}
              </div>
              <div className="mt-8 grid gap-6 border-y border-border py-6 sm:grid-cols-3">
                <div>
                  <div className="font-mono text-xs text-brick">LEAD</div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Useful for further inquiry; not independently verified.
                  </p>
                </div>
                <div>
                  <div className="font-mono text-xs text-brick">CORROBORATED</div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Supported by independent sources or authenticated primary material.
                  </p>
                </div>
                <div>
                  <div className="font-mono text-xs text-brick">CONTESTED</div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Material evidence conflicts; publish the dispute and its basis.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="personal-data"
          className="scroll-mt-36 border-y border-border bg-[var(--stone-ink)] text-[var(--stone-paper)]"
        >
          <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <div className="font-mono text-xs uppercase tracking-[.18em] text-[var(--stone-rust-light)]">
                  Personal data audit
                </div>
                <h2 className="mt-4 font-serif text-5xl">
                  See the files that shape decisions about you.
                </h2>
                <p className="mt-5 leading-relaxed text-[var(--stone-paper)]/70">
                  A credit report is only one consumer report. Housing, jobs, bank accounts,
                  insurance, utilities, licensing, and identity verification may rely on separate
                  files held by different companies or agencies.
                </p>
                <a
                  href="#resource-library"
                  className="mt-7 inline-flex min-h-11 items-center gap-2 border border-[var(--stone-paper)] px-4 py-2 text-sm font-semibold"
                >
                  Find disclosure and dispute links <ArrowRight size={16} />
                </a>
              </div>
              <div className="divide-y divide-[var(--stone-paper)]/20 border-y border-[var(--stone-paper)]/20">
                {PERSONAL_DATA.map(([title, text], index) => (
                  <article key={title} className="grid gap-3 py-5 sm:grid-cols-[2.5rem_11rem_1fr]">
                    <span className="font-mono text-xs text-[var(--stone-rust-light)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="text-sm leading-relaxed text-[var(--stone-paper)]/65">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="resource-library" className="mx-auto max-w-7xl scroll-mt-36 px-6 py-16">
          <div className="border-b-2 border-[var(--stone-ink)] pb-6">
            <div className="small-caps text-xs text-brick">Research desk</div>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
              <div>
                <h2 className="font-serif text-5xl">Transparency resource library</h2>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                  Official starting points are labeled. Independent tools can add access or
                  analytical value but do not replace the underlying record.
                </p>
              </div>
              <div className="font-mono text-xs text-muted-foreground">
                {CTI_RESOURCES.length} verified entry points
              </div>
            </div>
          </div>

          <div className="mt-7 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <label className="relative block">
              <span className="sr-only">Search resources</span>
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                size={18}
                aria-hidden="true"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search records, courts, property, credit, contracts, background reports…"
                className="min-h-12 w-full border border-border bg-background pl-12 pr-4 text-sm"
              />
            </label>
            <div
              className="flex max-w-full gap-2 overflow-x-auto pb-1"
              aria-label="Filter resources by category"
            >
              {CTI_CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={`min-h-11 whitespace-nowrap border px-3 py-2 text-xs font-semibold ${category === item ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 divide-y divide-border border-y border-border">
            {filteredResources.map((resource) => (
              <article
                key={resource.url}
                className="grid gap-4 py-6 md:grid-cols-[13rem_1fr_auto] md:items-start"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[.14em] text-brick">
                    {resource.category}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                    <span>{resource.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{resource.access}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-2xl">{resource.name}</h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    {resource.description}
                  </p>
                  {resource.note && (
                    <p className="mt-2 text-xs italic text-muted-foreground">{resource.note}</p>
                  )}
                </div>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 self-center border border-border px-3 py-2 text-xs font-semibold hover:border-primary hover:text-brick"
                >
                  Open <ExternalLink size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
            {filteredResources.length === 0 && (
              <div className="py-16 text-center">
                <BookOpen className="mx-auto text-muted-foreground" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-2xl">No matching resource</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Try a broader term or select All.
                </p>
              </div>
            )}
          </div>
        </section>

        <section id="safety" className="scroll-mt-36 border-t border-border bg-muted/35">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <div className="small-caps text-xs text-brick">Safety, legality, and publication</div>
              <h2 className="mt-4 font-serif text-5xl">
                Public information still requires judgment.
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                CTI supports accountability, self-advocacy, journalism, scholarship, and civic
                participation. It does not support unauthorized access, retaliation, doxxing,
                coercion, or invasive profiling.
              </p>
            </div>
            <div>
              <ul className="divide-y divide-border border-y border-border">
                {SAFETY_RULES.map((rule, index) => (
                  <li key={rule} className="grid grid-cols-[2.5rem_1fr] gap-3 py-5">
                    <LockKeyhole size={18} strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <span className="mr-3 font-mono text-[10px] text-brick">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm leading-relaxed">{rule}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-l-4 border-brick bg-background p-5 text-sm leading-relaxed text-muted-foreground">
                If research could expose a vulnerable person, interfere with a proceeding, reveal
                protected personal data, or create a credible safety risk, pause publication and
                consult qualified legal or security counsel.
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-background">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-12">
            <div>
              <div className="small-caps text-xs text-brick">Institutional home</div>
              <h2 className="mt-3 font-serif text-3xl">CTI is incubating inside Bay Evidence.</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                The institute is an independent civic-accountability initiative. Its formal legal
                and governance structure is still being finalized; it is not a government agency or
                a tax-exempt charity.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/methodology"
                className="inline-flex min-h-11 items-center gap-2 border border-border px-4 py-2 text-sm font-semibold"
              >
                Bay Evidence methods <ArrowRight size={15} />
              </Link>
              <Link
                to="/contribute"
                className="inline-flex min-h-11 items-center gap-2 border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
              >
                Suggest a resource <UserRoundSearch size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
