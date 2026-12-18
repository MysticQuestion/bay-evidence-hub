export interface GovernancePolicyDoc {
  id: string;
  eyebrow: string;
  title: string;
  effectiveDate: string;
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const MASTHEAD_LEADER = {
  name: "Eric-Michael Wilson, II",
  role: "Founder & Editor-in-Chief",
  location: "West Oakland, California",
  almaMater: "University of California, Berkeley",
  publisher: "Pure Street™ (incubating Citizens Transparency Institute)",
  email: "editor@bayevidence.com",
  bio: "Based in West Oakland, California, and a graduate of the University of California, Berkeley, Eric-Michael Wilson, II founded Bay Evidence under Pure Street™ to build a primary-record, public-interest reporting and research archive on housing insecurity, homelessness, displacement, and public-system accountability across the San Francisco Bay Area.",
  conflictDisclosure:
    "Final editorial authority—including assignment selection, verification thresholds, framing, corrections, and publication timing—rests with the Editor-in-Chief. Wilson holds no employment, contract, board seat, or financial interest in any municipal homelessness agency or contracted shelter/housing provider covered by Bay Evidence. Any future institutional grant, fellowship, or fiscal-sponsorship arrangement will be disclosed on the public funding ledger.",
} as const;

export const GRANT_BUDGET_REVENUE = [
  ["Foundation & journalism project grants", "$45,000"],
  ["Individual & community supporter contributions", "$15,000"],
  ["Fiscal-sponsorship or institutional research partnerships", "$10,000"],
  ["Earned public-records training & methods workshops (editorially separated)", "$5,000"],
] as const;

export const GRANT_BUDGET_EXPENSES = [
  ["Editor-in-Chief / lead investigative reporting compensation", "$36,000"],
  ["Freelance county reporting, fact-checking & copy editing", "$10,000"],
  ["Fiscal sponsorship administration, accounting & insurance reserve", "$6,000"],
  ["Hosting, verification infrastructure, security & privacy-safe analytics", "$4,500"],
  ["Pre-publication legal review & media-liability coverage", "$4,000"],
  ["Community listening sessions, multilingual translation & print flyers", "$3,500"],
  ["Contingency & rapid-response public-records reserve", "$3,500"],
  ["CPRA/FOIA document fees, court dockets & archival records access", "$3,000"],
  ["Original photography, chart production & accessible PDF typesetting", "$2,500"],
  ["Library, clinic & frontline outreach print distribution", "$2,000"],
] as const;

export const MODULAR_GRANT_TIERS = [
  {
    tier: "$10,000 Project Grant",
    name: "Frontline Survival Guides, Provider Verification & Multilingual Print Runs",
    deliverables:
      "Funds quarterly telephone verification of the 95-record Three-County Shelter Survival Guide, Spanish and Chinese print editions of the Oakland 2-1-1 Flyer and One-Page Emergency Route Card, and free physical distribution through East Bay and San Francisco libraries, clinics, and outreach teams.",
  },
  {
    tier: "$25,000 Investigative Grant",
    name: "Follow-the-Money County Contract & Housing-Retention Desk",
    deliverables:
      "Funds six primary-record Follow-the-Money investigations tracing state HHAP, Homekey+, and local Measure W / Measure U / Prop C dollars from appropriation through executed contracts, provider capacity, and 6/12-month housing retention—with downloadable CSV ledgers.",
  },
  {
    tier: "$50,000–$75,000 Core Grant",
    name: "Full Annual Regional Newsroom & Evidence Infrastructure",
    deliverables:
      "Underwrites a full 12-month operating cycle across Alameda, San Francisco, and Contra Costa counties: two flagship investigations, twelve bi-weekly Evidence & Follow-the-Money briefs, twelve Monthly Evidence Digests, quarterly community listening sessions, and continuous source-freshness monitoring.",
  },
] as const;

export const REPORTING_CALENDAR_2026_27 = [
  [
    "Q3 2026 (Completed)",
    "Baseline corpus & 2026 PIT methodology synthesis",
    "Published 127-record audited corpus, Literature Review, Beyond Visibility PIT report, and Sept 2026 Monthly Digest",
  ],
  [
    "Q4 2026 (Completed)",
    "Alameda/Oakland fiscal dockets, system performance & winter survival resources",
    "Published Oct 2026 Digest, 10 December 2026 Evidence & Follow-the-Money Briefs, 76-page Survival Guide, and 2-1-1 Flyers",
  ],
  [
    "January 2027",
    "Eviction filings, rent burden & inflow pathways into homelessness",
    "Cross-county Evidence Brief + machine-readable court/eviction table",
  ],
  [
    "February 2027",
    "Alameda County Home Together 2030 & Measure W contract execution",
    "County accountability report + contract-to-expenditure tracker",
  ],
  [
    "March 2027",
    "San Francisco shelter transitions, supportive housing & retention",
    "Long-form Follow-the-Money investigation + public records packet",
  ],
  [
    "April 2027",
    "Contra Costa CORE/CARE access geography & East County service gaps",
    "County evidence report + updated Survival Guide verification cycle",
  ],
  [
    "May 2027",
    "State budget revisions, HHAP Round 7 disbursements & federal CoC renewals",
    "Fiscal policy brief + updated Follow-the-Money spending ledger",
  ],
  [
    "June 2027",
    "Three-county community listening audit & directory telephone verification",
    "Public engagement & directory corrections memo",
  ],
  [
    "July–August 2027",
    "Year-one regional comparison & annual editorial/corrections audit",
    "Flagship comparative investigation + Annual Impact & Corrections Report",
  ],
] as const;

export const CURATED_WORK_SAMPLES = [
  {
    category: "Follow the Money Brief · December 2026 (No. 12)",
    title: "Oakland Homelessness Strategic Action Plan: Planned Scale vs. Documented Funding",
    note: "Traces city budget dockets, Measure U authority, and operating gaps against official strategic targets.",
    href: "/reports/oakland-homelessness-strategic-action-plan-funding-gap",
  },
  {
    category: "Evidence Brief · December 2026 (No. 11)",
    title: "Alameda County (CA-502) HUD System Performance Measures, FY 2022–2025",
    note: "Audits longitudinal HMIS system-flow indicators—entries, length of homelessness, exits, and returns.",
    href: "/reports/ca502-system-performance-2022-2025",
  },
  {
    category: "Follow the Money Brief · December 2026 (No. 05)",
    title: "Alameda County Measure W Home Together Fund: Five-Year Plan vs. Board Approvals",
    note: "Separates adopted framework allocations from actual Board contract authorizations and unspent balances.",
    href: "/reports/measure-w-home-together-fund-plan-vs-approvals",
  },
  {
    category: "Evidence Brief · December 2026 (No. 10)",
    title: "Alameda County and Oakland Eviction Filings After Local Moratoria",
    note: "Reconciles post-moratorium unlawful-detainer trends and structural inflow risks with explicit method limits.",
    href: "/reports/alameda-oakland-evictions-return-pre-pandemic",
  },
  {
    category: "Flagship Report · July 2026 (No. 02)",
    title: "Beyond Visibility: San Francisco’s 2026 PIT Reductions and Longitudinal Retention",
    note: "Tests what a one-night street-count reduction can and cannot prove about durable housing outcomes.",
    href: "/reports/2026-pit-demographic-divergence",
  },
  {
    category: "Literature Synthesis · July 2026 (No. 01)",
    title: "California at the Edge of the American Housing Crisis",
    note: "Eight-part scholarly and institutional synthesis anchored by a 127-record audited primary-source corpus.",
    href: "/reports/california-at-edge-of-the-american-housing-crisis",
  },
  {
    category: "Frontline Public-Service Manual · November 2026",
    title: "The Bay Area Homelessness & Shelter Survival Guide (76-Page Field Manual & Route Cards)",
    note: "95 documented service/access records across Alameda, Contra Costa, and San Francisco with 72 primary sources.",
    href: "/flyers",
  },
] as const;

export const GOVERNANCE_POLICIES: readonly GovernancePolicyDoc[] = [
  {
    id: "editorial-independence",
    eyebrow: "Policy 01 · Firewall",
    title: "Editorial Independence Policy",
    effectiveDate: "Effective August 22, 2026 · Reviewed December 18, 2026",
    summary:
      "Guarantees that no donor, grantmaker, fiscal sponsor, public official, or covered institution may approve, veto, delay, or alter editorial findings.",
    sections: [
      {
        heading: "Core editorial rule",
        paragraphs: [
          "Editorial decisions at Bay Evidence are made solely on public-interest relevance, primary-record evidentiary quality, fairness, originality, and published geographic scope. No donor, foundation, fiscal sponsor, advertiser, source, public official, contractor, partner, or publisher may approve, suppress, or materially revise editorial content because of a financial or political interest.",
        ],
      },
      {
        heading: "Restricted and general grant firewall",
        paragraphs: [
          "Philanthropic funders may support Bay Evidence through general operating support or project-restricted grants defining a broad topic area, county geography, reporting period, or public deliverable (such as translations or a series of expenditure briefs).",
          "A funder may never select or veto specific stories, sources, subjects, conclusions, methodology cautions, headlines, or publication timing, nor receive pre-publication review of findings.",
        ],
      },
      {
        heading: "Subject fairness and uncertainty",
        paragraphs: [
          "Bay Evidence identifies material uncertainty alongside every finding, separates documented facts from analytical inference, and provides subjects of adverse original accountability findings a reasonable opportunity to respond prior to publication.",
        ],
      },
    ],
  },
  {
    id: "donor-disclosure",
    eyebrow: "Policy 02 · Financial transparency",
    title: "Donor & Grantmaker Disclosure Policy",
    effectiveDate: "Effective August 22, 2026 · Reviewed December 18, 2026",
    summary:
      "Commits Bay Evidence to public disclosure of institutional grants, fiscal sponsors, and donors contributing $5,000 or more annually.",
    sections: [
      {
        heading: "Public funding ledger",
        paragraphs: [
          "Bay Evidence publishes an inspectable funding ledger identifying all institutional foundations, journalism grantmakers, fiscal sponsors, donors contributing $5,000 or more in a calendar year, restricted project grants, general operating grants, and material in-kind support.",
          "Each entry discloses the funder name, award amount or range, grant period, general purpose or geographic scope, and any fiscal-sponsorship administrative fee arrangement.",
        ],
      },
      {
        heading: "Unacceptable conditions & donor privacy",
        paragraphs: [
          "Bay Evidence refuses any contribution conditioned on favorable coverage, suppression of accurate reporting, confidential access to unpublished source material, or partisan campaign activity.",
          "Personal contact and payment data of small-dollar individual supporters below the public-disclosure threshold are protected and never sold, rented, or traded.",
        ],
      },
    ],
  },
  {
    id: "conflicts-of-interest",
    eyebrow: "Policy 03 · Ethics",
    title: "Conflict-of-Interest Policy",
    effectiveDate: "Effective August 22, 2026 · Reviewed December 18, 2026",
    summary:
      "Requires proactive disclosure and recusal whenever personal, financial, contractual, or advocacy ties overlap with covered institutions.",
    sections: [
      {
        heading: "Covered conflicts & recusal",
        paragraphs: [
          "A conflict exists whenever an editor, contributor, or reviewer holds a financial, employment, consulting, board, familial, campaign, or organizational interest in an agency, vendor, ballot measure, or subject covered by Bay Evidence.",
          "Covered personnel must disclose potential conflicts before accepting an assignment. No person may exercise final editorial sign-off over coverage in which they hold a material interest.",
        ],
      },
      {
        heading: "Gifts, political activity & lived experience",
        paragraphs: [
          "Personnel may not accept gifts, favors, travel, or employment promises from sources or covered entities. Paid advocacy, candidacy, or campaign work overlapping Bay Evidence beats must be disclosed and separated from reporting assignments.",
          "Lived experience with housing insecurity is valued context, never a substitute for primary-record corroboration, fair framing, and clear separation between personal testimony and verified findings.",
        ],
      },
    ],
  },
  {
    id: "corrections-policy",
    eyebrow: "Policy 04 · Accountability",
    title: "Corrections, Clarifications & Supersessions Policy",
    effectiveDate: "Effective August 22, 2026 · Reviewed December 18, 2026",
    summary:
      "Forbids silent repair of factual errors; every substantive correction or primary-record supersession is dated and logged publicly.",
    sections: [
      {
        heading: "Mandatory public correction standard",
        paragraphs: [
          "Any materially false, misattributed, miscalculated, or overstated factual claim—including numbers, fiscal stages, dates, names, quotes, or broken source links—receives a dated correction notice on the affected page and a permanent entry in the Public Corrections Ledger (/corrections).",
          "When a later official filing, court order, or enacted text overtakes an earlier verified stage without prior error, Bay Evidence logs an explicit Supersession so historical accuracy is preserved.",
        ],
      },
      {
        heading: "How to request a correction",
        paragraphs: [
          "Readers, agencies, and subjects may submit correction requests to editor@bayevidence.com citing the URL, disputed passage, and supporting primary document. Disagreement with analytical interpretation alone does not constitute a factual error unless the underlying record was misstated.",
        ],
      },
    ],
  },
] as const;
