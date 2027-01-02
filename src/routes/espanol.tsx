import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  FileDown,
  ExternalLink,
  Phone,
  Search,
  MapPin,
  Building2,
  Star,
  Printer,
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
import { SPANISH_SERVICE_GUIDES } from "@/lib/publications-hub";
import type { MapCounty } from "@/lib/three-county-map-data";

export const Route = createFileRoute("/espanol")({
  head: () => ({
    meta: [
      {
        title:
          "Recursos, Guías Comunitarias y Directorios Legales en Español (Alameda, Contra Costa y San Francisco) · Bay Evidence",
      },
      {
        name: "description",
        content:
          "Centro dedicado en español de Bay Evidence: descargue las guías de vivienda, orientación legal y servicios de BACS en Oakland y Berkeley, los 13 folletos y manuales en PDF sobre 2-1-1/3-1-1, apoyo legal, control de rentas, Medi-Cal/CalFresh e identificaciones sin costo, además del mapa interactivo de tres condados.",
      },
      {
        property: "og:title",
        content:
          "Centro de Recursos y Folletos en Español · Alameda, Contra Costa y San Francisco · Bay Evidence",
      },
      {
        property: "og:description",
        content:
          "13 guías y directorios descargables en PDF en español, incluyendo las guías de Oakland, Berkeley y BACS, portales oficiales de servicios sociales y mapa interactivo de 48 sedes.",
      },
    ],
  }),
  component: EspanolResourcesPage,
});

const CATEGORY_KEYS: readonly BilingualResourceCategory[] = [
  "triage-211",
  "legal-rights",
  "housing-tenants",
  "benefits-identity",
  "institutional",
];

function toTelHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length <= 4) return `tel:${digits}`;
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  return `tel:${digits}`;
}

function EspanolResourcesPage() {
  const ui = getUiCopy("es");
  const [countyFilter, setCountyFilter] = useState<"all" | MapCounty>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | BilingualResourceCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedFlyerId, setHighlightedFlyerId] = useState<string | null>(null);
  const [portalCountyFilter, setPortalCountyFilter] = useState<
    "all" | MapCounty | "Statewide Portals"
  >("all");

  const masterPacket = BILINGUAL_FLYER_CATALOG.find((f) => f.id === "BE-RES-00");

  const jumpBarRef = useRef<HTMLDivElement>(null);
  const [stickyOffset, setStickyOffset] = useState({ top: 0, scroll: 88 });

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

  const filteredFlyers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BILINGUAL_FLYER_CATALOG.filter((item) => {
      if (countyFilter !== "all" && !item.counties.includes(countyFilter)) return false;
      if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
      if (!q) return true;
      const hay = [
        item.id,
        item.editions.es.title,
        item.editions.es.subtitle,
        item.editions.es.summary,
        item.editions.en.title,
        ...item.counties,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [countyFilter, categoryFilter, searchQuery]);

  const groupedFlyers = useMemo(() => {
    return CATEGORY_KEYS.map((catKey) => ({
      key: catKey,
      meta: BILINGUAL_CATEGORY_META[catKey],
      items: filteredFlyers.filter((f) => f.category === catKey),
    })).filter((g) => g.items.length > 0);
  }, [filteredFlyers]);

  const visiblePortalGroups = useMemo(() => {
    if (portalCountyFilter === "all") return COUNTY_SOCIAL_SERVICE_PORTALS;
    return COUNTY_SOCIAL_SERVICE_PORTALS.filter((g) => g.county === portalCountyFilter);
  }, [portalCountyFilter]);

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
      lang="es"
      style={{ "--espanol-scroll-offset": `${stickyOffset.scroll}px` } as CSSProperties}
    >
      <PageHeader
        eyebrow="Centro Dedicado en Español · Condados de Alameda, Contra Costa y San Francisco"
        title="Recursos Públicos, Guías Comunitarias y Directorios Legales en Español"
        lede="Biblioteca consolidada de todas las publicaciones en español de Bay Evidence: incluye las guías de vivienda, orientación legal y servicios de BACS para Oakland y Berkeley, la serie completa de 13 folletos y manuales descargables en PDF, portales oficiales de servicios sociales de cada condado y el mapa interactivo de 48 sedes con direcciones, teléfonos y puntos de contacto."
      />

      {/* Barra fija de navegación en español */}
      <div
        ref={jumpBarRef}
        style={{ top: stickyOffset.top }}
        className="no-print sticky z-30 border-b border-border bg-background/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <nav
            aria-label="Secciones del centro de recursos en español"
            className="flex flex-wrap items-center gap-2 text-xs font-semibold"
          >
            <a
              href="#guias-destacadas"
              className="inline-flex items-center gap-1.5 border border-brick bg-card px-3 py-1.5 text-brick hover:border-primary"
            >
              <Star size={14} aria-hidden="true" />
              Guías Destacadas (Oakland y BACS)
            </a>
            <a
              href="#biblioteca-pdf-espanol"
              className="inline-flex items-center gap-1.5 border border-border bg-card px-3 py-1.5 hover:border-primary"
            >
              <FileDown size={14} aria-hidden="true" />
              Los 13 PDFs en Español
            </a>
            <a
              href="#mapa-tres-condados"
              className="inline-flex items-center gap-1.5 border border-border bg-card px-3 py-1.5 hover:border-primary"
            >
              <MapPin size={14} aria-hidden="true" />
              Mapa Interactivo (48 Sedes)
            </a>
            <a
              href="#portales-oficiales"
              className="inline-flex items-center gap-1.5 border border-border bg-card px-3 py-1.5 hover:border-primary"
            >
              <Building2 size={14} aria-hidden="true" />
              Servicios Sociales (24 Portales)
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 border border-border bg-card px-3 py-1.5 font-mono text-xs font-semibold hover:border-primary"
            >
              <Printer size={13} aria-hidden="true" />
              Imprimir página
            </button>
            <Link
              to="/resources"
              lang="en"
              className="inline-flex items-center gap-1.5 border border-border bg-card px-3 py-1.5 font-mono text-xs font-semibold text-muted-foreground hover:border-primary hover:text-foreground"
            >
              English Resource Center →
            </Link>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl space-y-16 px-6 py-12">
        {/* ========================================================================
            SECCIÓN 0: LÍNEAS DE EMERGENCIA 24/7 + LAS DOS GUÍAS DESTACADAS DE OAKLAND / BERKELEY / BACS
           ======================================================================== */}
        <section
          id="guias-destacadas"
          aria-labelledby="guias-destacadas-heading"
          className="scroll-mt-[var(--espanol-scroll-offset)] space-y-8"
        >
          {/* Franja de ayuda telefónica inmediata 24/7 */}
          <div className="grid gap-4 border-2 border-[var(--stone-ink)] bg-card p-6 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <div className="font-mono text-xs uppercase tracking-[.16em] text-brick">
                Líneas Gratuitas en Español 24/7 · Interpretación en Más de 150 Idiomas
              </div>
              <h2 className="mt-1 font-serif text-2xl leading-snug md:text-3xl">
                ¿Necesita albergue esta noche, comida de emergencia o atención de crisis?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Pida atención en español al contestar. En{" "}
                <strong className="text-foreground">Alameda</strong> y{" "}
                <strong className="text-foreground">Contra Costa</strong>, marque{" "}
                <a href="tel:211" className="font-semibold text-foreground underline">
                  2-1-1
                </a>{" "}
                (en Contra Costa también puede enviar{" "}
                <span className="font-mono font-semibold text-foreground">HOPE</span> al{" "}
                <span className="font-mono font-semibold text-foreground">20121</span>). En{" "}
                <strong className="text-foreground">San Francisco</strong>, marque{" "}
                <a href="tel:311" className="font-semibold text-foreground underline">
                  3-1-1
                </a>{" "}
                o llame a acceso de albergue al{" "}
                <a href="tel:+16286528000" className="font-semibold text-foreground underline">
                  (628) 652-8000
                </a>
                . Para crisis emocional o de salud mental marque{" "}
                <a href="tel:988" className="font-semibold text-foreground underline">
                  9-8-8
                </a>
                .
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="tel:211"
                  className="inline-flex items-center gap-1.5 border border-primary bg-primary px-3.5 py-2 font-mono text-xs font-semibold text-primary-foreground hover:opacity-90"
                >
                  <Phone size={13} aria-hidden="true" />
                  Llamar al 2-1-1 (Alameda / Contra Costa)
                </a>
                <a
                  href="tel:311"
                  className="inline-flex items-center gap-1.5 border border-border bg-background px-3.5 py-2 font-mono text-xs font-semibold hover:border-primary"
                >
                  <Phone size={13} aria-hidden="true" />
                  Llamar al 3-1-1 (San Francisco)
                </a>
                <a
                  href="tel:988"
                  className="inline-flex items-center gap-1.5 border border-border bg-background px-3.5 py-2 font-mono text-xs font-semibold hover:border-primary"
                >
                  <Phone size={13} aria-hidden="true" />
                  Línea 9-8-8 (Salud Mental 24/7)
                </a>
              </div>
            </div>

            {masterPacket ? (
              <div className="flex flex-col justify-between border border-border bg-muted/30 p-5">
                <div>
                  <div className="font-mono text-xs uppercase tracking-[.15em] text-brick">
                    Paquete Maestro Consolidado · 10 Páginas en Español
                  </div>
                  <h3 className="mt-1 font-serif text-xl leading-snug">
                    {masterPacket.editions.es.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    Reúne las Guías 01 a 06 en un solo documento PDF listo para imprimir: 2-1-1 /
                    3-1-1, asistencia legal gratuita, derechos civiles y laborales, Medi-Cal /
                    CalFresh / GA / SSI, juntas de control de rentas e identificaciones y actas de
                    nacimiento sin costo ($0).
                  </p>
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  <a
                    href={masterPacket.editions.es.downloadUrl}
                    download={masterPacket.editions.es.downloadFilename}
                    type="application/pdf"
                    hrefLang="es"
                    className="inline-flex items-center justify-center gap-1.5 border border-primary bg-primary px-3 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                  >
                    <FileDown size={14} aria-hidden="true" />
                    Descargar Paquete (10p PDF)
                  </a>
                  <a
                    href={masterPacket.editions.es.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    hrefLang="es"
                    className="inline-flex items-center justify-center gap-1.5 border border-border bg-background px-3 py-2.5 text-xs font-semibold hover:border-primary"
                  >
                    Abrir PDF en el navegador ↗
                  </a>
                </div>
              </div>
            ) : null}
          </div>

          {/* Las dos guías comunitarias destacadas de Oakland, Berkeley y BACS (trasladadas desde la portada) */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-3">
              <div>
                <div className="small-caps text-xs text-brick">
                  Guías Comunitarias Destacadas · Oakland, Berkeley y Condado de Alameda
                </div>
                <h2 id="guias-destacadas-heading" className="mt-1 font-serif text-3xl md:text-4xl">
                  Guías Directas de Vivienda, Orientación Legal y Servicios de BACS
                </h2>
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                2 hojas de acceso inmediato · PDFs verificados en español
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {SPANISH_SERVICE_GUIDES.map((guide) => (
                <article
                  key={guide.id}
                  className="flex flex-col justify-between border-2 border-brick/40 bg-card p-6 shadow-xs"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider">
                      <span className="font-semibold text-brick">{guide.geography}</span>
                      <span className="border border-border bg-background px-2 py-0.5 text-muted-foreground">
                        {guide.formatNote}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl leading-snug">{guide.title}</h3>
                    <p className="mt-1 font-serif text-base italic text-muted-foreground">
                      {guide.subtitle} · Edición {guide.edition}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                      {guide.summary}
                    </p>
                    <p className="mt-3 border-l-2 border-brick pl-3 text-xs leading-relaxed text-muted-foreground">
                      {guide.caution}
                    </p>
                  </div>

                  <div className="mt-5 grid gap-2 border-t border-border pt-4 sm:grid-cols-[1fr_auto]">
                    <a
                      href={guide.downloadUrl}
                      download={guide.downloadFilename}
                      type="application/pdf"
                      hrefLang="es"
                      className="inline-flex min-h-11 items-center justify-center gap-2 border border-primary bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                    >
                      <FileDown size={15} aria-hidden="true" />
                      Descargar PDF ({guide.downloadFilename})
                    </a>
                    <a
                      href={guide.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      hrefLang="es"
                      className="inline-flex min-h-11 items-center justify-center border border-border bg-background px-3.5 py-2.5 text-xs font-semibold hover:border-primary"
                    >
                      Abrir PDF ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================
            SECCIÓN 1: BIBLIOTECA COMPLETA CATEGORIZADA DE LOS 13 PDFs EN ESPAÑOL
           ======================================================================== */}
        <section
          id="biblioteca-pdf-espanol"
          aria-labelledby="biblioteca-pdf-espanol-heading"
          className="scroll-mt-[var(--espanol-scroll-offset)] space-y-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-4">
            <div>
              <div className="small-caps text-xs text-brick">
                Biblioteca Completa Imprimible · 13 Publicaciones en Español · 5 Categorías
              </div>
              <h2
                id="biblioteca-pdf-espanol-heading"
                className="mt-2 font-serif text-3xl md:text-4xl"
              >
                Todos los Folletos, Directorios Legales y Manuales en Español
              </h2>
            </div>
            <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Mostrando {filteredFlyers.length} de {BILINGUAL_FLYER_CATALOG.length} documentos en
              PDF
            </div>
          </div>

          {/* Barra de filtros por condado, categoría y búsqueda */}
          <div className="no-print grid gap-4 border border-border bg-card p-4 lg:grid-cols-[1fr_auto]">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Condado:
                </span>
                {(
                  [
                    { id: "all", label: "Todos los condados (13)" },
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
                  Categoría:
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
                  Todas las categorías (13)
                </button>
                {CATEGORY_KEYS.map((catKey) => {
                  const meta = BILINGUAL_CATEGORY_META[catKey];
                  const shortLabel = meta.title.es.split("·")[1]?.trim() ?? meta.title.es;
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
              <div className="relative w-full lg:w-80">
                <Search
                  size={15}
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar 211, BACS, apoyo legal, rentas, Medi-Cal..."
                  aria-label="Buscar folletos y guías en español"
                  className="w-full border border-border bg-background py-2 pr-3 pl-9 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>
          </div>

          {groupedFlyers.length === 0 ? (
            <div className="border border-border bg-card p-8 text-center">
              <p className="font-serif text-xl">
                Ningún documento coincide con los filtros seleccionados.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCountyFilter("all");
                  setCategoryFilter("all");
                  setSearchQuery("");
                }}
                className="mt-3 border border-primary bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {groupedFlyers.map(({ key, meta, items }) => (
                <div key={key} className="space-y-4">
                  <div className="border-l-4 border-brick bg-card px-4 py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-2xl leading-snug">{meta.title.es}</h3>
                      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {meta.code} · {items.length}{" "}
                        {items.length === 1 ? "publicación" : "publicaciones"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {meta.description.es}
                    </p>
                  </div>

                  <div className="divide-y divide-border border-y border-border">
                    {items.map((item: BilingualFlyerRecord) => {
                      const es = item.editions.es;
                      const en = item.editions.en;
                      const isHighlighted = highlightedFlyerId === item.id;

                      return (
                        <article
                          key={item.id}
                          id={item.id}
                          className={`grid gap-6 py-7 transition-colors lg:grid-cols-[1fr_19rem] lg:items-start ${
                            isHighlighted ? "bg-muted/40 px-4" : ""
                          }`}
                        >
                          <div className="min-w-0">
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

                            <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                              {es.summary}
                            </p>
                            <p className="mt-2.5 border-l-2 border-brick pl-3 text-xs leading-relaxed text-muted-foreground">
                              {es.operationalNote}
                            </p>
                          </div>

                          <div className="grid gap-2.5 border border-border bg-card p-3.5">
                            <div className="flex items-center justify-between font-mono text-xs">
                              <span className="font-semibold uppercase text-brick">
                                PDF en Español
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
                              Descargar PDF ({es.pages}p)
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
                                href={en.downloadUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                hrefLang="en"
                                lang="en"
                                className="inline-flex items-center justify-center border border-border bg-background px-2.5 py-1.5 text-xs font-semibold text-muted-foreground hover:border-primary hover:text-foreground"
                              >
                                English PDF ↗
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
            SECCIÓN 2: MAPA INTERACTIVO DE RECURSOS DE LOS TRES CONDADOS EN ESPAÑOL
           ======================================================================== */}
        <section
          id="mapa-tres-condados"
          aria-labelledby="mapa-espanol-heading"
          className="scroll-mt-[var(--espanol-scroll-offset)] space-y-6"
        >
          <div className="border-b-2 border-[var(--stone-ink)] pb-4">
            <div className="small-caps text-xs text-brick">{ui.mapKicker}</div>
            <h2 id="mapa-espanol-heading" className="mt-2 font-serif text-3xl md:text-4xl">
              {ui.mapHeading}
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">
              {ui.mapSub}
            </p>
          </div>

          <CountyResourcesMap lang="es" onJumpToGuide={handleJumpToGuide} />
        </section>

        {/* ========================================================================
            SECCIÓN 3: PORTALES OFICIALES DE SERVICIOS SOCIALES DE LOS TRES CONDADOS
           ======================================================================== */}
        <section
          id="portales-oficiales"
          aria-labelledby="portales-espanol-heading"
          className="scroll-mt-[var(--espanol-scroll-offset)] space-y-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--stone-ink)] pb-4">
            <div>
              <div className="small-caps text-xs text-brick">{ui.portalsKicker}</div>
              <h2 id="portales-espanol-heading" className="mt-2 font-serif text-3xl md:text-4xl">
                {ui.portalsHeading}
              </h2>
              <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">
                {ui.portalsSub}
              </p>
            </div>

            <div className="no-print flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: "Todos (24 portales)" },
                  { id: "Alameda", label: "■ Alameda" },
                  { id: "Contra Costa", label: "▲ Contra Costa" },
                  { id: "San Francisco", label: "● San Francisco" },
                  { id: "Statewide Portals", label: "◆ Portales Estatales" },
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
                    <h3 className="mt-1 font-serif text-2xl leading-snug">{group.heading.es}</h3>
                    <p className="mt-1 max-w-3xl text-xs leading-relaxed text-muted-foreground">
                      {group.description.es}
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
                      Portal Principal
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
                            {portal.department.es}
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
                        <h4 className="mt-1.5 font-serif text-xl leading-snug">
                          {portal.label.es}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                          {portal.detail.es}
                        </p>
                      </div>

                      <div className="mt-4 pt-2">
                        <a
                          href={portal.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground underline decoration-brick underline-offset-4 hover:text-brick"
                        >
                          Abrir portal oficial del condado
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
      </main>
    </div>
  );
}
