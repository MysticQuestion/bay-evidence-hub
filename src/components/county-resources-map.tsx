import { useMemo, useRef, useState } from "react";
import {
  Phone,
  Globe,
  Copy,
  Check,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  MapPin,
  FileDown,
  UserCheck,
  Clock,
} from "lucide-react";
import {
  MAP_COUNTIES,
  MAP_EAST_BAY_CITIES,
  MAP_RESOURCE_PINS,
  MAP_SF_NEIGHBORHOODS,
  type MapCategory,
  type MapCounty,
  type MapLanguage,
  type MapResourcePin,
} from "@/lib/three-county-map-data";

// Aspect-corrected equirectangular projection centered at 37.82°N (cos(37.82°) ≈ 0.78994)
const COS_LAT = Math.cos((37.82 * Math.PI) / 180);
const SVG_W = 860;
const SVG_H = 600;

interface MapViewportBox {
  id: string;
  labelEn: string;
  labelEs: string;
  minLng: number;
  maxLng: number;
  minLat: number;
  maxLat: number;
  countyFilter: "all" | MapCounty;
}

const COUNTY_VIEWPORTS: readonly MapViewportBox[] = [
  {
    id: "all",
    labelEn: "◆ All 3 Counties (Bay Overview)",
    labelEs: "◆ Los 3 Condados (Vista General)",
    minLng: -122.54,
    maxLng: -121.64,
    minLat: 37.50,
    maxLat: 38.07,
    countyFilter: "all",
  },
  {
    id: "Alameda",
    labelEn: "■ Alameda County",
    labelEs: "■ Condado de Alameda",
    minLng: -122.36,
    maxLng: -121.92,
    minLat: 37.52,
    maxLat: 37.91,
    countyFilter: "Alameda",
  },
  {
    id: "Contra Costa",
    labelEn: "▲ Contra Costa County",
    labelEs: "▲ Condado de Contra Costa",
    minLng: -122.43,
    maxLng: -121.65,
    minLat: 37.84,
    maxLat: 38.07,
    countyFilter: "Contra Costa",
  },
  {
    id: "San Francisco",
    labelEn: "● San Francisco County",
    labelEs: "● Condado de San Francisco",
    minLng: -122.52,
    maxLng: -122.36,
    minLat: 37.705,
    maxLat: 37.815,
    countyFilter: "San Francisco",
  },
];

const SUBREGION_PRESETS: readonly MapViewportBox[] = [
  {
    id: "oak-berk",
    labelEn: "Oakland · Berkeley · Alameda",
    labelEs: "Oakland · Berkeley · Alameda",
    minLng: -122.33,
    maxLng: -122.15,
    minLat: 37.72,
    maxLat: 37.89,
    countyFilter: "Alameda",
  },
  {
    id: "sf-core",
    labelEn: "SF Civic Center · SoMa · Mission",
    labelEs: "SF Civic Center · SoMa · Misión",
    minLng: -122.445,
    maxLng: -122.388,
    minLat: 37.755,
    maxLat: 37.798,
    countyFilter: "San Francisco",
  },
  {
    id: "west-cc",
    labelEn: "Richmond · West Contra Costa",
    labelEs: "Richmond · Oeste Contra Costa",
    minLng: -122.39,
    maxLng: -122.29,
    minLat: 37.905,
    maxLat: 37.965,
    countyFilter: "Contra Costa",
  },
  {
    id: "central-east-cc",
    labelEn: "Martinez · Concord · Antioch",
    labelEs: "Martinez · Concord · Antioch",
    minLng: -122.17,
    maxLng: -121.67,
    minLat: 37.88,
    maxLat: 38.04,
    countyFilter: "Contra Costa",
  },
];

const CATEGORY_META: Record<
  MapCategory,
  { code: string; glyph: string; en: string; es: string }
> = {
  "housing-211": {
    code: "211",
    glyph: "H",
    en: "211/311 & Housing Entry",
    es: "211/311 y Acceso a Vivienda",
  },
  "legal-aid": {
    code: "LEG",
    glyph: "L",
    en: "Nonprofit Legal Aid",
    es: "Clínicas Legales Gratuitas",
  },
  "courts-rights": {
    code: "CRT",
    glyph: "C",
    en: "Courts, Civil Rights & Labor",
    es: "Cortes, Derechos Civiles y Trabajo",
  },
  "benefits-health": {
    code: "BEN",
    glyph: "B",
    en: "Social Services & Medi-Cal",
    es: "Servicios Sociales y Medi-Cal",
  },
  "rent-boards": {
    code: "RNT",
    glyph: "R",
    en: "Rent Boards & Code Inspection",
    es: "Juntas de Renta e Inspección",
  },
  "vital-records-ids": {
    code: "ID",
    glyph: "V",
    en: "Vital Records, $0 IDs & SSA",
    es: "Registro Civil, ID $0 y SSA",
  },
};

const COUNTY_GLYPH: Record<MapCounty, string> = {
  Alameda: "■",
  "Contra Costa": "▲",
  "San Francisco": "●",
};

const CITY_LABELS: readonly {
  name: string;
  lat: number;
  lng: number;
  minView: "all" | "county";
}[] = [
  { name: "SAN FRANCISCO", lat: 37.756, lng: -122.446, minView: "all" },
  { name: "OAKLAND", lat: 37.795, lng: -122.235, minView: "all" },
  { name: "BERKELEY", lat: 37.872, lng: -122.282, minView: "all" },
  { name: "ALAMEDA", lat: 37.768, lng: -122.255, minView: "county" },
  { name: "HAYWARD", lat: 37.665, lng: -122.082, minView: "all" },
  { name: "FREMONT", lat: 37.548, lng: -121.988, minView: "all" },
  { name: "RICHMOND", lat: 37.942, lng: -122.365, minView: "all" },
  { name: "MARTINEZ", lat: 38.012, lng: -122.135, minView: "all" },
  { name: "CONCORD", lat: 37.975, lng: -122.012, minView: "all" },
  { name: "WALNUT CREEK", lat: 37.902, lng: -122.055, minView: "county" },
  { name: "ANTIOCH", lat: 38.004, lng: -121.805, minView: "all" },
  { name: "BRENTWOOD", lat: 37.931, lng: -121.695, minView: "all" },
];

// Reference bridges & BART orientation spine (pure geographic coordinates)
const REFERENCE_BRIDGES: readonly { name: string; pts: [number, number][] }[] = [
  {
    name: "Bay Bridge (I-80)",
    pts: [
      [-122.389, 37.788],
      [-122.365, 37.810],
      [-122.313, 37.823],
    ],
  },
  {
    name: "Golden Gate",
    pts: [
      [-122.478, 37.808],
      [-122.479, 37.832],
    ],
  },
  {
    name: "Richmond–San Rafael",
    pts: [
      [-122.389, 37.934],
      [-122.485, 37.945],
    ],
  },
  {
    name: "San Mateo Bridge",
    pts: [
      [-122.125, 37.626],
      [-122.270, 37.568],
    ],
  },
];

function toTelHref(display: string): string {
  const digits = display.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length <= 4) return `tel:${digits}`;
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  return `tel:${digits}`;
}

function projectPoint(lng: number, lat: number): [number, number] {
  // Base world coordinates around (-122.6, 38.15)
  const x = (lng - -122.60) * COS_LAT * 1000;
  const y = (38.15 - lat) * 1000;
  return [x, y];
}

function boxToViewBox(box: {
  minLng: number;
  maxLng: number;
  minLat: number;
  maxLat: number;
}): { x: number; y: number; w: number; h: number } {
  const [x1, y1] = projectPoint(box.minLng, box.maxLat);
  const [x2, y2] = projectPoint(box.maxLng, box.minLat);
  const rawW = Math.max(8, x2 - x1);
  const rawH = Math.max(8, y2 - y1);
  const targetRatio = SVG_W / SVG_H;
  const currentRatio = rawW / rawH;
  let w = rawW * 1.08;
  let h = rawH * 1.08;
  if (currentRatio > targetRatio) {
    h = w / targetRatio;
  } else {
    w = h * targetRatio;
  }
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2;
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}

function ringsToPath(rings: [number, number][][]): string {
  return rings
    .map((ring) =>
      ring
        .map(([lng, lat], idx) => {
          const [x, y] = projectPoint(lng, lat);
          return `${idx === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
        })
        .join(" ") + " Z",
    )
    .join(" ");
}

export interface CountyResourcesMapProps {
  lang: MapLanguage;
  onJumpToGuide?: (guideId: string) => void;
}

export function CountyResourcesMap({ lang, onJumpToGuide }: CountyResourcesMapProps) {
  const [activeViewportId, setActiveViewportId] = useState<string>("all");
  const [countyFilter, setCountyFilter] = useState<"all" | MapCounty>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | MapCategory>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewBox, setViewBox] = useState(() => boxToViewBox(COUNTY_VIEWPORTS[0]));
  const [hoveredPinId, setHoveredPinId] = useState<string | null>(null);
  const [selectedPinId, setSelectedPinId] = useState<string>("MAP-ALA-06");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyFailedId, setCopyFailedId] = useState<string | null>(null);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });
  const svgRef = useRef<SVGSVGElement | null>(null);

  const precomputedCounties = useMemo(
    () =>
      MAP_COUNTIES.map((c) => ({
        ...c,
        d: ringsToPath(c.rings),
      })),
    [],
  );

  const precomputedCities = useMemo(
    () =>
      MAP_EAST_BAY_CITIES.map((c) => ({
        ...c,
        d: ringsToPath(c.rings),
      })),
    [],
  );

  const precomputedSfHoods = useMemo(
    () =>
      MAP_SF_NEIGHBORHOODS.map((h) => ({
        ...h,
        d: ringsToPath(h.rings),
      })),
    [],
  );

  const precomputedBridges = useMemo(
    () =>
      REFERENCE_BRIDGES.map((b) => ({
        name: b.name,
        d: b.pts
          .map(([lng, lat], i) => {
            const [x, y] = projectPoint(lng, lat);
            return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
          })
          .join(" "),
      })),
    [],
  );

  const filteredPins = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MAP_RESOURCE_PINS.filter((pin) => {
      if (countyFilter !== "all" && pin.county !== countyFilter) return false;
      if (categoryFilter !== "all" && pin.category !== categoryFilter) return false;
      if (!q) return true;
      const hay = [
        pin.name.en,
        pin.name.es,
        pin.city,
        pin.county,
        pin.address,
        pin.phone,
        pin.secondaryContact[lang],
        pin.pointOfContact[lang],
        pin.services[lang],
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [countyFilter, categoryFilter, searchQuery, lang]);

  const hoveredPin = useMemo(
    () => MAP_RESOURCE_PINS.find((p) => p.id === hoveredPinId) ?? null,
    [hoveredPinId],
  );

  const activePin: MapResourcePin | null = useMemo(() => {
    const matchInFiltered = filteredPins.find((p) => p.id === selectedPinId);
    if (matchInFiltered) return matchInFiltered;
    return filteredPins[0] ?? null;
  }, [filteredPins, selectedPinId]);

  const applyPreset = (preset: MapViewportBox) => {
    setActiveViewportId(preset.id);
    setCountyFilter(preset.countyFilter);
    setViewBox(boxToViewBox(preset));
    const firstInScope = MAP_RESOURCE_PINS.find(
      (p) =>
        (preset.countyFilter === "all" || p.county === preset.countyFilter) &&
        (categoryFilter === "all" || p.category === categoryFilter),
    );
    if (firstInScope) setSelectedPinId(firstInScope.id);
  };

  const focusOnPin = (pin: MapResourcePin, zoomTight = false) => {
    setSelectedPinId(pin.id);
    if (zoomTight) {
      const [px, py] = projectPoint(pin.lng, pin.lat);
      const targetW = Math.min(viewBox.w, 85);
      const targetH = targetW / (SVG_W / SVG_H);
      setViewBox({
        x: px - targetW / 2,
        y: py - targetH / 2,
        w: targetW,
        h: targetH,
      });
    }
  };

  const zoomBy = (factor: number) => {
    setViewBox((prev) => {
      const nw = Math.min(920, Math.max(22, prev.w * factor));
      const nh = nw / (SVG_W / SVG_H);
      const cx = prev.x + prev.w / 2;
      const cy = prev.y + prev.h / 2;
      return { x: cx - nw / 2, y: cy - nh / 2, w: nw, h: nh };
    });
  };

  const resetCurrentView = () => {
    const preset =
      COUNTY_VIEWPORTS.find((v) => v.id === activeViewportId) ??
      SUBREGION_PRESETS.find((v) => v.id === activeViewportId) ??
      COUNTY_VIEWPORTS[0];
    setViewBox(boxToViewBox(preset));
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if ((e.target as Element).closest("[data-pin-button]")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: viewBox.x,
      origY: viewBox.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current.active || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    // The SVG letterboxes to preserve its aspect ratio, so both axes share one scale.
    const scale = Math.max(viewBox.w / rect.width, viewBox.h / rect.height);
    const dx = (e.clientX - dragRef.current.startX) * scale;
    const dy = (e.clientY - dragRef.current.startY) * scale;
    setViewBox((prev) => ({
      ...prev,
      x: dragRef.current.origX - dx,
      y: dragRef.current.origY - dy,
    }));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const copyDetails = async (pin: MapResourcePin) => {
    const summary = `${pin.name[lang]} | ${pin.address} | ${pin.phone} | ${pin.pointOfContact[lang]} | ${pin.website}`;
    setCopiedId(null);
    setCopyFailedId(null);
    try {
      // Throws when the Clipboard API is unavailable and rejects when access is denied.
      await navigator.clipboard.writeText(summary);
      setCopiedId(pin.id);
    } catch {
      setCopyFailedId(pin.id);
    }
    window.setTimeout(() => {
      setCopiedId(null);
      setCopyFailedId(null);
    }, 2000);
  };

  // Pin visual radius scales gently with current viewBox width so pins remain sharp at every zoom
  const unitScale = viewBox.w / SVG_W;
  const baseRadius = 11.5 * unitScale;
  const strokeUnit = 1.4 * unitScale;

  return (
    <div className="space-y-4">
      {/* Top County Viewport Selector + Category Filters */}
      <div className="border border-border bg-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
          <div
            role="tablist"
            aria-label={
              lang === "es"
                ? "Seleccionar condado en el mapa"
                : "Select county map viewport"
            }
            className="flex overflow-x-auto whitespace-nowrap gap-2"
          >
            {COUNTY_VIEWPORTS.map((vp) => {
              const isSelected = activeViewportId === vp.id;
              return (
                <button
                  key={vp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => applyPreset(vp)}
                  className={`px-3 py-2 text-xs font-semibold border transition-colors ${
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground underline underline-offset-4"
                      : "border-border bg-background text-foreground hover:border-primary"
                  }`}
                >
                  {lang === "es" ? vp.labelEs : vp.labelEn}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
            <span className="text-muted-foreground">
              {lang === "es" ? "Acercar a zona:" : "Quick cluster:"}
            </span>
            {SUBREGION_PRESETS.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => applyPreset(sub)}
                className={`px-2 py-1 border transition-colors ${
                  activeViewportId === sub.id
                    ? "border-brick bg-brick-soft text-foreground font-semibold"
                    : "border-border bg-background text-muted-foreground hover:text-foreground hover:border-primary"
                }`}
              >
                {lang === "es" ? sub.labelEs : sub.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Pills + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setCategoryFilter("all")}
              className={`px-2.5 py-1.5 text-xs font-mono border transition-colors ${
                categoryFilter === "all"
                  ? "border-primary bg-primary text-primary-foreground font-semibold"
                  : "border-border bg-background text-foreground hover:border-primary"
              }`}
            >
              {lang === "es"
                ? `Todas las Categorías (${MAP_RESOURCE_PINS.length})`
                : `All Categories (${MAP_RESOURCE_PINS.length})`}
            </button>
            {(Object.keys(CATEGORY_META) as MapCategory[]).map((cat) => {
              const meta = CATEGORY_META[cat];
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2.5 py-1.5 text-xs border transition-colors inline-flex items-center gap-1.5 ${
                    active
                      ? "border-primary bg-primary text-primary-foreground font-semibold"
                      : "border-border bg-background text-foreground hover:border-primary"
                  }`}
                >
                  <span className="font-mono font-bold">[{meta.glyph}]</span>
                  <span>{lang === "es" ? meta.es : meta.en}</span>
                </button>
              );
            })}
          </div>

          <div className="min-w-[220px] flex-shrink-0">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === "es"
                  ? "Filtrar pines por nombre, calle o ciudad..."
                  : "Filter map pins by agency, street, or city..."
              }
              aria-label={
                lang === "es"
                  ? "Filtrar ubicaciones del mapa"
                  : "Filter map locations"
              }
              className="w-full border border-border bg-background px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Main Split: Interactive Shoreline Cartography (Left) + Selected Resource Contact Card & List (Right) */}
      <div className="grid gap-4 lg:grid-cols-[1.32fr_0.98fr] lg:items-start">
        {/* Left: SVG Cartographic Canvas */}
        <div className="relative border border-border bg-card overflow-hidden">
          {/* Map Top Bar: Status + Zoom Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/30 px-3 py-2 text-xs font-mono">
            <span>
              {lang === "es"
                ? `Mostrando ${filteredPins.length} sedes verificadas · Arrastre para mover · Pase el cursor o haga clic en un pin`
                : `Showing ${filteredPins.length} geocoded hubs · Drag to pan · Hover or click any pin`}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => zoomBy(0.68)}
                aria-label={lang === "es" ? "Acercar mapa" : "Zoom in"}
                className="inline-flex h-8 w-8 items-center justify-center border border-border bg-background hover:border-primary"
              >
                <ZoomIn size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => zoomBy(1.45)}
                aria-label={lang === "es" ? "Alejar mapa" : "Zoom out"}
                className="inline-flex h-8 w-8 items-center justify-center border border-border bg-background hover:border-primary"
              >
                <ZoomOut size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={resetCurrentView}
                aria-label={lang === "es" ? "Restablecer vista" : "Reset map view"}
                className="inline-flex h-8 items-center gap-1 border border-border bg-background px-2 hover:border-primary"
              >
                <RotateCcw size={13} aria-hidden="true" />
                <span>{lang === "es" ? "Vista" : "Reset"}</span>
              </button>
            </div>
          </div>

          <div className="relative w-full bg-muted/40 select-none">
            <svg
              ref={svgRef}
              viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
              className="block h-[420px] sm:h-[510px] w-full cursor-grab active:cursor-grabbing touch-none"
              role="region"
              aria-label={
                lang === "es"
                  ? "Mapa interactivo de recursos en Alameda, Contra Costa y San Francisco"
                  : "Interactive three-county resource map for Alameda, Contra Costa, and San Francisco"
              }
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              {/* Surrounding Reference Counties (Marin, San Mateo, Santa Clara, Solano) */}
              <g aria-hidden="true">
                {precomputedCounties
                  .filter((c) => !c.isCore)
                  .map((c) => (
                    <path
                      key={c.name}
                      d={c.d}
                      fill="var(--muted)"
                      fillOpacity={0.45}
                      stroke="var(--rule)"
                      strokeWidth={0.9 * unitScale}
                    />
                  ))}
              </g>

              {/* Three Core Coverage Counties (Shoreline-Clipped) */}
              <g aria-hidden="true">
                {precomputedCounties
                  .filter((c) => c.isCore)
                  .map((c) => {
                    const isFocused =
                      countyFilter === "all" || countyFilter === c.name;
                    return (
                      <path
                        key={c.name}
                        d={c.d}
                        fill="var(--paper)"
                        fillOpacity={isFocused ? 0.98 : 0.55}
                        stroke="var(--ink)"
                        strokeOpacity={isFocused ? 0.65 : 0.25}
                        strokeWidth={(isFocused ? 1.6 : 1.0) * unitScale}
                      />
                    );
                  })}
              </g>

              {/* Sub-County Municipal & SF Neighborhood Boundaries */}
              <g aria-hidden="true">
                {precomputedCities.map((city) => (
                  <path
                    key={`eb-${city.name}`}
                    d={city.d}
                    fill="none"
                    stroke="var(--rule)"
                    strokeWidth={0.75 * unitScale}
                    strokeDasharray={`${2.5 * unitScale} ${2 * unitScale}`}
                  />
                ))}
                {precomputedSfHoods.map((hood) => (
                  <path
                    key={`sf-${hood.name}`}
                    d={hood.d}
                    fill="none"
                    stroke="var(--rule)"
                    strokeWidth={0.65 * unitScale}
                  />
                ))}
              </g>

              {/* Transbay Bridges Orientation Lines */}
              <g aria-hidden="true">
                {precomputedBridges.map((br) => (
                  <path
                    key={br.name}
                    d={br.d}
                    fill="none"
                    stroke="var(--slate-blue)"
                    strokeOpacity={0.55}
                    strokeWidth={1.3 * unitScale}
                    strokeDasharray={`${3 * unitScale} ${2.5 * unitScale}`}
                  />
                ))}
              </g>

              {/* City Geographic Labels */}
              <g aria-hidden="true" className="pointer-events-none">
                {CITY_LABELS.filter(
                  (lbl) => lbl.minView === "all" || viewBox.w < 420,
                ).map((lbl) => {
                  const [lx, ly] = projectPoint(lbl.lng, lbl.lat);
                  return (
                    <text
                      key={lbl.name}
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      fill="var(--ink)"
                      fillOpacity={0.52}
                      fontSize={9.5 * unitScale}
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight={600}
                    >
                      {lbl.name}
                    </text>
                  );
                })}
              </g>

              {/* Interactive Geocoded Resource Pins */}
              <g>
                {filteredPins.map((pin) => {
                  const [px, py] = projectPoint(pin.lng, pin.lat);
                  const isSelected = activePin?.id === pin.id;
                  const isHovered = hoveredPinId === pin.id;
                  const meta = CATEGORY_META[pin.category];
                  const r = isSelected
                    ? baseRadius * 1.28
                    : isHovered
                      ? baseRadius * 1.16
                      : baseRadius;

                  return (
                    <g
                      key={pin.id}
                      data-pin-button="true"
                      transform={`translate(${px}, ${py})`}
                      role="button"
                      tabIndex={0}
                      aria-label={`${pin.name[lang]} — ${pin.city} — ${pin.phone}`}
                      aria-pressed={isSelected}
                      className="cursor-pointer focus:outline-none"
                      onMouseEnter={() => setHoveredPinId(pin.id)}
                      onMouseLeave={() =>
                        setHoveredPinId((cur) => (cur === pin.id ? null : cur))
                      }
                      onFocus={() => setHoveredPinId(pin.id)}
                      onBlur={() =>
                        setHoveredPinId((cur) => (cur === pin.id ? null : cur))
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        focusOnPin(pin, false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          focusOnPin(pin, false);
                        }
                      }}
                    >
                      {(isSelected || isHovered) && (
                        <circle
                          r={r * 1.55}
                          fill="var(--brick)"
                          fillOpacity={0.18}
                          stroke="var(--brick)"
                          strokeWidth={strokeUnit}
                        />
                      )}
                      <circle
                        r={r}
                        fill={
                          isSelected || isHovered
                            ? "var(--brick)"
                            : "var(--ink)"
                        }
                        stroke="var(--paper)"
                        strokeWidth={strokeUnit * 1.35}
                      />
                      <text
                        y={r * 0.34}
                        textAnchor="middle"
                        fill="var(--paper)"
                        fontSize={r * 0.98}
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight={700}
                      >
                        {meta.glyph}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Floating Hover Preview Card (Shows immediately on pin hover / keyboard focus) */}
            {hoveredPin && (
              <div
                className="pointer-events-none absolute left-3 right-3 bottom-3 sm:right-auto sm:max-w-md border-2 border-primary bg-card p-3 shadow-sm"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase text-brick">
                  <span>
                    {COUNTY_GLYPH[hoveredPin.county]} {hoveredPin.county} ·{" "}
                    {hoveredPin.city}
                  </span>
                  <span>
                    [{CATEGORY_META[hoveredPin.category].glyph}]{" "}
                    {CATEGORY_META[hoveredPin.category][lang]}
                  </span>
                </div>
                <div className="mt-1 font-serif text-base font-semibold leading-snug text-foreground">
                  {hoveredPin.name[lang]}
                </div>
                <div className="mt-1 text-xs font-mono text-muted-foreground">
                  {hoveredPin.address}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-1.5 text-xs">
                  <span className="font-mono font-bold text-foreground">
                    {hoveredPin.phone}
                  </span>
                  <span className="text-muted-foreground truncate">
                    {lang === "es" ? "Contacto:" : "Contact:"}{" "}
                    {hoveredPin.pointOfContact[lang]}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Map Legend Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-3 py-2 text-[11px] font-mono text-muted-foreground">
            <span>
              {lang === "es"
                ? "Cartografía: Límites costeros del Censo de EE. UU. (TIGERweb) · Sin rastreadores externos"
                : "Cartography: US Census TIGERweb shoreline boundaries & Census street geocoding · Zero 3P tracking"}
            </span>
            <span>
              [H] 211/311 · [L] Legal · [C] {lang === "es" ? "Cortes" : "Courts"} ·
              [B] {lang === "es" ? "Beneficios" : "Benefits"} · [R]{" "}
              {lang === "es" ? "Rentas" : "Rent"} · [V] ID/SSA
            </span>
          </div>
        </div>

        {/* Right: Active Selected Pin Full Contact Card + Scrollable Pin Directory */}
        <div className="space-y-4">
          {activePin && (
            <article
              aria-live="polite"
              className="border-2 border-primary bg-card p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brick">
                  {COUNTY_GLYPH[activePin.county]} {activePin.county} ·{" "}
                  {activePin.city}
                </span>
                <span className="border border-border bg-muted/40 px-2 py-0.5 font-mono text-xs">
                  [{CATEGORY_META[activePin.category].glyph}]{" "}
                  {CATEGORY_META[activePin.category][lang]}
                </span>
              </div>

              <h3 className="font-serif text-2xl leading-snug text-foreground">
                {activePin.name[lang]}
              </h3>

              <div className="space-y-2 border-y border-border py-3 text-xs">
                <div className="flex items-start gap-2">
                  <UserCheck
                    size={15}
                    className="mt-0.5 shrink-0 text-brick"
                    aria-hidden="true"
                  />
                  <div>
                    <strong className="font-semibold text-foreground">
                      {lang === "es"
                        ? "Punto Principal de Contacto / Ventanilla: "
                        : "Main Point of Contact / Intake Desk: "}
                    </strong>
                    <span>{activePin.pointOfContact[lang]}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin
                    size={15}
                    className="mt-0.5 shrink-0 text-brick"
                    aria-hidden="true"
                  />
                  <div>
                    <strong className="font-semibold text-foreground">
                      {lang === "es" ? "Dirección: " : "Street Address: "}
                    </strong>
                    <span className="font-mono">{activePin.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Phone
                    size={15}
                    className="mt-0.5 shrink-0 text-brick"
                    aria-hidden="true"
                  />
                  <div>
                    <strong className="font-semibold text-foreground">
                      {lang === "es" ? "Teléfono Principal: " : "Direct Phone: "}
                    </strong>
                    <a
                      href={toTelHref(activePin.phone)}
                      className="font-mono font-bold text-brick underline tabular-nums"
                    >
                      {activePin.phone}
                    </a>
                    {activePin.secondaryContact[lang] ? (
                      <div className="mt-0.5 font-mono text-muted-foreground tabular-nums">
                        {activePin.secondaryContact[lang]}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Clock
                    size={15}
                    className="mt-0.5 shrink-0 text-brick"
                    aria-hidden="true"
                  />
                  <div>
                    <strong className="font-semibold text-foreground">
                      {lang === "es" ? "Horario y Acceso: " : "Hours & Access: "}
                    </strong>
                    <span>{activePin.hours[lang]}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-foreground/90">
                {activePin.services[lang]}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={toTelHref(activePin.phone)}
                  className="inline-flex items-center gap-1.5 border border-primary bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
                >
                  <Phone size={13} aria-hidden="true" />
                  <span>
                    {lang === "es" ? "Llamar" : "Call"} {activePin.phone}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => copyDetails(activePin)}
                  className="inline-flex items-center gap-1.5 border border-border bg-background px-3 py-2 text-xs font-semibold hover:border-primary"
                >
                  {copiedId === activePin.id ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      <span>{lang === "es" ? "Copiado" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span role="status">
                        {copyFailedId === activePin.id
                          ? lang === "es"
                            ? "No se pudo copiar"
                            : "Copy failed"
                          : lang === "es"
                            ? "Copiar Datos"
                            : "Copy Contact"}
                      </span>
                    </>
                  )}
                </button>
                <a
                  href={activePin.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-border bg-background px-3 py-2 text-xs font-semibold hover:border-primary"
                >
                  <Globe size={13} aria-hidden="true" />
                  <span>{lang === "es" ? "Sitio Oficial ↗" : "Website ↗"}</span>
                </a>
                {onJumpToGuide && (
                  <button
                    type="button"
                    onClick={() => onJumpToGuide(activePin.guideId)}
                    className="inline-flex items-center gap-1.5 border border-border bg-brick-soft/50 px-3 py-2 text-xs font-semibold text-brick hover:border-brick"
                  >
                    <FileDown size={13} aria-hidden="true" />
                    <span>
                      {lang === "es" ? "Ver Folleto PDF ↓" : "Matching PDF Guide ↓"}
                    </span>
                  </button>
                )}
              </div>
            </article>
          )}

          {/* Synchronized County Pin List (Hovering highlights pin on map; clicking centers & selects) */}
          <div className="border border-border bg-card">
            <div className="border-b border-border bg-muted/30 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider">
              {lang === "es"
                ? `Lista Sincronizada del Mapa (${filteredPins.length} ubicaciones)`
                : `Synchronized Map Directory (${filteredPins.length} locations)`}
            </div>
            <div className="max-h-[270px] overflow-y-auto divide-y divide-border">
              {filteredPins.map((pin) => {
                const isSel = activePin?.id === pin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onMouseEnter={() => setHoveredPinId(pin.id)}
                    onMouseLeave={() =>
                      setHoveredPinId((cur) => (cur === pin.id ? null : cur))
                    }
                    onClick={() => focusOnPin(pin, true)}
                    className={`w-full px-4 py-2.5 text-left transition-colors ${
                      isSel ? "bg-brick-soft/45" : "hover:bg-muted/40"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif text-sm font-semibold text-foreground">
                        [{CATEGORY_META[pin.category].glyph}] {pin.name[lang]}
                      </span>
                      <span className="shrink-0 font-mono text-xs font-bold text-brick tabular-nums">
                        {pin.phone}
                      </span>
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="font-mono">
                        {COUNTY_GLYPH[pin.county]} {pin.city} · {pin.address}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
