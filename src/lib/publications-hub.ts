export interface PublicFlyerItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Public-service flyer" | "Outreach route card" | "Field manual";
  geography: string;
  edition: string;
  formatNote: string;
  summary: string;
  caution: string;
  downloadUrl: string;
  downloadFilename: string;
  previewImage?: string;
  previewAlt?: string;
}

export interface NewsletterIssue {
  id: string;
  periodLabel: string;
  title: string;
  version: string;
  statusLabel: string;
  isFinal: boolean;
  publishedOrUpdated: string;
  summary: string;
  webRoute?: string;
  pdfUrl?: string;
}

export interface InstitutionalKit {
  id: string;
  eyebrow: string;
  title: string;
  audience: string;
  summary: string;
  items: {
    label: string;
    detail: string;
    href: string;
    isDownload?: boolean;
  }[];
}

export const SPANISH_SERVICE_GUIDES = [
  {
    id: "FLYER-OAK-BER-ES-2026-12",
    title: "Vivienda y orientación legal",
    subtitle: "Oakland y Berkeley",
    category: "Public-service flyer",
    geography: "Oakland · Berkeley",
    edition: "26 de diciembre de 2026",
    formatNote: "Español · 1 página · PDF",
    summary:
      "Teléfonos para solicitar albergue, orientación migratoria y ayuda con beneficios públicos en el condado de Alameda.",
    caution:
      "Cada programa tiene sus propios requisitos. Llame antes de acudir para confirmar horarios y disponibilidad.",
    downloadUrl: "/downloads/oakland-berkeley-vivienda-orientacion-legal-es.pdf",
    downloadFilename: "Guia_de_apoyo_Oakland_Berkeley.pdf",
  },
  {
    id: "FLYER-OAK-BACS-ES-2026-12",
    title: "Servicios de BACS en Oakland",
    subtitle: "Bay Area Community Services",
    category: "Public-service flyer",
    geography: "Oakland",
    edition: "26 de diciembre de 2026",
    formatNote: "Español · 1 página · PDF",
    summary:
      "Direcciones, horarios y teléfonos para pedir ayuda con la vivienda, la renta atrasada, el empleo y la salud mental.",
    caution:
      "La evaluación no garantiza alojamiento. Para consultar opciones de albergue esta noche, llame al 211.",
    downloadUrl: "/downloads/oakland-servicios-bacs-es.pdf",
    downloadFilename: "Guia_BACS_Oakland.pdf",
  },
] as const satisfies readonly PublicFlyerItem[];

export const PUBLIC_FLYERS_AND_GUIDES: readonly PublicFlyerItem[] = [
  ...SPANISH_SERVICE_GUIDES,
  {
    id: "FLYER-OAK-211-2026-11",
    title: "Oakland 2-1-1 Shelter & Local Assistance Flyer",
    subtitle: "Single-page public-service posting for Oakland and Alameda County crisis referrals",
    category: "Public-service flyer",
    geography: "Oakland · Alameda County",
    edition: "Updated November 2026",
    formatNote: "1 page · Print-ready PDF (603 KB)",
    summary:
      "Concise posting for libraries, clinics, community boards, and outreach workers directing Oakland residents to 2-1-1 for 24/7 confidential shelter referrals, housing navigation, food, healthcare, legal aid, and severe-weather activations.",
    caution:
      "Shelter availability and emergency warming arrangements change daily. Call 2-1-1 before traveling; call 911 for immediate danger or medical emergencies.",
    downloadUrl: "/downloads/bay-evidence-oakland-211-shelter-resources.pdf",
    downloadFilename: "Bay_Evidence_Oakland_211_Shelter_Resources_Flyer.pdf",
    previewImage: "/images/bay-evidence-oakland-211-shelter-resources.jpg",
    previewAlt:
      "Bay Evidence 2-1-1 flyer for Oakland: shelter, housing referrals, food, rent and utility support, healthcare, transportation, legal aid, and severe-weather information.",
  },
  {
    id: "FLYER-BAY-QUICK-CARD-2026-11",
    title: "One-Page Emergency Shelter Route Card",
    subtitle: "Field Appendix A · Stampable three-county triage and denial-response card",
    category: "Outreach route card",
    geography: "Alameda · Contra Costa · San Francisco",
    edition: "November 2026",
    formatNote: "1 page · Print-ready PDF (82 KB) · Agency stamp block",
    summary:
      "Pocket and clipboard reference covering first-contact numbers and access points across Alameda County (211 / HRCs), Contra Costa County (211 / HOPE to 20121 / CORE / CARE Centers), and San Francisco (311 / 628-652-8000 / adult, family, and youth access points), plus five concrete questions to ask if denied admission.",
    caution:
      "Verify access hours before travel. Includes dedicated blank lines for a local outreach team or distributing agency stamp and safe callback notes.",
    downloadUrl: "/downloads/bay-evidence-shelter-emergency-quick-start-card-2026.pdf",
    downloadFilename: "Bay_Evidence_Shelter_Emergency_Quick_Start_Card_2026.pdf",
  },
  {
    id: "GUIDE-BAY-SURVIVAL-MANUAL-2026-11",
    title: "The Bay Area Homelessness & Shelter Survival Guide",
    subtitle:
      "County-organized field manual for shelter, Coordinated Entry, safe parking, basic needs, supportive housing, and rights-based assistance",
    category: "Field manual",
    geography: "Alameda (40) · Contra Costa (23) · San Francisco (32)",
    edition: "First Researched Edition · November 2026",
    formatNote: "76 pages · PDF (1.53 MB) · 95 resource records · 72 primary sources",
    summary:
      "Eighteen practical chapters, a 95-record three-county service and access directory, eight printable field appendices (intake checklist, scripts for asking for help and accommodations, 7-day navigation worksheet, grievance log, glossary), and an audited 72-entry primary-source register.",
    caution:
      "First researched edition compiled from official and provider publications as of November 1, 2026. No live bed availability or independent telephone-audited vacancy is claimed; reconfirm hours and referral rules before expending transit fare.",
    downloadUrl: "/downloads/bay-evidence-homelessness-and-shelter-survival-guide-2026.pdf",
    downloadFilename: "Bay_Evidence_Homelessness_and_Shelter_Survival_Guide_2026.pdf",
  },
] as const;

export const NEWSLETTER_DIGEST_ISSUES: readonly NewsletterIssue[] = [
  {
    id: "DIGEST-2026-10",
    periodLabel: "October 2026",
    title: "Monthly Evidence Digest — October 2026",
    version: "Version 1.0 · Final issue",
    statusLabel: "FINAL PUBLISHED",
    isFinal: true,
    publishedOrUpdated: "Verified through Oct 31 · Published Nov 1, 2026",
    summary:
      "Covers 19 Bay Area, California, and federal developments, 5 policy initiatives, 9 funding records (including Oakland Measure U allocation authority, Alameda Measure W dockets, and Homekey+ awards), Alameda County's full 8,201-person 2026 PIT report, 4 research evaluations, and 5 logged corrections/supersessions.",
    webRoute: "/week-in-evidence",
    pdfUrl: "/documents/Bay_Evidence_Monthly_Digest_October_2026.pdf",
  },
  {
    id: "DIGEST-2026-09",
    periodLabel: "September 2026",
    title: "Monthly Evidence Digest — September 2026",
    version: "Version 1.0 · Final issue",
    statusLabel: "FINAL PUBLISHED",
    isFinal: true,
    publishedOrUpdated: "Verified through Sep 30 · Published Oct 5, 2026",
    summary:
      "Synthesis of chaptered California housing-security statutes (AB 1924, AB 1556, AB 1294, SB 328, SB 113), the $890M HHAP Round 7 state budget provision, San Francisco's 147-site public-property screening, and federal HUD CoC NOFO litigation.",
    pdfUrl: "/documents/Bay_Evidence_Monthly_Digest_September_2026.pdf",
  },
  {
    id: "DIGEST-2026-12",
    periodLabel: "December 2026",
    title: "December 2026 Editorial Ledger (Month-to-Date)",
    version: "v0.6 · Active intake",
    statusLabel: "LIVE INTAKE IN PROGRESS",
    isFinal: false,
    publishedOrUpdated: "Updated continuously through Dec 17, 2026",
    summary:
      "Active month-to-date intake tracking H.R. 1520 CoC renewal provisions, First Circuit and District of Massachusetts HUD orders, Gilroy TRO extension, DHCS Flex Pools RFA revisions, Alameda BOS Dec 8/15 contract dockets, and 10 published December 2026 briefs. Finalized after month close.",
    webRoute: "/newsroom",
  },
  {
    id: "DIGEST-2026-11",
    periodLabel: "November 2026",
    title: "November 2026 Assembly Inventory",
    version: "v0.1 · Held for source reconciliation",
    statusLabel: "HELD FOR RECONCILIATION",
    isFinal: false,
    publishedOrUpdated: "Assembly logged Dec 5, 2026",
    summary:
      "52 November 2026 development, policy, funding, judicial, research, and certified local ballot records are indexed in the public newsroom and editorial ledger while month-boundary source reconciliation and chart checks complete. Held rather than presented as a finalized PDF issue.",
    webRoute: "/news",
  },
] as const;

export const INSTITUTIONAL_KITS: readonly InstitutionalKit[] = [
  {
    id: "KIT-COMMUNITY-OUTREACH",
    eyebrow: "Kit 01 · Field & Frontline Distribution",
    title: "Community Shelter & Outreach Distribution Kit",
    audience: "For public libraries, clinics, street-outreach teams, day centers, mutual-aid groups, and residents",
    summary:
      "Print-ready flyers, stampable one-page route cards, and the full 76-page three-county survival guide designed for zero-cost local reproduction without login gates or tracking.",
    items: [
      {
        label: "Oakland 2-1-1 Shelter & Local Assistance Flyer (PDF)",
        detail: "1-page bulletin-board flyer for Oakland & Alameda County crisis referrals.",
        href: "/downloads/bay-evidence-oakland-211-shelter-resources.pdf",
        isDownload: true,
      },
      {
        label: "Three-County Emergency Shelter Route Card (PDF)",
        detail: "1-page Field Appendix A for Alameda, Contra Costa & SF with local agency stamp block.",
        href: "/downloads/bay-evidence-shelter-emergency-quick-start-card-2026.pdf",
        isDownload: true,
      },
      {
        label: "Bay Area Homelessness & Shelter Survival Guide (76-Page PDF)",
        detail: "18 chapters, 95 county service records, scripts, worksheets, and 72 primary sources.",
        href: "/downloads/bay-evidence-homelessness-and-shelter-survival-guide-2026.pdf",
        isDownload: true,
      },
      {
        label: "Interactive Get Help Directory",
        detail: "Filter verified regional resources by county and urgent situation online.",
        href: "/get-help",
      },
      {
        label: "Help Tonight (Low-Bandwidth Shelter & Rights Card)",
        detail: "Zero-bloat text mode with tap-to-call triage, ADA shelter accommodation scripts, and sweep property checklists.",
        href: "/help-now",
      },
    ],
  },
  {
    id: "KIT-CIVIC-RECORDS",
    eyebrow: "Kit 02 · Public Records & Verification",
    title: "Civic Records & Open-Source Accountability Kit",
    audience: "For journalists, neighborhood researchers, tenant advocates, students, and oversight bodies",
    summary:
      "Browser-local statutory records-request builders, reproducible verification checklists, and machine-readable exports of the Bay Evidence source corpus.",
    items: [
      {
        label: "CPRA & FOIA Public Records Request Workbench",
        detail: "Generate tailored California CPRA and federal FOIA requests locally in your browser.",
        href: "/citizens-transparency",
      },
      {
        label: "Open-Source Verification (OSINT) Method",
        detail: "Six-stage protocol for testing public claims, preserving primary records, and logging limits.",
        href: "/citizens-transparency/osint",
      },
      {
        label: "Citizen Personal Data Audit Guide",
        detail: "Inspect and dispute credit, tenant-screening, employment, banking, and background files.",
        href: "/citizens-transparency/your-data",
      },
      {
        label: "Public Source Ledger Exports (CSV & JSON)",
        detail: "Download the audited 127-record source ledger with evidence tiers and link-audit states.",
        href: "/data/downloads",
      },
      {
        label: "Student, Community & Civil-Servant Research Hub",
        detail: "Agenda-packet & budget primers, open capstone questions, and Bay Area housing acronym decoder.",
        href: "/students",
      },
    ],
  },
  {
    id: "KIT-FUNDER-PRESS",
    eyebrow: "Kit 03 · Institutional Diligence",
    title: "Grantmaker, Fiscal Sponsor & Press Kit",
    audience: "For philanthropy program officers, 501(c)(3) fiscal sponsors, research partners, and media",
    summary:
      "Complete editorial-firewall policies, masthead and conflict disclosures, 2026–2027 operating budget and modular grant tiers, 12-month reporting calendar, and original work samples.",
    items: [
      {
        label: "Funding Readiness & Governance Portal",
        detail: "On-site policies, masthead, fiscal-sponsorship readiness, budget tiers, and impact metrics.",
        href: "/funding-readiness",
      },
      {
        label: "Governance & Funding Policy Packet (PDF)",
        detail: "Downloadable institutional governance, ethics, and planning dossier.",
        href: "/documents/bay-evidence-governance-and-funding-packet-2026.pdf",
        isDownload: true,
      },
      {
        label: "Bay Evidence Vision Statement (PDF)",
        detail: "Foundational mission, regional problem statement, and accountability thesis.",
        href: "/downloads/bay-evidence-vision-statement.pdf",
        isDownload: true,
      },
      {
        label: "Editorial Standards & Corrections Ledger",
        detail: "Inspectable taxonomy, AI/automation boundaries, and public correction history.",
        href: "/standards",
      },
    ],
  },
] as const;
