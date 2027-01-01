import { COUNTY_ROOMS } from "@/lib/county-rooms";
import { PROGRAMS } from "@/lib/data/program-profiles";
import { RESEARCH_COLLECTIONS } from "@/lib/research-collections";
import { QUESTION_PATHWAYS } from "@/lib/research-architecture";
import { ALL_ONLINE_REPORTS } from "@/lib/reports/weekly-syntheses";
import { MONTHLY_EVIDENCE_LETTERS } from "@/lib/monthly-letters";

export const SITE_URL = "https://bayevidence.com";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-bay-evidence.svg`;

export type ChangeFrequency = "daily" | "weekly" | "monthly" | "yearly";

export interface PublicRouteSeo {
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  changefreq?: ChangeFrequency;
  priority?: number;
  lastmod?: string;
}

export const PUBLIC_STATIC_ROUTES: PublicRouteSeo[] = [
  {
    path: "/",
    title: "Bay Evidence",
    description:
      "Independent research, public data, audits, records, and accountability reporting on housing, homelessness, displacement, and public systems across the nine-county Bay Area.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "daily",
    priority: 1,
  },
  {
    path: "/about-contact",
    title: "About and Contact · Bay Evidence",
    description:
      "About Bay Evidence, Citizens Transparency Institute, the publication's research scope, editorial standards, and public contact channels.",
    changefreq: "monthly",
    priority: 0.5,
  },
  {
    path: "/changes",
    title: "Changes and Updates · Bay Evidence",
    description:
      "A public ledger of corrections, revisions, source changes, and material updates to Bay Evidence research and data records.",
    changefreq: "weekly",
    priority: 0.7,
  },
  {
    path: "/claims-evidence",
    title: "Claims and Evidence · Bay Evidence",
    description:
      "A structured review of public claims about housing and homelessness, linked to the strongest available evidence and documented uncertainties.",
    changefreq: "weekly",
    priority: 0.7,
  },
  {
    path: "/collections",
    title: "Research Collections · Bay Evidence",
    description:
      "Thematic research collections covering pathways into homelessness, regional displacement, public spending, health, equity, enforcement, prevention, and housing systems.",
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    path: "/contribute",
    title: "Contribute Information · Bay Evidence",
    description:
      "Submit a source, correction, data gap, local context, or lived-experience note for human editorial review by Bay Evidence.",
    changefreq: "monthly",
    priority: 0.6,
  },
  {
    path: "/corpus",
    title: "Research Review · Bay Evidence",
    description:
      "The Bay Evidence research corpus, provenance record, evidence tiers, source coverage, and literature-review architecture.",
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    path: "/corrections",
    title: "Corrections · Bay Evidence",
    description:
      "Published corrections, clarifications, revision standards, and the process for reporting errors in Bay Evidence materials.",
    changefreq: "monthly",
    priority: 0.5,
  },
  {
    path: "/counties",
    title: "Bay Area Counties · Bay Evidence",
    description:
      "County evidence rooms for Alameda, Contra Costa, Marin, Napa, San Francisco, San Mateo, Santa Clara, Solano, and Sonoma.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/counts",
    title: "Homelessness Counts · Bay Evidence",
    description:
      "Point-in-Time counts and related homelessness estimates with explicit year labels, methodology cautions, and cross-jurisdiction comparisons.",
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/data",
    title: "Data Observatory · Bay Evidence",
    description:
      "Bay Area housing and homelessness indicators, comparisons, maps, downloads, data-quality notes, and public-system measures.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/data/comparisons",
    title: "PIT Comparability Check · Bay Evidence",
    description:
      "Check whether two Bay Area PIT observations share a standardized source, reporting geography, and full-count coverage before describing change.",
    changefreq: "monthly",
    priority: 0.7,
  },
  {
    path: "/data/downloads",
    title: "Data Downloads · Bay Evidence",
    description:
      "Downloadable Bay Evidence data tables, research files, reports, and documented source materials for public-interest analysis.",
    changefreq: "weekly",
    priority: 0.7,
  },
  {
    path: "/data/explorer",
    title: "Data Explorer · Bay Evidence",
    description:
      "Explore Bay Area housing and homelessness records by geography, subject, source type, evidence tier, and reporting period.",
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    path: "/data/indicators",
    title: "Indicators · Bay Evidence",
    description:
      "Definitions, sources, caveats, and interpretation guidance for Bay Evidence housing, homelessness, and public-system indicators.",
    changefreq: "monthly",
    priority: 0.7,
  },
  {
    path: "/data/maps",
    title: "Maps · Bay Evidence",
    description:
      "Geographic views of housing pressure, homelessness, services, enforcement, public investment, and regional displacement in the Bay Area.",
    changefreq: "monthly",
    priority: 0.7,
  },
  {
    path: "/data-quality",
    title: "Data Quality · Bay Evidence",
    description:
      "Methodology limits, comparability concerns, missing values, source freshness, and quality controls for Bay Evidence data.",
    changefreq: "monthly",
    priority: 0.7,
  },
  {
    path: "/documents",
    title: "Primary Documents · Bay Evidence",
    description:
      "Audits, contracts, count reports, court decisions, agency records, plans, and other primary documents relevant to Bay Area housing systems.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/evidence-brief",
    title: "Evidence Brief · Bay Evidence",
    description:
      "A concise briefing on current Bay Area housing and homelessness evidence, major findings, limitations, and unresolved questions.",
    changefreq: "weekly",
    priority: 0.7,
  },
  {
    path: "/espanol",
    title:
      "Recursos, Guías Comunitarias y Directorios Legales en Español (Alameda, Contra Costa y San Francisco) · Bay Evidence",
    description:
      "Centro dedicado en español de Bay Evidence: guías de vivienda, orientación legal y servicios de BACS en Oakland y Berkeley, 13 folletos y manuales descargables en PDF, portales de servicios sociales y mapa interactivo de tres condados.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/follow-the-money",
    title: "Follow the Money · Bay Evidence",
    description:
      "Trace public appropriations, contracts, providers, program capacity, reported outcomes, audits, and accountability gaps.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/get-help",
    title: "Get Help · Bay Evidence",
    description:
      "Bay Area housing, shelter, crisis, legal, benefits, and service resources, with safety-sensitive locations protected.",
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/graph",
    title: "Evidence Graph · Bay Evidence",
    description:
      "Connections among agencies, programs, places, claims, documents, researchers, providers, and public-system evidence.",
    changefreq: "monthly",
    priority: 0.6,
  },
  {
    path: "/housing-gap",
    title: "Housing Gap · Bay Evidence",
    description:
      "Housing need, affordability, production, preservation, rent burden, and the structural gap between incomes and Bay Area housing costs.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/journalism",
    title: "Journalism · Bay Evidence",
    description:
      "Selected journalism and accountability reporting on Bay Area housing, homelessness, displacement, policy, and public systems.",
    changefreq: "weekly",
    priority: 0.7,
  },
  {
    path: "/latest-intake",
    title: "Latest Research Intake · Bay Evidence",
    description:
      "Recently discovered reports, datasets, audits, journalism, and research candidates awaiting or completing editorial review.",
    changefreq: "daily",
    priority: 0.7,
  },
  {
    path: "/library",
    title: "Evidence Library · Bay Evidence",
    description:
      "Search verified research, public records, audits, datasets, journalism, and multimedia evidence across the nine-county Bay Area.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "daily",
    priority: 0.9,
  },
  {
    path: "/methodology",
    title: "Methodology · Bay Evidence",
    description:
      "Bay Evidence methods for source selection, evidence tiers, verification, corrections, comparability, provenance, and uncertainty.",
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/oak-311",
    title: "OAK 311 Evidence · Bay Evidence",
    description:
      "Oakland 311 service-request evidence, limitations, public records, issue patterns, and connections to environmental and housing conditions.",
    changefreq: "weekly",
    priority: 0.7,
  },
  {
    path: "/privacy",
    title: "Privacy · Bay Evidence",
    description:
      "Bay Evidence privacy practices for visitors and community submissions, including current limits on tracking, data use, and publication of sensitive information.",
    changefreq: "monthly",
    priority: 0.5,
  },
  {
    path: "/programs",
    title: "Program Profiles · Bay Evidence",
    description:
      "Evidence profiles of major homelessness and housing programs, including official claims, reported outcomes, primary documents, and independent reporting.",
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    path: "/publishers",
    title: "Publishers and Institutions · Bay Evidence",
    description:
      "Organizations that produce Bay Evidence sources, including government agencies, universities, auditors, research institutions, newsrooms, and advocates.",
    changefreq: "monthly",
    priority: 0.6,
  },
  {
    path: "/questions",
    title: "Research Questions · Bay Evidence",
    description:
      "The central questions guiding Bay Evidence investigations into housing loss, public spending, displacement, service systems, and durable outcomes.",
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    path: "/reports",
    title: "Research Reports · Bay Evidence",
    description:
      "Original Bay Evidence reports and analytical papers on Bay Area housing, homelessness, displacement, measurement, and public-system accountability.",
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/reports/2026-pit-demographic-divergence",
    title: "Demographic Divergence in the 2026 PIT Counts · Bay Evidence",
    description:
      "An analysis of San Francisco's reported decline in unsheltered homelessness and tents alongside a 15 percent increase in family homelessness.",
    image: DEFAULT_OG_IMAGE,
    type: "article",
    changefreq: "monthly",
    priority: 0.9,
    lastmod: "2026-07-11",
  },
  {
    path: "/reports/california-at-edge-of-the-american-housing-crisis",
    title: "California at the Edge of the American Housing Crisis · Bay Evidence",
    description:
      "A research report on California's housing affordability emergency, homelessness, displacement, institutional systems, and policy choices.",
    image: DEFAULT_OG_IMAGE,
    type: "article",
    changefreq: "monthly",
    priority: 0.9,
    lastmod: "2026-07-13",
  },
  {
    path: "/research-domains",
    title: "Research Domains · Bay Evidence",
    description:
      "The substantive research domains used to organize Bay Evidence work across housing, health, public systems, finance, equity, and regional geography.",
    changefreq: "monthly",
    priority: 0.6,
  },
  {
    path: "/resources",
    title: "Public Resources, Print Flyers & Three-County Map · Bay Evidence",
    description:
      "Categorized Bay Evidence resource flyers and field manuals (English and Spanish editions), official Alameda, Contra Costa, and San Francisco county social-service portals, and a 48-pin interactive three-county resource map.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/citizens-transparency",
    title: "Citizens Transparency Institute · Bay Evidence",
    description:
      "A practical civic intelligence center for public records, OSINT, government data, credit reports, background files, courts, companies, property, money, and accountability.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.9,
  },
  {
    path: "/citizens-transparency/projects",
    title: "CTI Projects · Citizens Transparency Institute",
    description:
      "The institutional register for Bay Evidence, the Open Records Workbench, Citizen Data Audit, Verification Lab, Accountability Casebook, and Oakland public-assets research.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/citizens-transparency/records-request",
    title: "Public Records Request Workbench · CTI",
    description:
      "Build, track, review, and escalate California CPRA, federal FOIA, and other public-records requests.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/citizens-transparency/osint",
    title: "Open-Source Verification Method · CTI",
    description:
      "A lawful, reproducible OSINT method for testing public claims, resolving entities, preserving evidence, corroborating findings, and documenting uncertainty.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/citizens-transparency/your-data",
    title: "Citizen Data Audit · CTI",
    description:
      "Find and dispute credit, tenant, employment, banking, identity, criminal-history, utility, and background-report files held about you.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/citizens-transparency/resources",
    title: "Transparency Resource Library · CTI",
    description:
      "Search verified government, public-records, OSINT, court, money, company, credit, identity, and background-report entry points.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/citizens-transparency/safety",
    title: "Research Safety, Privacy & Ethics · CTI",
    description:
      "Guidance for lawful access, data minimization, source protection, secure handling, fair publication, corrections, and anti-doxxing.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/citizens-transparency/institution-check",
    title: "Verify an Institution · CTI",
    description:
      "Trace legal identity, authority, public money, contracts, grants, property, influence, litigation, regulation, audits, and responsible officials.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/citizens-transparency/projects/open-records-workbench",
    title: "Open Records Workbench Project · CTI",
    description:
      "The CTI browser-local request builder, tracking method, production audit, and public-records escalation project.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.7,
  },
  {
    path: "/citizens-transparency/projects/citizen-data-audit",
    title: "Citizen Data Audit Project · CTI",
    description:
      "The CTI self-audit project for consumer, screening, identity, income, and government files.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.7,
  },
  {
    path: "/citizens-transparency/projects/open-source-verification-lab",
    title: "Open-Source Verification Lab Project · CTI",
    description:
      "The CTI project for reproducible public-source research, provenance, corroboration, contradiction testing, and corrections.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.7,
  },
  {
    path: "/citizens-transparency/projects/accountability-casebook",
    title: "Accountability Casebook Project · CTI",
    description:
      "A developing public-document architecture connecting claims, appropriations, contracts, vendors, capacity, outcomes, audits, and unknowns.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.7,
  },
  {
    path: "/citizens-transparency/projects/oakland-public-assets-contracts",
    title: "Oakland Public Assets & Contracts File · CTI",
    description:
      "A scoping project for Oakland procurement, grants, property transfers, public-private agreements, Coliseum records, and continuing obligations.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.7,
  },
  {
    path: "/spending",
    title: "Public Spending · Bay Evidence",
    description:
      "Bay Area homelessness and housing spending, appropriations, contracts, program budgets, audit findings, and reported outcomes.",
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/sweeps",
    title: "Encampments and Sweeps · Bay Evidence",
    description:
      "Evidence on encampment closures, enforcement policy, displacement, property loss, health effects, shelter offers, and post-clearance outcomes.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    path: "/systems-review",
    title: "Systems Review · Bay Evidence",
    description:
      "A review of public agencies, providers, properties, officials, governance structures, and institutional accountability in homelessness systems.",
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    path: "/timeline",
    title: "Chronology · Bay Evidence",
    description:
      "A dated chronology of Bay Area housing, homelessness, displacement, litigation, public spending, program, and policy developments.",
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    path: "/unknowns",
    title: "Unknowns and Evidence Gaps · Bay Evidence",
    description:
      "Questions Bay Evidence cannot yet answer because data are missing, incomparable, inaccessible, delayed, or not publicly reported.",
    changefreq: "weekly",
    priority: 0.7,
  },
  {
    path: "/watch-listen",
    title: "Watch and Listen · Bay Evidence",
    description:
      "Documentaries, hearings, interviews, audio, video, and first-person materials relevant to Bay Area housing and homelessness research.",
    changefreq: "weekly",
    priority: 0.6,
  },
  {
    path: "/week-in-evidence",
    title: "Monthly Evidence Digest · Bay Evidence",
    description:
      "A monthly source-linked record of significant Bay Area housing and homelessness research, data releases, policy changes, audits, and reporting.",
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/newsroom",
    title: "Newsroom · Bay Evidence",
    description:
      "The Bay Evidence newsroom desk: original investigations and briefs, automated editor-reviewed news intake, monthly digests, printable community flyers, and distribution kits.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "daily",
    priority: 0.9,
  },
  {
    path: "/news",
    title: "News Archive · Bay Evidence",
    description:
      "Editor-reviewed public-source news intake on housing, homelessness, displacement, and public systems across the Bay Area.",
    changefreq: "daily",
    priority: 0.9,
  },
  {
    path: "/flyers",
    title: "Public-Service Flyers & Field Guides · Bay Evidence",
    description:
      "Print-ready Bay Evidence resource flyers, three-county legal and benefits directories, stampable emergency route cards, the 76-page Survival Guide, and full Spanish editions.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/digests",
    title: "Monthly Evidence Digest Letters · Bay Evidence",
    description:
      "Source-linked Monthly Evidence Digest Letters reconciling Bay Area homelessness, shelter, housing, and public-spending records across Alameda, Contra Costa, and San Francisco counties.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/developments",
    title: "Tracked Developments · Bay Evidence",
    description:
      "Chronological ledger of verified Bay Area homelessness, shelter, municipal ordinance, funding, and judicial developments with explicit evidentiary boundaries.",
    changefreq: "daily",
    priority: 0.8,
  },
  {
    path: "/source-landscape",
    title: "Source Landscape · Bay Evidence",
    description:
      "Overview of government, academic, audit, judicial, nonprofit, and newsroom sources monitored across the nine-county Bay Area.",
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/newsletters",
    title: "Newsletters & Monthly Evidence Digests · Bay Evidence",
    description:
      "Subscribe to and download Bay Evidence Monthly Evidence Digests and source-linked newsletters tracking Bay Area housing, homelessness, and public spending.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/kits",
    title: "Outreach, Civic & Funder Kits · Bay Evidence",
    description:
      "Ready-to-use Bay Evidence resource bundles: Community Shelter & Outreach Distribution Kit, Civic Public-Records & Verification Kit, and Grantmaker & Press Kit.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/funding-readiness",
    title: "For Funders & Grant Readiness · Bay Evidence",
    description:
      "Editorial independence policies, named masthead, fiscal-sponsorship readiness, 2026–2027 budget and modular grant tiers, reporting calendar, and original work samples.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/standards",
    title: "Editorial Standards & Independence · Bay Evidence",
    description:
      "Bay Evidence standards for original reporting, analysis, research, corrections, funding independence, conflicts of interest, sourcing, and AI-assisted work.",
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/people",
    title: "Journalist Directory · Bay Evidence",
    description:
      "Public professional directory of journalists and researchers covering Bay Area housing, homelessness, and public systems.",
    changefreq: "monthly",
    priority: 0.7,
  },
  {
    path: "/help-now",
    title: "Help Tonight (Low-Bandwidth Shelter & Rights Card) · Bay Evidence",
    description:
      "Fast, low-data emergency shelter numbers, warming-center access, ADA accommodation scripts, and encampment-sweep property checklists across Alameda, Contra Costa, and San Francisco counties.",
    changefreq: "weekly",
    priority: 0.9,
  },
  {
    path: "/students",
    title: "Student, Community & Civil-Servant Research Hub · Bay Evidence",
    description:
      "Public-records primers, open capstone questions, CPRA builders, and a Bay Area homelessness & housing acronym decoder for students, researchers, advocates, and public employees.",
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    path: "/tips",
    title: "Send a Tip · Bay Evidence",
    description:
      "How to send documents, public records, data discrepancies, and corrections to Bay Evidence, including current source-protection boundaries.",
    changefreq: "monthly",
    priority: 0.6,
  },
  {
    path: "/terms",
    title: "Terms of Use · Bay Evidence",
    description:
      "Terms governing reuse, attribution, non-commercial print distribution of public-service flyers, and archival citations on Bay Evidence.",
    changefreq: "yearly",
    priority: 0.5,
  },
  {
    path: "/moderation-policy",
    title: "Submission & Moderation Policy · Bay Evidence",
    description:
      "Editorial review, privacy redaction, and verification rules governing community submissions and public-record leads sent to Bay Evidence.",
    changefreq: "yearly",
    priority: 0.5,
  },
  {
    path: "/oakland-housing-video-library",
    title: "Oakland Housing & Public Hearing Video Library · Bay Evidence",
    description:
      "Indexed municipal hearings, documentary records, and public video testimony on Oakland and Alameda County homelessness and housing policy.",
    changefreq: "monthly",
    priority: 0.6,
  },
];

const STATIC_ROUTE_BY_PATH = new Map(PUBLIC_STATIC_ROUTES.map((route) => [route.path, route]));
const COUNTY_IMAGES = [
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE,
];

export function normalizePublicPath(pathname: string): string {
  const path = pathname.split("?")[0]?.split("#")[0] || "/";
  if (path === "/") return path;
  return path.replace(/\/+$/, "") || "/";
}

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function getSeoForPath(pathname: string): PublicRouteSeo {
  const path = normalizePublicPath(pathname);
  const staticRoute = STATIC_ROUTE_BY_PATH.get(path);
  if (staticRoute) return staticRoute;

  const reportMatch = path.match(/^\/reports\/([^/]+)$/);
  if (reportMatch) {
    const report = ALL_ONLINE_REPORTS.find((item) => item.slug === reportMatch[1]);
    if (report) {
      return {
        path,
        title: `${report.title} · Bay Evidence`,
        description: report.summary,
        image: report.chart ? absoluteUrl(report.chart.src) : DEFAULT_OG_IMAGE,
        type: "article",
        changefreq: "weekly",
        priority: 0.9,
        lastmod: report.publishedDate,
      };
    }
  }

  const digestMatch = path.match(/^\/digests\/([^/]+)$/);
  if (digestMatch) {
    const letter = MONTHLY_EVIDENCE_LETTERS.find((item) => item.period === digestMatch[1]);
    if (letter) {
      return {
        path,
        title: `${letter.title} · Bay Evidence`,
        description: letter.subtitle,
        image: DEFAULT_OG_IMAGE,
        type: "article",
        changefreq: "monthly",
        priority: 0.8,
        lastmod: letter.updatedDate,
      };
    }
  }

  const questionMatch = path.match(/^\/questions\/([^/]+)$/);
  if (questionMatch) {
    const pathway = QUESTION_PATHWAYS.find((item) => item.slug === questionMatch[1]);
    if (pathway) {
      return {
        path,
        title: `${pathway.question} · Bay Evidence`,
        description: `Evidence pathway across ${pathway.path.join(", ")} on Bay Evidence.`,
        image: DEFAULT_OG_IMAGE,
        changefreq: "monthly",
        priority: 0.8,
      };
    }
  }

  const countyMatch = path.match(/^\/counties\/([^/]+)$/);
  if (countyMatch) {
    const county = COUNTY_ROOMS.find((room) => room.slug === countyMatch[1]);
    if (county) {
      const imageIndex = Math.max(
        0,
        COUNTY_ROOMS.findIndex((room) => room.slug === county.slug),
      );
      return {
        path,
        title: `${county.name} · Bay Evidence`,
        description: county.geographyNote,
        image: COUNTY_IMAGES[imageIndex % COUNTY_IMAGES.length],
        changefreq: "monthly",
        priority: 0.8,
      };
    }
  }

  const programMatch = path.match(/^\/programs\/([^/]+)$/);
  if (programMatch) {
    const program = PROGRAMS.find((item) => item.slug === programMatch[1]);
    if (program) {
      return {
        path,
        title: `${program.name} · Bay Evidence`,
        description: program.summary,
        image: program.image?.url ?? DEFAULT_OG_IMAGE,
        changefreq: "monthly",
        priority: 0.7,
      };
    }
  }

  const collectionMatch = path.match(/^\/collections\/([^/]+)$/);
  if (collectionMatch) {
    const collection = RESEARCH_COLLECTIONS.find((item) => item.slug === collectionMatch[1]);
    if (collection) {
      return {
        path,
        title: `${collection.title} · Bay Evidence`,
        description: collection.description,
        image: DEFAULT_OG_IMAGE,
        changefreq: "monthly",
        priority: 0.7,
      };
    }
  }

  return {
    path,
    title: "Bay Evidence",
    description:
      "Independent Bay Area research and public information about housing, homelessness, displacement, and public systems.",
    image: DEFAULT_OG_IMAGE,
    changefreq: "monthly",
    priority: 0.4,
  };
}

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Citizens Transparency Institute",
  url: SITE_URL,
  department: {
    "@type": "Organization",
    name: "Bay Evidence",
    url: SITE_URL,
    description:
      "Independent research and public information about housing, homelessness, displacement, and public systems in the San Francisco Bay Area.",
  },
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function stripMeta(html: string, attribute: "name" | "property", value: string): string {
  const escapedValue = value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}=(?:"${escapedValue}"|'${escapedValue}'))[^>]*>\\s*`,
    "gi",
  );
  return html.replace(pattern, "");
}

export function applySeoToHtml(html: string, pathname: string): string {
  const seo = getSeoForPath(pathname);
  const canonical = absoluteUrl(seo.path);
  const image = absoluteUrl(seo.image ?? DEFAULT_OG_IMAGE);
  const type = seo.type ?? "website";

  let output = html.replace(/<title\b[^>]*>[\s\S]*?<\/title>\s*/gi, "");
  output = output.replace(/<link\b(?=[^>]*\brel=(?:"canonical"|'canonical'))[^>]*>\s*/gi, "");

  for (const [attribute, value] of [
    ["name", "description"],
    ["property", "og:title"],
    ["property", "og:description"],
    ["property", "og:type"],
    ["property", "og:url"],
    ["property", "og:image"],
    ["name", "twitter:card"],
    ["name", "twitter:title"],
    ["name", "twitter:description"],
    ["name", "twitter:image"],
  ] as const) {
    output = stripMeta(output, attribute, value);
  }

  const tags = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}">`,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}">`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:url" content="${escapeHtml(canonical)}">`,
    `<meta property="og:image" content="${escapeHtml(image)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(image)}">`,
  ].join("\n");

  return output.replace(/<\/head>/i, `${tags}\n</head>`);
}

function upsertMeta(attribute: "name" | "property", value: string, content: string) {
  const selector = `meta[${attribute}="${value}"]`;
  const matches = Array.from(document.head.querySelectorAll<HTMLMetaElement>(selector));
  const element = matches.shift() ?? document.createElement("meta");
  element.setAttribute(attribute, value);
  element.content = content;
  if (!element.isConnected) document.head.appendChild(element);
  for (const duplicate of matches) duplicate.remove();
}

export function syncSeoHead(pathname: string): void {
  if (typeof document === "undefined") return;
  const seo = getSeoForPath(pathname);
  const canonical = absoluteUrl(seo.path);
  const image = absoluteUrl(seo.image ?? DEFAULT_OG_IMAGE);

  document.title = seo.title;
  upsertMeta("name", "description", seo.description);
  upsertMeta("property", "og:title", seo.title);
  upsertMeta("property", "og:description", seo.description);
  upsertMeta("property", "og:type", seo.type ?? "website");
  upsertMeta("property", "og:url", canonical);
  upsertMeta("property", "og:image", image);
  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", seo.title);
  upsertMeta("name", "twitter:description", seo.description);
  upsertMeta("name", "twitter:image", image);
}
