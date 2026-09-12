import { ExternalLink, Search, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";

import { CTI_OSINT_CATEGORIES, CTI_OSINT_TOOLS, type OsintTool } from "@/lib/cti-osint-tools";

function workflowSteps(tool: OsintTool): string[] {
  const commonClose = `Record the source URL or command, retrieval time, relevant identifiers, and your confidence level. ${tool.name} is a lead source unless the underlying record itself is authoritative.`;

  switch (tool.workflow) {
    case "directory":
      return [
        `Write the research question before opening ${tool.name}. Start with: ${tool.start}.`,
        "Choose the branch or category that matches the identifier you actually possess; do not browse randomly for a person.",
        "Shortlist two or three relevant tools and note whether each is an original data source, an index, or another directory.",
        "Open the underlying source directly and test the same fact with an independent source before treating it as corroborated.",
        commonClose,
      ];
    case "framework":
      return [
        `Create a case/workspace for one defined question and seed it with ${tool.start}.`,
        "Configure passive/public-source modules first. Disable intrusive, authenticated, or active modules unless the target is explicitly authorized.",
        `Run the smallest useful collection in ${tool.name}; review which source produced each returned entity or relationship.`,
        "Manually open high-value results and remove false positives, stale data, shared-name collisions, and unsupported automated correlations.",
        commonClose,
      ];
    case "username":
      return [
        `Normalize the handle exactly as observed, including punctuation and capitalization where relevant. Starting input: ${tool.start}.`,
        `Submit the handle to ${tool.name} and save the candidate account URLs rather than assuming every positive result belongs to one person.`,
        "Open each candidate profile and compare independent identity markers such as avatar history, biography, location, links, posting topics, and account dates.",
        "Assign a confidence level: handle-only match, probable match, or corroborated match. A shared username by itself is not identity proof.",
        commonClose,
      ];
    case "email":
      return [
        `Confirm you have a legitimate basis to examine the address. Start with ${tool.start}.`,
        `Use ${tool.name} only for the service's intended public signal—registration, breach exposure, reputation, professional contact, or domain metadata.`,
        "Collect only the minimum metadata needed for the investigation. Do not retrieve, test, reuse, or publish passwords, recovery codes, or private account content.",
        "Corroborate identity or exposure with a second lawful source and distinguish a historical breach from current account compromise.",
        commonClose,
      ];
    case "phone":
      return [
        `Normalize the number to international format where possible and document why the lookup is justified. Starting input: ${tool.start}.`,
        `Use ${tool.name} to obtain only the available public metadata, directory association, carrier, or registration signal.`,
        "Treat crowd-sourced names, tags, and approximate locations as unverified leads; numbers are recycled and databases become stale.",
        "Corroborate any identity match with independent public records or direct evidence and minimize collection of home-address or family data.",
        commonClose,
      ];
    case "people":
      return [
        `Define the person precisely before searching: full name, approximate age, jurisdiction, profession, or another non-sensitive discriminator. Start with ${tool.start}.`,
        `Search ${tool.name} and separate possible matches from the specific individual in your case file.`,
        "Use aggregator data to identify jurisdictions, aliases, cases, companies, or other leads—not as the final authority for consequential facts.",
        "Verify court, corporate, property, custody, or regulatory information at the originating official source and redact unnecessary residential or family data.",
        commonClose,
      ];
    case "social":
      return [
        `Turn the research question into a bounded query using ${tool.start}.`,
        `Use ${tool.name} to locate the smallest relevant set of public posts, channels, accounts, or mentions; narrow by date and exact phrase whenever possible.`,
        "Open the original post or channel rather than relying only on an analytics dashboard, search snippet, or repost.",
        "Capture chronology, author/account identity, edits or deletions where observable, and whether multiple sources are independent or merely copying one another.",
        commonClose,
      ];
    case "domain":
      return [
        `Canonicalize the domain and confirm it is the entity you intend to research. Starting input: ${tool.start}.`,
        `Use ${tool.name} for passive DNS, certificates, WHOIS, subdomains, technologies, routing, or historical infrastructure as appropriate.`,
        "Record timestamps because DNS, certificates, hosting, and ownership change; a historical association is not necessarily current control.",
        "Cross-check important relationships with a second infrastructure source and, for ownership claims, an authoritative registry or organization record.",
        commonClose,
      ];
    case "network-passive":
      return [
        `Begin with a known IP, domain, ASN, certificate, or organization that you are permitted to investigate. Starting input: ${tool.start}.`,
        `Search ${tool.name}'s existing internet-wide index instead of sending traffic to unrelated systems.`,
        "Review service banners, scan timestamps, certificates, ports, and network ownership; treat the data as a dated observation rather than a live guarantee.",
        "If validation requires direct probing, stop unless the system is yours or you have explicit authorization for active testing.",
        commonClose,
      ];
    case "network-active":
      return [
        `Obtain explicit authorization and write down the exact hosts, ports, dates, rate limits, and prohibited actions before using ${tool.name}.`,
        `Load only the approved target set. Starting input: ${tool.start}.`,
        "Begin with the least intrusive scan that answers the question; use conservative rates and do not expand scope because a new host or service appears interesting.",
        "Save the command, version, timestamps, and raw output; confirm positives using another authorized method rather than escalating automatically.",
        "Stop immediately on scope ambiguity, instability, or evidence that the target is owned by a third party not covered by the authorization.",
      ];
    case "image":
      return [
        `Preserve the original file or original public URL first. Work from a copy. Starting input: ${tool.start}.`,
        `Use ${tool.name} on the full image and, where useful, on crops containing distinctive faces, signs, buildings, objects, or textures.`,
        "Compare publication dates, source pages, metadata, and visual details. Missing metadata is not evidence of manipulation because platforms often strip it.",
        "Treat forensic filters and face-similarity results as indicators, not verdicts; seek independent confirmation from chronology, geography, or primary-source context.",
        commonClose,
      ];
    case "video":
      return [
        `Preserve the original public URL or authorized file and note the upload time, account, title, and stated location. Starting input: ${tool.start}.`,
        `Use ${tool.name} to extract keyframes, transcript, scenes, or detector outputs relevant to the question.`,
        "Reverse-search several distinct keyframes and compare the earliest known appearances rather than relying on one frame.",
        "Test chronology, audio/visual continuity, geolocation clues, and any synthetic-media score against independent evidence; model scores are probabilistic.",
        commonClose,
      ];
    case "geoint":
      return [
        `Write a location or timing hypothesis and list the visible fixed clues. Starting input: ${tool.start}.`,
        `Use ${tool.name} to test road geometry, terrain, building footprints, satellite imagery, street imagery, transport tracks, or environmental layers.`,
        "Compare at least three independent clue types—for example road shape, signage, terrain, and shadow geometry—before assigning high confidence.",
        "Record imagery dates, coverage gaps, map-edit dates, and sensor limitations; do not assume a current map label existed at the event time.",
        commonClose,
      ];
    case "darkweb":
      return [
        `Define a narrow lawful research purpose before searching. Starting input: ${tool.start}.`,
        "Use a separated, hardened research environment and current OPSEC procedures; do not authenticate into illicit services or interact with sellers, victims, or operators.",
        `Use ${tool.name} only to identify material necessary to the question. Avoid illegal, exploitative, or clearly private content and do not download credential dumps or victim datasets.`,
        "Preserve only minimal metadata such as title, source identifier, date, and a lawful archive/reference where appropriate; escalate sensitive findings through legal/security counsel.",
        commonClose,
      ];
    case "company":
      return [
        `Resolve the entity's exact legal name, jurisdiction, and unique identifier before pivoting. Starting input: ${tool.start}.`,
        `Search ${tool.name} for filings, officers, ownership, sanctions, funding, trade, counterparties, or corporate relationships relevant to the question.`,
        "Separate registry facts from vendor-enriched estimates and distinguish current officers/owners from historical ones.",
        "Confirm material facts in the authoritative company registry, securities filing, sanctions instrument, contract, or other primary record whenever available.",
        commonClose,
      ];
    case "crypto":
      return [
        `Confirm the chain and copy the exact address, transaction hash, token, or contract identifier. Starting input: ${tool.start}.`,
        `Use ${tool.name} to review transaction history, counterparties, labels, timing, and flows without attempting to access any wallet.`,
        "Treat entity labels and clustering as analytical claims unless independently documented; an address is not a real-world identity by itself.",
        "Verify important transfers on the underlying chain explorer and preserve transaction hashes, block numbers, timestamps, and the label source.",
        commonClose,
      ];
    case "archive":
      return [
        `Normalize the public URL or domain and define the date window you need. Starting input: ${tool.start}.`,
        `Search ${tool.name} for existing captures before creating a new one.`,
        "Compare multiple snapshots around the relevant date to distinguish a genuine change from a failed capture, redirect, or missing asset.",
        "Record the exact archive timestamp, original URL, capture URL, and any missing interactive content or images.",
        commonClose,
      ];
    case "code":
      return [
        `Use a precise public-code term, repository, filename, hash, or organization. Starting input: ${tool.start}.`,
        `Search ${tool.name}, then open the originating repository, file, commit, or paste rather than relying on a result snippet.`,
        "Inspect commit history and surrounding code to establish context, authorship, and whether the material was later removed or corrected.",
        "If you encounter credentials or secrets, do not test them. Preserve minimal evidence and use responsible disclosure or the owner's security process.",
        commonClose,
      ];
    case "threat":
      return [
        `Start with a defensible indicator such as a hash, domain, URL, IP, family name, or event from your own logs. Starting input: ${tool.start}.`,
        `Search ${tool.name} without executing a file or directly visiting a suspicious URL from a normal workstation.`,
        "Compare first/last-seen dates, detection names, confidence, and source provenance across at least one additional threat-intelligence source.",
        "Separate indicator reputation from attribution; a malicious IP, shared host, or detection label does not by itself identify the responsible actor.",
        commonClose,
      ];
    case "enterprise":
      return [
        `Create a governed case with a defined purpose, authorized users, retention period, and permitted datasets. Starting input: ${tool.start}.`,
        `Ingest or query only sources allowed by the organization's license, law, policy, and investigation mandate.`,
        `Use ${tool.name}'s correlation, graph, search, or model features to generate leads, while preserving lineage back to the original record.`,
        "Require human review for consequential identity, risk, or relationship findings and document why an analyst accepted or rejected automated suggestions.",
        "Export an audit-ready result containing source references, analytical limits, access controls, and correction/retention decisions.",
      ];
    default:
      return [tool.start, tool.example, commonClose];
  }
}

export function CtiOsintLibrary({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [surface, setSurface] = useState("All");
  const [risk, setRisk] = useState("All");

  const tools = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return CTI_OSINT_TOOLS.filter((tool) => {
      const haystack =
        `${tool.name} ${tool.summary} ${tool.category} ${tool.surface} ${tool.access} ${tool.risk} ${tool.start} ${tool.example} ${tool.note || ""}`.toLowerCase();
      return (
        (!needle || haystack.includes(needle)) &&
        (category === "All" || tool.category === category) &&
        (surface === "All" || tool.surface === surface) &&
        (risk === "All" || tool.risk === risk)
      );
    });
  }, [category, query, risk, surface]);

  return (
    <section id="osint-field-manual" className="border-y border-border bg-muted/20">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-18">
        <div className="grid gap-8 border-b border-border pb-8 lg:grid-cols-[.65fr_1.35fr]">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[.2em] text-brick">
              CTI / OSINT field manual
            </div>
            <div className="mt-4 font-mono text-xs text-muted-foreground">
              {CTI_OSINT_TOOLS.length} indexed tools · instructions included
            </div>
          </div>
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl">The tool is never the finding.</h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
              Every entry begins with the proper starting identifier, gives a worked example, and
              then lays out a reproducible sequence for collection, corroboration, evidence
              preservation, and safe use. Availability, pricing, APIs, and platform access can
              change; CTI treats status as something to verify at the time of use.
            </p>
          </div>
        </div>

        <div className="mt-7 grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <label className="relative">
            <span className="sr-only">Search OSINT tools</span>
            <Search
              size={16}
              className="absolute left-3 top-3.5 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search tool, identifier, task, or example…"
              className="min-h-11 w-full border border-border bg-background pl-10 pr-3 text-sm"
            />
          </label>
          <select
            aria-label="OSINT category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="min-h-11 border border-border bg-background px-3 text-sm"
          >
            {CTI_OSINT_CATEGORIES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <select
            aria-label="Tool interface"
            value={surface}
            onChange={(event) => setSurface(event.target.value)}
            className="min-h-11 border border-border bg-background px-3 text-sm"
          >
            {["All", "Web", "CLI", "Desktop", "API", "Mixed", "Browser extension"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <select
            aria-label="Risk class"
            value={risk}
            onChange={(event) => setRisk(event.target.value)}
            className="min-h-11 border border-border bg-background px-3 text-sm"
          >
            {["All", "Passive", "Sensitive", "Authorized-active"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 font-mono text-[10px] uppercase tracking-[.12em] text-muted-foreground">
          <span>{tools.length} results</span>
          <span>Public sources only · verify current status before use</span>
        </div>

        <div className={compact ? "divide-y divide-border" : "mt-2 divide-y divide-border"}>
          {tools.map((tool, index) => {
            const steps = workflowSteps(tool);
            return (
              <details key={`${tool.name}-${tool.category}`} className="group py-6">
                <summary className="grid cursor-pointer list-none gap-4 md:grid-cols-[3rem_1fr_auto] md:items-start">
                  <div className="font-mono text-xs text-brick">
                    {String(index + 1).padStart(3, "0")}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-2xl sm:text-3xl">{tool.name}</h3>
                      <span className="border border-border px-2 py-1 font-mono text-[9px] uppercase tracking-[.1em] text-muted-foreground">
                        {tool.surface}
                      </span>
                      <span
                        className={`border px-2 py-1 font-mono text-[9px] uppercase tracking-[.1em] ${tool.risk === "Authorized-active" ? "border-amber-500/40 text-amber-300" : tool.risk === "Sensitive" ? "border-blue-400/35 text-blue-200" : "border-border text-muted-foreground"}`}
                      >
                        {tool.risk}
                      </span>
                    </div>
                    <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">
                      {tool.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[9px] uppercase tracking-[.1em] text-brick">
                      <span>{tool.category}</span>
                      <span>{tool.access}</span>
                    </div>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[.12em] text-muted-foreground group-open:text-brick">
                    Open procedure +
                  </div>
                </summary>

                <div className="ml-0 mt-6 grid gap-6 border-l border-border pl-5 md:ml-12 lg:grid-cols-[.75fr_1.25fr] lg:pl-8">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[.14em] text-brick">
                      Start with
                    </div>
                    <p className="mt-2 text-sm leading-relaxed">{tool.start}</p>

                    <div className="mt-6 font-mono text-[10px] uppercase tracking-[.14em] text-brick">
                      Worked example
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {tool.example}
                    </p>

                    {tool.note && (
                      <p className="mt-6 border-l-2 border-brick pl-4 text-xs leading-relaxed text-muted-foreground">
                        <strong className="text-foreground">Status note:</strong> {tool.note}
                      </p>
                    )}

                    {tool.url && (
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex min-h-11 items-center gap-2 border border-border px-4 py-2 text-xs font-semibold hover:border-brick hover:text-brick"
                      >
                        Open official/project site <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.14em] text-brick">
                      <ShieldCheck size={14} aria-hidden="true" /> Step-by-step use
                    </div>
                    <ol className="mt-3 divide-y divide-border border-y border-border">
                      {steps.map((step, stepIndex) => (
                        <li key={step} className="grid gap-3 py-4 sm:grid-cols-[2.5rem_1fr]">
                          <span className="font-mono text-[10px] text-brick">
                            {String(stepIndex + 1).padStart(2, "0")}
                          </span>
                          <p className="text-sm leading-relaxed text-muted-foreground">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </details>
            );
          })}
        </div>

        {tools.length === 0 && (
          <div className="py-16 text-center">
            <h3 className="font-serif text-2xl">No matching tool</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Broaden the search or clear one of the filters.
            </p>
          </div>
        )}

        <div className="mt-10 grid gap-5 border border-border bg-background/60 p-5 text-sm leading-relaxed text-muted-foreground md:grid-cols-2">
          <p>
            <strong className="text-foreground">Evidence rule.</strong> A tool output is normally a
            lead or analytical aid. Preserve the originating webpage, filing, post, transaction, map
            layer, file, or other primary material whenever the claim matters.
          </p>
          <p>
            <strong className="text-foreground">Safety rule.</strong> “Authorized-active” tools
            require explicit scope. Sensitive identity, breach, people-search, face-search, phone,
            and dark-web tools require heightened necessity, minimization, and publication judgment.
          </p>
        </div>
      </div>
    </section>
  );
}
