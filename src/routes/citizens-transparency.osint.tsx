import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Download, ShieldCheck } from "lucide-react";

import { CtiOsintLibrary } from "@/components/CtiOsintLibrary";
import { CTI_NAV } from "@/lib/cti-guides";

export const Route = createFileRoute("/citizens-transparency/osint")({
  head: () => ({
    meta: [
      { title: "OSINT Field Manual · Citizens Transparency Institute" },
      {
        name: "description",
        content:
          "A practical, lawful OSINT field manual with searchable tools, step-by-step procedures, worked examples, evidence standards, and safety classifications.",
      },
    ],
  }),
  component: CtiOsintPage,
});

const METHOD = [
  [
    "01",
    "Question",
    "Write a falsifiable question and identify what would confirm or disprove it.",
  ],
  [
    "02",
    "Resolve",
    "Normalize names, aliases, domains, accounts, dates, locations, and unique identifiers before pivoting.",
  ],
  [
    "03",
    "Collect",
    "Use the least intrusive public source that can answer the question and preserve the original material.",
  ],
  [
    "04",
    "Corroborate",
    "Find independent confirmation and distinguish a second source from a copied version of the first.",
  ],
  [
    "05",
    "Disconfirm",
    "Search deliberately for contrary records, later corrections, alternate identities, and innocent explanations.",
  ],
  [
    "06",
    "Publish",
    "Show the evidence, state uncertainty, minimize personal data, and keep a reproducible research log.",
  ],
] as const;

const STARTING_POINTS = [
  [
    "Username",
    "Cross-platform account discovery → verify profile markers → archive original profiles.",
  ],
  [
    "Email",
    "Registration / reputation / breach exposure → domain context → verify identity and current risk separately.",
  ],
  [
    "Domain",
    "Certificate Transparency → passive DNS → archives → technology / infrastructure → corporate records.",
  ],
  ["Image", "Reverse image → crops → metadata / forensics → geolocation → chronology."],
  [
    "Company",
    "Exact legal entity → official registry → officers / ownership → money / litigation / contracts.",
  ],
  [
    "IP / service",
    "Passive internet index first → ownership / ASN → authorized validation only when necessary.",
  ],
] as const;

function CtiOsintPage() {
  const downloadLog = () => {
    const content =
      "item_id,collected_at,source_title,publisher,url_or_record_id,record_date,claim_supported,original_saved,hash,status,contrary_evidence,notes\nCTI-001,,,,,,,yes/no,,lead/partial/verified/contested,,";
    const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "cti-osint-evidence-log.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-[var(--stone-ink)] text-[var(--stone-paper)]">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/citizens-transparency"
              className="font-mono text-[10px] uppercase tracking-[.2em] text-[var(--stone-paper)]/70 hover:text-[var(--stone-paper)]"
            >
              Citizens Transparency Institute
            </Link>
            <span className="border border-[var(--stone-paper)]/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[.14em]">
              Open-source verification lab
            </span>
          </div>
          <div className="grid gap-8 py-14 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
            <div>
              <div className="font-mono text-xs uppercase tracking-[.22em] text-[var(--stone-rust-light)]">
                OSINT / field manual
              </div>
              <h1 className="mt-5 max-w-5xl font-serif text-5xl leading-[.98] text-[var(--stone-paper)] sm:text-7xl lg:text-[5.6rem]">
                Public sources. Reproducible methods. Qualified conclusions.
              </h1>
            </div>
            <div className="border-l border-[var(--stone-paper)]/25 pl-6">
              <p className="font-serif text-xl leading-relaxed text-[var(--stone-paper)]/80">
                A working manual for journalists, civic researchers, investigators, analysts,
                students, and people auditing their own digital exposure.
              </p>
              <a
                href="#osint-field-manual"
                className="mt-7 inline-flex min-h-11 items-center gap-2 border border-[var(--stone-paper)] px-4 py-2 text-sm font-semibold hover:bg-[var(--stone-paper)] hover:text-[var(--stone-ink)]"
              >
                Browse the tools <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <nav
        className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur"
        aria-label="CTI section navigation"
      >
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-2">
          {CTI_NAV.map(([label, to]) => (
            <a
              key={to}
              href={to}
              className="inline-flex min-h-11 shrink-0 items-center px-3 font-mono text-[10px] uppercase tracking-[.11em] hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      <main>
        <section className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[.18em] text-brick">
                Operating doctrine
              </div>
              <h2 className="mt-4 font-serif text-4xl">The method comes before the tool.</h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                CTI uses OSINT for public-interest accountability, journalism, scholarship, security
                research, and personal privacy audits. Tools do not authorize access to private
                accounts, defeat authentication, or convert a weak inference into proof.
              </p>
              <button
                onClick={downloadLog}
                type="button"
                className="mt-7 inline-flex min-h-11 items-center gap-2 border border-border px-4 py-2 text-sm font-semibold hover:border-brick hover:text-brick"
              >
                <Download size={16} aria-hidden="true" /> Evidence log .csv
              </button>
            </div>
            <ol className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {METHOD.map(([number, label, text]) => (
                <li key={label} className="bg-background p-6">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[.15em] text-brick">
                    <span>{label}</span>
                    <span>{number}</span>
                  </div>
                  <p className="mt-7 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-y border-border bg-muted/20">
          <div className="mx-auto max-w-7xl px-6 py-12">
            <div className="grid gap-8 lg:grid-cols-[.6fr_1.4fr]">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[.18em] text-brick">
                  Pivot logic
                </div>
                <h2 className="mt-4 font-serif text-4xl">Start with what you actually know.</h2>
              </div>
              <div className="divide-y divide-border border-y border-border">
                {STARTING_POINTS.map(([label, text]) => (
                  <div key={label} className="grid gap-3 py-4 sm:grid-cols-[8rem_1fr]">
                    <div className="font-mono text-xs text-brick">{label}</div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CtiOsintLibrary />

        <section className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="border-t-2 border-foreground pt-5">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.15em] text-brick">
                <ShieldCheck size={15} aria-hidden="true" /> Evidence standard
              </div>
              <h2 className="mt-4 font-serif text-3xl">What earns confidence</h2>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
                {[
                  "The exact source, retrieval time, and identifier are preserved.",
                  "A second source is genuinely independent, not a republication of the first.",
                  "Entity resolution uses multiple discriminators rather than a shared name, handle, face, or address alone.",
                  "Contrary evidence was actively sought and logged.",
                  "The conclusion states what remains unknown and what could change it.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check size={16} className="mt-0.5 shrink-0 text-brick" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t-2 border-brick pt-5">
              <div className="font-mono text-[10px] uppercase tracking-[.15em] text-brick">
                Hard limits
              </div>
              <h2 className="mt-4 font-serif text-3xl">What CTI does not teach</h2>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                No credential theft, authentication bypass, account takeover, stalking, doxxing,
                unauthorized scanning, malware execution against third parties, social engineering
                for private data, or use of leaked passwords. Active network tools in this manual
                are explicitly restricted to systems you own or have written authorization to test.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-muted/20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-10 text-sm">
          <p className="max-w-2xl text-muted-foreground">
            CTI provides public-interest research infrastructure and general information. Tool
            availability, pricing, APIs, platform restrictions, and legal rules can change.
          </p>
          <Link
            to="/citizens-transparency/resources"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-brick"
          >
            Full resource library <ArrowRight size={15} />
          </Link>
        </div>
      </footer>
    </div>
  );
}
