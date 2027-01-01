export interface PublicFlyerItem {
  id: string;
  title: string;
  subtitle: string;
  category:
    "Public-service flyer" | "Outreach route card" | "Field manual" | "Three-county directory";
  geography: string;
  edition: string;
  formatNote: string;
  summary: string;
  caution: string;
  downloadUrl: string;
  downloadFilename: string;
  counterpartUrl?: string;
  counterpartFilename?: string;
  counterpartLabel?: string;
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
    title: "Vivienda y orientación legal (ES / EN)",
    subtitle: "Oakland y Berkeley",
    category: "Public-service flyer",
    geography: "Oakland · Berkeley",
    edition: "27 de diciembre de 2026",
    formatNote: "Español e Inglés · 1 página · PDF",
    summary:
      "Teléfonos para solicitar albergue, orientación migratoria y ayuda con beneficios públicos en el condado de Alameda.",
    caution:
      "Cada programa tiene sus propios requisitos. Llame antes de acudir para confirmar horarios y disponibilidad.",
    downloadUrl: "/downloads/oakland-berkeley-vivienda-orientacion-legal-es.pdf",
    downloadFilename: "Guia_de_apoyo_Oakland_Berkeley_ES.pdf",
    counterpartUrl: "/downloads/oakland-berkeley-housing-legal-guidance-en.pdf",
    counterpartFilename: "Oakland_Berkeley_Housing_Legal_Guidance_EN.pdf",
    counterpartLabel: "English PDF",
  },
  {
    id: "FLYER-OAK-BACS-ES-2026-12",
    title: "Servicios de BACS en Oakland (ES / EN)",
    subtitle: "Bay Area Community Services",
    category: "Public-service flyer",
    geography: "Oakland",
    edition: "27 de diciembre de 2026",
    formatNote: "Español e Inglés · 1 página · PDF",
    summary:
      "Direcciones, horarios y teléfonos para pedir ayuda con la vivienda, la renta atrasada, el empleo y la salud mental.",
    caution:
      "La evaluación no garantiza alojamiento. Para consultar opciones de albergue esta noche, llame al 211.",
    downloadUrl: "/downloads/oakland-servicios-bacs-es.pdf",
    downloadFilename: "Guia_BACS_Oakland_ES.pdf",
    counterpartUrl: "/downloads/oakland-bacs-services-en.pdf",
    counterpartFilename: "Oakland_BACS_Services_Directory_EN.pdf",
    counterpartLabel: "English PDF",
  },
  {
    id: "BE-RES-00-ES-2026-12",
    title: "Paquete Maestro de Recursos en Tres Condados (Guías 01–06)",
    subtitle: "Alameda · Contra Costa · San Francisco",
    category: "Three-county directory",
    geography: "Alameda · Contra Costa · San Francisco",
    edition: "27 de diciembre de 2026",
    formatNote: "Español · 10 páginas · PDF (1.13 MB)",
    summary:
      "Compendio completo con rutas del 2-1-1/3-1-1, clínicas legales gratuitas, derechos por tema, Medi-Cal y beneficios, juntas de control de rentas e identificaciones y actas a $0.",
    caution: "Confirme horarios de atención al 2-1-1 o 3-1-1 antes de desplazarse.",
    downloadUrl: "/downloads/bay-evidence-00-paquete-completo-recursos-tres-condados-es.pdf",
    downloadFilename: "BayEvidence_00_Paquete_Completo_Recursos_Tres_Condados_ES.pdf",
    counterpartUrl: "/downloads/bay-evidence-00-complete-three-county-resource-packet-en.pdf",
    counterpartFilename: "BayEvidence_00_Complete_Three_County_Resource_Packet_EN.pdf",
    counterpartLabel: "English PDF",
  },
] as const satisfies readonly PublicFlyerItem[];

export const PUBLIC_FLYERS_AND_GUIDES: readonly PublicFlyerItem[] = [
  {
    id: "BE-RES-00",
    title: "Complete Three-County Resource & Legalities Master Packet (Guides 01–06)",
    subtitle:
      "10-page omnibus print packet in English and Spanish for Alameda, Contra Costa & San Francisco",
    category: "Three-county directory",
    geography: "Alameda · Contra Costa · San Francisco",
    edition: "December 2026 Bilingual Edition",
    formatNote: "10 pages · EN & ES Print-ready PDFs (1.14 MB)",
    summary:
      "Combines Guides 01–06 in sequence: 2-1-1/3-1-1 complete offerings, three-county free legal-aid directory, issue-specific civil/medical/privacy/workplace agencies, Medi-Cal & public-benefits optimization, municipal rent boards, and $0 ID/vital-record waivers.",
    caution:
      "Confirm walk-in hours via 2-1-1 (Alameda / Contra Costa) or 3-1-1 (San Francisco) before spending transit fare.",
    downloadUrl: "/downloads/bay-evidence-00-complete-three-county-resource-packet-en.pdf",
    downloadFilename: "BayEvidence_00_Complete_Three_County_Resource_Packet_EN.pdf",
    counterpartUrl: "/downloads/bay-evidence-00-paquete-completo-recursos-tres-condados-es.pdf",
    counterpartFilename: "BayEvidence_00_Paquete_Completo_Recursos_Tres_Condados_ES.pdf",
    counterpartLabel: "PDF en Español",
  },
  {
    id: "BE-RES-01",
    title: "Guide 01 · 2-1-1 & 3-1-1 Complete Offerings & Routing One-Pager",
    subtitle:
      "10-digit VoIP bypass numbers, SMS dispatch, Coordinated Entry, and 8 offering domains",
    category: "Three-county directory",
    geography: "Alameda · Contra Costa · San Francisco",
    edition: "December 2026 Bilingual Edition",
    formatNote: "1 page · EN & ES Print-ready PDFs",
    summary:
      "Complete routing matrix for 2-1-1 Alameda (1-888-886-9660), 2-1-1 Contra Costa (1-800-830-5380), 2-1-1 SF (1-800-273-6222), and SF 3-1-1 (415-701-2311), covering shelter, utility relief, food, VITA taxes, health rides, and crisis dispatch.",
    caution:
      "Use the county 10-digit toll-free line when calling from VoIP or out-of-area cell plans.",
    downloadUrl: "/downloads/bay-evidence-01-211-and-311-complete-offerings-en.pdf",
    downloadFilename: "BayEvidence_01_211_and_311_Complete_Offerings_EN.pdf",
    counterpartUrl: "/downloads/bay-evidence-01-guia-completa-211-y-311-es.pdf",
    counterpartFilename: "BayEvidence_01_Guia_Completa_211_y_311_ES.pdf",
    counterpartLabel: "PDF en Español",
  },
  {
    id: "BE-RES-02",
    title: "Guide 02 · Where to Find Free Civil Legal Support (Three-County Directory)",
    subtitle:
      "Nonprofit legal-aid clinics, court self-help centers, senior legal hubs & immigration rapid response",
    category: "Three-county directory",
    geography: "Alameda · Contra Costa · San Francisco",
    edition: "December 2026 Bilingual Edition",
    formatNote: "2 pages · EN & ES Print-ready PDFs",
    summary:
      "Verified addresses, intake hours, and warm lines for BayLegal, Centro Legal de la Raza, EBCLC, Eviction Defense Center, Eviction Defense Collaborative, JDC, ALRP, API Legal Outreach, Stand Together Contra Costa, and Superior Court Self-Help Centers.",
    caution:
      "Unlawful Detainer eviction summonses carry a 10-court-day response clock (CCP § 1167 / AB 2347).",
    downloadUrl: "/downloads/bay-evidence-02-three-county-legal-support-directory-en.pdf",
    downloadFilename: "BayEvidence_02_Three_County_Legal_Support_Directory_EN.pdf",
    counterpartUrl: "/downloads/bay-evidence-02-directorio-apoyo-legal-tres-condados-es.pdf",
    counterpartFilename: "BayEvidence_02_Directorio_Apoyo_Legal_Tres_Condados_ES.pdf",
    counterpartLabel: "PDF en Español",
  },
  {
    id: "BE-RES-03",
    title:
      "Guide 03 · Legal Rights & Enforcement by Topic: Discrimination, Medical, Privacy & Work",
    subtitle:
      "Statutory enforcement agencies, filing deadlines, DMHC 72-hour medical appeals & wage claims",
    category: "Three-county directory",
    geography: "Alameda · Contra Costa · San Francisco",
    edition: "December 2026 Bilingual Edition",
    formatNote: "2 pages · EN & ES Print-ready PDFs",
    summary:
      "Maps California Civil Rights Dept. (CRD), EEOC, Disability Rights California, DMHC 72-hour Urgent Independent Medical Reviews, HICAP, CMIA/HIPAA/CPPA privacy portals, Labor Commissioner wage offices, and police oversight desks.",
    caution:
      "Check statutory filing clocks on page 2 immediately upon any denial, termination, or civil-rights incident.",
    downloadUrl: "/downloads/bay-evidence-03-issue-specific-legal-rights-and-agencies-en.pdf",
    downloadFilename: "BayEvidence_03_Issue_Specific_Legal_Rights_and_Agencies_EN.pdf",
    counterpartUrl: "/downloads/bay-evidence-03-derechos-legales-por-tema-y-agencias-es.pdf",
    counterpartFilename: "BayEvidence_03_Derechos_Legales_por_Tema_y_Agencias_ES.pdf",
    counterpartLabel: "PDF en Español",
  },
  {
    id: "BE-RES-04",
    title: "Guide 04 · Maximizing Health Insurance & Public Benefits All Month & All Year",
    subtitle:
      "CalFresh net-income deductions, Medi-Cal free rides & CalAIM, utility/transit discounts & 10-day appeals",
    category: "Three-county directory",
    geography: "Alameda · Contra Costa · San Francisco",
    edition: "December 2026 Bilingual Edition",
    formatNote: "2 pages · EN & ES Print-ready PDFs",
    summary:
      "Step-by-step levers to increase monthly CalFresh allotments, double produce via Market Match, book $0 Medi-Cal rides, stack PG&E CARE/LIHEAP/Clipper START, and freeze benefits via Aid Paid Pending appeals.",
    caution:
      "Request State Fair Hearings (1-800-743-8525) before the Notice of Action effective date to keep benefits active.",
    downloadUrl: "/downloads/bay-evidence-04-maximizing-insurance-and-public-benefits-en.pdf",
    downloadFilename: "BayEvidence_04_Maximizing_Insurance_and_Public_Benefits_EN.pdf",
    counterpartUrl: "/downloads/bay-evidence-04-como-maximizar-seguro-medico-y-beneficios-es.pdf",
    counterpartFilename: "BayEvidence_04_Como_Maximizar_Seguro_Medico_y_Beneficios_ES.pdf",
    counterpartLabel: "PDF en Español",
  },
  {
    id: "BE-RES-05",
    title: "Guide 05 · Municipal Rent Boards, Tenant Legalities & Eviction Defense Matrix",
    subtitle:
      "9 local rent ordinances vs. AB 1482, Rent Registry defenses, code inspection & back-rent funds",
    category: "Three-county directory",
    geography: "Alameda · Contra Costa · San Francisco",
    edition: "December 2026 Bilingual Edition",
    formatNote: "2 pages · EN & ES Print-ready PDFs",
    summary:
      "Compares Oakland RAP, Berkeley Rent Board, Alameda, Hayward, Fremont, Union City, Richmond, Antioch, Concord, and SF Rent Board rules against AB 1482, plus building-code offices and back-rent relief portals.",
    caution:
      "Check municipal Rent Registry compliance before accepting rent increases in Oakland, Berkeley, Richmond, or SF.",
    downloadUrl: "/downloads/bay-evidence-05-three-county-rent-boards-and-tenant-legalities-en.pdf",
    downloadFilename: "BayEvidence_05_Three_County_Rent_Boards_and_Tenant_Legalities_EN.pdf",
    counterpartUrl: "/downloads/bay-evidence-05-juntas-control-rentas-y-derechos-inquilinos-es.pdf",
    counterpartFilename: "BayEvidence_05_Juntas_Control_Rentas_y_Derechos_Inquilinos_ES.pdf",
    counterpartLabel: "PDF en Español",
  },
  {
    id: "BE-RES-06",
    title: "Guide 06 · Vital Records, $0 ID Fee Waivers & Consumer File Protections",
    subtitle:
      "DL 933 $0 California IDs, HSC § 103577 $0 birth certificates, County Recorders & FCRA file audits",
    category: "Three-county directory",
    geography: "Alameda · Contra Costa · San Francisco",
    edition: "December 2026 Bilingual Edition",
    formatNote: "1 page · EN & ES Print-ready PDFs",
    summary:
      "Covers DMV Form DL 933 ($0 IDs) and DL 937 (reduced-fee IDs), $0 homeless birth-certificate affidavits, County Clerk-Recorder offices, Social Security branches, SF City ID, and tenant/banking consumer-report disputes.",
    caution:
      "Shelter, HRC, CORE/CARE, HSA, or legal-aid staff can sign DL 933 and HSC § 103577 fee-waiver verifications.",
    downloadUrl: "/downloads/bay-evidence-06-vital-records-id-waivers-and-personal-files-en.pdf",
    downloadFilename: "BayEvidence_06_Vital_Records_ID_Waivers_and_Personal_Files_EN.pdf",
    counterpartUrl: "/downloads/bay-evidence-06-actas-identificaciones-sin-costo-y-archivos-es.pdf",
    counterpartFilename: "BayEvidence_06_Actas_Identificaciones_Sin_Costo_y_Archivos_ES.pdf",
    counterpartLabel: "PDF en Español",
  },
  ...SPANISH_SERVICE_GUIDES.slice(0, 2),
  {
    id: "FLYER-OAK-211-2026-11",
    title: "Oakland 2-1-1 Shelter & Local Assistance Flyer",
    subtitle:
      "Single-page public-service posting in English and Spanish for Oakland and Alameda County",
    category: "Public-service flyer",
    geography: "Oakland · Alameda County",
    edition: "Updated December 2026 (EN & ES)",
    formatNote: "1 page · EN & ES Print-ready PDFs",
    summary:
      "Concise posting for libraries, clinics, community boards, and outreach workers directing Oakland residents to 2-1-1 for 24/7 confidential shelter referrals, housing navigation, food, healthcare, legal aid, and severe-weather activations.",
    caution:
      "Shelter availability and emergency warming arrangements change daily. Call 2-1-1 before traveling; call 911 for immediate danger.",
    downloadUrl: "/downloads/bay-evidence-oakland-211-shelter-resources.pdf",
    downloadFilename: "Bay_Evidence_Oakland_211_Shelter_Resources_Flyer_EN.pdf",
    counterpartUrl: "/downloads/bay-evidence-oakland-211-recursos-albergue-es.pdf",
    counterpartFilename: "Bay_Evidence_Oakland_211_Recursos_Albergue_ES.pdf",
    counterpartLabel: "PDF en Español",
    previewImage: "/images/bay-evidence-oakland-211-shelter-resources.jpg",
    previewAlt:
      "Bay Evidence 2-1-1 flyer for Oakland: shelter, housing referrals, food, rent and utility support, healthcare, transportation, legal aid, and severe-weather information.",
  },
  {
    id: "FLYER-BAY-QUICK-CARD-2026-11",
    title: "One-Page Emergency Shelter Route Card",
    subtitle: "Field Appendix A · Stampable three-county triage and denial-response card (EN & ES)",
    category: "Outreach route card",
    geography: "Alameda · Contra Costa · San Francisco",
    edition: "December 2026 Bilingual Edition",
    formatNote: "1 page · EN & ES Print-ready PDFs · Agency stamp block",
    summary:
      "Pocket and clipboard reference covering first-contact numbers and access points across Alameda County (211 / HRCs), Contra Costa County (211 / HOPE to 20121 / CORE / CARE Centers), and San Francisco (311 / 628-652-8000 / adult, family, and youth access points), plus five concrete questions to ask if denied admission.",
    caution:
      "Verify access hours before travel. Includes dedicated blank lines for a local outreach team or distributing agency stamp and safe callback notes.",
    downloadUrl: "/downloads/bay-evidence-shelter-emergency-quick-start-card-2026.pdf",
    downloadFilename: "Bay_Evidence_Shelter_Emergency_Quick_Start_Card_2026_EN.pdf",
    counterpartUrl: "/downloads/bay-evidence-tarjeta-emergencia-rutas-albergue-2026-es.pdf",
    counterpartFilename: "Bay_Evidence_Tarjeta_Emergencia_Rutas_Albergue_2026_ES.pdf",
    counterpartLabel: "PDF en Español",
  },
  {
    id: "GUIDE-BAY-SURVIVAL-MANUAL-2026-11",
    title: "The Bay Area Homelessness & Shelter Survival Guide",
    subtitle:
      "76-page county-organized field manual (EN) + 4-page Spanish First 24 Hours & Field Appendices A–H companion",
    category: "Field manual",
    geography: "Alameda (40) · Contra Costa (23) · San Francisco (32)",
    edition: "First Researched Edition + Spanish Field Companion · Dec 2026",
    formatNote: "76 pages (EN) + 4-page Spanish Field Appendices PDF",
    summary:
      "Eighteen practical chapters, a 95-record three-county service and access directory, eight printable field appendices (intake checklist, scripts for asking for help and accommodations, 7-day navigation worksheet, grievance log, glossary), paired with the complete Spanish Field Appendices A–H packet.",
    caution:
      "Reconfirm walk-in hours and referral rules via 2-1-1 or 3-1-1 before expending transit fare.",
    downloadUrl: "/downloads/bay-evidence-homelessness-and-shelter-survival-guide-2026.pdf",
    downloadFilename: "Bay_Evidence_Homelessness_and_Shelter_Survival_Guide_2026_EN.pdf",
    counterpartUrl: "/downloads/bay-evidence-guia-supervivencia-albergue-apendices-2026-es.pdf",
    counterpartFilename: "Bay_Evidence_Guia_Supervivencia_Albergue_Apendices_2026_ES.pdf",
    counterpartLabel: "Compendio en Español (4p)",
  },
] as const;

export const NEWSLETTER_DIGEST_ISSUES: readonly NewsletterIssue[] = [
  {
    id: "DIGEST-2026-12",
    periodLabel: "December 2026",
    title: "Monthly Evidence Digest Letter — December 2026",
    version: "Automated Monthly Edition · 12 briefs & weekly syntheses",
    statusLabel: "AUTOMATED MONTHLY EDITION",
    isFinal: false,
    publishedOrUpdated: "Compiled through Dec 31, 2026",
    summary:
      "Reconciles 9 December 2026 investigative & follow-the-money briefs, 3 three-county weekly syntheses (Dec. 14–31, 2026), 27 automated newsroom alerts, Alameda Measure W & shelter contract dockets, San Francisco Prop. C rules, HHAP Round 7, and federal HUD CoC renewal orders.",
    webRoute: "/digests/2026-12",
  },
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
    eyebrow: "Kit 01 · Field & Frontline Distribution (EN & ES)",
    title: "Bilingual Community Resource & Outreach Distribution Kit",
    audience:
      "For public libraries, clinics, street-outreach teams, day centers, mutual-aid groups, and residents",
    summary:
      "Print-ready English and Spanish flyers, the 10-page Three-County Resource & Legalities Master Packet, stampable route cards, and the 76-page survival guide designed for zero-cost local reproduction without login gates or tracking.",
    items: [
      {
        label: "Three-County Resource & Legalities Master Packet — English (10-Page PDF)",
        detail:
          "Combines Guides 01–06: 211/311, legal aid, statutory enforcement, benefits, rent boards, and $0 IDs.",
        href: "/downloads/bay-evidence-00-complete-three-county-resource-packet-en.pdf",
        isDownload: true,
      },
      {
        label: "Paquete Maestro de Recursos en Tres Condados — Español (10-Page PDF)",
        detail:
          "Edición completa en español de las Guías 01–06 para Alameda, Contra Costa y San Francisco.",
        href: "/downloads/bay-evidence-00-paquete-completo-recursos-tres-condados-es.pdf",
        isDownload: true,
      },
      {
        label: "Bilingual Public Resource Center, County Social Services & 3-County Map",
        detail: "Categorized EN/ES flyers, official county portals, and 48-pin interactive map.",
        href: "/resources",
      },
      {
        label: "Three-County Emergency Shelter Route Card — English",
        detail:
          "1-page Field Appendix A for Alameda, Contra Costa & SF with local agency stamp block.",
        href: "/downloads/bay-evidence-shelter-emergency-quick-start-card-2026.pdf",
        isDownload: true,
      },
      {
        label: "Tarjeta de emergencia y rutas de albergue — Español",
        detail:
          "Edición en español de la tarjeta de rutas para Alameda, Contra Costa y San Francisco.",
        href: "/downloads/bay-evidence-tarjeta-emergencia-rutas-albergue-2026-es.pdf",
        isDownload: true,
      },
      {
        label: "Bay Area Homelessness & Shelter Survival Guide (76-Page PDF)",
        detail:
          "18 chapters, 95 county service records, scripts, worksheets, and 72 primary sources.",
        href: "/downloads/bay-evidence-homelessness-and-shelter-survival-guide-2026.pdf",
        isDownload: true,
      },
      {
        label: "Help Tonight (Low-Bandwidth Shelter & Rights Card)",
        detail:
          "Zero-bloat text mode with tap-to-call triage, ADA shelter accommodation scripts, and sweep property checklists.",
        href: "/help-now",
      },
    ],
  },
  {
    id: "KIT-CIVIC-RECORDS",
    eyebrow: "Kit 02 · Public Records & Verification",
    title: "Civic Records & Open-Source Accountability Kit",
    audience:
      "For journalists, neighborhood researchers, tenant advocates, students, and oversight bodies",
    summary:
      "Browser-local statutory records-request builders, reproducible verification checklists, and machine-readable exports of the Bay Evidence source corpus.",
    items: [
      {
        label: "CPRA & FOIA Public Records Request Workbench",
        detail:
          "Generate tailored California CPRA and federal FOIA requests locally in your browser.",
        href: "/citizens-transparency",
      },
      {
        label: "Open-Source Verification (OSINT) Method",
        detail:
          "Six-stage protocol for testing public claims, preserving primary records, and logging limits.",
        href: "/citizens-transparency/osint",
      },
      {
        label: "Citizen Personal Data Audit Guide",
        detail:
          "Inspect and dispute credit, tenant-screening, employment, banking, and background files.",
        href: "/citizens-transparency/your-data",
      },
      {
        label: "Public Source Ledger Exports (CSV & JSON)",
        detail:
          "Download the audited 127-record source ledger with evidence tiers and link-audit states.",
        href: "/data/downloads",
      },
      {
        label: "Student, Community & Civil-Servant Research Hub",
        detail:
          "Agenda-packet & budget primers, open capstone questions, and Bay Area housing acronym decoder.",
        href: "/students",
      },
    ],
  },
  {
    id: "KIT-FUNDER-PRESS",
    eyebrow: "Kit 03 · Institutional Diligence",
    title: "Grantmaker, Fiscal Sponsor & Press Kit",
    audience:
      "For philanthropy program officers, 501(c)(3) fiscal sponsors, research partners, and media",
    summary:
      "Complete editorial-firewall policies, masthead and conflict disclosures, 2026–2027 operating budget and modular grant tiers, 12-month reporting calendar, and original work samples.",
    items: [
      {
        label: "Funding Readiness & Governance Portal",
        detail:
          "On-site policies, masthead, fiscal-sponsorship readiness, budget tiers, and impact metrics.",
        href: "/funding-readiness",
      },
      {
        label: "Governance & Funding Policy Packet (PDF)",
        detail: "Downloadable institutional governance, ethics, and planning dossier.",
        href: "/documents/bay-evidence-governance-and-funding-packet-2026.pdf",
        isDownload: true,
      },
      {
        label: "Bay Evidence Vision Statement — English (PDF)",
        detail: "Foundational mission, regional problem statement, and accountability thesis.",
        href: "/downloads/bay-evidence-vision-statement.pdf",
        isDownload: true,
      },
      {
        label: "Declaración de Visión Institucional — Español (PDF)",
        detail:
          "Misión fundacional, alcance de nueve condados y estándares de verificación pública.",
        href: "/downloads/bay-evidence-declaracion-de-vision-es.pdf",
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
