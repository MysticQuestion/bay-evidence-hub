import regionAsset from "@/assets/bay-region.jpg.asset.json";
import bayAsset from "@/assets/bay-bay.jpg.asset.json";
import housingAsset from "@/assets/bay-housing.jpg.asset.json";
import cityAsset from "@/assets/bay-city.jpg.asset.json";
import constructionAsset from "@/assets/bay-construction.jpg.asset.json";
import civicAsset from "@/assets/bay-civic.jpg.asset.json";
import recordsAsset from "@/assets/bay-records.jpg.asset.json";
import streetAsset from "@/assets/bay-street.jpg.asset.json";

export interface EditorialImageAsset {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  position?: string;
}

export const EDITORIAL_IMAGES = {
  region: {
    src: regionAsset.url,
    alt: "San Francisco and the Bay Bridge viewed from the Berkeley hills at dusk",
    caption: "One regional housing market, many local governments and service systems.",
    credit: "Photograph · Bay Evidence archive",
    position: "center",
  },
  bay: {
    src: bayAsset.url,
    alt: "Golden Gate Bridge and the mouth of San Francisco Bay",
    caption: "Housing pressure and displacement cross city and county lines.",
    credit: "Photograph · Bay Evidence archive",
    position: "center",
  },
  housing: {
    src: housingAsset.url,
    alt: "A person sheltering under an umbrella on a rain-soaked San Francisco sidewalk beside a construction fence",
    caption:
      "Housing instability begins long before a person appears in a shelter or street count.",
    credit: "Photograph · Bay Evidence archive",
    position: "center 60%",
  },
  city: {
    src: cityAsset.url,
    alt: "The Transamerica Pyramid and downtown San Francisco skyline at dusk",
    caption:
      "Regional patterns become visible only when data are compared across places and over time.",
    credit: "Photograph · Bay Evidence archive",
    position: "center",
  },
  construction: {
    src: constructionAsset.url,
    alt: "Bay Bridge and the downtown San Francisco skyline at sunset",
    caption:
      "Housing supply, preservation, affordability, and public subsidy affect different parts of the crisis.",
    credit: "Photograph · Bay Evidence archive",
    position: "center",
  },
  civic: {
    src: civicAsset.url,
    alt: "San Francisco skyline and the Bay Bridge at twilight",
    caption:
      "Accountability requires tracing decisions across agencies, contracts, providers, and outcomes.",
    credit: "Photograph · Bay Evidence archive",
    position: "center",
  },
  records: {
    src: recordsAsset.url,
    alt: "Black-and-white view of a homeless encampment in Oakland, California",
    caption:
      "Audits, count reports, court decisions, contracts, and public records are evidence objects—not decoration.",
    credit: "Photograph · Bay Evidence archive",
    position: "center",
  },
  street: {
    src: streetAsset.url,
    alt: "Golden Gate Bridge at sunset with the Marin headlands and the Pacific",
    caption:
      "Street conditions are local, but the forces producing housing loss are regional and institutional.",
    credit: "Photograph · Bay Evidence archive",
    position: "center",
  },
} satisfies Record<string, EditorialImageAsset>;
