import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clipboard,
  Download,
  ExternalLink,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useMemo, useState } from "react";

import { CtiInternalLink as Link } from "@/components/cti-internal-link";
import { CTI_GUIDES, CTI_NAV, PROJECTS, type CtiGuide } from "@/lib/cti-guides";
import { CTI_CATEGORIES, CTI_RESOURCES } from "@/lib/cti-resources";

export const Route = createFileRoute("/citizens-transparency/$guide")({
  component: CtiGuideRoute,
});

const pageMeta: Record<string, [string, string]> = {
  projects: [
    "CTI Projects",
    "The Citizens Transparency Institute institutional register and public-interest project architecture.",
  ],
  "records-request": [
    "Public Records Request Workbench",
    "Build, track, review, and escalate a California CPRA or federal FOIA request.",
  ],
  osint: [
    "Open-Source Verification Method",
    "A lawful, reproducible OSINT workflow for testing public claims and preserving evidence.",
  ],
  "your-data": [
    "Citizen Data Audit",
    "Find and dispute credit, tenant, employment, banking, identity, and background-report files held about you.",
  ],
  resources: [
    "CTI Resource Library",
    "Search verified government, records, OSINT, courts, money, company, credit, and background-report resources.",
  ],
  safety: [
    "Research Safety, Privacy & Ethics",
    "Lawful access, data minimization, source protection, secure handling, publication review, and corrections.",
  ],
  "institution-check": [
    "Verify an Institution",
    "Trace legal identity, public money, contracts, property, influence, litigation, audits, and responsible officials.",
  ],
};

function CtiGuideRoute() {
  const { guide: slug } = Route.useParams();
  const meta = pageMeta[slug] ?? [
    "CTI Guide",
    "Citizens Transparency Institute practical civic intelligence guide.",
  ];
  if (typeof document !== "undefined") {
    document.title = `${meta[0]} · Citizens Transparency Institute`;
  }

  if (slug === "projects") return <ProjectsIndex />;
  if (slug === "resources") return <ResourceLibrary />;
  const guide = CTI_GUIDES[slug];
  if (!guide) return <CtiNotFound />;
  return <GuidePage guide={guide} />;
}

function CtiShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-[var(--stone-ink)] text-[var(--stone-paper)]">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <Link
            to="/citizens-transparency"
            className="font-mono text-[10px] uppercase tracking-[.18em] text-[var(--stone-paper)]/75 hover:text-[var(--stone-paper)]"
          >
            Citizens Transparency Institute
          </Link>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <p className="max-w-2xl font-serif text-2xl text-[var(--stone-paper)]">
              Find the record. Test the claim. Know what is held about you.
            </p>
            <span className="border border-[var(--stone-paper)]/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[.14em]">
              Public beta · Reviewed 15 Aug 2026
            </span>
          </div>
        </div>
      </header>
      <nav
        className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur"
        aria-label="CTI section navigation"
      >
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-2">
          {CTI_NAV.map(([label, to]) => (
            <Link
              key={to}
              to={to}
              className="inline-flex min-h-11 shrink-0 items-center px-3 font-mono text-[10px] uppercase tracking-[.11em] hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick"
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
      {children}
      <footer className="border-t border-border bg-muted/35">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-10 text-sm">
          <p className="max-w-2xl text-muted-foreground">
            CTI provides public-interest research infrastructure and general information—not legal
            advice, a consumer-reporting service, or an investigative license.
          </p>
          <Link to="/" className="inline-flex min-h-11 items-center gap-2 font-semibold text-brick">
            Bay Evidence <ArrowRight size={15} />
          </Link>
        </div>
      </footer>
    </div>
  );
}

function PageHero({ eyebrow, title, dek }: { eyebrow: string; title: string; dek: string }) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <div className="font-mono text-xs uppercase tracking-[.18em] text-brick">{eyebrow}</div>
        <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[1.02] sm:text-7xl">{title}</h1>
        <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground">{dek}</p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[.13em] text-muted-foreground">
          <span>CTI public guide</span>
          <span>Reviewed 15 Aug 2026</span>
          <span>Browser-local tools</span>
        </div>
      </div>
    </section>
  );
}

function GuidePage({ guide }: { guide: CtiGuide }) {
  return (
    <CtiShell>
      <main>
        <PageHero eyebrow={guide.eyebrow} title={guide.title} dek={guide.dek} />
        <section className="mx-auto grid max-w-7xl gap-8 px-6 py-14 lg:grid-cols-2">
          <ListPanel title="Use this when" items={guide.useWhen} />
          <ListPanel title="Do not use this for" items={guide.notFor} caution />
        </section>

        <section className="border-y border-border bg-muted/35">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <div className="small-caps text-xs text-brick">Before you begin</div>
              <h2 className="mt-4 font-serif text-4xl">Prepare the file before you search.</h2>
              <ul className="mt-6 space-y-3">
                {guide.checklist.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed">
                    <Check className="mt-0.5 shrink-0 text-brick" size={17} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="small-caps text-xs text-brick">End-to-end method</div>
              <ol className="mt-4 divide-y divide-border border-y border-border">
                {guide.steps.map((step, index) => (
                  <li key={step.title} className="grid gap-3 py-6 sm:grid-cols-[3rem_1fr]">
                    <span className="font-mono text-sm text-brick">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.text}
                      </p>
                      {step.decision && (
                        <p className="mt-3 border-l-2 border-brick pl-4 text-sm leading-relaxed">
                          <strong>Decision point:</strong> {step.decision}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {guide.slug === "records-request" && <RecordsBuilder />}
        {guide.slug === "your-data" && <DisputeBuilder />}
        <DownloadToolkit slug={guide.slug} />

        <section className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="small-caps text-xs text-brick">Evidence standard</div>
              <h2 className="mt-4 font-serif text-4xl">What good evidence looks like</h2>
              <ul className="mt-6 space-y-3">
                {guide.evidence.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed">
                    <ShieldCheck className="mt-0.5 shrink-0 text-brick" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="small-caps text-xs text-brick">Failure modes & escalation</div>
              <div className="mt-4 divide-y divide-border border-y border-border">
                {guide.failures.map((item) => (
                  <article key={item.problem} className="py-5">
                    <h3 className="font-serif text-xl">{item.problem}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.response}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-muted/35">
          <div className="mx-auto max-w-7xl px-6 py-14">
            <div className="small-caps text-xs text-brick">Worked patterns</div>
            <div className="mt-6 grid gap-px border border-border bg-border md:grid-cols-3">
              {guide.examples.map((item) => (
                <article key={item.title} className="bg-background p-6">
                  <h3 className="font-serif text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Sources sources={guide.sources} />
        <Related links={guide.related} />
      </main>
    </CtiShell>
  );
}

function ListPanel({
  title,
  items,
  caution = false,
}: {
  title: string;
  items: string[];
  caution?: boolean;
}) {
  return (
    <div className={`border-t-2 ${caution ? "border-brick" : "border-foreground"} pt-5`}>
      <h2 className="font-serif text-3xl">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="border-l border-border pl-4">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Sources({ sources }: { sources: CtiGuide["sources"] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14">
      <div className="small-caps text-xs text-brick">Authority desk</div>
      <h2 className="mt-4 font-serif text-4xl">Official sources and specialist guides</h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        Authority labels distinguish government sources from independent guidance. Links were
        reviewed 15 Aug 2026; procedures and law can change.
      </p>
      <div className="mt-8 divide-y divide-border border-y border-border">
        {sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid min-h-24 gap-3 py-5 hover:bg-muted/45 sm:grid-cols-[1fr_1fr_auto]"
          >
            <div>
              <h3 className="font-serif text-xl group-hover:text-brick">{source.name}</h3>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[.12em] text-brick">
                {source.authority}
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{source.note}</p>
            <ExternalLink size={16} className="mt-1" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}

function Related({ links }: { links: { label: string; to: string }[] }) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="small-caps text-xs text-brick">Continue the method</div>
        <div className="mt-5 flex flex-wrap gap-3">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="inline-flex min-h-11 items-center gap-2 border border-border px-4 py-2 text-sm font-semibold hover:border-brick"
            >
              {link.label}
              <ArrowRight size={15} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function download(filename: string, content: string, type = "text/plain;charset=utf-8") {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const toolkits: Record<string, { name: string; content: string; mime?: string }> = {
  "records-request": {
    name: "cti-records-request-tracker.csv",
    mime: "text/csv;charset=utf-8",
    content:
      "request_id,agency,custodian,submitted,received,determination_due,extension,production_promised,production_received,status,exemptions,appeal_due,notes\nCTI-001,,,,,,,,open,,,",
  },
  osint: {
    name: "cti-evidence-log.csv",
    mime: "text/csv;charset=utf-8",
    content:
      "item_id,collected_at,source_title,publisher,url_or_record_id,record_date,claim_supported,original_saved,hash,status,contrary_evidence,notes\nCTI-001,,,,,,,yes/no,,lead/partial/verified/contested,,",
  },
  "your-data": {
    name: "cti-personal-data-audit.csv",
    mime: "text/csv;charset=utf-8",
    content:
      "category,company,requested,received,report_number,error_found,disputed,deadline,result,follow_up,securely_deleted\nCredit,,,,,,,,,,",
  },
  safety: {
    name: "cti-threat-model-checklist.txt",
    content:
      "CTI RESEARCH THREAT MODEL\n\nPurpose and public interest:\nPeople or institutions affected:\nSensitive data involved:\nLawful authority/access basis:\nLess intrusive alternative:\nLikely adversaries and capabilities:\nAccount/device/source risks:\nCollection minimization:\nPublication redactions:\nRight of reply:\nRetention/deletion date:\nEmergency and correction contacts:\n",
  },
  "institution-check": {
    name: "cti-institution-source-map.csv",
    mime: "text/csv;charset=utf-8",
    content:
      "entity,alias,identifier,jurisdiction,source_system,record_type,date_range,url_or_id,status,fact_supported,contrary_record,notes\n,,,,,,,,lead,,,",
  },
};

function DownloadToolkit({ slug }: { slug: string }) {
  const item = toolkits[slug];
  if (!item) return null;
  return (
    <section className="border-y border-border bg-[var(--stone-ink)] text-[var(--stone-paper)]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-10">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[.14em] text-[var(--stone-rust-light)]">
            Working file
          </div>
          <h2 className="mt-2 font-serif text-3xl text-[var(--stone-paper)]">
            Take the method into your own case.
          </h2>
          <p className="mt-2 text-sm text-[var(--stone-paper)]/70">
            Generated locally in your browser. CTI does not receive the file.
          </p>
        </div>
        <button
          type="button"
          onClick={() => download(item.name, item.content, item.mime)}
          className="inline-flex min-h-11 items-center gap-2 border border-[var(--stone-paper)] px-4 py-2 text-sm font-semibold hover:bg-[var(--stone-paper)] hover:text-[var(--stone-ink)]"
        >
          <Download size={16} /> Download toolkit
        </button>
      </div>
    </section>
  );
}

function RecordsBuilder() {
  const [jurisdiction, setJurisdiction] = useState("California");
  const [agency, setAgency] = useState("");
  const [records, setRecords] = useState("");
  const [dates, setDates] = useState("");
  const [copied, setCopied] = useState(false);
  const request = useMemo(() => {
    const law =
      jurisdiction === "California"
        ? "the California Public Records Act, Government Code section 7920.000 et seq."
        : jurisdiction === "Federal"
          ? "the Freedom of Information Act, 5 U.S.C. § 552"
          : "the applicable public-records law";
    return `Subject: Request for public records — ${records || "[record description]"}\n\nTo: ${agency || "[agency / records custodian]"}\n\nPursuant to ${law}, I request electronic copies of the following existing records:\n\n${records || "[Identify record types, custodians, systems, subjects, identifiers, and search terms]"}\n\nDate range: ${dates || "[start date] through [end date]"}.\n\nPlease search the offices, custodians, accounts, and record systems reasonably likely to contain responsive material. Produce records in their native electronic format when available, with nonexempt metadata, and use rolling production if the volume is substantial.\n\nIf any portion is withheld, release all reasonably segregable nonexempt material and identify the specific legal basis for each withholding or redaction. If no records are found, please describe the locations and methods searched. Notify me before incurring any charge. Please preserve potentially responsive records while this request and any administrative review remain pending.\n\nSincerely,\n[Name]\n[Email or mailing address]`;
  }, [jurisdiction, agency, records, dates]);
  const copy = async () => {
    await navigator.clipboard.writeText(request);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <section className="border-y border-border">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="small-caps text-xs text-brick">Browser-local builder</div>
        <h2 className="mt-4 font-serif text-4xl">Draft the request</h2>
        <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
          Nothing entered here is sent to CTI or stored by the site. Review the draft, agency rules,
          and current law before submission.
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <Field label="Jurisdiction">
              <select
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value)}
                className="min-h-11 w-full border border-border bg-background px-3"
              >
                <option>California</option>
                <option>Federal</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Agency or custodian">
              <input
                value={agency}
                onChange={(e) => setAgency(e.target.value)}
                className="min-h-11 w-full border border-border bg-background px-3"
                placeholder="Agency, department, records officer"
              />
            </Field>
            <Field label="Existing records">
              <textarea
                value={records}
                onChange={(e) => setRecords(e.target.value)}
                className="min-h-36 w-full border border-border bg-background p-3"
                placeholder="Record types, custodians, systems, subject, identifiers, search terms"
              />
            </Field>
            <Field label="Date range">
              <input
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                className="min-h-11 w-full border border-border bg-background px-3"
                placeholder="1 Jan 2025 through 31 Dec 2025"
              />
            </Field>
          </div>
          <div>
            <pre className="max-h-[38rem] overflow-auto whitespace-pre-wrap border border-border bg-muted/40 p-5 text-xs leading-relaxed">
              {request}
            </pre>
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                onClick={copy}
                className="inline-flex min-h-11 items-center gap-2 border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
              >
                <Clipboard size={16} />
                {copied ? "Copied" : "Copy request"}
              </button>
              <button
                onClick={() => download("cti-records-request.txt", request)}
                className="inline-flex min-h-11 items-center gap-2 border border-border px-4 py-2 text-sm font-semibold"
              >
                <Download size={16} />
                Download .txt
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DisputeBuilder() {
  const [company, setCompany] = useState("");
  const [item, setItem] = useState("");
  const [basis, setBasis] = useState("");
  const [copied, setCopied] = useState(false);
  const letter = `Subject: Dispute of inaccurate consumer-report information\n\nTo: ${company || "[consumer reporting company or furnisher]"}\n\nI dispute the following item in my consumer report or file disclosure:\n\n${item || "[identify account, record, inquiry, case, or personal-information field and report/reference number]"}\n\nThe information is inaccurate or incomplete because:\n\n${basis || "[state the specific factual error and identify the supporting document]"}\n\nPlease conduct a reasonable reinvestigation, review the enclosed relevant evidence, correct or delete information that cannot be verified accurately, and send me the written result and an updated copy of my report. Please also provide any notices and procedural information required by applicable law.\n\nSincerely,\n[Name]\n[Current address]\n[Report/reference number]`;
  const copy = async () => {
    await navigator.clipboard.writeText(letter);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <section className="border-y border-border">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="small-caps text-xs text-brick">Browser-local dispute draft</div>
        <h2 className="mt-4 font-serif text-4xl">Describe the error, not merely the harm.</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <Field label="Reporting company or furnisher">
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="min-h-11 w-full border border-border bg-background px-3"
              />
            </Field>
            <Field label="Disputed item">
              <textarea
                value={item}
                onChange={(e) => setItem(e.target.value)}
                className="min-h-28 w-full border border-border bg-background p-3"
              />
            </Field>
            <Field label="Why it is inaccurate or incomplete">
              <textarea
                value={basis}
                onChange={(e) => setBasis(e.target.value)}
                className="min-h-28 w-full border border-border bg-background p-3"
              />
            </Field>
          </div>
          <div>
            <pre className="max-h-[34rem] overflow-auto whitespace-pre-wrap border border-border bg-muted/40 p-5 text-xs leading-relaxed">
              {letter}
            </pre>
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                onClick={copy}
                className="inline-flex min-h-11 items-center gap-2 border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
              >
                <Clipboard size={16} />
                {copied ? "Copied" : "Copy dispute"}
              </button>
              <button
                onClick={() => download("cti-consumer-dispute.txt", letter)}
                className="inline-flex min-h-11 items-center gap-2 border border-border px-4 py-2 text-sm font-semibold"
              >
                <Download size={16} />
                Download .txt
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}

function ResourceLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [access, setAccess] = useState("All");
  const resources = useMemo(
    () =>
      CTI_RESOURCES.filter((r) => {
        const haystack =
          `${r.name} ${r.description} ${r.category} ${r.level} ${r.access} ${r.note || ""}`.toLowerCase();
        return (
          (!query || haystack.includes(query.toLowerCase())) &&
          (category === "All" || r.category === category) &&
          (level === "All" || r.level === level) &&
          (access === "All" || r.access === access)
        );
      }),
    [query, category, level, access],
  );
  return (
    <CtiShell>
      <main>
        <PageHero
          eyebrow="Verified entry points"
          title="The CTI resource library"
          dek="A searchable catalog of official and specialist entry points for records, government data, courts, money, companies, property, OSINT, credit, identity, and background reports."
        />
        <section className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid gap-3 md:grid-cols-4">
            <label className="relative md:col-span-1">
              <span className="sr-only">Search resources</span>
              <Search className="absolute left-3 top-3.5" size={16} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search resources"
                className="min-h-11 w-full border border-border bg-background pl-10 pr-3"
              />
            </label>
            <select
              aria-label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="min-h-11 border border-border bg-background px-3"
            >
              <option>All</option>
              {CTI_CATEGORIES.filter((x) => x !== "All").map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
            <select
              aria-label="Jurisdiction"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="min-h-11 border border-border bg-background px-3"
            >
              {["All", "Local", "Regional", "California", "Federal", "General"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
            <select
              aria-label="Authority"
              value={access}
              onChange={(e) => setAccess(e.target.value)}
              className="min-h-11 border border-border bg-background px-3"
            >
              {["All", "Official", "Independent"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
          <div className="mt-6 flex items-center justify-between border-b border-border pb-3 font-mono text-[10px] uppercase tracking-[.12em] text-muted-foreground">
            <span>
              {resources.length} of {CTI_RESOURCES.length} resources
            </span>
            <span>Reviewed 15 Aug 2026</span>
          </div>
          <div className="divide-y divide-border">
            {resources.map((resource) => (
              <a
                key={resource.url}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 py-6 hover:bg-muted/45 md:grid-cols-[1fr_1.5fr_auto]"
              >
                <div>
                  <h2 className="font-serif text-2xl group-hover:text-brick">{resource.name}</h2>
                  <div className="mt-2 flex flex-wrap gap-2 font-mono text-[9px] uppercase tracking-[.1em] text-brick">
                    <span>{resource.category}</span>
                    <span>· {resource.level}</span>
                    <span>· {resource.access}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {resource.description}
                  </p>
                  {resource.note && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      Access note: {resource.note}
                    </p>
                  )}
                </div>
                <ExternalLink size={16} />
              </a>
            ))}
          </div>
          <div className="mt-10 border-l-4 border-brick bg-muted/35 p-5 text-sm leading-relaxed">
            Link inclusion is an entry point, not endorsement of every claim. Procedures, fees,
            coverage, and access conditions can change.{" "}
            <Link to="/corrections" className="font-semibold text-brick underline">
              Suggest a correction.
            </Link>
          </div>
        </section>
        <Related
          links={[
            { label: "Records request", to: "/citizens-transparency/records-request" },
            { label: "OSINT method", to: "/citizens-transparency/osint" },
            { label: "Your data", to: "/citizens-transparency/your-data" },
          ]}
        />
      </main>
    </CtiShell>
  );
}

function ProjectsIndex() {
  return (
    <CtiShell>
      <main>
        <PageHero
          eyebrow="Institutional register"
          title="One institute. Six connected projects."
          dek="CTI develops public research infrastructure, citizen self-audit tools, and document-led accountability projects. Each project has a defined purpose, workflow, privacy posture, limitations, and development path."
        />
        <section className="mx-auto max-w-7xl px-6 py-14">
          <Link
            to="/"
            className="grid gap-4 border-y border-border py-7 hover:bg-muted/45 md:grid-cols-[9rem_1fr_auto]"
          >
            <span className="font-mono text-[10px] uppercase tracking-[.12em] text-brick">
              Operating
            </span>
            <div>
              <h2 className="font-serif text-3xl">Bay Evidence</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                The operating nine-county research observatory for housing instability,
                homelessness, displacement, public spending, service systems, and institutional
                accountability.
              </p>
            </div>
            <ArrowRight size={18} />
          </Link>
          <div className="divide-y divide-border">
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                to={`/citizens-transparency/projects/${project.slug}`}
                className="grid gap-4 py-7 hover:bg-muted/45 md:grid-cols-[9rem_1fr_auto]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[.12em] text-brick">
                  {project.status}
                </span>
                <div>
                  <h2 className="font-serif text-3xl">{project.title}</h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    {project.purpose}
                  </p>
                </div>
                <ArrowRight size={18} />
              </Link>
            ))}
          </div>
        </section>
        <Related
          links={[
            { label: "Choose a CTI pathway", to: "/citizens-transparency" },
            { label: "Resource library", to: "/citizens-transparency/resources" },
          ]}
        />
      </main>
    </CtiShell>
  );
}

function CtiNotFound() {
  return (
    <CtiShell>
      <main className="mx-auto max-w-3xl px-6 py-24">
        <div className="font-mono text-xs uppercase tracking-[.14em] text-brick">
          Guide not found
        </div>
        <h1 className="mt-4 font-serif text-5xl">This CTI route is not in the public register.</h1>
        <Link
          to="/citizens-transparency"
          className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-brick"
        >
          <ArrowLeft size={16} /> Return to CTI
        </Link>
      </main>
    </CtiShell>
  );
}
