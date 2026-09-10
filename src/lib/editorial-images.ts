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
const suppliedCredit = "Bay Evidence documentary photograph";
const suppliedLicense = "Publisher-supplied image";
const archiveCredit = "Bay Evidence image archive";
const archiveLicense = "Publisher-supplied image";

export const EDITORIAL_IMAGES = {
  region: {
    src: supplied("bay-bridge-view-night.jpg"),
    alt: "Bay Bridge illuminated at night above San Francisco waterfront neighborhoods",
    caption: "The Bay Area's housing and public systems cross city and county boundaries.",
    credit: archiveCredit,
    license: archiveLicense,
    position: "center 48%",
    width: 1536,
    height: 1030,
  },
  bay: {
    src: supplied("bay-bridge-day.webp"),
    alt: "San Francisco–Oakland Bay Bridge crossing the Bay under a bright daytime sky",
    caption: "Housing pressure and displacement cross city and county lines.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
    width: 1536,
    height: 866,
  },
  housing: {
    src: supplied("west-oakland-sunset-dog.webp"),
    alt: "Dog beside packed belongings on a city sidewalk at sunset",
    caption: "Housing instability is lived at street level; evidence should preserve human context without reducing people to a count.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center 58%",
    width: 640,
    height: 480,
  },
  city: {
    src: supplied("bart-19th-street-oakland.jpg"),
    alt: "Two BART trains at 19th Street Oakland station",
    caption: "Regional data connects places through shared infrastructure and public systems.",
    credit: archiveCredit,
    license: archiveLicense,
    position: "center 46%",
    width: 1536,
    height: 749,
  },
  construction: {
    src: supplied("oakland-wake-mural.webp"),
    alt: "Painted utility cabinet reading Wake Up beside an industrial street at night",
    caption: "Housing production, preservation, and redevelopment change neighborhoods through specific sites and decisions.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
    width: 640,
    height: 480,
  },
  civic: {
    src: supplied("union-machine-works.webp"),
    alt: "Union Machine Works building behind chain-link fencing at night",
    caption: "Public spending and accountability questions are tied to specific institutions, properties, and contracts.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
    width: 640,
    height: 480,
  },
  records: {
    src: supplied("west-oakland-night-street.webp"),
    alt: "Industrial city street at night with a parked box truck and streetlights",
    caption: "Records gain meaning when they are tested against places, timelines, contracts, and observable conditions.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center",
    width: 640,
    height: 480,
  },
  street: {
    src: supplied("oakland-night-moon.webp"),
    alt: "Moon behind clouds above a lit Oakland street at night",
    caption: "Documentary observation preserves the local setting in which regional policy is experienced.",
    credit: suppliedCredit,
    license: suppliedLicense,
    position: "center 42%",
    width: 640,
    height: 480,
  },
} satisfies Record<string, EditorialImageAsset>;
