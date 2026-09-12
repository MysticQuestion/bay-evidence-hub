export interface EditorialImageAsset {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  sourceUrl?: string;
  license: string;
  position?: string;
  width: number;
  height: number;
  sizes?: string;
}

const supplied = (file: string) => `/images/bay-evidence/${file}`;
const photographerCredit = "Stu Berman / @stuinsf";
const photographerLicense = "Used with permission";

export const EDITORIAL_IMAGES = {
  region: {
    src: supplied("san-francisco-sunset-panorama.jpg"),
    alt: "San Francisco skyline and Bay Bridge beneath an expansive orange and violet sunset",
    caption: "Regional systems connect neighborhoods, cities, public institutions, and infrastructure across the Bay.",
    credit: photographerCredit,
    license: photographerLicense,
    position: "center 44%",
    width: 1228,
    height: 1536,
  },
  bay: {
    src: supplied("bay-bridge-solar-alignment.jpg"),
    alt: "Sun aligned above the Bay Bridge tower between downtown San Francisco buildings",
    caption: "The Bay's transportation systems structure daily movement across jurisdictional lines.",
    credit: photographerCredit,
    license: photographerLicense,
    position: "center 48%",
    width: 1229,
    height: 1536,
  },
  housing: {
    src: supplied("san-francisco-fog-skyline.jpg"),
    alt: "San Francisco towers rising above a dense bank of fog",
    caption: "Housing conditions become legible through the relationship between land, buildings, public decisions, and lived experience.",
    credit: photographerCredit,
    license: photographerLicense,
    position: "center 42%",
    width: 1229,
    height: 1536,
  },
  city: {
    src: supplied("san-francisco-crimson-skyline.jpg"),
    alt: "San Francisco skyline silhouetted beneath a crimson sunset",
    caption: "Regional data connects places through shared infrastructure and public systems.",
    credit: photographerCredit,
    license: photographerLicense,
    position: "center 64%",
    width: 1138,
    height: 1536,
  },
  construction: {
    src: supplied("golden-gate-west-tower.jpg"),
    alt: "Golden Gate Bridge western tower illuminated against the Marin Headlands",
    caption: "Infrastructure records reveal the long-term public choices embedded in the region's physical form.",
    credit: photographerCredit,
    license: photographerLicense,
    position: "center",
    width: 1229,
    height: 1536,
  },
  civic: {
    src: supplied("alcatraz-rainbow-aerial.jpg"),
    alt: "Rainbow spanning the northern San Francisco waterfront with Alcatraz centered beyond the marina",
    caption: "Public accountability joins institutions, property, infrastructure, and the geography they govern.",
    credit: photographerCredit,
    license: photographerLicense,
    position: "center 48%",
    width: 1536,
    height: 1023,
  },
  records: {
    src: supplied("golden-gate-fog-study.jpg"),
    alt: "Golden Gate Bridge tower emerging through illuminated fog",
    caption: "Records clarify what public systems reveal, obscure, measure, and leave unresolved.",
    credit: photographerCredit,
    license: photographerLicense,
    position: "center 34%",
    width: 1536,
    height: 1229,
  },
  interlude: {
    src: supplied("golden-gate-moon-clouds.jpg"),
    alt: "Full moon rising above clouds and the Golden Gate Bridge",
    caption: "Geography is not decoration: land, water, weather, infrastructure, and jurisdiction shape every public system the newsroom follows.",
    credit: photographerCredit,
    license: photographerLicense,
    position: "center 34%",
    width: 1536,
    height: 1229,
  },
  street: {
    src: supplied("golden-gate-moonrise.jpg"),
    alt: "Full moon positioned above the Golden Gate Bridge tower and waterfront",
    caption: "Documentary observation preserves the local setting in which regional policy is experienced.",
    credit: photographerCredit,
    license: photographerLicense,
    position: "center 42%",
    width: 1229,
    height: 1536,
  },
} satisfies Record<string, EditorialImageAsset>;
