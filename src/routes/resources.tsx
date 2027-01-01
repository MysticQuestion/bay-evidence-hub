import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  FileDown,
  ExternalLink,
  Phone,
  Search,
  Languages,
  MapPin,
  Building2,
  BookOpen,
} from "lucide-react";
import { PageHeader } from "@/components/editorial";
import { CountyResourcesMap } from "@/components/county-resources-map";
import {
  BILINGUAL_CATEGORY_META,
  BILINGUAL_FLYER_CATALOG,
  COUNTY_SOCIAL_SERVICE_PORTALS,
  getUiCopy,
  type BilingualFlyerRecord,
  type BilingualResourceCategory,
} from "@/lib/bilingual-resource-hub";
import type { MapCounty, MapLanguage } from "@/lib/three-county-map-data";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      {
        title: "Public Resources, Bilingual Flyers (EN / ES) & Three-County Map · Bay Evidence",
      },
      {
        name: "description",
        content:
          "Categorized English and Spanish Bay Evidence resource flyers and manuals, official Alameda, Contra Costa, and San Francisco county social-service webpages, and an interactive three-county resource map with addresses, phone numbers, and main points of contact.",
      },
    ],
  }),
  component: ResourcesPage,
});

type InternalLink = {
  label: { en: string; es: string };
  to: string;
};

const EVIDENCE_GATEWAY_GROUPS: readonly {
  id: string;
  title: { en: string; es: string };
  description: { en: string; es: string };
  links: readonly InternalLink[];
}[] = [
  {
    id: "direct-navigation",
    title: {
      en: "Direct crisis triage & county access rooms",
      es: "Rutas directas de emergencia y salas por condado",
    },
    description: {
      en: "Interactive regional triage tools, low-bandwidth tonight-shelter checklists, county data rooms, and public-program trackers.",
      es: "Directorios interactivos de ayuda inmediata, versión ligera de bajo consumo de datos, salas de datos por condado y programas públicos.",
    },
    links: [
      {
        label: { en: "Interactive Get Help directory", es: "Directorio interactivo Get Help" },
        to: "/get-help",
      },
      {
        label: { en: "Help Tonight (low-data mode)", es: "Ayuda Esta Noche (modo ligero)" },
        to: "/help-now",
      },
      {
        label: { en: "Print Flyers & Guides index", es: "Índice de folletos imprimibles" },
        to: "/flyers",
      },
      { label: { en: "County data rooms", es: "Salas de datos por condado" }, to: "/counties" },
      { label: { en: "Programs tracker", es: "Registro de programas" }, to: "/programs" },
      {
        label: { en: "Outreach & civic kits", es: "Paquetes comunitarios y cívicos" },
        to: "/kits",
      },
    ],
  },
  {
    id: "public-records",
    title: {
      en: "Public records, spending & personal-data workbenches",
      es: "Registros públicos, presupuesto y auditoría de datos personales",
    },
    description: {
      en: "Primary-document rooms, fiscal accountability ledgers, browser-local CPRA/FOIA builders, and consumer-file audit guides.",
      es: "Archivos primarios, rastreo presupuestal, generador local de solicitudes CPRA/FOIA y guía para auditar sus archivos de crédito e inquilino.",
    },
    links: [
      { label: { en: "Document Room", es: "Sala de Documentos" }, to: "/documents" },
      {
        label: { en: "Follow the Money ledger", es: "Rastreo del Presupuesto" },
        to: "/follow-the-money",
      },
      {
        label: { en: "CPRA & FOIA Request Workbench", es: "Generador CPRA y FOIA" },
        to: "/citizens-transparency",
      },
      {
        label: { en: "Personal Data Audit Guide", es: "Auditoría de Archivos Personales" },
        to: "/citizens-transparency/your-data",
      },
      {
        label: { en: "Unknowns Registry", es: "Registro de Incógnitas Públicas" },
        to: "/unknowns",
      },
    ],
  },
  {
    id: "research-canon",
    title: {
      en: "Investigative reporting, corpus & methodology",
      es: "Investigación periodística, corpus y metodología",
    },
    description: {
      en: "Chronological reporting canon, claims-versus-evidence verification tables, institutional directories, and downloadable source datasets.",
      es: "Archivo cronológico de investigaciones, verificación de afirmaciones frente a evidencia, directorio institucional y descargas de datos.",
    },
    links: [
      { label: { en: "Newsroom desk", es: "Mesa de Redacción" }, to: "/newsroom" },
      {
        label: { en: "Claims vs. Evidence", es: "Afirmaciones vs. Evidencia" },
        to: "/claims-evidence",
      },
      { label: { en: "Research Corpus", es: "Corpus de Investigación" }, to: "/corpus" },
      { label: { en: "Organizations", es: "Organizaciones" }, to: "/organizations" },
      { label: { en: "Journalist Directory", es: "Directorio de Periodistas" }, to: "/people" },
      { label: { en: "Methodology", es: "Metodología" }, to: "/methodology" },
      { label: { en: "Data Downloads", es: "Descargas de Datos" }, to: "/data/downloads" },
    ],
  },
];

const CATEGORY_KEYS: readonly BilingualResourceCategory[] = [
  "triage-211",
  "legal-rights",
  "housing-tenants",
  "benefits-identity",
  "institutional",
];

function toTelHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length <= 4) return `tel:${digits}`;
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  return `tel:${digits}`;
}

function matchesCounty(record: BilingualFlyerRecord, countyFilter: "all" | MapCounty): boolean {
  if (countyFilter === "all") return true;
  if (
    record.counties.includes("All 3 Counties") ||
    record.counties.includes("Nine-County Bay Area")
  ) {
    return true;
  }
  return record.counties.includes(countyFilter);
}

function ResourcesPage() {
  const [lang, setLang] = useState<MapLanguage>("en");
  const [countyFilter, setCountyFilter] = useState<"all" | MapCounty>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | BilingualResourceCategory>("all");
  const [portalCountyFilter, setPortalCountyFilter] = useState<
    "all" | MapCounty | "Statewide Portals"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedFlyerId, setHighlightedFlyerId] = useState<string | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("bay-evidence-resource-lang");
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (queryLang === "es" || queryLang === "en") {
      setLang(queryLang);
    } else if (saved === "es" || saved === "en") {
      setLang(saved);
    }
  }, []);

  const switchLanguage = (next: MapLanguage) => {
    setLang(next);
    window.localStorage.setItem("bay-evidence-resource-lang", next);
  };

  const ui = getUiCopy(lang);

  const filteredFlyers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BILINGUAL_FLYER_CATALOG.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
      if (!matchesCounty(item, countyFilter)) return false;
      if (!q) return true;
      const haystack = [
        item.id,
        item.counties.join(" "),
        item.editions.en.title,
        item.editions.en.subtitle,
        item.editions.en.summary,
        item.editions.es.title,
        item.editions.es.subtitle,
        item.editions.es.summary,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [categoryFilter, countyFilter, searchQuery]);

  const groupedFlyers = useMemo(() => {
    return CATEGORY_KEYS.map((catKey) => ({
      key: catKey,
      meta: BILINGUAL_CATEGORY_META[catKey],
      items: filteredFlyers
        .filter((f) => f.category === catKey)
        .sort((a, b) => a.seriesOrder - b.seriesOrder),
    })).filter((group) => group.items.length > 0);
  }, [filteredFlyers]);

  const visiblePortalGroups = useMemo(() => {
    if (portalCountyFilter === "all") return COUNTY_SOCIAL_SERVICE_PORTALS;
    return COUNTY_SOCIAL_SERVICE_PORTALS.filter((g) => g.county === portalCountyFilter);
  }, [portalCountyFilter]);

  const masterPacket = BILINGUAL_FLYER_CATALOG.find((f) => f.id === "BE-RES-00");

  const jumpBarRef = useRef<HTMLDivElement>(null);
  const [stickyOffset, setStickyOffset] = useState({ top: 0, scroll: 80 });

  // The jump bar sticks below the global header, whose height changes on scroll and by viewport.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".prime-header");
    const jumpBar = jumpBarRef.current;
    if (!header || !jumpBar) return;
    const observer = new ResizeObserver(() => {
      setStickyOffset({
        top: header.offsetHeight,
        scroll: header.offsetHeight + jumpBar.offsetHeight + 16,
      });
    });
    observer.observe(header);
    observer.observe(jumpBar);
    return () => observer.disconnect();
  }, []);

  const handleJumpToGuide = (guideId: string) => {
    setCategoryFilter("all");
    setCountyFilter("all");
    setSearchQuery("");
    setHighlightedFlyerId(guideId);
    window.requestAnimationFrame(() => {
      const target = document.getElementById(guideId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  };

  return (
    <div
      lang={lang}
      style={{ "--resources-scroll-offset": `${stickyOffset.scroll}px` } as CSSProperties}
    >
      <PageHeader eyebrow={ui.eyebrow} title={ui.title} lede={ui.lede} />

      {/* Sticky Bilingual Switcher & Section Jump Bar */}
      <div
        ref={jumpBarRef}
        style={{ top: stickyOffset.top }}
        className="sticky z-30 border-b border-border bg-background/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <nav
            aria-label={
              lang === "es" ? "Secciones de recursos comunitarios" : "Public resource sections"
            }
            className="flex flex-wrap items-center gap-2 text-xs font-semibold"
          >
            <a
              href="#flyers"
              className="inline-flex items-center gap-1.5 border border-border bg-card px-3 py-1.5 hover:border-primary"
            >
              <FileDown size={14} aria-hidden="true" />
              English Flyers (13)
            </a>
            <a
              href="#county-map"
              className="inline-flex items-center gap-1.5 border border-border bg-card px-3 py-1.5 hover:border-primary"
            >
              <MapPin size={14} aria-hidden="true" />
              {ui.navMap}
            </a>
            <a
              href="#county-social-services"
              className="inline-flex items-center gap-1.5 border border-border bg-card px-3 py-1.5 hover:border-primary"
            >
              <Building2 size={14} aria-hidden="true" />
              {ui.navCountyPortals}
            </a>
            <a
              href="#evidence-gateway"
              className="inline-flex items-center gap-1.5 border border-border bg-card px-3 py-1.5 hover:border-primary"
            >
              <BookOpen size={14} aria-hidden="true" />
              {ui.navResearch}
            </a>
            <a
              href="#folletos-en-espanol"
              lang="es"
              className="inline-flex items-center gap-1.5 border border-brick bg-card px-3 py-1.5 text-brick hover:border-primary"
            >
              <FileDown size={14} aria-hidden="true" />
              Folletos en Español (13) ↓
            </a>
          </nav>

          <div
            role="group"
            aria-label={ui.langLabel}
            className="inline-flex items-center gap-1.5 border border-border bg-card p-1"
          >
            <Languages size={14} className="ml-1.5 text-brick" aria-hidden="true" />
            <span className="hidden font-mono text-[11px] uppercase tracking-wider text-muted-foreground sm:inline">
              {lang === "es" ? "Mapa / Portales" : "Map / Portals"}
            </span>
            <button
              type="button"
              lang="en"
              onClick={() => switchLanguage("en")}
              aria-pressed={lang === "en"}
              className={`px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                lang === "en"
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              English (EN)
            </button>
            <button
              type="button"
              lang="es"
              onClick={() => switchLanguage("es")}
              aria-pressed={lang === "es"}
              className={`px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                lang === "es"
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              Español (ES)
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl space-y-16 px-6 py-10 md:py-14">
        {/* Immediate Triage & Omnibus Master Packet Strip */}
        <section
          aria-label={
            lang === "es" ? "Líneas urgentes y paquete maestro" : "Urgent lines and master packet"
          }
          className="grid gap-6 lg:grid-cols-[1.2fr_1fr]"
        >
          <div className="border-l-4 border-brick border-y border-r border-border bg-card p-5">
            <div className="font-mono text-xs uppercase tracking-[.14em] text-brick">
              {lang === "es"
                ? "Líneas Gratuitas 24/7 · Confirmar Horarios Antes de Viajar"
                : "24/7 Free Dispatch Lines · Verify Hours Before Traveling"}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-foreground">
              <strong>{ui.emergencyBannerStrong}</strong> {ui.emergencyBannerRest}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
              <a
                href="tel:+18888869660"
                className="inline-flex items-center gap-1.5 border border-border bg-background px-3 py-1.5 hover:border-primary"
              >
                <Phone size={13} className="text-brick" aria-hidden="true" />■ Alameda 2-1-1:
                1-888-886-9660
              </a>
              <a
                href="tel:+18008305380"
                className="inline-flex items-center gap-1.5 border border-border bg-background px-3 py-1.5 hover:border-primary"
              >
                <Phone size={13} className="text-brick" aria-hidden="true" />▲ Contra Costa 2-1-1:
                1-800-830-5380
              </a>
              <a
                href="tel:+14157012311"
                className="inline-flex items-center gap-1.5 border border-border bg-background px-3 py-1.5 hover:border-primary"
              >
                <Phone size={13} className="text-brick" aria-hidden="true" />● SF 3-1-1:
                415-701-2311
              </a>
              <a
                href="tel:+18002736222"
                className="inline-flex items-center gap-1.5 border border-border bg-background px-3 py-1.5 hover:border-primary"
              >
                <Phone size={13} className="text-brick" aria-hidden="true" />● SF 2-1-1:
                1-800-273-6222
              </a>
            </div>
          </div>

          {masterPacket ? (
            <div className="flex flex-col justify-between border border-border bg-card p-5">
              <div>
                <div className="font-mono text-xs uppercase tracking-[.14em] text-brick">
                  BE-RES-00 · 10-Page Omnibus Master Packet (Guides 01–06)
                </div>
                <h2 className="mt-1.5 font-serif text-xl leading-snug">
                  {masterPacket.editions.en.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {masterPacket.editions.en.operationalNote}
                </p>
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <a
                  lang="en"
                  href={masterPacket.editions.en.downloadUrl}
                  download={masterPacket.editions.en.downloadFilename}
                  type="application/pdf"
                  className="inline-flex items-center justify-center gap-1.5 border border-primary bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                >
                  <FileDown size={14} aria-hidden="true" />
                  Master Packet (EN · 10p)
                </a>
                <Link
                  to="/espanol"
                  lang="es"
                  className="inline-flex items-center justify-center gap-1.5 border border-brick bg-background px-3 py-2 text-xs font-semibold text-brick hover:bg-muted"
                >
                  Página en Español (13 PDFs) →
                </Link>
              </div>
            </div>
          ) : null}
        </section>

        {/* ========================================================================
            SECTION 1: COHESIVE CATEGORIZED ENGLISH FLYER & GUIDE LIBRARY (13 EDITIONS)
           ======================================================================== */}
        <section
          id="flyers"
          aria-labelledby="bilingual-flyers-heading"
          className="scroll-mt-[var(--resources-scroll-offset)] space-y-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-4">
            <div>
              <div className="small-caps text-xs text-brick">
                Print-Ready Public Resource Library · 13 English Editions (Spanish Editions at Page
                Bottom)
              </div>
              <h2 id="bilingual-flyers-heading" className="mt-2 font-serif text-3xl md:text-4xl">
                Categorized Flyers, Directories &amp; Field Manuals
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <span>
                Showing {filteredFlyers.length} of {BILINGUAL_FLYER_CATALOG.length} editions
              </span>
              <span>·</span>
              <a
                href="#folletos-en-espanol"
                lang="es"
                className="font-semibold text-brick hover:underline"
              >
                Ir a sección en español ↓
              </a>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="grid gap-4 border border-border bg-card p-4 lg:grid-cols-[1fr_auto]">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {lang === "es" ? "Condado:" : "County:"}
                </span>
                {(
                  [
                    { id: "all", label: ui.filterAllCounties },
                    { id: "Alameda", label: "■ Alameda" },
                    { id: "Contra Costa", label: "▲ Contra Costa" },
                    { id: "San Francisco", label: "● San Francisco" },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCountyFilter(c.id)}
                    aria-pressed={countyFilter === c.id}
                    className={`border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      countyFilter === c.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-primary"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {lang === "es" ? "Categoría:" : "Category:"}
                </span>
                <button
                  type="button"
                  onClick={() => setCategoryFilter("all")}
                  aria-pressed={categoryFilter === "all"}
                  className={`border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    categoryFilter === "all"
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-primary"
                  }`}
                >
                  All Categories (13)
                </button>
                {CATEGORY_KEYS.map((catKey) => {
                  const meta = BILINGUAL_CATEGORY_META[catKey];
                  const shortLabel = meta.title.en.split("·")[1]?.trim() ?? meta.title.en;
                  return (
                    <button
                      key={catKey}
                      type="button"
                      onClick={() => setCategoryFilter(catKey)}
                      aria-pressed={categoryFilter === catKey}
                      className={`border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        categoryFilter === catKey
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-foreground hover:border-primary"
                      }`}
                    >
                      {meta.code} · {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center">
              <div className="relative w-full lg:w-72">
                <Search
                  size={15}
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 211, legal aid, rent boards, Medi-Cal..."
                  aria-label="Search resource flyers"
                  className="w-full border border-border bg-background py-2 pr-3 pl-9 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Categorized Cohesive English List */}
          {groupedFlyers.length === 0 ? (
            <div className="border border-border bg-card p-8 text-center">
              <p className="font-serif text-xl">No flyers match the active filters.</p>
              <button
                type="button"
                onClick={() => {
                  setCountyFilter("all");
                  setCategoryFilter("all");
                  setSearchQuery("");
                }}
                className="mt-3 border border-primary bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {groupedFlyers.map(({ key, meta, items }) => (
                <div key={key} className="space-y-4">
                  <div className="border-l-4 border-brick bg-card px-4 py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl leading-snug">{meta.title.en}</h3>
                      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {meta.code} · {items.length} {items.length === 1 ? "edition" : "editions"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {meta.description.en}
                    </p>
                  </div>

                  <div className="divide-y divide-border border-y border-border">
                    {items.map((item) => {
                      const primary = item.editions.en;
                      const isHighlighted = highlightedFlyerId === item.id;

                      return (
                        <article
                          key={item.id}
                          id={item.id}
                          className={`grid gap-6 py-7 transition-colors lg:grid-cols-[1fr_18rem] lg:items-start ${
                            isHighlighted ? "bg-muted/40 px-4" : ""
                          }`}
                        >
                          <div className="grid gap-5 sm:grid-cols-[auto_1fr]">
                            {item.previewImage ? (
                              <a
                                href={primary.downloadUrl}
                                download={primary.downloadFilename}
                                className="hidden w-28 shrink-0 border border-border bg-muted/20 p-1 sm:block"
                              >
                                <img
                                  src={
                                    primary.downloadUrl === item.editions.en.downloadUrl
                                      ? item.previewImage
                                      : item.previewImage
                                  }
                                  alt={primary.title}
                                  width={1188}
                                  height={1536}
                                  loading="lazy"
                                  className="h-auto w-full object-cover"
                                />
                              </a>
                            ) : null}

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider">
                                <span className="font-semibold text-brick">{item.id}</span>
                                <span className="text-muted-foreground">·</span>
                                <span className="text-muted-foreground">{item.era}</span>
                                <span className="text-muted-foreground">·</span>
                                <span className="border border-border bg-card px-2 py-0.5 text-foreground">
                                  {item.counties.join(" · ")}
                                </span>
                              </div>

                              <h4 className="mt-2 font-serif text-2xl leading-snug">
                                {primary.title}
                              </h4>
                              <p className="mt-1 font-serif text-base italic text-muted-foreground">
                                {primary.subtitle}
                              </p>

                              <p className="mt-3 text-sm leading-relaxed text-foreground/85">
                                {primary.summary}
                              </p>
                              <p className="mt-2.5 border-l-2 border-brick pl-3 text-xs leading-relaxed text-muted-foreground">
                                {primary.operationalNote}
                              </p>
                            </div>
                          </div>

                          {/* English PDF Action Column + Jump to Bottom Spanish Edition */}
                          <div
                            lang="en"
                            className="grid gap-2.5 border border-border bg-card p-3.5"
                          >
                            <div className="flex items-center justify-between font-mono text-xs">
                              <span className="font-semibold uppercase text-foreground">
                                English PDF
                              </span>
                              <span className="text-muted-foreground">
                                {primary.pages} {primary.pages === 1 ? "page" : "pages"}
                              </span>
                            </div>
                            <a
                              href={primary.downloadUrl}
                              download={primary.downloadFilename}
                              type="application/pdf"
                              className="inline-flex items-center justify-center gap-1.5 border border-primary bg-primary px-3 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                            >
                              <FileDown size={14} aria-hidden="true" />
                              Download PDF ({primary.pages}p)
                            </a>
                            <div className="grid grid-cols-2 gap-1.5">
                              <a
                                href={primary.downloadUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center border border-border bg-background px-2.5 py-1.5 text-xs font-semibold hover:border-primary"
                              >
                                Open PDF ↗
                              </a>
                              <a
                                href={`#es-${item.id}`}
                                lang="es"
                                className="inline-flex items-center justify-center border border-border bg-background px-2.5 py-1.5 text-xs font-semibold text-brick hover:border-primary"
                              >
                                Español ↓
                              </a>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ========================================================================
            SECTION 2: ACCURATE INTERACTIVE THREE-COUNTY RESOURCES MAP
           ======================================================================== */}
        <section
          id="county-map"
          aria-labelledby="interactive-county-map-heading"
          className="scroll-mt-[var(--resources-scroll-offset)] space-y-6"
        >
          <div className="border-b-2 border-[var(--stone-ink)] pb-4">
            <div className="small-caps text-xs text-brick">{ui.mapKicker}</div>
            <h2
              id="interactive-county-map-heading"
              className="mt-2 font-serif text-3xl md:text-4xl"
            >
              {ui.mapHeading}
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">
              {ui.mapSub}
            </p>
          </div>

          <CountyResourcesMap lang={lang} onJumpToGuide={handleJumpToGuide} />
        </section>

        {/* ========================================================================
            SECTION 3: OFFICIAL COUNTY SOCIAL-SERVICE WEBPAGES & STATEWIDE PORTALS
           ======================================================================== */}
        <section
          id="county-social-services"
          aria-labelledby="county-social-services-heading"
          className="scroll-mt-[var(--resources-scroll-offset)] space-y-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-4">
            <div>
              <div className="small-caps text-xs text-brick">{ui.portalsKicker}</div>
              <h2
                id="county-social-services-heading"
                className="mt-2 font-serif text-3xl md:text-4xl"
              >
                {ui.portalsHeading}
              </h2>
              <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">
                {ui.portalsSub}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  {
                    id: "all",
                    label: lang === "es" ? "Todos (24 portales)" : "All Counties & State (24)",
                  },
                  { id: "Alameda", label: "■ Alameda" },
                  { id: "Contra Costa", label: "▲ Contra Costa" },
                  { id: "San Francisco", label: "● San Francisco" },
                  {
                    id: "Statewide Portals",
                    label: lang === "es" ? "◆ Portales Estatales" : "◆ Statewide Portals",
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPortalCountyFilter(tab.id)}
                  aria-pressed={portalCountyFilter === tab.id}
                  className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    portalCountyFilter === tab.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            {visiblePortalGroups.map((group) => (
              <div key={group.county} className="border border-border bg-card">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-muted/30 px-5 py-4">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-[.14em] text-brick">
                      {group.glyph} {group.county}
                    </div>
                    <h3 className="mt-1 font-serif text-2xl leading-snug">{group.heading[lang]}</h3>
                    <p className="mt-1 max-w-3xl text-xs leading-relaxed text-muted-foreground">
                      {group.description[lang]}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {group.primaryPhone ? (
                      <a
                        href={toTelHref(group.primaryPhone)}
                        className="inline-flex items-center gap-1.5 border border-border bg-background px-3 py-1.5 font-mono text-xs font-semibold hover:border-primary"
                      >
                        <Phone size={13} className="text-brick" aria-hidden="true" />
                        {group.primaryPhone}
                      </a>
                    ) : null}
                    <a
                      href={group.primaryAgencyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-primary bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                    >
                      {lang === "es" ? "Portal Principal" : "Main Agency Site"}
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
                  {group.links.map((portal, idx) => (
                    <div
                      key={portal.id}
                      className={`flex flex-col justify-between p-5 ${
                        idx >= 2 ? "md:border-t md:border-border" : ""
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs uppercase tracking-wider text-brick">
                            {portal.department[lang]}
                          </span>
                          {portal.phone ? (
                            <a
                              href={toTelHref(portal.phone)}
                              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-foreground hover:text-brick"
                            >
                              <Phone size={12} className="text-brick" aria-hidden="true" />
                              {portal.phone}
                            </a>
                          ) : null}
                        </div>
                        <h4 className="mt-1.5 font-serif text-lg leading-snug">
                          <a
                            href={portal.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-brick hover:underline"
                          >
                            {portal.label[lang]} ↗
                          </a>
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                          {portal.detail[lang]}
                        </p>
                      </div>
                      <div className="mt-3 pt-2">
                        <a
                          href={portal.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-brick hover:underline"
                        >
                          {portal.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================
            SECTION 4: PERMANENT BILINGUAL STANDARD & EVIDENCE INFRASTRUCTURE GATEWAY
           ======================================================================== */}
        <section
          id="evidence-gateway"
          aria-labelledby="evidence-gateway-heading"
          className="scroll-mt-[var(--resources-scroll-offset)] space-y-10"
        >
          <div className="border-l-4 border-brick border-y border-r border-border bg-card p-6">
            <div className="small-caps text-xs text-brick">{ui.futureNoteKicker}</div>
            <h2 className="mt-2 font-serif text-2xl">{ui.futureNoteHeading}</h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-foreground/85">
              {ui.futureNoteBody}
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
              <a
                href="mailto:editor@bayevidence.com"
                className="text-brick underline hover:opacity-80"
              >
                {lang === "es"
                  ? "Reportar un teléfono o dirección desactualizada (editor@bayevidence.com) →"
                  : "Report an updated phone number or intake address (editor@bayevidence.com) →"}
              </a>
              <Link to="/corrections" className="text-brick hover:underline">
                {lang === "es"
                  ? "Registro público de correcciones →"
                  : "Public corrections ledger →"}
              </Link>
            </div>
          </div>

          <div>
            <div className="border-b-2 border-[var(--stone-ink)] pb-3">
              <div className="small-caps text-xs text-[var(--stone-olive-dark)]">
                {lang === "es"
                  ? "Capas del Sistema Bay Evidence"
                  : "Bay Evidence Institutional Architecture"}
              </div>
              <h2 id="evidence-gateway-heading" className="mt-2 font-serif text-3xl">
                {lang === "es"
                  ? "Investigación, Documentos Primarios y Herramientas Cívicas"
                  : "Research, Primary Documents & Civic Accountability Infrastructure"}
              </h2>
            </div>

            <div className="divide-y divide-border border-b border-border">
              {EVIDENCE_GATEWAY_GROUPS.map((group) => (
                <div key={group.id} className="grid gap-5 py-7 md:grid-cols-[19rem_1fr]">
                  <h3 className="font-serif text-2xl leading-snug">{group.title[lang]}</h3>
                  <div>
                    <p className="text-sm leading-relaxed text-foreground/80">
                      {group.description[lang]}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                      {group.links.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          className="font-semibold text-brick hover:underline"
                        >
                          {link.label[lang]} →
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================
            SECTION 5 (BOTTOM): ALL SPANISH FLYERS, DIRECTORIES & FIELD MANUALS (13 EDICIONES)
           ======================================================================== */}
        <section
          id="folletos-en-espanol"
          lang="es"
          aria-labelledby="spanish-flyers-resources-heading"
          className="scroll-mt-20 space-y-10 border-t-2 border-[var(--stone-ink)] pt-12"
        >
          <div className="grid gap-6 border-l-4 border-brick bg-card p-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <div className="font-mono text-xs uppercase tracking-[.14em] text-brick">
                Biblioteca Completa en Español · 13 Publicaciones Imprimibles · Sin Registro ni
                Rastreo
              </div>
              <h2
                id="spanish-flyers-resources-heading"
                className="mt-2 font-serif text-3xl md:text-4xl"
              >
                Folletos, Directorios y Manuales en Español
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Todas las publicaciones de recursos públicos, apoyo legal, beneficios e identidad de
                Bay Evidence en español para los condados de Alameda, Contra Costa y San Francisco.
                Confirme horarios al <strong>2-1-1</strong> o <strong>3-1-1</strong> antes de
                desplazarse.
              </p>
            </div>

            {masterPacket ? (
              <div className="border border-border bg-background p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-brick">
                  BE-RES-00 · Compendio Maestro de 10 Páginas (Guías 01–06)
                </div>
                <h3 className="mt-1 font-serif text-xl leading-snug">
                  {masterPacket.editions.es.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={masterPacket.editions.es.downloadUrl}
                    download={masterPacket.editions.es.downloadFilename}
                    type="application/pdf"
                    hrefLang="es"
                    className="inline-flex items-center gap-1.5 border border-primary bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                  >
                    <FileDown size={14} aria-hidden="true" />
                    Descargar Paquete Maestro (ES · 10p)
                  </a>
                  <a
                    href={masterPacket.editions.es.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    hrefLang="es"
                    className="inline-flex items-center border border-border bg-card px-3 py-2 text-xs font-semibold hover:border-primary"
                  >
                    Abrir PDF ↗
                  </a>
                </div>
              </div>
            ) : null}
          </div>

          <div className="space-y-10">
            {CATEGORY_KEYS.map((catKey) => {
              const meta = BILINGUAL_CATEGORY_META[catKey];
              const esItems = BILINGUAL_FLYER_CATALOG.filter((f) => f.category === catKey).sort(
                (a, b) => a.seriesOrder - b.seriesOrder,
              );
              return (
                <div key={`resources-es-${catKey}`} className="space-y-4">
                  <div className="border-l-4 border-brick bg-card px-4 py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl leading-snug">{meta.title.es}</h3>
                      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {meta.code} · {esItems.length}{" "}
                        {esItems.length === 1
                          ? "publicación en español"
                          : "publicaciones en español"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {meta.description.es}
                    </p>
                  </div>

                  <div className="divide-y divide-border border-y border-border">
                    {esItems.map((item) => {
                      const es = item.editions.es;
                      return (
                        <article
                          key={`es-${item.id}`}
                          id={`es-${item.id}`}
                          className="grid gap-6 py-6 lg:grid-cols-[1fr_18rem] lg:items-start"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider">
                              <span className="font-semibold text-brick">{item.id}</span>
                              <span className="text-muted-foreground">·</span>
                              <span className="border border-border bg-card px-2 py-0.5 text-foreground">
                                {item.counties.join(" · ")}
                              </span>
                            </div>
                            <h4 className="mt-2 font-serif text-2xl leading-snug">{es.title}</h4>
                            <p className="mt-1 font-serif text-base italic text-muted-foreground">
                              {es.subtitle}
                            </p>
                            <p className="mt-2.5 text-sm leading-relaxed text-foreground/85">
                              {es.summary}
                            </p>
                            <p className="mt-2 border-l-2 border-brick pl-3 text-xs leading-relaxed text-muted-foreground">
                              {es.operationalNote}
                            </p>
                          </div>

                          <div className="grid gap-2.5 border border-border bg-card p-3.5">
                            <div className="flex items-center justify-between font-mono text-xs">
                              <span className="font-semibold uppercase text-brick">
                                Español PDF
                              </span>
                              <span className="text-muted-foreground">
                                {es.pages} {es.pages === 1 ? "página" : "páginas"}
                              </span>
                            </div>
                            <a
                              href={es.downloadUrl}
                              download={es.downloadFilename}
                              type="application/pdf"
                              hrefLang="es"
                              className="inline-flex items-center justify-center gap-1.5 border border-primary bg-primary px-3 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                            >
                              <FileDown size={14} aria-hidden="true" />
                              Descargar PDF en Español ({es.pages}p)
                            </a>
                            <div className="grid grid-cols-2 gap-1.5">
                              <a
                                href={es.downloadUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                hrefLang="es"
                                className="inline-flex items-center justify-center border border-border bg-background px-2.5 py-1.5 text-xs font-semibold hover:border-primary"
                              >
                                Abrir PDF ↗
                              </a>
                              <a
                                href={`#${item.id}`}
                                lang="en"
                                className="inline-flex items-center justify-center border border-border bg-background px-2.5 py-1.5 text-xs font-semibold hover:border-primary"
                              >
                                English ↑
                              </a>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
