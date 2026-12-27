import type { MapCounty, MapLanguage } from "./three-county-map-data";

export type BilingualResourceCategory =
  | "triage-211"
  | "legal-rights"
  | "housing-tenants"
  | "benefits-identity"
  | "institutional";

export interface BilingualEditionFile {
  title: string;
  subtitle: string;
  formatNote: string;
  summary: string;
  operationalNote: string;
  downloadUrl: string;
  downloadFilename: string;
  pages: number;
}

export interface BilingualFlyerRecord {
  id: string;
  category: BilingualResourceCategory;
  seriesOrder: number;
  era: "2026 Three-County Series" | "Foundational & City Flyers";
  counties: readonly (MapCounty | "All 3 Counties" | "Nine-County Bay Area")[];
  updatedIso: string;
  previewImage?: string;
  editions: {
    en: BilingualEditionFile;
    es: BilingualEditionFile;
  };
}

export interface CountySocialServiceLink {
  id: string;
  label: { en: string; es: string };
  department: { en: string; es: string };
  detail: { en: string; es: string };
  url: string;
  phone?: string;
}

export interface CountySocialServiceGroup {
  county: MapCounty | "Statewide Portals";
  glyph: string;
  heading: { en: string; es: string };
  primaryAgencyUrl: string;
  primaryPhone?: string;
  description: { en: string; es: string };
  links: readonly CountySocialServiceLink[];
}

export const BILINGUAL_CATEGORY_META: Record<
  BilingualResourceCategory,
  {
    order: number;
    code: string;
    title: { en: string; es: string };
    description: { en: string; es: string };
  }
> = {
  "triage-211": {
    order: 1,
    code: "CAT-01",
    title: {
      en: "01 · 2-1-1, 3-1-1, Emergency Shelter & Coordinated Entry",
      es: "01 · Líneas 2-1-1 y 3-1-1, Albergue de Emergencia y Entrada Coordinada",
    },
    description: {
      en: "Switchboard routing guides, 10-digit VoIP bypass sheets, stampable outreach route cards, Oakland BACS directories, and the three-county survival manual.",
      es: "Guías completas del 2-1-1 y 3-1-1, números directos de 10 dígitos, tarjetas estampables para brigadas, centros BACS en Oakland y manual de supervivencia.",
    },
  },
  "legal-rights": {
    order: 2,
    code: "CAT-02",
    title: {
      en: "02 · Free Civil Legal Support, Civil Rights, Healthcare & Workplace Law",
      es: "02 · Asistencia Legal Civil Gratuita, Derechos Civiles, Salud y Trabajo",
    },
    description: {
      en: "Three-county nonprofit legal-aid clinics, court self-help centers, immigration rapid-response lines, statutory deadlines, DMHC 72-hour medical appeals, and wage-theft enforcement.",
      es: "Clínicas legales sin fines de lucro, centros de autoayuda judicial, respuesta rápida migratoria, plazos legales, apelaciones médicas de 72 horas y reclamos salariales.",
    },
  },
  "housing-tenants": {
    order: 3,
    code: "CAT-03",
    title: {
      en: "03 · Municipal Rent Boards, Tenant Legalities & Eviction Defense",
      es: "03 · Juntas de Control de Rentas, Derechos del Inquilino y Defensa ante Desalojos",
    },
    description: {
      en: "City-by-city rent stabilization caps, Just Cause & Rent Registry rules across 9 Bay Area cities vs. AB 1482, code inspection desks, back-rent portals, and the 10-court-day summons timeline.",
      es: "Topes de renta por ciudad, ordenanzas de Causa Justa y Registro de Rentas frente a AB 1482, inspección de edificios, ayuda con renta atrasada y plazo judicial de 10 días hábiles.",
    },
  },
  "benefits-identity": {
    order: 4,
    code: "CAT-04",
    title: {
      en: "04 · Public Benefits, Health Coverage, Vital Records & $0 ID Waivers",
      es: "04 · Beneficios Públicos, Seguro Médico, Registro Civil e Identificaciones a $0",
    },
    description: {
      en: "CalFresh net-income deductions, Market Match doubling, Medi-Cal free rides & CalAIM supports, utility/transit cross-discounts, $0 DMV ID & birth-certificate waivers, and consumer-file disputes.",
      es: "Deducciones de CalFresh, duplicación Market Match, viajes gratis y apoyos CalAIM de Medi-Cal, descuentos automáticos de luz/transporte, exenciones de $0 para ID y actas, y revisión de burós.",
    },
  },
  institutional: {
    order: 5,
    code: "CAT-05",
    title: {
      en: "05 · Bay Evidence Mission & Civic Accountability Architecture",
      es: "05 · Misión Institucional y Arquitectura de Rendición de Cuentas",
    },
    description: {
      en: "Foundational mission, nine-county investigative scope, and public-records accountability standards.",
      es: "Declaración fundacional, alcance de investigación en nueve condados y estándares de verificación mediante registros públicos.",
    },
  },
};

/**
 * Canonical Bilingual Flyer & Guide Registry.
 * CI script `scripts/check-bilingual-flyers.mjs` verifies that EVERY entry here
 * ships both valid `en` and `es` PDF assets under `public/downloads/` so all past,
 * present, and future flyers maintain strict English + Spanish parity.
 */
export const BILINGUAL_FLYER_CATALOG: readonly BilingualFlyerRecord[] = [
  // ==================== CATEGORY 01: 211 / 311 & SHELTER TRIAGE ====================
  {
    id: "BE-RES-00",
    category: "triage-211",
    seriesOrder: 0,
    era: "2026 Three-County Series",
    counties: ["All 3 Counties"],
    updatedIso: "2026-12-27",
    editions: {
      en: {
        title: "Complete Three-County Resource & Legalities Master Packet (Guides 01–06)",
        subtitle: "10-page omnibus binder packet combining all six three-county reference guides in sequence",
        formatNote: "English · 10 pages · Print-ready PDF (1.14 MB)",
        summary:
          "Combines Guides 01 through 06 in a single print packet covering 2-1-1/3-1-1 routing, free civil legal aid, civil rights/medical/privacy/workplace statutes, public-benefits optimization, municipal rent boards, and $0 ID/vital-record waivers.",
        operationalNote:
          "Formatted for US Letter duplex printing with black-and-white photocopy-safe contrast and clickable phone and web links.",
        downloadUrl: "/downloads/bay-evidence-00-complete-three-county-resource-packet-en.pdf",
        downloadFilename: "BayEvidence_00_Complete_Three_County_Resource_Packet_EN.pdf",
        pages: 10,
      },
      es: {
        title: "Paquete Maestro Completo de Recursos y Derechos en Tres Condados (Guías 01–06)",
        subtitle: "Compendio integral de 10 páginas que reúne en orden las seis guías de Alameda, Contra Costa y San Francisco",
        formatNote: "Español · 10 páginas · PDF listo para imprimir (1.13 MB)",
        summary:
          "Reúne las Guías 01 a 06 en un solo paquete: rutas completas del 2-1-1 y 3-1-1, directorio de asistencia legal gratuita, derechos civiles/salud/privacidad/trabajo, optimización de beneficios y Medi-Cal, juntas de control de rentas e identificaciones y actas a $0.",
        operationalNote:
          "Diseñado en tamaño carta para impresión a doble cara, fotocopiado nítido en blanco y negro y enlaces telefónicos activos.",
        downloadUrl: "/downloads/bay-evidence-00-paquete-completo-recursos-tres-condados-es.pdf",
        downloadFilename: "BayEvidence_00_Paquete_Completo_Recursos_Tres_Condados_ES.pdf",
        pages: 10,
      },
    },
  },
  {
    id: "BE-RES-01",
    category: "triage-211",
    seriesOrder: 1,
    era: "2026 Three-County Series",
    counties: ["Alameda", "Contra Costa", "San Francisco"],
    updatedIso: "2026-12-27",
    editions: {
      en: {
        title: "Guide 01 · 2-1-1 & 3-1-1 Complete Offerings & Routing One-Pager",
        subtitle: "Every social-service, shelter, utility, food, tax, health, and crisis program inside 2-1-1—plus SF's 2-1-1 vs. 3-1-1 split",
        formatNote: "English · 1 page · Print-ready PDF (581 KB)",
        summary:
          "Lists 10-digit VoIP bypass numbers (1-888-886-9660 Alameda, 1-800-830-5380 Contra Costa, 1-800-273-6222 SF + 415-701-2311 SF 311), SMS dispatch (898211 & HOPE to 20121), Coordinated Entry gates, 8 complete offering domains, parallel county lines, and caller tactics.",
        operationalNote:
          "VoIP and out-of-area cell plans frequently misroute 3-digit 2-1-1 calls; dial the county 10-digit toll-free number directly and confirm hours before traveling.",
        downloadUrl: "/downloads/bay-evidence-01-211-and-311-complete-offerings-en.pdf",
        downloadFilename: "BayEvidence_01_211_and_311_Complete_Offerings_EN.pdf",
        pages: 1,
      },
      es: {
        title: "Guía 01 · Guía Completa de Servicios y Rutas del 2-1-1 y 3-1-1",
        subtitle: "Todos los programas de albergue, comida, luz, impuestos VITA, salud y crisis del 2-1-1, y cómo San Francisco divide 2-1-1 y 3-1-1",
        formatNote: "Español · 1 página · PDF listo para imprimir (580 KB)",
        summary:
          "Incluye números gratuitos de 10 dígitos para teléfonos VoIP (1-888-886-9660 Alameda, 1-800-830-5380 Contra Costa, 1-800-273-6222 SF + 415-701-2311 SF 311), códigos SMS (898211 y HOPE al 20121), puertas de Entrada Coordinada, 8 áreas de programas y tácticas de llamada.",
        operationalNote:
          "Pida intérprete en español en los primeros 10 segundos y confirme horarios de atención presencial antes de gastar en transporte.",
        downloadUrl: "/downloads/bay-evidence-01-guia-completa-211-y-311-es.pdf",
        downloadFilename: "BayEvidence_01_Guia_Completa_211_y_311_ES.pdf",
        pages: 1,
      },
    },
  },
  {
    id: "FLYER-OAK-211",
    category: "triage-211",
    seriesOrder: 10,
    era: "Foundational & City Flyers",
    counties: ["Alameda"],
    updatedIso: "2026-12-27",
    previewImage: "/images/bay-evidence-oakland-211-shelter-resources.jpg",
    editions: {
      en: {
        title: "Oakland 2-1-1 Shelter & Local Assistance Flyer",
        subtitle: "Single-page public-service posting for Oakland and Alameda County crisis & storm referrals",
        formatNote: "English · 1 page · Print-ready PDF (603 KB)",
        summary:
          "Bulletin-board flyer directing Oakland residents to 2-1-1 (or 1-888-886-9660 / text ZIP to 898211) for 24/7 shelter referrals, food, utility relief, healthcare, legal aid, and emergency storm activations at Ira Jinkins and Willie Keyes Recreation Centers.",
        operationalNote:
          "Shelter beds and severe-weather warming activations change daily. Call 2-1-1 before traveling; call 911 for immediate danger.",
        downloadUrl: "/downloads/bay-evidence-oakland-211-shelter-resources.pdf",
        downloadFilename: "Bay_Evidence_Oakland_211_Shelter_Resources_Flyer_EN.pdf",
        pages: 1,
      },
      es: {
        title: "Cartel de Albergue y Ayuda Local 2-1-1 en Oakland",
        subtitle: "Hoja comunitaria de 1 página para referencias de albergue, servicios esenciales y tormentas en Oakland y Alameda",
        formatNote: "Español · 1 página · PDF listo para imprimir (526 KB)",
        summary:
          "Cartel informativo en español para bibliotecas, clínicas y comercios que conecta con el 2-1-1 (1-888-886-9660 / código postal al 898211) en más de 300 idiomas, incluyendo los 8 servicios esenciales y refugios municipales por tormentas severas en Oakland.",
        operationalNote:
          "La disponibilidad de camas y refugios por lluvias cambia a diario. Llame al 2-1-1 antes de trasladarse; marque 911 ante peligro inmediato.",
        downloadUrl: "/downloads/bay-evidence-oakland-211-recursos-albergue-es.pdf",
        downloadFilename: "Bay_Evidence_Oakland_211_Recursos_Albergue_ES.pdf",
        pages: 1,
      },
    },
  },
  {
    id: "FLYER-OAK-BACS",
    category: "triage-211",
    seriesOrder: 11,
    era: "Foundational & City Flyers",
    counties: ["Alameda"],
    updatedIso: "2026-12-27",
    editions: {
      en: {
        title: "BACS Services in Oakland (Bay Area Community Services)",
        subtitle: "Oakland Housing Resource Centers, Keep People Housed rent relief, Towne House employment, and Amber House crisis care",
        formatNote: "English · 1 page · Print-ready PDF (529 KB)",
        summary:
          "Direct addresses, weekday/Saturday schedules, and phone lines for BACS West Oakland (912 Peralta), East Oakland (9628 International), and Towne House (629 Oakland), Keep People Housed (510-899-9289), Towne House Wellness, and Amber House stabilization (510-379-4179).",
        operationalNote:
          "Completing a Coordinated Entry assessment does not guarantee immediate shelter placement. Call 2-1-1 for same-night shelter options.",
        downloadUrl: "/downloads/oakland-bacs-services-en.pdf",
        downloadFilename: "BayEvidence_BACS_Services_Oakland_EN.pdf",
        pages: 1,
      },
      es: {
        title: "Servicios de BACS en Oakland (Bay Area Community Services)",
        subtitle: "Centros de vivienda, ayuda con la renta atrasada, empleo en Towne House y estabilización de salud mental en Amber House",
        formatNote: "Español · 1 página · PDF listo para imprimir (45 KB)",
        summary:
          "Direcciones, horarios entre semana y sábados, y teléfonos directos de los centros BACS en West Oakland (912 Peralta), East Oakland (9628 International) y Towne House (629 Oakland), Keep People Housed (510-899-9289) y crisis en Amber House (510-379-4179).",
        operationalNote:
          "La evaluación de Entrada Coordinada no garantiza cupo inmediato. Para consultar opciones de albergue esta noche, llame al 211.",
        downloadUrl: "/downloads/oakland-servicios-bacs-es.pdf",
        downloadFilename: "Guia_BACS_Oakland_ES.pdf",
        pages: 1,
      },
    },
  },
  {
    id: "FLYER-BAY-QUICK-CARD",
    category: "triage-211",
    seriesOrder: 12,
    era: "Foundational & City Flyers",
    counties: ["Alameda", "Contra Costa", "San Francisco"],
    updatedIso: "2026-12-27",
    editions: {
      en: {
        title: "One-Page Emergency Shelter Route Card (Field Appendix A)",
        subtitle: "Stampable three-county triage card with access points and five denial-response questions",
        formatNote: "English · 1 page · Print-ready PDF (82 KB) · Stamp block",
        summary:
          "Clipboard and pocket route card covering first-contact lines and entry points across Alameda (211 / Berkeley HRC / Alameda outreach), Contra Costa (211 / HOPE to 20121 / CORE / GRIP & Trinity), and San Francisco (311 / 628-652-8000 / adult, family & youth hubs), plus local agency stamp space.",
        operationalNote:
          "Confirm access-point hours before travel. Includes blank lines for local outreach team stamps and safe callback numbers.",
        downloadUrl: "/downloads/bay-evidence-shelter-emergency-quick-start-card-2026.pdf",
        downloadFilename: "Bay_Evidence_Shelter_Emergency_Quick_Start_Card_2026_EN.pdf",
        pages: 1,
      },
      es: {
        title: "Tarjeta de Ruta de Emergencia para Albergues (Apéndice de Campo A)",
        subtitle: "Hoja estampable de 1 página con puntos de acceso en los tres condados y cinco preguntas clave ante una negativa",
        formatNote: "Español · 1 página · PDF listo para imprimir (537 KB) · Espacio para sello",
        summary:
          "Referencia rápida para brigadas y residentes con números de entrada en Alameda (211 / HRC Berkeley / Brigada Alameda), Contra Costa (211 / HOPE al 20121 / CORE / GRIP y Trinity) y San Francisco (311 / 628-652-8000 / adultos, familias y jóvenes), más recuadro para sello local.",
        operationalNote:
          "Verifique horarios antes de trasladarse. Incluye espacio para sello de clínica, biblioteca o equipo comunitario.",
        downloadUrl: "/downloads/bay-evidence-tarjeta-emergencia-rutas-albergue-2026-es.pdf",
        downloadFilename: "Bay_Evidence_Tarjeta_Emergencia_Rutas_Albergue_2026_ES.pdf",
        pages: 1,
      },
    },
  },
  {
    id: "GUIDE-BAY-SURVIVAL-MANUAL",
    category: "triage-211",
    seriesOrder: 13,
    era: "Foundational & City Flyers",
    counties: ["Alameda", "Contra Costa", "San Francisco"],
    updatedIso: "2026-12-27",
    editions: {
      en: {
        title: "The Bay Area Homelessness & Shelter Survival Guide (76-Page Field Manual)",
        subtitle: "18 chapters, 95 county resource records, 8 printable field appendices (A–H), and 72 primary sources",
        formatNote: "English · 76 pages · Complete Research Manual PDF (1.53 MB)",
        summary:
          "Comprehensive three-county manual covering Coordinated Entry, shelter admissions, safe parking, basic needs, pets/service animals, disability accommodations, refusal appeals, confidential DV routing, and printable Field Appendices A through H.",
        operationalNote:
          "Compiled from official agency and provider records; reconfirm intake hours and referral requirements before spending transit fare.",
        downloadUrl: "/downloads/bay-evidence-homelessness-and-shelter-survival-guide-2026.pdf",
        downloadFilename: "Bay_Evidence_Homelessness_and_Shelter_Survival_Guide_2026_EN.pdf",
        pages: 76,
      },
      es: {
        title: "Guía de Supervivencia de Vivienda y Albergue — Compendio Operativo y Apéndices A–H",
        subtitle: "Primeras 24 horas, rutas reales en los tres condados y traducción completa de las 8 herramientas de campo (Apéndices A–H)",
        formatNote: "Español · 4 páginas dúplex · Compendio de Campo y Apéndices A–H PDF (625 KB)",
        summary:
          "Reúne en español las rutas reales de las primeras 24 horas en Alameda, Contra Costa y San Francisco junto con los ocho Apéndices de Campo imprimibles: Tarjeta de Emergencia (A), Lista de Admisión (B), 5 Guiones Palabra por Palabra (C), Plan de 7 Días (D), Hoja de Seguridad/ADA (E), Bitácora (F), Glosario (G) y Sello Local (H).",
        operationalNote:
          "Diseñado para llevar en carpeta o mostrar directamente en ventanilla al solicitar admisión, adaptaciones ADA o respuestas por escrito.",
        downloadUrl: "/downloads/bay-evidence-guia-supervivencia-albergue-apendices-2026-es.pdf",
        downloadFilename: "Bay_Evidence_Guia_Supervivencia_Apendices_Campo_A_H_ES.pdf",
        pages: 4,
      },
    },
  },

  // ==================== CATEGORY 02: LEGAL SUPPORT & SPECIALIZED LAW ====================
  {
    id: "BE-RES-02",
    category: "legal-rights",
    seriesOrder: 2,
    era: "2026 Three-County Series",
    counties: ["Alameda", "Contra Costa", "San Francisco"],
    updatedIso: "2026-12-27",
    editions: {
      en: {
        title: "Guide 02 · Where to Find Free & Low-Cost Civil Legal Support",
        subtitle: "Three-county street-address & phone directory of nonprofit legal-aid clinics, court self-help centers, law libraries, and bar referrals",
        formatNote: "English · 2 pages (duplex) · Print-ready PDF (615 KB)",
        summary:
          "Covers 6 multi-county anchors (BayLegal, Legal Aid at Work, DRC, DREDF, HCA, Swords to Plowshares), 21 county nonprofit clinics across Alameda, Contra Costa & SF, Superior Court Self-Help/ACCESS centers, public law libraries, FW-001 mandatory court fee waivers, and conflict-of-interest routing.",
        operationalNote:
          "Under CCP § 1167(a) (AB 2347), tenants have 10 court days after personal service of an Unlawful Detainer court summons to file a response. If one clinic has a conflict, call the next clinic immediately.",
        downloadUrl: "/downloads/bay-evidence-02-three-county-legal-support-directory-en.pdf",
        downloadFilename: "BayEvidence_02_Three_County_Legal_Support_Directory_EN.pdf",
        pages: 2,
      },
      es: {
        title: "Guía 02 · Dónde Encontrar Apoyo Legal Civil Gratuito y de Bajo Costo",
        subtitle: "Directorio en tres condados de clínicas legales gratuitas, autoayuda de la Corte Superior, bibliotecas legales y barras de abogados",
        formatNote: "Español · 2 páginas (dúplex) · PDF listo para imprimir (614 KB)",
        summary:
          "Incluye 6 organizaciones regionales (BayLegal, Legal Aid at Work, DRC, DREDF, HCA, Swords to Plowshares), 21 clínicas locales en Alameda, Contra Costa y SF, Centros de Autoayuda/ACCESS sin tope de ingresos, exención judicial obligatoria FW-001 y guía ante conflictos de interés.",
        operationalNote:
          "Bajo CCP § 1167(a) (AB 2347), el inquilino cuenta con 10 días hábiles judiciales tras recibir en persona una demanda de desalojo para contestar ante la corte.",
        downloadUrl: "/downloads/bay-evidence-02-directorio-apoyo-legal-tres-condados-es.pdf",
        downloadFilename: "BayEvidence_02_Directorio_Apoyo_Legal_Tres_Condados_ES.pdf",
        pages: 2,
      },
    },
  },
  {
    id: "BE-RES-03",
    category: "legal-rights",
    seriesOrder: 3,
    era: "2026 Three-County Series",
    counties: ["Alameda", "Contra Costa", "San Francisco"],
    updatedIso: "2026-12-27",
    editions: {
      en: {
        title: "Guide 03 · Legal Support by Area of Law: Civil Rights, Healthcare, Privacy & Work",
        subtitle: "California & federal statutes, filing deadlines, and specialized enforcement desks across discrimination, medical denials, privacy, and wage theft",
        formatNote: "English · 2 pages (duplex) · Print-ready PDF (625 KB)",
        summary:
          "Pairs statutory rights with enforcement desks: FEHA & Section 8 voucher discrimination (Gov. Code § 12955), Knox-Keene 72-hr urgent DMHC Independent Medical Reviews, AB 1020 Hospital Charity Care (<=400% FPL), CCPA/CMIA/ICRAA privacy & Clean Slate units, Oakland/SF DLSE wage claims, and Master Statutory Clocks.",
        operationalNote:
          "Retain original mailing envelopes with postmarks on all notices; statutory appeal windows run from official mailing or service dates.",
        downloadUrl: "/downloads/bay-evidence-03-issue-specific-legal-rights-and-agencies-en.pdf",
        downloadFilename: "BayEvidence_03_Issue_Specific_Legal_Rights_and_Agencies_EN.pdf",
        pages: 2,
      },
      es: {
        title: "Guía 03 · Apoyo Legal por Área: Derechos Civiles, Salud, Privacidad y Trabajo",
        subtitle: "Leyes estatales y federales, plazos críticos y agencias especializadas contra discriminación, negaciones médicas, robo salarial y antecedentes",
        formatNote: "Español · 2 páginas (dúplex) · PDF listo para imprimir (623 KB)",
        summary:
          "Conecta leyes y agencias: discriminación laboral y rechazo de vales Sección 8 (Gov. Code § 12955), apelaciones médicas urgentes de 72 h ante DMHC, condonación hospitalaria AB 1020 (<=400% FPL), privacidad CCPA/CMIA/ICRAA, unidades Clean Slate, reclamos salariales DLSE sin importar estatus migratorio y tabla maestra de plazos.",
        operationalNote:
          "Conserve siempre los sobres originales con matasellos; los plazos legales para apelar se cuentan desde la fecha de envío o notificación.",
        downloadUrl: "/downloads/bay-evidence-03-derechos-legales-por-tema-y-agencias-es.pdf",
        downloadFilename: "BayEvidence_03_Derechos_Legales_por_Tema_y_Agencias_ES.pdf",
        pages: 2,
      },
    },
  },
  {
    id: "FLYER-OAK-BER",
    category: "legal-rights",
    seriesOrder: 14,
    era: "Foundational & City Flyers",
    counties: ["Alameda"],
    updatedIso: "2026-12-27",
    editions: {
      en: {
        title: "Housing & Legal Guidance — Oakland & Berkeley",
        subtitle: "Shelter referrals, immigration & deportation defense, ACILEP ICE rapid response, and public-benefits clinics in North Alameda County",
        formatNote: "English · 1 page · Print-ready PDF (532 KB)",
        summary:
          "Direct numbers and intake instructions for Alameda 2-1-1, East Bay Community Law Center Immigration & Tenants units (510-548-4040), BACS Oakland centers, Homeless Action Center walk-in benefits legal aid (510-695-2260), ACILEP ICE Rapid Response (510-241-4011), and UC Berkeley Undocumented Student Program.",
        operationalNote:
          "Each clinic maintains distinct intake windows and eligibility rules. Call ahead to confirm current schedules.",
        downloadUrl: "/downloads/oakland-berkeley-housing-legal-guidance-en.pdf",
        downloadFilename: "BayEvidence_Oakland_Berkeley_Housing_Legal_Guidance_EN.pdf",
        pages: 1,
      },
      es: {
        title: "Vivienda y Orientación Legal — Oakland y Berkeley",
        subtitle: "Teléfonos para solicitar albergue, defensa migratoria, respuesta rápida ante ICE (ACILEP) y beneficios públicos en Alameda",
        formatNote: "Español · 1 página · PDF listo para imprimir (45 KB)",
        summary:
          "Contactos verificados de 2-1-1 Alameda, programa de inmigración y derechos de inquilinos de EBCLC (510-548-4040), centros de vivienda BACS en Oakland, beneficios e inmigrantes en Homeless Action Center (510-695-2260), línea ACILEP ante operativos de ICE (510-241-4011) y apoyo en UC Berkeley.",
        operationalNote:
          "Cada programa tiene sus propios requisitos. Llame antes de acudir para confirmar horarios y disponibilidad.",
        downloadUrl: "/downloads/oakland-berkeley-vivienda-orientacion-legal-es.pdf",
        downloadFilename: "Guia_de_apoyo_Oakland_Berkeley_ES.pdf",
        pages: 1,
      },
    },
  },

  // ==================== CATEGORY 03: RENT BOARDS & TENANT LEGALITIES ====================
  {
    id: "BE-RES-05",
    category: "housing-tenants",
    seriesOrder: 5,
    era: "2026 Three-County Series",
    counties: ["Alameda", "Contra Costa", "San Francisco"],
    updatedIso: "2026-12-27",
    editions: {
      en: {
        title: "Guide 05 · City-by-City Rent Boards, Tenant Legalities & Eviction Defense Directory",
        subtitle: "Municipal rent-cap formulas, Just Cause & Rent Registry defenses across 9 cities vs. state AB 1482, code inspection desks, and back-rent aid",
        formatNote: "English · 2 pages (duplex) · Print-ready PDF (618 KB)",
        summary:
          "Compares rent boards in SF, Oakland RAP, Berkeley, Alameda, Hayward, Emeryville/San Leandro, Richmond, Concord, and Antioch + AB 1482; covers Civ. Code § 789.3 lockout penalties, AB 12 1-month deposit caps, code-enforcement lines, Keep Oakland Housed / SHELTER Inc. / SF ERAP / RADCo, and the AB 2347 10-court-day UD summons sequence.",
        operationalNote:
          "A landlord 3-day, 30-day, or 60-day notice is not a court eviction order; check municipal rent-registry compliance immediately and answer any court-stamped Unlawful Detainer summons within 10 court days.",
        downloadUrl: "/downloads/bay-evidence-05-three-county-rent-boards-and-tenant-legalities-en.pdf",
        downloadFilename: "BayEvidence_05_Three_County_Rent_Boards_and_Tenant_Legalities_EN.pdf",
        pages: 2,
      },
      es: {
        title: "Guía 05 · Juntas de Control de Rentas por Ciudad y Derechos del Inquilino",
        subtitle: "Topes de renta, Causa Justa y Registro de Rentas en 9 ciudades frente a AB 1482, inspección de códigos y ayuda con renta atrasada",
        formatNote: "Español · 2 páginas (dúplex) · PDF listo para imprimir (615 KB)",
        summary:
          "Compara juntas de renta en SF, Oakland RAP, Berkeley, Alameda, Hayward, Emeryville/San Leandro, Richmond, Concord y Antioch + ley estatal AB 1482; detalla multas por bloqueos ilegales (Civ. Code § 789.3), tope de 1 mes de depósito (AB 12), inspectores municipales, ayuda de renta y el plazo de 10 días hábiles judiciales (AB 2347).",
        operationalNote:
          "Un aviso del arrendador de 3, 30 o 60 días no es una orden judicial de desalojo; verifique si la unidad está registrada y conteste cualquier demanda judicial dentro de 10 días hábiles.",
        downloadUrl: "/downloads/bay-evidence-05-juntas-control-rentas-y-derechos-inquilinos-es.pdf",
        downloadFilename: "BayEvidence_05_Juntas_Control_Rentas_y_Derechos_Inquilinos_ES.pdf",
        pages: 2,
      },
    },
  },

  // ==================== CATEGORY 04: BENEFITS, HEALTH & $0 ID WAIVERS ====================
  {
    id: "BE-RES-04",
    category: "benefits-identity",
    seriesOrder: 4,
    era: "2026 Three-County Series",
    counties: ["Alameda", "Contra Costa", "San Francisco"],
    updatedIso: "2026-12-27",
    editions: {
      en: {
        title: "Guide 04 · Maximizing Health Insurance & Public Benefits Across the Month & Year",
        subtitle: "CalFresh net-income deductions, Market Match doubling, Medi-Cal free rides & CalAIM supports, utility/transit cross-discounts, and annual renewal survival",
        formatNote: "English · 2 pages (duplex) · Print-ready PDF (631 KB)",
        summary:
          "Details three-county SSA/EHSD/HSA & Medi-Cal Managed Care contacts + free ride lines, CalFresh deductions (Excess Shelter, LIHEAP SUA, >$35/mo 60+/disabled medical), Market Match & RMP, ebtEDGE skimming lock, CalAIM housing deposits/meals, 72-hr emergency Rx rule (W&I § 14133.37), $150–$350/mo cross-enrollments, and SAR 7 / Aid Paid Pending protection.",
        operationalNote:
          "Request a State Fair Hearing at 1-800-743-8525 before any Notice of Action effective date to freeze existing benefits under Aid Paid Pending.",
        downloadUrl: "/downloads/bay-evidence-04-maximizing-insurance-and-public-benefits-en.pdf",
        downloadFilename: "BayEvidence_04_Maximizing_Insurance_and_Public_Benefits_EN.pdf",
        pages: 2,
      },
      es: {
        title: "Guía 04 · Cómo Maximizar su Seguro Médico y Beneficios Todo el Mes y Año",
        subtitle: "Deducciones de CalFresh, Market Match 1:1, viajes gratis y apoyos CalAIM de Medi-Cal, descuentos automáticos de luz/transporte y calendario de renovación",
        formatNote: "Español · 2 páginas (dúplex) · PDF listo para imprimir (629 KB)",
        summary:
          "Incluye oficinas SSA/EHSD/HSA y líneas de viajes médicos gratis de Medi-Cal, deducciones para subir CalFresh (vivienda, SUA/LIHEAP y gastos médicos >$35/mes para 60+ o discapacidad), bloqueo ebtEDGE, depósitos y comidas CalAIM, medicina de emergencia por 72 h (W&I § 14133.37), ahorro de $150–$350/mes en PG&E/Clipper START/LifeLine y calendario SAR 7.",
        operationalNote:
          "Llame al 1-800-743-8525 antes de la fecha efectiva de cualquier Aviso de Acción (NOA) y pida audiencia con Aid Paid Pending para evitar el corte mientras se resuelve.",
        downloadUrl: "/downloads/bay-evidence-04-como-maximizar-seguro-medico-y-beneficios-es.pdf",
        downloadFilename: "BayEvidence_04_Como_Maximizar_Seguro_Medico_y_Beneficios_ES.pdf",
        pages: 2,
      },
    },
  },
  {
    id: "BE-RES-06",
    category: "benefits-identity",
    seriesOrder: 6,
    era: "2026 Three-County Series",
    counties: ["Alameda", "Contra Costa", "San Francisco"],
    updatedIso: "2026-12-27",
    editions: {
      en: {
        title: "Guide 06 · No-Fee ID Waivers, Vital Records & Personal Data Audit Guide",
        subtitle: "Statutory $0 California DMV ID and birth-certificate waivers, three-county Clerk-Recorder & Social Security offices, and hidden screening-file disputes",
        formatNote: "English · 1 page · Print-ready PDF (577 KB)",
        summary:
          "Covers Veh. Code § 14902(c) DL 933 unhoused $0 DMV ID, § 14902(d) $0 DV survivor ID + Safe at Home, H&S § 103577 $0 certified CA birth certificate, Clerk-Recorders, all 10 local SSA field offices, 30-day FCRA/ICRAA disputes for credit, AppFolio/SafeRent, ChexSystems & The Work Number, and the Zero-ID bootstrap sequence.",
        operationalNote:
          "No existing photo ID is needed to get DL 933 and H&S § 103577 fee-exemption affidavits signed by a shelter, HRC, clinic, or legal advocate.",
        downloadUrl: "/downloads/bay-evidence-06-vital-records-id-waivers-and-personal-files-en.pdf",
        downloadFilename: "BayEvidence_06_Vital_Records_ID_Waivers_and_Personal_Files_EN.pdf",
        pages: 1,
      },
      es: {
        title: "Guía 06 · Identificaciones y Actas Sin Costo ($0) y Auditoría de Archivos",
        subtitle: "Exenciones legales de $0 para ID del DMV y actas de nacimiento, Registro Civil y 10 oficinas del Seguro Social en los tres condados y revisión de burós",
        formatNote: "Español · 1 página · PDF listo para imprimir (573 KB)",
        summary:
          "Explica cómo obtener gratis la ID de California con el Formulario DL 933 (Veh. Code § 14902(c)) o por violencia doméstica (§ 14902(d)), acta de nacimiento certificada a $0 (H&S § 103577), oficinas del Registro Civil, las 10 sedes locales del Seguro Social, disputas en 30 días de crédito, burós de renta, ChexSystems y The Work Number, y el orden exacto si perdió todos sus documentos.",
        operationalNote:
          "No necesita identificación previa con foto para que un albergue, centro HRC o clínica le firme las exenciones DL 933 y H&S § 103577.",
        downloadUrl: "/downloads/bay-evidence-06-actas-identificaciones-sin-costo-y-archivos-es.pdf",
        downloadFilename: "BayEvidence_06_Actas_Identificaciones_Sin_Costo_y_Archivos_ES.pdf",
        pages: 1,
      },
    },
  },

  // ==================== CATEGORY 05: INSTITUTIONAL MISSION ====================
  {
    id: "DOC-VISION-STATEMENT",
    category: "institutional",
    seriesOrder: 20,
    era: "Foundational & City Flyers",
    counties: ["Nine-County Bay Area"],
    updatedIso: "2026-12-27",
    editions: {
      en: {
        title: "Bay Evidence Vision Statement",
        subtitle: "Foundational civic-accountability mission, four investigative pillars, and nine-county evolution",
        formatNote: "English · 1 page · Institutional PDF (6 KB)",
        summary:
          "Outlines Bay Evidence's independent accountability standard—measuring public institutions by durable, equitable lived outcomes across homelessness, housing & economic security, public money & land, and regional environmental conditions.",
        operationalNote:
          "Included in institutional, press, and community partner packets alongside public editorial standards.",
        downloadUrl: "/downloads/bay-evidence-vision-statement.pdf",
        downloadFilename: "Bay_Evidence_Vision_Statement_EN.pdf",
        pages: 1,
      },
      es: {
        title: "Declaración de Visión de Bay Evidence",
        subtitle: "Misión fundacional de rendición de cuentas cívica, cuatro pilares de investigación y alcance en los nueve condados",
        formatNote: "Español · 1 página · PDF institucional (512 KB)",
        summary:
          "Presenta en español el estándar editorial independiente de Bay Evidence: evaluar a las instituciones públicas por resultados duraderos y verificables en vivienda, seguridad económica, contratos y suelo público, y condiciones ambientales en los nueve condados.",
        operationalNote:
          "Disponible para organizaciones comunitarias, bibliotecas, prensa en español y aliados regionales.",
        downloadUrl: "/downloads/bay-evidence-declaracion-de-vision-es.pdf",
        downloadFilename: "Bay_Evidence_Declaracion_de_Vision_ES.pdf",
        pages: 1,
      },
    },
  },
];

/**
 * Official County Social-Service Agency Webpages & Direct Program Portals
 * covering Alameda County, Contra Costa County, San Francisco County, and Statewide Self-Service Systems.
 */
export const COUNTY_SOCIAL_SERVICE_PORTALS: readonly CountySocialServiceGroup[] = [
  {
    county: "Alameda",
    glyph: "■",
    heading: {
      en: "Alameda County — Official Social Services, Housing & Health Portals",
      es: "Condado de Alameda — Portales Oficiales de Servicios Sociales, Vivienda y Salud",
    },
    primaryAgencyUrl: "https://www.alamedacountysocialservices.org/",
    primaryPhone: "1-888-999-4772",
    description: {
      en: "Official Alameda County Social Services Agency (SSA), Alameda County Health Housing & Homelessness (OHCC), Behavioral Health, and 2-1-1 online directories.",
      es: "Sitios oficiales de la Agencia de Servicios Sociales de Alameda (SSA), Oficina de Vivienda y Personas sin Hogar (OHCC), Salud Mental y directorio 2-1-1.",
    },
    links: [
      {
        id: "ALA-WEB-01",
        label: {
          en: "Alameda County Social Services Agency (SSA) — Main Portal",
          es: "Agencia de Servicios Sociales de Alameda (SSA) — Portal Principal",
        },
        department: { en: "Alameda County SSA", es: "SSA del Condado de Alameda" },
        detail: {
          en: "Self-sufficiency office locations (Oakland, Hayward, Fremont), phone queues, General Assistance, CalWORKs, and agency service index.",
          es: "Ubicación de oficinas (Oakland, Hayward, Fremont), líneas de atención, Asistencia General, CalWORKs e índice de programas.",
        },
        url: "https://www.alamedacountysocialservices.org/",
        phone: "1-888-999-4772",
      },
      {
        id: "ALA-WEB-02",
        label: {
          en: "SSA Emergency Shelters, Vouchers & Housing Support",
          es: "Albergues de Emergencia, Vales y Apoyo Habitacional (SSA)",
        },
        department: { en: "SSA Shelter & Housing", es: "División de Albergue y Vivienda SSA" },
        detail: {
          en: "County-listed emergency shelters, winter relief, hotel/motel voucher pathways, and Season of Sharing housing-crisis fund contacts.",
          es: "Listado oficial de albergues de emergencia, refugios invernales y fondo Season of Sharing para prevención de pérdida de vivienda.",
        },
        url: "https://socialservices.alamedacountyca.gov/our-services/Shelter-and-Housing/Other-Support/emergency-shelters",
        phone: "510-272-3700",
      },
      {
        id: "ALA-WEB-03",
        label: {
          en: "SSA Health & Food (Medi-Cal & CalFresh Enrollment)",
          es: "Salud y Alimentos SSA (Inscripción a Medi-Cal y CalFresh)",
        },
        department: { en: "SSA Economic Benefits", es: "Beneficios Económicos SSA" },
        detail: {
          en: "County Medi-Cal, CalFresh EBT, Restaurant Meals Program (RMP), and EBT replacement instructions.",
          es: "Requisitos y trámite de Medi-Cal, tarjeta EBT de CalFresh, programa de comidas calientes (RMP) y reposición de tarjetas.",
        },
        url: "https://www.alamedacountysocialservices.org/our-services/Health-and-Food/",
        phone: "1-888-999-4772",
      },
      {
        id: "ALA-WEB-04",
        label: {
          en: "Alameda County Housing Resource Centers (HRC) & Coordinated Entry",
          es: "Centros de Recursos de Vivienda (HRC) y Entrada Coordinada",
        },
        department: { en: "Alameda County Health · OHCC", es: "Salud de Alameda · Vivienda OHCC" },
        detail: {
          en: "Official regional list of North, Oakland, Mid, East, and South County HRCs, Safe Parking programs, and Coordinated Entry grievance policies.",
          es: "Directorio oficial de centros HRC en Berkeley, Oakland, Hayward y Fremont, estacionamiento seguro y proceso de quejas.",
        },
        url: "https://health.alamedacountyca.gov/program/housing-resource-center-hrc-access-points/",
        phone: "211",
      },
      {
        id: "ALA-WEB-05",
        label: {
          en: "SSA Adult, Aging & IHSS Services (Area Agency on Aging)",
          es: "Servicios para Adultos Mayores, Discapacidad e IHSS",
        },
        department: { en: "SSA Aging & Adult Services", es: "Servicios para Adultos y Mayores SSA" },
        detail: {
          en: "In-Home Supportive Services (IHSS) caregiver applications, Adult Protective Services (APS), CAPI immigrant cash aid, and ADRC navigation.",
          es: "Solicitudes de cuidadores IHSS, Servicios de Protección al Adulto (APS), ayuda en efectivo CAPI y orientación ADRC.",
        },
        url: "https://www.alamedacountysocialservices.org/our-services/Seniors-and-Disabled/",
        phone: "510-577-1900",
      },
      {
        id: "ALA-WEB-06",
        label: {
          en: "Alameda Alliance for Health & ACBH Behavioral Health ACCESS",
          es: "Plan Médico Alameda Alliance y Salud Mental 24/7 (ACBH ACCESS)",
        },
        department: { en: "Managed Care & Mental Health", es: "Plan Medi-Cal y Salud Mental" },
        detail: {
          en: "Medi-Cal Managed Care member portal, free NEMT/NMT medical rides (1-866-791-4158), CalAIM Community Supports, and 24/7 mental-health intake.",
          es: "Portal para miembros de Medi-Cal, viajes médicos gratuitos (1-866-791-4158), apoyos CalAIM y línea 24/7 de salud mental (800-491-9099).",
        },
        url: "https://www.alamedaalliance.org/",
        phone: "510-747-4567",
      },
      {
        id: "ALA-WEB-07",
        label: {
          en: "2-1-1 Alameda County Online Resource Database (Eden I&R)",
          es: "Base de Datos en Línea del 2-1-1 Condado de Alameda (Eden I&R)",
        },
        department: { en: "Eden Information & Referral", es: "Eden I&R · 2-1-1 Alameda" },
        detail: {
          en: "Searchable multilingual database of food pantries, shelters, legal clinics, utility grants, and affordable housing listings across Alameda County.",
          es: "Buscador multilingüe de despensas, albergues, clínicas legales, subsidios de servicios y vivienda asequible en Alameda.",
        },
        url: "https://211alamedacounty.org/",
        phone: "1-888-886-9660",
      },
    ],
  },
  {
    county: "Contra Costa",
    glyph: "▲",
    heading: {
      en: "Contra Costa County — Official EHSD, H3 Homeless & Health Portals",
      es: "Condado de Contra Costa — Portales Oficiales de EHSD, Vivienda H3 y Salud",
    },
    primaryAgencyUrl: "https://ehsd.org/",
    primaryPhone: "1-866-663-3225",
    description: {
      en: "Official Contra Costa Employment & Human Services Department (EHSD), Contra Costa Health Homeless Services (H3), Health Plan, and 2-1-1 Crisis Center portals.",
      es: "Sitios oficiales del Departamento de Empleo y Servicios Humanos (EHSD), Servicios para Personas sin Hogar (H3), Plan de Salud y 2-1-1 Contra Costa.",
    },
    links: [
      {
        id: "CCC-WEB-01",
        label: {
          en: "Contra Costa Employment & Human Services Dept. (EHSD) — Main Portal",
          es: "Depto. de Empleo y Servicios Humanos (EHSD) — Portal Principal",
        },
        department: { en: "Contra Costa EHSD", es: "EHSD de Contra Costa" },
        detail: {
          en: "District office directory (Richmond, Pleasant Hill, Concord, Antioch, Brentwood, Hercules), forms, language access, and county human-services hub.",
          es: "Directorio de oficinas distritales (Richmond, Pleasant Hill, Antioch, Brentwood), formularios y atención en español.",
        },
        url: "https://ehsd.org/",
        phone: "1-866-663-3225",
      },
      {
        id: "CCC-WEB-02",
        label: {
          en: "EHSD Public Benefits (Medi-Cal, CalFresh, CalWORKs & General Assistance)",
          es: "Beneficios Públicos EHSD (Medi-Cal, CalFresh, CalWORKs y Asistencia General)",
        },
        department: { en: "EHSD Workforce & Benefits", es: "División de Beneficios EHSD" },
        detail: {
          en: "Eligibility rules, mid-period reporting, EBT skimming replacement, CalWORKs childcare/homeless supplements, and General Assistance intake.",
          es: "Requisitos, reportes semestrales, reposición por robo electrónico EBT, apoyos CalWORKs y Asistencia General.",
        },
        url: "https://ehsd.org/benefits/",
        phone: "1-866-663-3225",
      },
      {
        id: "CCC-WEB-03",
        label: {
          en: "Contra Costa Health — Homeless Services (CORE, CARE Centers & Shelter)",
          es: "Salud de Contra Costa — Personas sin Hogar (Brigadas CORE y Centros CARE)",
        },
        department: { en: "Contra Costa Health · H3", es: "Contra Costa Health · División H3" },
        detail: {
          en: "Official H3 portal for dispatching CORE street outreach, visiting GRIP (Richmond) & Trinity (Walnut Creek) CARE Centers, youth/veteran entry, and winter shelter.",
          es: "Portal oficial para solicitar brigadas móviles CORE, centros diurnos CARE en Richmond y Walnut Creek, jóvenes y veteranos.",
        },
        url: "https://www.cchealth.org/services-and-programs/homeless-services/get-help",
        phone: "211",
      },
      {
        id: "CCC-WEB-04",
        label: {
          en: "EHSD Aging & Adult Services (IHSS, Adult Protective Services & ADRC)",
          es: "Servicios para Adultos Mayores y Discapacidad (IHSS, APS y ADRC)",
        },
        department: { en: "EHSD Aging & Adult", es: "Adultos Mayores y Discapacidad EHSD" },
        detail: {
          en: "In-Home Supportive Services (IHSS), Area Agency on Aging senior nutrition/legal referrals, CAPI benefits, and 24/7 elder-abuse reporting.",
          es: "Cuidadores en el hogar IHSS, alimentación y apoyo legal para mayores de 60+, CAPI y protección al adulto mayor.",
        },
        url: "https://ehsd.org/elderly-disabled/",
        phone: "925-229-8434",
      },
      {
        id: "CCC-WEB-05",
        label: {
          en: "Contra Costa Health Plan (CCHP) & 24/7 Behavioral Health Access",
          es: "Plan de Salud de Contra Costa (CCHP) y Salud Mental 24/7",
        },
        department: { en: "Contra Costa Health Plan", es: "Plan Medi-Cal CCHP y Salud Mental" },
        detail: {
          en: "Medi-Cal Managed Care services, free NEMT/NMT medical rides (1-855-222-1218), CalAIM housing/meals supports, and 24/7 mental health/substance line (1-888-678-7277).",
          es: "Servicios de Medi-Cal, viajes gratuitos a citas y farmacia (1-855-222-1218), apoyos CalAIM y línea 24/7 de salud mental (1-888-678-7277).",
        },
        url: "https://www.cchealth.org/health-plan",
        phone: "1-877-661-6230",
      },
      {
        id: "CCC-WEB-06",
        label: {
          en: "2-1-1 Contra Costa Database & Crisis Center",
          es: "Directorio en Línea 2-1-1 Contra Costa y Centro de Crisis",
        },
        department: { en: "Contra Costa Crisis Center", es: "Centro de Crisis · 2-1-1 Contra Costa" },
        detail: {
          en: "Live searchable county directory for food banks, SHELTER Inc. rental assistance, free VITA tax sites, clinics, and 24/7 HOPE to 20121 text support.",
          es: "Directorio actualizado de bancos de alimentos, ayuda de renta SHELTER Inc., impuestos gratis VITA y apoyo 24/7 por texto (HOPE al 20121).",
        },
        url: "https://www.211cc.org/",
        phone: "1-800-830-5380",
      },
    ],
  },
  {
    county: "San Francisco",
    glyph: "●",
    heading: {
      en: "San Francisco County — Official SF HSA, HSH, MOHCD & Health Portals",
      es: "Condado de San Francisco — Portales Oficiales de SF HSA, HSH, Vivienda y Salud",
    },
    primaryAgencyUrl: "https://www.sfhsa.org/",
    primaryPhone: "1-855-355-5757",
    description: {
      en: "Official City & County of San Francisco Human Services Agency (SF HSA), Dept. of Homelessness & Supportive Housing (HSH), Disability & Aging (DAS), and MOHCD rent portals.",
      es: "Sitios oficiales de la Agencia de Servicios Humanos de San Francisco (SF HSA), Depto. de Personas sin Hogar (HSH), Discapacidad y Envejecimiento (DAS) y ayuda de renta.",
    },
    links: [
      {
        id: "SFO-WEB-01",
        label: {
          en: "San Francisco Human Services Agency (SF HSA) — Main Portal",
          es: "Agencia de Servicios Humanos de San Francisco (SF HSA) — Portal Principal",
        },
        department: { en: "SF Human Services Agency", es: "SF Human Services Agency" },
        detail: {
          en: "Service centers (1235 Mission, 170 Otis, 3120 Mission, 2 Gough), Medi-Cal, CalFresh, CalWORKs, JobsNOW! wage-subsidy jobs, and free tax help.",
          es: "Centros de atención (1235 Mission, 170 Otis, 3120 Mission), Medi-Cal, CalFresh, CalWORKs, empleos subsidiados JobsNOW! e impuestos gratis.",
        },
        url: "https://www.sfhsa.org/",
        phone: "1-855-355-5757",
      },
      {
        id: "SFO-WEB-02",
        label: {
          en: "County Adult Assistance Programs (CAAP) — Cash Aid & Support",
          es: "Programas de Asistencia para Adultos del Condado (CAAP) — Efectivo",
        },
        department: { en: "SF HSA Financial Assistance", es: "Asistencia Financiera SF HSA" },
        detail: {
          en: "Monthly cash grants, EBT, Free Muni transit passes, SSI disability advocacy, and shelter/housing counseling at 1235 Mission St.",
          es: "Apoyo mensual en efectivo para adultos sin dependientes, tránsito gratis, abogacía para obtener SSI y orientación en 1235 Mission St.",
        },
        url: "https://www.sfhsa.org/services/financial-assistance/county-adult-assistance-programs-caap",
        phone: "415-558-1000",
      },
      {
        id: "SFO-WEB-03",
        label: {
          en: "SF Street Care, Shelter Reservations & HSH Coordinated Entry Access Points",
          es: "Albergues de San Francisco y Puntos de Acceso de Entrada Coordinada (HSH)",
        },
        department: { en: "SF Dept. of Homelessness (HSH)", es: "Depto. de Personas sin Hogar (HSH)" },
        detail: {
          en: "Official adult, family, and youth Coordinated Entry Access Point locations, hours, 311 / SFHOT shelter access, winter shelters, and shelter grievance rules.",
          es: "Ubicación y horarios oficiales de Puntos de Acceso para adultos, familias y jóvenes, acceso a camas por 311/SFHOT y reglamento de quejas.",
        },
        url: "https://www.sf.gov/street-care",
        phone: "415-355-7400",
      },
      {
        id: "SFO-WEB-04",
        label: {
          en: "SF Disability and Aging Services (DAS) Benefits & Resource Hub",
          es: "Servicios de Discapacidad y Envejecimiento de SF (DAS Hub — 2 Gough St)",
        },
        department: { en: "SF HSA · DAS", es: "SF HSA · División DAS" },
        detail: {
          en: "Single entry hub for SF seniors (60+) and adults with disabilities: IHSS caregivers, home-delivered meals, HICAP Medicare, CAPI, and legal referrals.",
          es: "Ventanilla integral para mayores de 60+ y personas con discapacidad: cuidadores IHSS, comidas a domicilio, Medicare HICAP y apoyo legal.",
        },
        url: "https://www.sfhsa.org/about/departments/department-disability-and-aging-services-das",
        phone: "415-355-6700",
      },
      {
        id: "SFO-WEB-05",
        label: {
          en: "SF Emergency Rental Assistance (SF ERAP) & DAHLIA Housing Portal",
          es: "Asistencia de Emergencia para Renta (SF ERAP) y Vivienda DAHLIA",
        },
        department: { en: "Mayor's Office of Housing (MOHCD)", es: "Oficina de Vivienda MOHCD" },
        detail: {
          en: "City back-rent and move-in financial assistance (sferap.org), Right to Counsel tenant eviction defense links, and DAHLIA affordable-housing lotteries.",
          es: "Ayuda municipal para renta atrasada o mudanza (415-653-5744), conexión con defensa contra desalojos y sorteos de vivienda asequible DAHLIA.",
        },
        url: "https://www.sf.gov/renthelp",
        phone: "415-653-5744",
      },
      {
        id: "SFO-WEB-06",
        label: {
          en: "San Francisco Health Plan (SFHP) & SFDPH Behavioral Health Access",
          es: "San Francisco Health Plan (SFHP) y Centro de Salud Mental SFDPH",
        },
        department: { en: "SFHP & SF Dept. of Public Health", es: "SFHP y Salud Pública de SF" },
        detail: {
          en: "Medi-Cal Managed Care benefits, Healthy San Francisco, free medical/pharmacy rides (415-547-7818), CalAIM supports, and 1380 Howard St walk-in behavioral care.",
          es: "Cobertura Medi-Cal y Healthy SF, viajes médicos gratuitos (415-547-7818), apoyos CalAIM y clínica sin cita de salud mental en 1380 Howard St.",
        },
        url: "https://www.sfhp.org/",
        phone: "415-547-7800",
      },
      {
        id: "SFO-WEB-07",
        label: {
          en: "SF 3-1-1 Municipal Services & 2-1-1 San Francisco (UWBA)",
          es: "Portal Municipal SF 3-1-1 y Directorio Social 2-1-1 San Francisco",
        },
        department: { en: "SF 311 & United Way Bay Area", es: "SF 311 y United Way Bay Area" },
        detail: {
          en: "24/7 municipal dispatch for DBI building-code complaints, street outreach, Free Muni forms, paired with 211bayarea.org regional social services.",
          es: "Atención 24/7 para quejas de inspección de edificios (DBI), pases Free Muni y servicios municipales, junto con el directorio social 211bayarea.org.",
        },
        url: "https://www.sf.gov/311",
        phone: "415-701-2311",
      },
    ],
  },
  {
    county: "Statewide Portals",
    glyph: "◆",
    heading: {
      en: "California Statewide Benefits, Health Appeals & Cross-Discount Portals",
      es: "Portales Estatales de California para Beneficios, Apelaciones y Descuentos",
    },
    primaryAgencyUrl: "https://benefitscal.com/",
    primaryPhone: "1-800-743-8525",
    description: {
      en: "Unified California self-service portals used across Alameda, Contra Costa, and San Francisco counties to apply, upload renewals, appeal denials, and activate categorical discounts.",
      es: "Portales oficiales unificados que operan en Alameda, Contra Costa y San Francisco para solicitar beneficios, subir renovaciones, apelar cortes y activar descuentos.",
    },
    links: [
      {
        id: "CAL-WEB-01",
        label: {
          en: "BenefitsCal.com — Official Medi-Cal, CalFresh, CalWORKs & GA/CAAP Portal",
          es: "BenefitsCal.com — Portal Oficial de Medi-Cal, CalFresh, CalWORKs y GA/CAAP",
        },
        department: { en: "California Dept. of Social Services", es: "Depto. de Servicios Sociales de CA" },
        detail: {
          en: "Apply online in English or Spanish, upload SAR 7 and annual renewals, report rent/utility/medical deductions mid-year, and enable SMS deadline alerts.",
          es: "Solicite en español o inglés, suba reportes SAR 7 y renovaciones anuales, registre deducciones de renta/luz/salud y active alertas por SMS.",
        },
        url: "https://benefitscal.com/",
      },
      {
        id: "CAL-WEB-02",
        label: {
          en: "CDSS State Fair Hearings (ACMS) — 10-Day Aid Paid Pending Appeals",
          es: "Audiencias Estatales Imparciales (CDSS ACMS) — Apelaciones y Aid Paid Pending",
        },
        department: { en: "CDSS State Hearings Division", es: "División de Audiencias Estatales CDSS" },
        detail: {
          en: "Online and phone portal to appeal Medi-Cal, CalFresh, CalWORKs, or IHSS Notices of Action; request before effective date to freeze Aid Paid Pending.",
          es: "Portal y línea para apelar cortes o reducciones de Medi-Cal, CalFresh, CalWORKs o IHSS; solicítela antes de la fecha efectiva para mantener su ayuda.",
        },
        url: "https://acms.dss.ca.gov/",
        phone: "1-800-743-8525",
      },
      {
        id: "CAL-WEB-03",
        label: {
          en: "CA DMHC Help Center — 72-Hour Urgent Independent Medical Reviews",
          es: "Centro de Ayuda DMHC — Revisiones Médicas Urgentes en 72 Horas",
        },
        department: { en: "Dept. of Managed Health Care", es: "Depto. de Atención Médica Administrada" },
        detail: {
          en: "Free Independent Medical Reviews (IMRs) when an HMO, Kaiser, or Medi-Cal plan denies or delays treatment, prescriptions, or behavioral health care.",
          es: "Revisiones médicas externas gratuitas cuando un plan HMO, Kaiser o Medi-Cal niega o retrasa cirugías, medicamentos o terapias.",
        },
        url: "https://www.healthhelp.ca.gov/",
        phone: "1-888-466-2219",
      },
      {
        id: "CAL-WEB-04",
        label: {
          en: "Clipper START (50% Regional Transit Discount) & PG&E CARE / LIHEAP",
          es: "Clipper START (50% Descuento en Transporte) y PG&E CARE / LIHEAP",
        },
        department: { en: "MTC Clipper START & Utility Relief", es: "MTC Clipper START y Alivio de Luz" },
        detail: {
          en: "Upload your Medi-Cal or EBT proof once for 50% off BART, Muni, AC Transit, County Connection & ferries; pair with pge.com/care and californialifeline.com.",
          es: "Suba su comprobante de Medi-Cal o EBT para obtener 50% de descuento en BART, Muni, AC Transit y autobuses; combine con PG&E CARE y LifeLine.",
        },
        url: "https://www.clipperstartcard.com/",
        phone: "1-877-878-8883",
      },
    ],
  },
];

export function getBilingualFlyersByCategory(category: BilingualResourceCategory) {
  return BILINGUAL_FLYER_CATALOG.filter((f) => f.category === category).sort(
    (a, b) => a.seriesOrder - b.seriesOrder,
  );
}

export function getUiCopy(lang: MapLanguage) {
  return lang === "es"
    ? {
        eyebrow: "Centro Público de Recursos Bilingües · Impresión, Portales Oficiales y Mapa",
        title: "Recursos Comunitarios, Folletos (ES / EN) y Mapa de Tres Condados",
        lede: "Catálogo completo y categorizado de todos los folletos y manuales de campo de Bay Evidence en español e inglés, enlaces directos a los portales oficiales de servicios sociales de Alameda, Contra Costa y San Francisco, y mapa interactivo con direcciones, teléfonos y puntos principales de contacto.",
        emergencyBannerStrong: "Peligro médico inmediato o violencia: llame al 911.",
        emergencyBannerRest:
          "Crisis emocional o de suicidio: llame o envíe texto al 988. Verifique horarios al 2-1-1 (Alameda / Contra Costa) o 3-1-1 (San Francisco) antes de gastar en transporte.",
        navFlyers: "1. Folletos y Guías (ES / EN)",
        navMap: "2. Mapa Interactivo por Condado",
        navCountyPortals: "3. Portales Oficiales de Servicios Sociales",
        navResearch: "4. Infraestructura de Evidencia",
        langLabel: "Idioma de la página:",
        downloadEs: "Descargar PDF en Español ↓",
        downloadEn: "Download English PDF ↓",
        openEs: "Abrir ES ↗",
        openEn: "Open EN ↗",
        filterAllCounties: "Todos los Condados",
        mapKicker: "Cartografía Verificada sin Rastreadores · 48 Sedes Geocodificadas",
        mapHeading: "Mapa Interactivo de Recursos por Condado (Alameda, Contra Costa y San Francisco)",
        mapSub:
          "Seleccione un condado o subregión, filtre por categoría y pase el cursor o haga clic sobre cualquier pin para consultar dirección exacta, teléfonos directos, punto principal de contacto, horarios y guía PDF correspondiente. Los refugios confidenciales de violencia doméstica omiten coordenadas físicas por seguridad.",
        portalsKicker: "Enlaces Gubernamentales Directos · Tres Condados y Portales Estatales",
        portalsHeading: "Recursos Oficiales de Servicios Sociales en los Sitios Web de Cada Condado",
        portalsSub:
          "Accesos directos verificados a las páginas oficiales de servicios sociales, vivienda/albergue, beneficios económicos, adultos mayores (IHSS) y salud mental de Alameda, Contra Costa y San Francisco.",
        futureNoteKicker: "Estándar Editorial Bilingüe Permanente",
        futureNoteHeading: "Paridad en Español e Inglés para Ediciones Pasadas, Actuales y Futuras",
        futureNoteBody:
          "Cada publicación del catálogo comunitario de Bay Evidence mantiene ediciones paralelas verificadas en español e inglés bajo validación automática (scripts/check-bilingual-flyers.mjs). Bibliotecas, clínicas, escuelas, sindicatos de inquilinos y brigadas pueden reproducir todos los PDFs sin costo ni registro.",
      }
    : {
        eyebrow: "Bilingual Public Resource Center · Print Library, Official Portals & Cartography",
        title: "Public Resources, Bilingual Flyers (EN / ES) & Three-County Map",
        lede: "Cohesive categorized directory of every past, current, and future Bay Evidence flyer and field manual in fluent English and Spanish, direct links to official county social-service webpages across Alameda, Contra Costa, and San Francisco, and an interactive three-county resource map with street addresses, phone numbers, and main points of contact.",
        emergencyBannerStrong: "Immediate medical danger or violence: call 911.",
        emergencyBannerRest:
          "Mental-health or suicide crisis: call or text 988. Confirm walk-in hours via 2-1-1 (Alameda / Contra Costa) or 3-1-1 (San Francisco) before spending transit fare.",
        navFlyers: "1. Bilingual Flyers & Guides (EN / ES)",
        navMap: "2. Interactive County Resources Map",
        navCountyPortals: "3. Official County Social-Service Portals",
        navResearch: "4. Research & Evidence Gateway",
        langLabel: "Page interface language:",
        downloadEs: "Descargar PDF en Español ↓",
        downloadEn: "Download English PDF ↓",
        openEs: "Abrir ES ↗",
        openEn: "Open EN ↗",
        filterAllCounties: "All Counties",
        mapKicker: "Zero-Tracking Census Shoreline Cartography · 48 Geocoded Hubs",
        mapHeading: "Interactive County Resources Map (Alameda, Contra Costa & San Francisco)",
        mapSub:
          "Switch county viewports or zoom into downtown clusters, filter by service domain, and hover over or click any pin to view its street address, direct phone numbers, main point of contact / intake desk, hours, and matching printable PDF. Confidential domestic-violence shelters omit physical coordinates for survivor safety.",
        portalsKicker: "Direct Government Webpages · Three Counties & Statewide Portals",
        portalsHeading: "Official County Social-Service Webpages & Program Portals",
        portalsSub:
          "Verified direct links to the social-service, emergency-shelter, Coordinated Entry, economic-benefits, aging/IHSS, and behavioral-health webpages published by Alameda, Contra Costa, and San Francisco counties.",
        futureNoteKicker: "Permanent Bilingual Publication Standard",
        futureNoteHeading: "English & Spanish Parity Across Past, Current & Future Flyers",
        futureNoteBody:
          "Every publication in the Bay Evidence public resource catalog ships with verified parallel English and Spanish PDFs enforced at build time (scripts/check-bilingual-flyers.mjs). Libraries, clinics, schools, tenant unions, and outreach teams may print and distribute any sheet freely with no login or tracking.",
      };
}
