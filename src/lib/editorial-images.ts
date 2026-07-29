import regionAsset from "@/assets/bay-region.jpg.asset.json";
import bayAsset from "@/assets/bay-bay.jpg.asset.json";
import housingAsset from "@/assets/bay-housing.jpg.asset.json";
import cityAsset from "@/assets/bay-city.jpg.asset.json";
import constructionAsset from "@/assets/bay-construction.jpg.asset.json";
import civicAsset from "@/assets/bay-civic.jpg.asset.json";
import recordsAsset from "@/assets/bay-records.jpg.asset.json";
import streetAsset from "@/assets/bay-street.jpg.asset.json";

export interface EditorialImageAsset {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  credit: string;
  sourceUrl: string;
  license: string;
  publishedAt?: string;
  location?: string;
  purpose: string;
  kind: "documentary" | "archival" | "diagrammatic" | "illustrative";
  lastVerified: string;
  position?: string;
}

export const EDITORIAL_IMAGES = {
  region: {
    id: "be-image-region-01",
    src: regionAsset.url,
    width: 2400,
    height: 1350,
    alt: "San Francisco and the Bay Bridge viewed from the Berkeley hills at dusk",
    caption: "One regional housing market, many local governments and service systems.",
    credit: "Photograph · Bay Evidence archive",
    sourceUrl: regionAsset.url,
    license: "Repository-managed asset; external permission record pending",
    location: "San Francisco Bay Area",
    purpose: "Regional geographic context",
    kind: "documentary",
    lastVerified: "2026-07-29",
    position: "center",
  },
  bay: {
    id: "be-image-bay-01",
    src: bayAsset.url,
    width: 1600,
    height: 900,
    alt: "Golden Gate Bridge and the mouth of San Francisco Bay",
    caption: "Housing pressure and displacement cross city and county lines.",
    credit: "Photograph · Bay Evidence archive",
    sourceUrl: bayAsset.url,
    license: "Repository-managed asset; external permission record pending",
    location: "Golden Gate, California",
    purpose: "Regional geographic context",
    kind: "documentary",
    lastVerified: "2026-07-29",
    position: "center",
  },
  housing: {
    id: "be-image-housing-01",
    src: housingAsset.url,
    width: 1600,
    height: 1067,
    alt: "A person sheltering under an umbrella on a rain-soaked San Francisco sidewalk beside a construction fence",
    caption:
      "Housing instability begins long before a person appears in a shelter or street count.",
    credit: "Photograph · Bay Evidence archive",
    sourceUrl: housingAsset.url,
    license: "Repository-managed asset; external permission record pending",
    location: "San Francisco, California",
    purpose: "Housing instability context",
    kind: "documentary",
    lastVerified: "2026-07-29",
    position: "center 60%",
  },
  city: {
    id: "be-image-city-01",
    src: cityAsset.url,
    width: 1600,
    height: 900,
    alt: "The Transamerica Pyramid and downtown San Francisco skyline at dusk",
    caption:
      "Regional patterns become visible only when data are compared across places and over time.",
    credit: "Photograph · Bay Evidence archive",
    sourceUrl: cityAsset.url,
    license: "Repository-managed asset; external permission record pending",
    location: "San Francisco, California",
    purpose: "Urban and county comparison context",
    kind: "documentary",
    lastVerified: "2026-07-29",
    position: "center",
  },
  construction: {
    id: "be-image-construction-01",
    src: constructionAsset.url,
    width: 1600,
    height: 900,
    alt: "Bay Bridge and the downtown San Francisco skyline at sunset",
    caption:
      "Housing supply, preservation, affordability, and public subsidy affect different parts of the crisis.",
    credit: "Photograph · Bay Evidence archive",
    sourceUrl: constructionAsset.url,
    license: "Repository-managed asset; external permission record pending",
    location: "San Francisco Bay Area",
    purpose: "Housing production context",
    kind: "documentary",
    lastVerified: "2026-07-29",
    position: "center",
  },
  civic: {
    id: "be-image-civic-01",
    src: civicAsset.url,
    width: 1600,
    height: 900,
    alt: "San Francisco skyline and the Bay Bridge at twilight",
    caption:
      "Accountability requires tracing decisions across agencies, contracts, providers, and outcomes.",
    credit: "Photograph · Bay Evidence archive",
    sourceUrl: civicAsset.url,
    license: "Repository-managed asset; external permission record pending",
    location: "San Francisco, California",
    purpose: "Public systems context",
    kind: "documentary",
    lastVerified: "2026-07-29",
    position: "center",
  },
  records: {
    id: "be-image-records-01",
    src: recordsAsset.url,
    width: 1600,
    height: 1067,
    alt: "Black-and-white view of a homeless encampment in Oakland, California",
    caption:
      "Audits, count reports, court decisions, contracts, and public records are evidence objects—not decoration.",
    credit: "Photograph · Bay Evidence archive",
    sourceUrl: recordsAsset.url,
    license: "Repository-managed asset; external permission record pending",
    location: "Oakland, California",
    purpose: "Documentary context for evidence and public records",
    kind: "documentary",
    lastVerified: "2026-07-29",
    position: "center",
  },
  street: {
    id: "be-image-street-01",
    src: streetAsset.url,
    width: 1600,
    height: 900,
    alt: "Golden Gate Bridge at sunset with the Marin headlands and the Pacific",
    caption:
      "Street conditions are local, but the forces producing housing loss are regional and institutional.",
    credit: "Photograph · Bay Evidence archive",
    sourceUrl: streetAsset.url,
    license: "Repository-managed asset; external permission record pending",
    location: "Golden Gate, California",
    purpose: "Regional geographic context",
    kind: "documentary",
    lastVerified: "2026-07-29",
    position: "center",
  },
} satisfies Record<string, EditorialImageAsset>;
